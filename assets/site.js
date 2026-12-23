/* The Veerman Team — public site interactions */
(function(){
'use strict';
var VT=window.VT, BIZ=VT.BIZ, ROOT=VT.ROOT, SITE_ROOT=(document.currentScript&&document.currentScript.getAttribute('data-root'))||'';
var PAGE=document.body.getAttribute('data-page')||'home';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function propUrl(id){return SITE_ROOT+'property/?p='+encodeURIComponent(id)}
function pTitle(p){return p.kind==='sample'?p.address:p.address+', '+p.city.replace(/ \d{5}$/,'')}

/* ---------- analytics ---------- */
VT.track('visit',{page:PAGE});

/* ---------- reveal ---------- */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $$('.rv').forEach(function(el){io.observe(el)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')})}

/* ---------- mobile nav + scroll lock ---------- */
var burger=$('#burger'), mnav=$('#mnav'), lockY=0, locked=false;
function lockBody(){if(locked)return;lockY=window.scrollY||0;document.body.style.position='fixed';document.body.style.top=(-lockY)+'px';document.body.style.width='100%';locked=true}
function unlockBody(){if(!locked)return;document.body.style.position='';document.body.style.top='';document.body.style.width='';window.scrollTo(0,lockY);locked=false}
function closeMenu(){if(!mnav)return;mnav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.textContent='☰';if(!overlayOpen())unlockBody()}
if(burger){burger.addEventListener('click',function(){var open=!mnav.classList.contains('open');if(open){mnav.classList.add('open');burger.setAttribute('aria-expanded','true');burger.textContent='✕';lockBody()}else closeMenu()})}
if(mnav){mnav.addEventListener('click',function(e){if(e.target.closest('a,button'))closeMenu()})}

/* ---------- property cards ---------- */
function cardHTML(p){
  var price=p.kind==='sample'?'<div class="price" style="font-size:1.1rem;color:#6f5728">Ask The Veerman Team</div>':('<div class="price">'+esc(p.price)+'</div>');
  var specs=[];if(p.beds)specs.push('<span>🛏 '+esc(p.beds)+' bd</span>');if(p.baths)specs.push('<span>🛁 '+esc(p.baths)+' ba</span>');if(p.sqft)specs.push('<span>◻ '+esc(p.sqft)+' sq ft</span>');
  return '<article class="pcard rv in" data-prop="'+esc(p.id)+'" data-kind="'+p.kind+'" tabindex="0" role="link" aria-label="View '+esc(pTitle(p))+'">'+
   '<div class="ph"><img src="'+esc(p.photos[0])+'" alt="'+esc(pTitle(p))+'" loading="lazy"><span class="pill '+p.kind+'">'+esc(p.tag)+'</span><span class="pcount">📷 '+p.photos.length+(p.photos.length>1?' photos':' photo')+'</span></div>'+
   '<div class="pb">'+price+'<div class="addr">'+esc(p.address)+'</div><div class="city">'+esc(p.city)+'</div><div class="specs">'+specs.join('')+'</div>'+
   '<div class="pact"><a class="btn btn-s btn-sm" href="'+propUrl(p.id)+'">View Home</a><button class="btn btn-p btn-sm" type="button" data-inq="tour" data-prop="'+esc(p.id)+'">'+(p.kind==='sold'?'Ask About Similar':'Schedule Tour')+'</button></div></div></article>';
}
var grid=$('#pgrid');
function renderGrid(f){
  if(!grid)return;
  var list=VT.allProps().filter(function(p){return f==='all'||p.kind===f});
  grid.innerHTML=list.map(cardHTML).join('');
}
renderGrid('all');
var filters=$('#filters');
if(filters)filters.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',filters).forEach(function(x){x.classList.toggle('on',x===b)});renderGrid(b.getAttribute('data-f'))});
var ag=$('#areasGrid');
if(ag)ag.innerHTML=VT.AREAS.map(function(a){return '<div class="area"><b>'+esc(a[0])+'</b>'+(a[1]?'<span>'+a[1]+' closed</span>':'<span>Office</span>')+'</div>'}).join('');

document.addEventListener('click',function(e){
  var inq=e.target.closest('[data-inq]');
  if(inq){e.preventDefault();e.stopPropagation();openForm(inq.getAttribute('data-inq'),inq.getAttribute('data-prop'));return}
  var card=e.target.closest('.pcard[data-prop]');
  if(card&&!e.target.closest('a,button')){location.href=propUrl(card.getAttribute('data-prop'));return}
  var op=e.target.closest('[data-open]');
  if(op){e.preventDefault();openForm(op.getAttribute('data-open'),op.getAttribute('data-prop')||null,op.getAttribute('data-intent')||null)}
});
document.addEventListener('keydown',function(e){if((e.key==='Enter')&&e.target.classList&&e.target.classList.contains('pcard'))location.href=propUrl(e.target.getAttribute('data-prop'))});

/* ---------- modal forms ---------- */
var modal=null, partial=null, submitted=false, formKind=null;
function overlayOpen(){return !!modal||!!$('.lb')}
function closeModal(){
  if(!modal)return;
  if(partial&&!submitted){VT.savePartial(partial)}
  modal.remove();modal=null;partial=null;submitted=false;
  document.body.classList.remove('modal-open');unlockBody();
}
function openShell(inner,cls){
  closeModal();
  modal=document.createElement('div');modal.className='modal';
  modal.innerHTML='<div class="bg" data-close></div><div class="sheet '+(cls||'')+'" role="dialog" aria-modal="true"><button type="button" class="x" data-close aria-label="Close">×</button>'+inner+'</div>';
  document.body.appendChild(modal);document.body.classList.add('modal-open');lockBody();
  modal.addEventListener('click',function(e){if(e.target.closest('[data-close]'))closeModal()});
  return modal;
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('.lb'))closeLb();else if(modal)closeModal()}});

var TYPES={valuation:'Home Valuation',consult:'Consultation',tour:'Private Tour Request',question:'Property Question',seller:'Listing Consultation (Seller Representation)'};
function ctxHTML(p){if(!p)return '';return '<div class="ctx"><img src="'+esc(p.photos[0])+'" alt=""><div><b>'+esc(pTitle(p))+'</b><small>'+esc(p.tag)+(p.price?' · '+esc(p.price):'')+'</small></div></div>'}
function contactFields(){return '<div class="f"><label>Name</label><input name="name" autocomplete="name" placeholder="Your name"></div><div class="row2"><div class="f"><label>Phone</label><input name="phone" type="tel" autocomplete="tel" placeholder="(310) 555-0100"></div><div class="f"><label>Email</label><input name="email" type="email" autocomplete="email" placeholder="you@example.com"></div></div>'}
function prog(n,i){var s='<div class="prog">';for(var k=0;k<n;k++)s+='<i class="'+(k<=i?'on':'')+'"></i>';return s+'</div>'}

var state={};
function openForm(kind,propId,intent){
  formKind=kind;state={kind:kind,step:0,propId:propId||null,intent:intent||'',vals:{}};
  partial={id:VT.uid(),type:kind,name:'',email:'',phone:'',property:'',propertyId:propId||'',detail:'',step:''};
  renderForm();
}
function pills(name,opts){return '<div class="pills" data-pills="'+name+'">'+opts.map(function(o){return '<button type="button" data-v="'+esc(o)+'" class="'+(state.vals[name]===o?'on':'')+'">'+esc(o)+'</button>'}).join('')+'</div>'}
function seg(name,opts){return '<div class="seg" data-seg="'+name+'">'+opts.map(function(o){return '<button type="button" data-v="'+esc(o)+'" class="'+(state.vals[name]===o?'on':'')+'">'+esc(o)+'</button>'}).join('')+'</div>'}

function renderForm(){
  var k=state.kind, p=state.propId?VT.getProp(state.propId):null, h='', s=state.step;
  if(k==='valuation'){
    if(s===0)h='<div class="eyebrow">Home Valuation</div><h2>What is your home worth?</h2><p class="sub">Tell us about your property and David or Michael will prepare your personalized valuation.</p>'+prog(3,0)+
      '<div class="f"><label>Property address</label><input name="address" placeholder="Street address, city" value="'+esc(state.vals.address||'')+'"></div>'+
      '<div class="row2"><div class="f"><label>Bedrooms</label><select name="beds">'+['','1','2','3','4','5','6+'].map(function(o){return '<option value="'+o+'"'+(state.vals.beds===o?' selected':'')+'>'+(o||'Select')+'</option>'}).join('')+'</select></div><div class="f"><label>Bathrooms</label><select name="baths">'+['','1','1.5','2','2.5','3','3.5','4+'].map(function(o){return '<option value="'+o+'"'+(state.vals.baths===o?' selected':'')+'>'+(o||'Select')+'</option>'}).join('')+'</select></div></div>'+
      '<div class="f"><label>Condition</label>'+pills('condition',['Needs work','Average','Updated','Fully remodeled'])+'</div>'+
      '<div class="macts"><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else if(s===1)h='<div class="eyebrow">Home Valuation</div><h2>Your plans</h2>'+prog(3,1)+
      '<div class="f"><label>I am thinking about</label>'+seg('goal',['Selling','Refinancing','Curious'])+'</div>'+
      '<div class="f"><label>Timeline</label>'+pills('timeline',['ASAP','1–3 months','3–6 months','6+ months'])+'</div>'+
      '<div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else h='<div class="eyebrow">Home Valuation</div><h2>Where should we send it?</h2>'+prog(3,2)+contactFields()+'<div class="err" hidden></div><div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-submit>Get My Home Value</button></div>';
  } else if(k==='consult'){
    if(s===0)h='<div class="eyebrow">Consultation</div><h2>Book a consultation</h2><p class="sub">Meet with David and Michael to talk through your plans.</p>'+prog(3,0)+
      '<div class="f"><label>I am interested in</label>'+seg('intent',['Buying','Selling','Both'])+'</div>'+
      '<div class="f"><label>Areas of interest</label><input name="areas" placeholder="e.g. Torrance, Redondo Beach" value="'+esc(state.vals.areas||'')+'"></div>'+
      '<div class="macts"><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else if(s===1)h='<div class="eyebrow">Consultation</div><h2>Pick a time</h2>'+prog(3,1)+dateFields()+'<div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else h='<div class="eyebrow">Consultation</div><h2>Your details</h2>'+prog(3,2)+contactFields()+'<div class="f"><label>Anything we should know?</label><textarea name="notes" placeholder="Optional">'+esc(state.vals.notes||'')+'</textarea></div><div class="err" hidden></div><div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-submit>Request Consultation</button></div>';
  } else if(k==='seller'){
    if(s===0)h='<div class="eyebrow">Seller Representation</div><h2>Book a listing consultation</h2><p class="sub">Have David and Michael represent the sale of your home.</p>'+prog(3,0)+
      '<div class="f"><label>Property address</label><input name="address" placeholder="Street address, city" value="'+esc(state.vals.address||'')+'"></div>'+
      '<div class="row2"><div class="f"><label>Bedrooms</label><select name="beds">'+['','1','2','3','4','5','6+'].map(function(o){return '<option value="'+o+'"'+(state.vals.beds===o?' selected':'')+'>'+(o||'Select')+'</option>'}).join('')+'</select></div><div class="f"><label>Bathrooms</label><select name="baths">'+['','1','1.5','2','2.5','3','3.5','4+'].map(function(o){return '<option value="'+o+'"'+(state.vals.baths===o?' selected':'')+'>'+(o||'Select')+'</option>'}).join('')+'</select></div></div>'+
      '<div class="macts"><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else if(s===1)h='<div class="eyebrow">Seller Representation</div><h2>Your goals &amp; timeline</h2>'+prog(3,1)+
      '<div class="f"><label>Selling timeline</label>'+pills('timeline',['ASAP','1–3 months','3–6 months','6+ months'])+'</div>'+
      '<div class="f"><label>Your goal</label>'+pills('goal',['Move up','Downsize','Relocate','Investment','Estate sale'])+'</div>'+
      dateFields()+'<div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else h='<div class="eyebrow">Seller Representation</div><h2>Your details</h2>'+prog(3,2)+contactFields()+'<div class="err" hidden></div><div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-submit>Request Listing Consultation</button></div>';
  } else if(k==='tour'){
    if(s===0)h='<div class="eyebrow">Private Tour</div><h2>'+(p&&p.kind==='sold'?'Ask about similar homes':'Schedule a private tour')+'</h2>'+ctxHTML(p)+prog(2,0)+
      (p&&p.kind!=='sold'?dateFields():'<div class="f"><label>What are you looking for?</label><textarea name="notes" placeholder="e.g. 3 bedrooms in Torrance, budget, timing">'+esc(state.vals.notes||'')+'</textarea></div>')+
      '<div class="macts"><button class="btn btn-p" type="button" data-next>Continue</button></div>';
    else h='<div class="eyebrow">Private Tour</div><h2>Your details</h2>'+ctxHTML(p)+prog(2,1)+contactFields()+'<div class="err" hidden></div><div class="macts"><button class="btn btn-s" type="button" data-back>Back</button><button class="btn btn-p" type="button" data-submit>Send Request</button></div>';
  } else if(k==='question'){
    h='<div class="eyebrow">Ask the Team</div><h2>Ask about this home</h2>'+ctxHTML(p)+
      '<div class="f"><label>Your question</label><textarea name="notes" placeholder="What would you like to know?">'+esc(state.vals.notes||'')+'</textarea></div>'+contactFields()+'<div class="err" hidden></div><div class="macts"><button class="btn btn-p" type="button" data-submit>Send Question</button></div>';
  }
  var m=openShellKeep(h);
  wireForm(m);
}
function dateFields(){
  var d=state.vals.date||'';
  var today=new Date();today.setDate(today.getDate()+1);var min=today.toISOString().slice(0,10);
  return '<div class="f"><label>Preferred date</label><input name="date" type="date" min="'+min+'" value="'+esc(d)+'"></div><div class="f"><label>Preferred time</label>'+pills('time',['Morning','Afternoon','Evening'])+'</div>';
}
var keepModal=null;
function openShellKeep(inner){
  if(keepModal&&modal===keepModal){var sh=modal.querySelector('.sheet');sh.innerHTML='<button type="button" class="x" data-close aria-label="Close">×</button>'+inner;sh.scrollTop=0;return modal}
  var m=openShell(inner);keepModal=m;return m;
}
function capture(m){
  $$('input,select,textarea',m).forEach(function(i){if(i.name)state.vals[i.name]=i.value});
  var v=state.vals, p=state.propId?VT.getProp(state.propId):null;
  if(partial){
    partial.name=v.name||partial.name;partial.email=v.email||partial.email;partial.phone=v.phone||partial.phone;
    partial.property=p?pTitle(p):(v.address?('Home at '+v.address):'');
    var d=[];['beds','baths'].forEach(function(kk){if(v[kk])d.push(v[kk]+(kk==='beds'?' bd':' ba'))});
    ['condition','goal','timeline','intent','time','date','areas'].forEach(function(kk){if(v[kk])d.push(v[kk])});
    if(v.notes)d.push(v.notes);
    partial.detail=d.join(' · ');
    partial.step='Stopped at step '+(state.step+1);
  }
}
function wireForm(m){
  m.addEventListener('input',function(){capture(m)});
  $$('[data-pills],[data-seg]',m).forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var name=g.getAttribute('data-pills')||g.getAttribute('data-seg');state.vals[name]=b.getAttribute('data-v');$$('button',g).forEach(function(x){x.classList.toggle('on',x===b)});capture(m)})});
  var nx=$('[data-next]',m);if(nx)nx.addEventListener('click',function(){capture(m);state.step++;renderForm()});
  var bk=$('[data-back]',m);if(bk)bk.addEventListener('click',function(){capture(m);state.step--;renderForm()});
  var sb=$('[data-submit]',m);if(sb)sb.addEventListener('click',function(){capture(m);submitForm(m)});
  var first=$('input:not([type=date])',m);if(first&&window.innerWidth>760)setTimeout(function(){try{first.focus({preventScroll:true})}catch(e){}},60);
}
function submitForm(m){
  var v=state.vals, err=$('.err',m);
  var name=(v.name||'').trim(), phone=(v.phone||'').trim(), email=(v.email||'').trim();
  var problem='';
  if(!name)problem='Please enter your name.';
  else if(phone.replace(/\D/g,'').length<7&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))problem='Please enter a phone number or email so we can reach you.';
  if(problem){err.textContent=problem;err.hidden=false;return}
  var p=state.propId?VT.getProp(state.propId):null;
  var detail=(partial&&partial.detail)||'';
  if(v.notes&&detail.indexOf(v.notes)<0)detail+=(detail?' · ':'')+v.notes;
  VT.addLead({type:state.kind,name:name,phone:phone,email:email,property:p?pTitle(p):(v.address||''),propertyId:state.propId||'',detail:detail});
  if(partial)VT.removePartial(partial.id);
  submitted=true;
  var msg={valuation:'David or Michael will prepare your personalized home valuation and reach out shortly.',consult:'Your consultation request is in. David or Michael will confirm your time shortly.',seller:'Your listing consultation request is in. The Veerman Team will reach out to plan your sale.',tour:'Your request is in. The Veerman Team will contact you to confirm.',question:'Your question was sent to The Veerman Team. They will get back to you shortly.'}[state.kind];
  var sh=m.querySelector('.sheet');
  sh.innerHTML='<button type="button" class="x" data-close aria-label="Close">×</button><div class="done" role="status"><div class="ck">✓</div><h3>Thank you, '+esc(name.split(' ')[0])+'!</h3><p>'+msg+'</p><div class="macts"><a class="btn btn-s" href="tel:'+BIZ.david.tel+'">Call David</a><button class="btn btn-p" type="button" data-close>Done</button></div></div>';
}

