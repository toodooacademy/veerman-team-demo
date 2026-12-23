/* The Veerman Team — Owner Backend */
(function(){
'use strict';
var VT=window.VT,K=VT.K;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var TYPES={valuation:'Home Valuation',consult:'Consultation',tour:'Tour Request',question:'Property Question',seller:'Seller Representation'};
function when(t){var d=new Date(t),now=new Date(),diff=(now-d)/864e5;var tm=d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});if(d.toDateString()===now.toDateString())return 'Today · '+tm;var y=new Date(now);y.setDate(now.getDate()-1);if(d.toDateString()===y.toDateString())return 'Yesterday · '+tm;return d.toLocaleDateString([], {month:'short',day:'numeric'})+' · '+tm}
function digits(p){return String(p||'').replace(/[^\d+]/g,'')}
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}

/* login */
var login=$('#login'),shell=$('#shell');
function enter(){sessionStorage.setItem(K.auth,'1');login.hidden=true;shell.hidden=false;show(cur)}
function leave(){sessionStorage.removeItem(K.auth);closeSide();shell.hidden=true;login.hidden=false}
$('#loginForm').addEventListener('submit',function(e){e.preventDefault();enter()});
$('#previewBtn').addEventListener('click',enter);
$('#logout').addEventListener('click',function(e){e.preventDefault();leave()});

/* mobile drawer + scroll lock */
var side=$('#side'),menuBtn=$('#menuBtn');
var mq=window.matchMedia('(max-width:899px)'),locked=false,y=0,bd=null;
function backdrop(on){if(on){if(!bd){bd=document.createElement('div');bd.id='sideBackdrop';bd.addEventListener('click',closeSide);document.body.appendChild(bd)}}else if(bd){bd.remove();bd=null}}
function lock(){if(locked)return;y=window.scrollY||0;document.body.style.position='fixed';document.body.style.top=(-y)+'px';document.body.style.width='100%';document.body.classList.add('side-locked');backdrop(true);locked=true}
function unlock(){if(!locked)return;document.body.style.position='';document.body.style.top='';document.body.style.width='';document.body.classList.remove('side-locked');backdrop(false);locked=false;window.scrollTo(0,y)}
function sync(){if(side.classList.contains('open')&&mq.matches)lock();else unlock()}
function closeSide(){side.classList.remove('open');sync()}
menuBtn.addEventListener('click',function(){side.classList.toggle('open');sync()});
if(mq.addEventListener)mq.addEventListener('change',sync);

/* tabs */
var cur='overview',filter={leads:'all',partials:'open'};
$$('.tab').forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-tab'));closeSide()})});
function show(t){cur=t;$$('.tab').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-tab')===t)});$('#topTitle').textContent=$('.tab[data-tab="'+t+'"]').textContent.replace(/^\S+\s/,'');render()}

function leads(){return VT.rd(K.leads,[])}
function partials(){return VT.rd(K.partials,[])}
function events(){return VT.rd(K.events,[])}

function analytics(){
  var b=VT.baseline(),ev=events(),L=leads();
  var live={visits:0,views:0};
  ev.forEach(function(e){if(e.ev==='visit')live.visits++;if(e.ev==='property_view')live.views++});
  var liveLeads=L.filter(function(l){return !l.seed});
  var tours=b.base30.tours+liveLeads.filter(function(l){return l.type==='tour'||l.type==='question'}).length;
  var sellers=b.base30.sellers+liveLeads.filter(function(l){return l.type==='seller'||l.type==='valuation'}).length;
  var visitors=b.base30.visitors+live.visits, views=b.base30.views+live.views;
  var totalLeads=b.base30.tours+b.base30.sellers+liveLeads.length;
  var conv=visitors?((totalLeads/visitors)*100).toFixed(1):'0.0';
  var visits=b.visits.slice(),pvs=b.views.slice();
  var start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-13);
  ev.forEach(function(e){var i=Math.floor((e.t-start.getTime())/864e5);if(i>=0&&i<14){if(e.ev==='visit')visits[i]++;if(e.ev==='property_view')pvs[i]++}});
  var pv=Object.assign({},b.propViews);
  ev.forEach(function(e){if(e.ev==='property_view'&&e.propertyId)pv[e.propertyId]=(pv[e.propertyId]||0)+1});
  L.forEach(function(l){});
  return {visitors:visitors,views:views,tours:tours,sellers:sellers,conv:conv,visits:visits,pvs:pvs,pv:pv,sources:b.sources,start:start,liveVisits:live.visits};
}

