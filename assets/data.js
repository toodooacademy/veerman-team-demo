/* The Veerman Team — shared data + lead/analytics store (browser localStorage). */
(function(){
'use strict';
var ROOT=(document.currentScript&&document.currentScript.getAttribute('data-root'))||'';
var BIZ={
  name:'The Veerman Team',
  brokerage:'Estate Properties',
  brokerageLicense:'01879720',
  office:'1401 Highland Ave., Manhattan Beach, CA 90266',
  teamPhone:'310-937-5700', teamPhoneTel:'+13109375700',
  email:'TheVeermanTeam@eplahomes.com',
  david:{name:'David James Veerman',short:'David Veerman',title:'Sales Associate · Father',cell:'(310) 344-5958',tel:'+13103445958',email:'djveerman@eplahomes.com',license:'01230220'},
  michael:{name:'Michael Veerman',short:'Michael Veerman',title:'Sales Associate · Son',cell:'(310) 462-5340',tel:'+13104625340',license:'02066083'}
};
var Y='img/properties/', S='img/samples/';
function yuk(){var a=[];for(var i=1;i<=12;i++)a.push(Y+'yukon-'+String(i).padStart(2,'0')+'.jpg');return a}
function smp(p){return ['ext','liv','kit','bed','bath','yard'].map(function(r){return S+p+'_'+r+'.jpg'})}
var PROPS=[
 {id:'17520-yukon',kind:'active',status:'Active',tag:'Active Listing',address:'17520 Yukon',city:'Torrance, CA 90504',area:'North Torrance',
  price:'$849,000',priceLabel:'List Price',beds:3,baths:'2',sqft:'1,504',lot:'6,016 sq ft',year:'1950',type:'Single Family Residence',mls:'SB26243572',dom:'21',
  photos:yuk(),labels:['Front exterior','Bedroom','Bedroom','Bathroom','Laundry area','Bathroom','Covered patio','Living area','Kitchen','Enclosed patio room','Living area','Back exterior'],
  desc:'Great bones, great location, and ready for your personal touch! This 3-bedroom, 2-bath North Torrance home has been owned by the same family since 1988. It offers 1,504 sq ft of living space on a generous 6,016 sq ft lot. The home has been well lived in and needs mostly cosmetic updates: new flooring, fresh interior paint, stucco repair, termite work, and odor remediation. That makes it an excellent chance to build instant equity without a full rebuild. The large 53\' x 113\' lot gives you room to expand or explore a possible ADU (buyer to verify with the City of Torrance). It\u2019s in the highly regarded Torrance Unified School District, near Yukon Elementary, with easy access to Artesia Blvd, the 405 freeway, shopping, dining, and the South Bay beaches. It works for investors, contractors, or anyone ready to put in some sweat equity. Property is being sold in as-is condition. Bring your vision!',
  highlights:['Owned by the same family since 1988','6,016 sq ft lot (53\' x 113\')','Room to expand or explore a possible ADU','Torrance Unified School District, near Yukon Elementary','Near Artesia Blvd, the 405 freeway & South Bay beaches','Sold as-is'],
  rooms:[['Living areas','Open living spaces with hardwood-style flooring and sliding doors to the patio.'],['Kitchen','Classic kitchen with ample cabinet storage and a window over the sink.'],['Bedrooms','Three bedrooms, including a bright bedroom with wood-look flooring.'],['Bathrooms','Two full bathrooms, one with a tub/shower combination.'],['Outdoor','Covered patio, enclosed patio room, and a large backyard with room to grow.']],
  hood:'North Torrance is a quiet residential pocket known for its well-kept single-family streets, convenient access to Artesia Boulevard and the 405 freeway, and highly regarded Torrance schools.',
  agents:'Listed by David J. Veerman (DRE #01230220) & Michael Veerman (DRE #02066083) · Estate Properties'},
 {id:'3826-177th',kind:'sold',status:'Sold',tag:'Sold · Dec 2026',address:'3826 177th Street',city:'Torrance, CA 90504',area:'North Torrance',
  price:'$890,000',priceLabel:'Sold Price',beds:3,baths:'2',sqft:'1,672',lot:'5,843 sq ft',year:'1967',type:'Single Family Residence',mls:'SB26225695',closed:'December 10, 2026',
  photos:[Y+'sold-177th.jpg'],labels:['Front exterior'],
  desc:'Welcome to 3826 W. 177th Street, a wonderful opportunity to own a spacious 3-bedroom, 2-bathroom home in the desirable North Torrance neighborhood. Offering approximately 1,671 square feet of living space per the assessor, this home sits on a generous 5,843-square-foot lot and features a 2-car garage. The property offers a comfortable floor plan with plenty of potential to make it your own. While some updating may be desired, the home appears to be in good overall condition, providing an excellent opportunity for buyers looking to add their personal touches and create a space that reflects their style. Conveniently located near shopping, dining, parks, schools, and major transportation routes, this home offers the convenience of South Bay living.',
  highlights:['Listed at $899,000 · Sold for $890,000','5,843 sq ft lot','2-car attached garage','Family room, living room & laundry room','North Torrance neighborhood'],
  rooms:[],hood:'North Torrance offers quiet streets close to shopping, dining, parks, schools, and major transportation routes.',
  agents:'Listed by David J. Veerman (DRE #01230220) & Michael Veerman (DRE #02066083) · Estate Properties'},
 {id:'17040-taylor',kind:'sold',status:'Sold',tag:'Sold · Aug 2026',address:'17040 Taylor Court',city:'Torrance, CA 90504',area:'North Torrance',
  price:'$1,155,000',priceLabel:'Sold Price',beds:5,baths:'3',sqft:'2,486',lot:'6,348 sq ft',year:'1965',type:'Single Family Residence',mls:'SB26153302',closed:'August 20, 2026',
  photos:[Y+'sold-taylor.jpg'],labels:['Front exterior'],
  desc:'Don\'t miss this incredible opportunity to own a spacious 5-bedroom, 3-bath home with approximately 2,500 square feet of living space, located in one of North Torrance\'s most desirable neighborhoods. Conveniently situated near three major freeways, without being too close. You\'ll enjoy a quiet neighborhood, award-winning Torrance schools, and easy access to shopping, restaurants, parks, and the beach. Offered for the first time since 1977, this home has been lovingly maintained and appears to be in good condition, although it is largely original. The newer dual-pane windows have already been replaced, and the home offers tremendous potential for updating and customization.',
  highlights:['Listed at $1,100,000 · Sold for $1,155,000','5 bedrooms, 3 baths','Offered for the first time since 1977','Newer dual-pane windows','Award-winning Torrance schools'],
  rooms:[],hood:'North Torrance is known for quiet streets, award-winning Torrance schools, and easy access to shopping, restaurants, parks, and the beach.',
  agents:'Listed by David J. Veerman (DRE #01230220) & Michael Veerman (DRE #02066083) · Estate Properties'},
 {id:'1949-252nd',kind:'sold',status:'Sold',tag:'Sold · Jun 2026',address:'1949 252nd',city:'Lomita, CA 90717',area:'Lomita',
  price:'$1,190,000',priceLabel:'Sold Price',beds:3,baths:'2',sqft:'2,221',lot:'13,165 sq ft',year:'1927',type:'Single Family Residence',mls:'SB26107489',closed:'June 25, 2026',
  photos:[Y+'sold-lomita.jpg'],labels:['Front exterior'],
  desc:'3 bedroom, 2 bath storybook cottage situated on an oversized double lot of more than 13,000 square feet per the accessor. Tucked behind lush gardens and winding paths, this enchanting home feels like something lifted straight from the pages of a fairytale. With steep gables, charming architectural details, and magical curb appeal, the property welcomes you into a peaceful, timeless setting full of warmth and character. A rare blend of whimsy and comfort, this one-of-a-kind home captures the romance of an English countryside cottage while offering the functionality of everyday living. Mature trees, blooming gardens, serene outdoor spaces, and a 2-car garage complete this private and unforgettable retreat.',
  highlights:['Listed at $1,150,000 · Sold for $1,190,000','Oversized double lot of more than 13,000 sq ft','1927 storybook cottage','Mature trees & blooming gardens','2-car garage'],
  rooms:[],hood:'Lomita is a friendly South Bay community between Torrance and the Palos Verdes Peninsula, close to beaches and local shops.',
  agents:'Listed by David J. Veerman (DRE #01230220) & Michael Veerman (DRE #02066083) · Estate Properties'},
 {id:'2000-san-ysidro',kind:'sold',status:'Sold',tag:'Sold · May 2026',address:'2000 San Ysidro',city:'Beverly Hills, CA 90210',area:'Beverly Hills Post Office',
  price:'$2,467,500',priceLabel:'Sold Price',beds:3,baths:'2.5',sqft:'2,222',lot:'14,046 sq ft',year:'1957',type:'Single Family Residence',mls:'SB26006328',closed:'May 19, 2026',
  photos:[Y+'sold-sanysidro.jpg'],labels:['Front exterior'],
  desc:'Nestled in a quiet pocket of the Beverly Hills Post Office area, this inviting 3 bedroom, 2.5 bath home offers multiple living spaces designed for both everyday comfort and effortless entertaining. The spacious kitchen features an eat in dining area along with a separate enclosed dining room, ideal for intimate meals or flexible use as a home office or den. The primary suite is privately positioned apart from the secondary bedrooms, creating a thoughtful layout for separation and retreat. French doors from the living room and kitchen open to a private backyard and patio, offering a serene setting that feels removed from the city yet remains just minutes from Beverly Hills. Additional features include a dedicated laundry area, a generous two car garage, and a half moon driveway with ample guest parking.',
  highlights:['Listed at $2,499,000 · Sold for $2,467,500','14,046 sq ft lot','Primary suite privately positioned','French doors to private backyard & patio','Two-car garage & half-moon driveway'],
  rooms:[],hood:'The Beverly Hills Post Office area is a quiet residential pocket just minutes from Beverly Hills.',
  agents:'Listed by David J. Veerman (DRE #01230220) & Michael Veerman (DRE #02066083) · Estate Properties'},
 {id:'1836-rockefeller',kind:'sold',status:'Sold',tag:'Sold · Buyer Represented',address:'1836 Rockefeller Lane',city:'Redondo Beach, CA 90278',area:'Redondo Beach',
  price:'$1,685,000',priceLabel:'Sold Price',beds:4,baths:'3',sqft:'2,130',lot:'4,967 sq ft',year:'2006',type:'Townhouse',mls:'SB26035560',closed:'May 20, 2026',
  photos:[Y+'sold-rockefeller.jpg'],labels:['Front exterior'],
  desc:'Corner placement changes everything. This luxury modern townhome in the heart of Redondo Beach, just steps from Andrews Park, offers what most attached homes cannot: open exposure on two sides, added windows, and a noticeable sense of distance from neighbors. The result is better natural light, cleaner sightlines, and a layout that feels less compressed and more like a traditional single-family residence, with no HOA dues. The bright open concept main level showcases a gourmet kitchen with stainless steel appliances, large island, and deep walk-in pantry. The kitchen flows seamlessly into the dining area and living room with a gas fireplace, extending to a spacious deck.',
  highlights:['Buyer represented by David J. Veerman','Corner townhome, steps from Andrews Park','No HOA dues','Gourmet kitchen with large island','Redondo Unified School District'],
  rooms:[],hood:'Redondo Beach offers a coastal lifestyle near South Bay beaches, parks, and dining along the Artesia corridor.',
  agents:'Buyer represented by David J. Veerman (DRE #01230220) · Estate Properties'},
 {id:'sample-coastal-modern',kind:'sample',status:'Sample',tag:'Sample Listing Preview',address:'Modern Coastal Residence',city:'Redondo Beach area',area:'Redondo Beach',
  price:'',priceLabel:'',beds:4,baths:'3',sqft:'',lot:'',year:'',type:'Single Family Residence',mls:'',
  photos:smp('sa'),labels:['Front exterior','Living room','Kitchen','Primary bedroom','Primary bathroom','Backyard patio'],
  desc:'A bright, modern coastal-style home with an open living room, a large kitchen island, a calm primary suite, a spa-like bathroom, and a private backyard patio with lounge seating.',
  highlights:['Open-plan living room','Kitchen with large island','Primary suite','Spa-style primary bathroom','Private backyard patio'],
  rooms:[['Living room','Bright, open living room with light oak floors and large windows.'],['Kitchen','Modern kitchen with a waterfall island, pendant lighting, and light oak cabinetry.'],['Primary bedroom','Calm primary bedroom with large windows and soft daylight.'],['Primary bathroom','Spa-like bathroom with a freestanding tub, glass shower, and double vanity.'],['Backyard','Sunny patio with lounge seating and a fire pit.']],
  hood:'Redondo Beach and the surrounding South Bay offer beaches, parks, and a relaxed coastal lifestyle.',agents:''},
 {id:'sample-spanish-ranch',kind:'sample',status:'Sample',tag:'Sample Listing Preview',address:'Spanish Ranch Residence',city:'Torrance area',area:'Torrance',
  price:'',priceLabel:'',beds:3,baths:'2',sqft:'',lot:'',year:'',type:'Single Family Residence',mls:'',
  photos:smp('sb'),labels:['Front exterior','Living room','Kitchen','Primary bedroom','Bathroom','Courtyard'],
  desc:'A charming Spanish-style ranch with a terracotta tile roof, arched details, a warm living room with exposed beams, and a private courtyard with a fountain.',
  highlights:['Terracotta tile roof & arched entry','Living room with exposed beams','Arched windows','Private courtyard with fountain'],
  rooms:[['Living room','Warm living room with exposed wood beams, arched openings, and a fireplace.'],['Kitchen','Spanish-style kitchen with cream cabinetry and terracotta floor tile.'],['Primary bedroom','Cozy primary bedroom with an arched window.'],['Bathroom','Bathroom with patterned cement tile and a clawfoot tub.'],['Courtyard','Private courtyard with a fountain, bougainvillea, and outdoor dining.']],
  hood:'Torrance is one of the South Bay\'s largest communities, known for its neighborhoods, parks, and highly regarded schools.',agents:''},
 {id:'sample-peninsula-estate',kind:'sample',status:'Sample',tag:'Sample Listing Preview',address:'Peninsula Estate Residence',city:'Palos Verdes area',area:'Palos Verdes Peninsula',
  price:'',priceLabel:'',beds:5,baths:'4',sqft:'',lot:'',year:'',type:'Single Family Residence',mls:'',
  photos:smp('sc'),labels:['Front exterior','Living room','Kitchen','Primary bedroom','Primary bathroom','Pool & backyard'],
  desc:'An elegant estate-style home with a formal living room, a chef\'s kitchen with a marble island, a vaulted primary suite, and a backyard pool overlooking the hillside.',
  highlights:['Elegant estate exterior','Formal living room with fireplace','Chef\'s kitchen with marble island','Vaulted primary suite','Backyard pool'],
  rooms:[['Living room','Elegant living room with high ceilings, tall windows, and a fireplace.'],['Kitchen','Chef\'s kitchen with a large marble island and breakfast area.'],['Primary bedroom','Primary bedroom with a vaulted ceiling and soft neutral tones.'],['Primary bathroom','Marble double vanity and a freestanding soaking tub.'],['Backyard','Pool, stone patio, and landscaped garden with a hillside view.']],
  hood:'The Palos Verdes Peninsula is known for hillside views, open space, and elegant homes.',agents:''}
];
PROPS.forEach(function(p){p.photos=p.photos.map(function(u){return ROOT+u})});

var AREAS=[['Torrance',51],['Redondo Beach',8],['Gardena',8],['Temecula',3],['Hawthorne',3],['Lomita',2],['Lakewood',2],['Inglewood',2],['San Pedro',2],['Rancho Palos Verdes',2],['Palos Verdes Estates',1],['Rolling Hills Estates',1],['Long Beach',1],['Beverly Hills',1],['Culver City',1],['Manhattan Beach',0]];

/* ---------- storage ---------- */
var K={leads:'vt_leads_v1',partials:'vt_partials_v1',events:'vt_events_v1',props:'vt_props_v1',auth:'vt_admin_auth'};
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function daysAgo(n,h){var d=new Date();d.setDate(d.getDate()-n);if(h!=null)d.setHours(h,Math.floor(Math.random()*50),0,0);return d.getTime()}

function seed(){
  if(!rd(K.leads,null)){
    wr(K.leads,[   
     {id:'s1',type:'tour',name:'Sample · Rachel M.',phone:'(310) 555-0142',email:'rachel.m@example.com',property:'17520 Yukon, Torrance',propertyId:'17520-yukon',detail:'Preferred: Saturday morning · Financing: Pre-approved',status:'new',t:daysAgo(0,10),seed:true},
     {id:'s2',type:'question',name:'Sample · James T.',phone:'(424) 555-0188',email:'james.t@example.com',property:'17520 Yukon, Torrance',propertyId:'17520-yukon',detail:'Is the lot big enough for an ADU?',status:'new',t:daysAgo(1,15),seed:true},
     {id:'s3',type:'valuation',name:'Sample · Linda K.',phone:'(310) 555-0119',email:'linda.k@example.com',property:'Home in North Torrance',detail:'3 bd · 2 ba · Good condition · Timeline: 3–6 months',status:'contacted',t:daysAgo(2,11),seed:true},
     {id:'s4',type:'seller',name:'Sample · Robert & Amy S.',phone:'(310) 555-0173',email:'robert.s@example.com',property:'Home in Redondo Beach',detail:'Listing consultation · 4 bd · 3 ba · Goal: Sell in spring · Timeline: 3 months',status:'new',t:daysAgo(3,9),seed:true},
     {id:'s5',type:'consult',name:'Sample · Daniel P.',phone:'(562) 555-0134',email:'daniel.p@example.com',property:'',detail:'Buying · First-time buyer · Torrance / Lomita',status:'contacted',t:daysAgo(5,13),seed:true},
     {id:'s6',type:'tour',name:'Sample · Michelle C.',phone:'(310) 555-0166',email:'michelle.c@example.com',property:'Modern Coastal Residence (Sample Listing Preview)',propertyId:'sample-coastal-modern',detail:'Preferred: Sunday afternoon',status:'contacted',t:daysAgo(6,16),seed:true},
     {id:'s7',type:'seller',name:'Sample · Grace L.',phone:'(424) 555-0155',email:'grace.l@example.com',property:'Home in Torrance',detail:'Listing consultation · 3 bd · 2 ba · Goal: Downsize',status:'closed',t:daysAgo(9,10),seed:true}
    ]);
  }
  if(!rd(K.partials,null)){
    wr(K.partials,[
     {id:'p1',type:'valuation',name:'Sample · Kevin H.',email:'kevin.h@example.com',phone:'',property:'Home in Torrance',detail:'4 bd · 3 ba · Updated',step:'Stopped at contact details',status:'open',t:daysAgo(0,14),seed:true},
     {id:'p2',type:'tour',name:'',email:'',phone:'(310) 555-0190',property:'17520 Yukon, Torrance',propertyId:'17520-yukon',detail:'Picked Saturday',step:'Stopped before contact details',status:'open',t:daysAgo(1,18),seed:true},
     {id:'p3',type:'seller',name:'Sample · Susan B.',email:'susan.b@example.com',phone:'',property:'Home in Lomita',detail:'Listing consultation · 3 bd',step:'Stopped at goals & timeline',status:'open',t:daysAgo(2,20),seed:true},
     {id:'p4',type:'consult',name:'',email:'nina.w@example.com',phone:'',property:'',detail:'Selling & buying',step:'Stopped at date & time',status:'open',t:daysAgo(4,12),seed:true}
    ]);
  }
}

/* analytics baseline (last 14 days) */
function baseline(){
  var v=[38,44,41,57,63,72,49,46,52,58,66,81,74,69], pv=[22,27,25,39,44,51,31,29,35,40,47,60,55,48];
  return {visits:v,views:pv,base30:{visitors:1184,views:846,tours:19,sellers:11},sources:[['Google Search',46],['Instagram / Facebook',21],['Direct',15],['Zillow / Realtor.com',11],['Referral',7]],
   propViews:{'17520-yukon':312,'3826-177th':96,'17040-taylor':88,'1949-252nd':121,'2000-san-ysidro':74,'1836-rockefeller':63,'sample-coastal-modern':58,'sample-spanish-ranch':41,'sample-peninsula-estate':47}};
}
function track(ev,data){
  var a=rd(K.events,[]);a.push(Object.assign({ev:ev,t:Date.now(),path:location.pathname},data||{}));
  if(a.length>2000)a=a.slice(-2000);wr(K.events,a);
}
function addLead(lead){var a=rd(K.leads,[]);lead.id=uid();lead.t=Date.now();lead.status='new';a.unshift(lead);wr(K.leads,a);track('lead',{type:lead.type});return lead}
function savePartial(p){
  var a=rd(K.partials,[]);var i=a.findIndex(function(x){return x.id===p.id});
  p.t=Date.now();p.status=p.status||'open';
  if(i>=0)a[i]=p;else a.unshift(p);wr(K.partials,a);
}
function removePartial(id){wr(K.partials,rd(K.partials,[]).filter(function(x){return x.id!==id}))}
function propOverrides(){return rd(K.props,{})}
function allProps(){var o=propOverrides();var base=PROPS.map(function(p){return Object.assign({},p,o[p.id]||{})});Object.keys(o).forEach(function(k){if(k.indexOf('custom-')===0){var c=Object.assign({},o[k]);c.photos=(c.photos||[]).map(function(u){return /^(https?:|data:)/.test(u)?u:ROOT+u});base.push(c)}});return base.filter(function(p){return !p.deleted})}
function getProp(id){return allProps().find(function(p){return p.id===id})}

seed();
window.VT={ROOT:ROOT,BIZ:BIZ,PROPS:PROPS,AREAS:AREAS,K:K,rd:rd,wr:wr,uid:uid,track:track,addLead:addLead,savePartial:savePartial,removePartial:removePartial,baseline:baseline,allProps:allProps,getProp:getProp,propOverrides:propOverrides};
})();