/* ---------- property detail page ---------- */
var pd=$('#pd');
function fmtSpec(v,l){return v?'<div><b>'+esc(v)+'</b><span>'+l+'</span></div>':''}
function renderDetail(){
  if(!pd)return;
  var id=new URLSearchParams(location.search).get('p');
  var p=VT.getProp(id)||VT.allProps()[0];
  document.title=pTitle(p)+' · The Veerman Team';
  VT.track('property_view',{propertyId:p.id});
  var idx=0;
  var specs=fmtSpec(p.beds,'Beds')+fmtSpec(p.baths,'Baths')+fmtSpec(p.sqft,'Sq Ft')+fmtSpec(p.lot,'Lot')+fmtSpec(p.year,'Year Built')+fmtSpec(p.type==='Townhouse'?'Townhome':'Single Family','Type');
  var rooms='';
  if(p.rooms&&p.rooms.length){
    rooms='<section><h2>Room by room</h2><div class="rooms">'+p.rooms.map(function(r){
      var li=p.labels.findIndex(function(l){return l.toLowerCase().indexOf(r[0].toLowerCase().split(' ')[0])>=0});
      if(li<0)li=0;
      return '<div class="room"><img src="'+esc(p.photos[li])+'" alt="'+esc(r[0])+'" data-lb="'+li+'"><div><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div></div>'}).join('')+'</div></section>';
  }
  var soldNote=p.kind==='sold'?'<p class="note-line">Sold listing. Additional listing photos are no longer displayed by the MLS after closing.</p>':'';
  var tourLabel=p.kind==='sold'?'Ask About Similar Homes':'Schedule a Private Tour';
  var priceBlock=p.kind==='sample'?'<div class="price-lg" style="font-size:1.3rem">Contact for details</div>':'<div class="price-lg"><small>'+esc(p.priceLabel)+'</small>'+esc(p.price)+'</div>';
  var facts=[];
  if(p.mls)facts.push('MLS# '+esc(p.mls));if(p.closed)facts.push('Closed '+esc(p.closed));if(p.dom&&p.kind==='active')facts.push(esc(p.dom)+' days on market');
  pd.innerHTML='<div class="pd-top"><div class="wrap"><a class="back" href="'+SITE_ROOT+'#properties">‹ All Properties</a><div class="r"><a class="btn btn-s btn-sm pd-call" href="tel:'+BIZ.david.tel+'">Call</a><button class="btn btn-p btn-sm" type="button" data-inq="tour" data-prop="'+esc(p.id)+'">'+tourLabel+'</button></div></div></div>'+
  '<div class="wrap" style="padding-top:18px">'+
   '<div class="gal" id="gal"><img id="galImg" src="'+esc(p.photos[0])+'" alt="'+esc(pTitle(p))+'"><span class="pill '+p.kind+'">'+esc(p.tag)+'</span>'+
    (p.photos.length>1?'<button class="nav-b prev" type="button" aria-label="Previous photo">‹</button><button class="nav-b next" type="button" aria-label="Next photo">›</button>':'')+
    '<span class="lbl" id="galLbl">'+esc(p.labels[0]||'')+'</span><span class="cnt" id="galCnt">1 / '+p.photos.length+'</span></div>'+
   (p.photos.length>1?'<div class="thumbs" id="thumbs">'+p.photos.map(function(u,i){return '<button type="button" data-i="'+i+'" class="'+(i===0?'on':'')+'" aria-label="Photo '+(i+1)+'"><img src="'+esc(u)+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')+
   '<div class="pd-body"><div>'+
    '<div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-end;flex-wrap:wrap"><div><h1>'+esc(p.address)+'</h1><p class="lead">'+esc(p.city)+'</p></div>'+priceBlock+'</div>'+
    '<div class="specbar">'+specs+'</div>'+
    '<section><h2>About this home</h2><p class="desc">'+esc(p.desc)+'</p>'+(facts.length?'<p class="note-line">'+facts.join(' · ')+'</p>':'')+soldNote+'</section>'+
    (p.highlights&&p.highlights.length?'<section><h2>Highlights</h2><ul class="hl">'+p.highlights.map(function(h){return '<li>'+esc(h)+'</li>'}).join('')+'</ul></section>':'')+
    rooms+
    '<section><h2>Neighborhood</h2><p class="desc"><b>'+esc(p.area)+'</b> — '+esc(p.hood)+'</p></section>'+
    (p.agents?'<p class="agent-line">'+esc(p.agents)+'. Listing data courtesy of CRMLS.</p>':'<p class="agent-line">Sample Listing Preview — an illustrative presentation example, not a property offered for sale.</p>')+
   '</div>'+
   '<aside class="side-card"><div class="team-mini"><img src="'+ROOT+'img/team.jpg" alt="David and Michael Veerman"><div><b>The Veerman Team</b><br><small style="color:#515154">David &amp; Michael Veerman · Estate Properties</small></div></div>'+
    '<h3>'+(p.kind==='sold'?'Interested in similar homes?':'Interested in this home?')+'</h3><p>Reach David or Michael directly.</p>'+
    '<button class="btn btn-p" type="button" data-inq="tour" data-prop="'+esc(p.id)+'">'+tourLabel+'</button>'+
    '<button class="btn btn-t" type="button" data-inq="question" data-prop="'+esc(p.id)+'">Ask the Team About This Home</button>'+
    '<div class="two"><a class="btn btn-s" href="tel:'+BIZ.david.tel+'">Call</a><a class="btn btn-s" href="sms:'+BIZ.david.tel+'?&body='+encodeURIComponent('Hi, I am interested in '+pTitle(p))+'" data-track="text">Text</a><a class="btn btn-s" href="mailto:'+BIZ.email+'?subject='+encodeURIComponent('Inquiry: '+pTitle(p))+'" data-track="email">Email</a></div>'+
    (p.kind!=='sold'?'<button class="btn btn-s" type="button" data-open="seller" style="margin-top:6px">Selling? Have Us Represent You</button>':'')+
   '</aside></div>'+
   '<footer class="ftr" style="margin:0 calc(50% - 50vw);padding-left:0"><div class="wrap"><div class="compliance" style="margin-top:0;border-top:0"><div>The Veerman Team · David James Veerman DRE #01230220 · Michael Veerman DRE #02066083 · Estate Properties, 1401 Highland Ave., Manhattan Beach, CA 90266 · 310-937-5700</div></div><div class="ftr-bottom"><span>© 2026 The Veerman Team · Estate Properties</span><span class="tc-credit"><span class="tc-mark" aria-hidden="true"></span>Website by TOP Consulting</span></div></div></footer>'+
  '</div>'+
  '<div class="pd-mobilebar"><a class="btn btn-s" href="tel:'+BIZ.david.tel+'">Call</a><a class="btn btn-s" href="sms:'+BIZ.david.tel+'?&body='+encodeURIComponent('Hi, I am interested in '+pTitle(p))+'" data-track="text">Text</a><button class="btn btn-p" type="button" data-inq="tour" data-prop="'+esc(p.id)+'">'+(p.kind==='sold'?'Ask Similar':'Schedule Tour')+'</button></div>';
  if(window.TCWire)window.TCWire();

  function show(i){
    idx=(i+p.photos.length)%p.photos.length;
    $('#galImg').src=p.photos[idx];$('#galCnt').textContent=(idx+1)+' / '+p.photos.length;$('#galLbl').textContent=p.labels[idx]||'';
    $$('#thumbs button').forEach(function(b,k){b.classList.toggle('on',k===idx)});
    var tb=$('#thumbs button.on');if(tb&&tb.scrollIntoView)tb.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
    var lbi=$('#lbImg');if(lbi){lbi.src=p.photos[idx];$('#lbCnt').textContent=(idx+1)+' / '+p.photos.length;$$('#lb .thumbs button').forEach(function(b,k){b.classList.toggle('on',k===idx)})}
  }
  pd.addEventListener('click',function(e){
    if(e.target.closest('.gal .prev')||e.target.closest('.lb .prev')){show(idx-1);return}
    if(e.target.closest('.gal .next')||e.target.closest('.lb .next')){show(idx+1);return}
    var t=e.target.closest('.thumbs button');if(t){show(+t.getAttribute('data-i'));return}
    var r=e.target.closest('[data-lb]');if(r){show(+r.getAttribute('data-lb'));openLb();return}
    if(e.target.closest('#galImg')){openLb();return}
    var tr=e.target.closest('[data-track]');if(tr)VT.track('contact_click',{propertyId:p.id,via:tr.getAttribute('data-track')});
  });
  var sx=null;
  pd.addEventListener('touchstart',function(e){if(e.target.closest('.gal,#lb .stage'))sx=e.touches[0].clientX},{passive:true});
  pd.addEventListener('touchend',function(e){if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40&&p.photos.length>1)show(idx+(dx<0?1:-1))},{passive:true});
  document.addEventListener('keydown',function(e){if(p.photos.length<2)return;if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
  function openLb(){
    if($('.lb'))return;
    var lb=document.createElement('div');lb.className='lb';lb.id='lb';
    lb.innerHTML='<div class="lb-top"><b>'+esc(pTitle(p))+'</b><span id="lbCnt">'+(idx+1)+' / '+p.photos.length+'</span><button type="button" class="x" style="position:static" data-lbclose aria-label="Close">×</button></div>'+
     '<div class="stage"><img id="lbImg" src="'+esc(p.photos[idx])+'" alt="">'+(p.photos.length>1?'<button class="nav-b prev" type="button" aria-label="Previous photo">‹</button><button class="nav-b next" type="button" aria-label="Next photo">›</button>':'')+'</div>'+
     (p.photos.length>1?'<div class="thumbs">'+p.photos.map(function(u,i){return '<button type="button" data-i="'+i+'" class="'+(i===idx?'on':'')+'"><img src="'+esc(u)+'" alt=""></button>'}).join('')+'</div>':'');
    pd.appendChild(lb);document.body.classList.add('modal-open');
    lb.addEventListener('click',function(e){if(e.target.closest('[data-lbclose]'))closeLb()});
  }
  window.__vtShow=show;
}
function closeLb(){var lb=$('.lb');if(lb)lb.remove();document.body.classList.remove('modal-open')}
window.closeLb=closeLb;
if(PAGE==='property')renderDetail();
})();