function kpi(label,val,sub){return '<div class="kpi"><small>'+label+'</small><b>'+val+'</b><span>'+(sub||'')+'</span></div>'}
function chart(a){
  var max=Math.max.apply(null,a.visits.concat(a.pvs))||1,h='<div class="bars">';
  for(var i=0;i<14;i++){var d=new Date(a.start.getTime()+i*864e5);h+='<div class="b" title="'+a.visits[i]+' visits"><span class="grp"><i style="height:'+Math.round(a.visits[i]/max*100)+'%"></i><u style="height:'+Math.round(a.pvs[i]/max*100)+'%"></u></span><small>'+(i%2===0?(d.getMonth()+1)+'/'+d.getDate():'')+'</small></div>'}
  return h+'</div><div class="legend"><span><i style="background:#1f2d44"></i>Visits</span><span><i style="background:#e2d3b3"></i>Property views</span></div>';
}
function topProps(a){
  var props=VT.allProps();
  var arr=props.map(function(p){return {p:p,v:a.pv[p.id]||0}}).sort(function(x,y){return y.v-x.v}).slice(0,6);
  var max=arr.length?arr[0].v:1;
  return '<div class="hb">'+arr.map(function(x){return '<div><div class="r" style="grid-template-columns:1fr"><div class="n"><span>'+esc(x.p.address)+(x.p.kind==='sample'?' <span class="tag">Sample</span>':'')+'</span><span>'+x.v+'</span></div><div class="track"><i style="width:'+Math.round(x.v/(max||1)*100)+'%"></i></div></div></div>'}).join('')+'</div>';
}
function sources(a){return '<div class="hb">'+a.sources.map(function(s){return '<div class="r" style="grid-template-columns:1fr"><div><div class="n"><span>'+esc(s[0])+'</span><span>'+s[1]+'%</span></div><div class="track"><i style="width:'+s[1]+'%"></i></div></div></div>'}).join('')+'</div>'}

function leadCard(l){
  var tel=digits(l.phone);
  var acts='';
  if(tel)acts+='<a class="btn btn-p" href="tel:'+tel+'">📞 Call</a><a class="btn btn-s" href="sms:'+tel+'">💬 Text</a>';
  if(l.email)acts+='<a class="btn btn-s" href="mailto:'+esc(l.email)+'">✉️ Email</a>';
  if(l.status==='new')acts+='<button class="btn btn-g" type="button" data-lead-status="contacted" data-id="'+l.id+'">✓ Mark Contacted</button>';
  else if(l.status==='contacted')acts+='<button class="btn btn-s" type="button" data-lead-status="closed" data-id="'+l.id+'">Close</button>';
  if(l.propertyId)acts+='<a class="btn btn-s" href="../property/?p='+encodeURIComponent(l.propertyId)+'" target="_blank" rel="noopener">View Property</a>';
  return '<article class="item"><div class="hd"><div><b>'+esc(l.name||'Unknown visitor')+'</b><div class="meta">'+esc([l.phone,l.email].filter(Boolean).join(' · ')||'No contact info')+'</div></div><div style="display:grid;gap:6px;justify-items:end"><span class="tag '+l.type+'">'+esc(TYPES[l.type]||l.type)+'</span><span class="st '+l.status+'">'+esc(l.status==='new'?'New':l.status.charAt(0).toUpperCase()+l.status.slice(1))+'</span></div></div>'+
   (l.property?'<div class="prop">🏡 '+esc(l.property)+'</div>':'')+(l.detail?'<div class="det">'+esc(l.detail)+'</div>':'')+'<div class="when" style="margin-top:8px">'+when(l.t)+'</div><div class="acts">'+acts+'</div></article>';
}
function partialCard(p){
  var tel=digits(p.phone);
  var acts='';
  var msg='Hi'+(p.name?' '+p.name.replace(/^Sample · /,'').split(' ')[0]:'')+', this is The Veerman Team. We noticed you started '+(p.type==='valuation'?'a home valuation':p.type==='seller'?'a listing consultation':p.type==='tour'?'a tour request':'a consultation')+(p.property?' for '+p.property:'')+' on our website. Would you like us to help you finish?';
  if(tel)acts+='<a class="btn btn-p" href="sms:'+tel+'?&body='+encodeURIComponent(msg)+'">💬 Send Follow-Up</a><a class="btn btn-s" href="tel:'+tel+'">📞 Call</a>';
  else if(p.email)acts+='<a class="btn btn-p" href="mailto:'+esc(p.email)+'?subject='+encodeURIComponent('Following up from The Veerman Team')+'&body='+encodeURIComponent(msg)+'">✉️ Send Follow-Up</a>';
  if(p.status==='open')acts+='<button class="btn btn-g" type="button" data-part="recovered" data-id="'+p.id+'">✓ Mark Recovered</button><button class="btn btn-d" type="button" data-part="dismissed" data-id="'+p.id+'">Dismiss</button>';
  return '<article class="item"><div class="hd"><div><b>'+esc(p.name||'Visitor (no name yet)')+'</b><div class="meta">'+esc([p.phone,p.email].filter(Boolean).join(' · ')||'No contact captured')+'</div></div><div style="display:grid;gap:6px;justify-items:end"><span class="tag '+p.type+'">'+esc(TYPES[p.type]||p.type)+'</span><span class="st '+p.status+'">'+esc(p.status==='open'?'Unfinished':p.status.charAt(0).toUpperCase()+p.status.slice(1))+'</span></div></div>'+
   (p.property?'<div class="prop">🏡 '+esc(p.property)+'</div>':'')+(p.detail?'<div class="det">'+esc(p.detail)+'</div>':'')+'<div class="when" style="margin-top:8px">'+esc(p.step||'')+' · '+when(p.t)+'</div><div class="acts">'+acts+'</div></article>';
}

function render(){
  var m=$('#main'),a=analytics(),L=leads(),P=partials();
  var newL=L.filter(function(l){return l.status==='new'}).length, openP=P.filter(function(p){return p.status==='open'}).length;
  if(cur==='overview'){
    m.innerHTML='<div class="mh"><div><h1>Overview</h1><p>The Veerman Team · last 30 days</p></div><a class="btn btn-s" href="../" target="_blank" rel="noopener">↗ View website</a></div>'+
     '<div class="kpis four">'+kpi('New leads',newL,'Awaiting follow-up')+kpi('Unfinished inquiries',openP,'Partial leads')+kpi('Visitors',a.visitors.toLocaleString(),'Last 30 days')+kpi('Conversion',a.conv+'%','Visitors → leads')+'</div>'+
     '<div class="two"><div class="panel"><h2>Visits &amp; property views · 14 days</h2>'+chart(a)+'</div><div class="panel"><h2>Needs attention</h2><div class="list">'+
     L.filter(function(l){return l.status==='new'}).slice(0,3).map(leadCard).join('')+(newL?'':'<div class="empty">No new leads</div>')+'</div><div class="acts"><button class="btn btn-s" type="button" data-go="leads">All leads</button><button class="btn btn-t" type="button" data-go="partials">'+openP+' unfinished inquiries</button></div></div></div>';
  } else if(cur==='analytics'){
    m.innerHTML='<div class="mh"><div><h1>Site Analytics</h1><p>Last 30 days'+(a.liveVisits?' · includes '+a.liveVisits+' live visit'+(a.liveVisits>1?'s':'')+' from this browser':'')+'</p></div></div>'+
     '<div class="kpis">'+kpi('Visitors',a.visitors.toLocaleString(),'30 days')+kpi('Property views',a.views.toLocaleString(),'30 days')+kpi('Tour requests',a.tours,'30 days')+kpi('Seller inquiries',a.sellers,'Valuations &amp; listings')+kpi('Conversion',a.conv+'%','Visitors → leads')+'</div>'+
     '<div class="panel"><h2>Visits &amp; property views · 14 days</h2>'+chart(a)+'</div>'+
     '<div class="two"><div class="panel"><h2>Most Viewed Properties</h2>'+topProps(a)+'</div><div class="panel"><h2>Traffic Sources</h2>'+sources(a)+'</div></div>';
  } else if(cur==='leads'){
    var f=filter.leads;
    var list=L.filter(function(l){return f==='all'||(f==='new'?l.status==='new':l.type===f)});
    var fb=[['all','All'],['new','New'],['tour','Tours'],['question','Questions'],['seller','Seller Rep'],['valuation','Valuations'],['consult','Consultations']];
    m.innerHTML='<div class="mh"><div><h1>Leads</h1><p>'+L.length+' total · '+newL+' new</p></div></div><div class="filters">'+fb.map(function(x){return '<button type="button" data-fl="'+x[0]+'" class="'+(f===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div><div class="list">'+(list.map(leadCard).join('')||'<div class="empty">No leads in this view</div>')+'</div>';
  } else if(cur==='partials'){
    var fp=filter.partials;
    var lp=P.filter(function(p){return fp==='all'||p.status===fp});
    m.innerHTML='<div class="mh"><div><h1>Partial Leads</h1><p>Unfinished valuations, seller, tour &amp; consultation forms · '+openP+' open</p></div></div><div class="filters">'+[['open','Open'],['recovered','Recovered'],['dismissed','Dismissed'],['all','All']].map(function(x){return '<button type="button" data-fp="'+x[0]+'" class="'+(fp===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div><div class="list">'+(lp.map(partialCard).join('')||'<div class="empty">Nothing here right now</div>')+'</div>';
  } else if(cur==='properties'){
    var props=VT.allProps();
    m.innerHTML='<div class="mh"><div><h1>Properties</h1><p>'+props.length+' properties on the website</p></div><button class="btn btn-p" type="button" id="addProp">+ Add Property</button></div><div id="addBox"></div><div class="list">'+props.map(function(p){
      return '<article class="item pitem" data-pid="'+esc(p.id)+'"><img src="'+esc(p.photos[0])+'" alt=""><div><div class="hd"><div><b>'+esc(p.address)+'</b><div class="meta">'+esc(p.city)+(p.price?' · '+esc(p.price):'')+'</div></div><span class="pill-tag tag">'+esc(p.tag)+'</span></div><div class="meta">📷 '+p.photos.length+(p.photos.length===1?' photo':' photos')+' · 👁 '+(a.pv[p.id]||0)+' views · 📥 '+L.filter(function(l){return l.propertyId===p.id}).length+' inquiries</div><div class="acts"><a class="btn btn-s" href="../property/?p='+encodeURIComponent(p.id)+'" target="_blank" rel="noopener">View</a><button class="btn btn-s" type="button" data-edit="'+esc(p.id)+'">Edit</button></div><div class="editbox"></div></div></article>'}).join('')+'</div>';
  }
}

$('#main').addEventListener('click',function(e){
  var t;
  if((t=e.target.closest('[data-go]'))){show(t.getAttribute('data-go'));return}
  if((t=e.target.closest('[data-fl]'))){filter.leads=t.getAttribute('data-fl');render();return}
  if((t=e.target.closest('[data-fp]'))){filter.partials=t.getAttribute('data-fp');render();return}
  if((t=e.target.closest('[data-lead-status]'))){var L=leads(),id=t.getAttribute('data-id');L.forEach(function(l){if(l.id===id)l.status=t.getAttribute('data-lead-status')});VT.wr(K.leads,L);render();toast('Lead updated');return}
  if((t=e.target.closest('[data-part]'))){var P=partials(),pid=t.getAttribute('data-id');P.forEach(function(p){if(p.id===pid)p.status=t.getAttribute('data-part')});VT.wr(K.partials,P);render();toast(t.getAttribute('data-part')==='recovered'?'Marked recovered':'Dismissed');return}
  if((t=e.target.closest('[data-edit]'))){var id2=t.getAttribute('data-edit'),p=VT.getProp(id2),box=t.closest('.item').querySelector('.editbox');
    if(box.innerHTML){box.innerHTML='';return}
    box.innerHTML='<div class="edit"><label>Status<select data-k="status"><option>Active</option><option>Pending</option><option>Sold</option><option>Sample</option></select></label><label>Price<input data-k="price" value="'+esc(p.price||'')+'" placeholder="$"></label></div><div class="acts"><button class="btn btn-p" type="button" data-save="'+esc(id2)+'">Save</button><button class="btn btn-d" type="button" data-hide="'+esc(id2)+'">Remove from site</button></div>';
    box.querySelector('[data-k=status]').value=p.status;return}
  if((t=e.target.closest('[data-save]'))){var sid=t.getAttribute('data-save'),bx=t.closest('.editbox'),o=VT.propOverrides();var st=bx.querySelector('[data-k=status]').value;o[sid]=Object.assign({},o[sid]||{},{status:st,price:bx.querySelector('[data-k=price]').value.trim()});if(st==='Sold'){o[sid].kind='sold';o[sid].tag='Sold';o[sid].priceLabel='Sold Price'}else if(st==='Active'){o[sid].kind='active';o[sid].tag='Active Listing';o[sid].priceLabel='List Price'}VT.wr(K.props,o);render();toast('Property saved');return}
  if((t=e.target.closest('[data-hide]'))){var hid=t.getAttribute('data-hide'),o2=VT.propOverrides();o2[hid]=Object.assign({},o2[hid]||{},{deleted:true});VT.wr(K.props,o2);render();toast('Property removed');return}
  if(e.target.closest('#addProp')){var ab=$('#addBox');ab.innerHTML=ab.innerHTML?'':'<div class="panel"><h2>Add Property</h2><div class="edit"><label>Address or title<input id="npAddr" placeholder="Street address"></label><label>City<input id="npCity" placeholder="Torrance, CA"></label><label>Price<input id="npPrice" placeholder="$"></label><label>Status<select id="npStatus"><option>Active</option><option>Sold</option></select></label><label>Beds<input id="npBeds" type="number" min="0"></label><label>Baths<input id="npBaths"></label><label style="grid-column:1/-1">Photo URL<input id="npPhoto" placeholder="https://… or leave blank"></label></div><div class="acts"><button class="btn btn-p" type="button" id="npSave">Add Property</button></div></div>';return}
  if(e.target.closest('#npSave')){var addr=$('#npAddr').value.trim();if(!addr){toast('Enter an address');return}var o3=VT.propOverrides();var nid='custom-'+VT.uid();var stt=$('#npStatus').value;
    o3[nid]={id:nid,kind:stt==='Sold'?'sold':'active',status:stt,tag:stt==='Sold'?'Sold':'Active Listing',address:addr,city:$('#npCity').value.trim(),area:$('#npCity').value.trim(),price:$('#npPrice').value.trim(),priceLabel:stt==='Sold'?'Sold Price':'List Price',beds:$('#npBeds').value,baths:$('#npBaths').value,sqft:'',lot:'',year:'',type:'Single Family Residence',mls:'',photos:[$('#npPhoto').value.trim()||'img/properties/yukon-01.jpg'],labels:['Front exterior'],desc:'',highlights:[],rooms:[],hood:''};
    VT.wr(K.props,o3);render();toast('Property added');return}
});

if(sessionStorage.getItem(K.auth)==='1'){login.hidden=true;shell.hidden=false}
show('overview');
})();
