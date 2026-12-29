/* Lesson 7 redesign: Content Ideas and Inspiration.
   Preview only. Load after brand.js and before Hub.init().
   Favorites keep the existing storage key: store "fav_ideas"
   (localStorage "sm101_fav_ideas"), an array of idea indexes. */
(function(){
const {D,$,esc,store,toast,copyText,register,footer,moduleHead}=window.HubCore;

/* ---------- Six main categories ---------- */
const CATS=[
 {id:"buyer",t:"Buyer Education",icon:"key",photo:"assets/photos/content-buyer.jpg",
  d:"Help buyers understand each step, cost and choice."},
 {id:"seller",t:"Seller Education",icon:"tag",photo:"assets/photos/content-seller.jpg",
  d:"Help sellers prepare, price and plan with confidence."},
 {id:"market",t:"Market Updates",icon:"chart",photo:"assets/photos/content-market.jpg",
  d:"Share clear local numbers and what they mean."},
 {id:"properties",t:"Properties & Listings",icon:"home",photo:"assets/photos/content-listing.jpg",
  d:"Show homes in a clean way that earns the next tap."},
 {id:"local",t:"Local Life & Community",icon:"pin",photo:"assets/photos/content-local.jpg",
  d:"Be the local guide people save and share."},
 {id:"personality",t:"Personality & Lifestyle",icon:"smile",photo:"assets/photos/content-personality.jpg",
  d:"Let people know you, not just your listings."}
];
const catById=id=>CATS.find(c=>c.id===id);
const FORMATS=["Reel","Carousel","Story","Single-image post","Talking-head video","Voiceover video","Interview"];

/* Map every original D.ideas category into the six above.
   Property Marketing and Listings merge. Local Expertise and Community merge.
   Educational entertainment, Trends, Personal Branding and Behind the Scenes
   stay as secondary tags on the card. */
function primaryCat(title,orig){
  if(orig==="Buyer education")return "buyer";
  if(orig==="Seller education")return "seller";
  if(orig==="Market insights")return "market";
  if(orig==="Property marketing"||orig==="Listings")return "properties";
  if(orig==="Local expertise"||orig==="Community")return "local";
  if(orig==="Personal branding"||orig==="Lifestyle"||orig==="Trends")return "personality";
  if(orig==="Educational entertainment"){
    return /negotiation/i.test(title)?"seller":"buyer";
  }
  return "personality";
}
function secondaryTags(title,orig){
  const tags=[];
  if(orig==="Educational entertainment")tags.push("Educational entertainment");
  if(orig==="Trends")tags.push("Trends");
  if(orig==="Personal branding")tags.push("Personal branding");
  if(/behind the scenes/i.test(title))tags.push("Behind the scenes");
  if(orig==="Lifestyle")tags.push("Personal branding");
  if(orig==="Listings")tags.push("Listing");
  return tags;
}

/* ---------- Turn each idea into a full, ready to use plan ---------- */
const lowerFirst=s=>s.charAt(0).toLowerCase()+s.slice(1);
function audienceFor(title,cat){
  const t=title.toLowerCase();
  if(t.includes("first-time"))return "First-time buyers";
  if(cat==="buyer")return "Buyers";
  if(cat==="seller")return "Sellers";
  if(cat==="market")return "Buyers and sellers";
  if(cat==="properties")return "People house hunting";
  if(t.includes("relocation"))return "People moving to the area";
  if(cat==="local")return "Local residents";
  return "Followers and future clients";
}
function formatFor(title,cat,detail,i){
  const t=title.toLowerCase();
  if(detail){
    const f=(detail.match(/Format:\s*([^.]+)\./)||[])[1]||"";
    const fl=f.toLowerCase();
    if(fl.includes("interview"))return "Interview";
    if(fl.includes("voiceover"))return "Voiceover video";
    if(fl.includes("talking-head")||fl.includes("agent on camera")||fl.includes("agent-led"))return "Talking-head video";
    if(fl.startsWith("photo"))return "Single-image post";
    if(fl.includes("carousel")&&!fl.includes("reel"))return "Carousel";
    if(fl.includes("carousel")&&fl.indexOf("carousel")<fl.indexOf("reel"))return "Carousel";
    return "Reel";
  }
  if(t.startsWith("interview"))return "Interview";
  if(/closing day|community events|volunteer/.test(t))return "Story";
  if(/milestone/.test(t))return "Single-image post";
  if(/neighborhood walkthrough|new construction tour/.test(t))return "Voiceover video";
  if(/checklist|staging tips|photography|prepare for an open house|home improvement/.test(t))return "Carousel";
  if(/spotlight|coffee|restaurant|parks|tour|features|renovation|day in your life|morning routine|vacation|hobby|travel tip|productivity|money-saving|learned|recommendation for parents/.test(t))return "Reel";
  if(/story|testimonial|career|lessons|market update|industry news|negotiation|myths/.test(t))return "Talking-head video";
  if(cat==="buyer"||cat==="seller")return i%2?"Carousel":"Talking-head video";
  if(cat==="market")return "Talking-head video";
  if(cat==="local")return "Reel";
  return i%2?"Reel":"Talking-head video";
}
const HOOKS={
 buyer:["Buying a home? Let us talk about {topic}.","Before you buy, check this: {title}.","Here is a simple way to think about {topic}.","A buyer question I hear a lot: {topic}."],
 seller:["Selling your home? Let us talk about {topic}.","Before you list, check this: {title}.","Here is a simple way to think about {topic}.","A seller question I hear a lot: {topic}."],
 market:["Here is what is happening in our local market right now.","Local market update: {title}, in plain words.","What do the latest numbers mean for you? Let us look.","One local number to know this month, and why it matters."],
 properties:["Wait until you see this one: {title}.","Come tour this with me: {title}.","One feature can change how a home feels. Watch this.","Here is a closer look: {title}."],
 local:["One of my favorite parts of living here: {topic}.","New to the area? Start with {topic}.","Save this local idea: {title}.","Spend a little time with me here: {topic}."],
 personality:["A little bit about me: {topic}.","Come along with me for {topic}.","Here is something real from my week: {topic}.","Get to know me a little better: {title}."]
};
const TALK={
 buyer:["Name the one thing buyers need to know first about {topic}.","Walk through the steps in order, in plain words. Skip the jargon.","End with what to do next, and when to ask a lender, inspector or agent for help."],
 seller:["Name the one thing sellers need to know first about {topic}.","Show what good looks like, and what to skip so you do not overspend.","End with the next step a seller can take this week."],
 market:["Share one or two verified local numbers. Say where they came from and the date.","Explain what the numbers mean for a buyer and for a seller, in plain words.","Say what you are watching next. Do not promise where prices or rates will go."],
 properties:["Lead with the strongest verified feature, then show the flow of the home.","Name beds, baths and price only if they are current and approved to share.","End with how to get full details or book a showing."],
 local:["Say where you are and why you like it, in your own true words.","Give one useful detail, like parking, timing or what to try first. Check facts before you post.","Keep descriptions objective. Do not label who belongs in an area."],
 personality:["Share one true, specific detail. Specific beats generic.","Connect it to how you work or how you help clients, if that link is real.","Invite a reply. Ask a simple question people can answer fast."]
};
const FILM={
 "Reel":"Film vertical clips on your phone. Show the place or result in the first clip, then add close ups as you talk.",
 "Carousel":"Use clear photos, one idea per slide, with big text people can read on a phone. Put the strongest photo first.",
 "Story":"Film short vertical clips as it happens. Add a poll or question sticker so people can reply.",
 "Single-image post":"Use one strong, real photo of you or the moment. Keep text off the photo and put detail in the caption.",
 "Talking-head video":"Film yourself at eye level in good light. Say the hook first, then the value, then one next step.",
 "Voiceover video":"Film the place first, then record your voice over the clips in a quiet room. Add captions.",
 "Interview":"Film both people at eye level. Ask one clear question at a time and keep answers short."
};
const CTAS={
 buyer:["Save this for your home search, and send it to a buyer who needs it.","Comment GUIDE and I will send you my buyer's guide.","Tap the link in my bio to schedule a free consultation.","What questions do you have about buying? Ask me in the comments."],
 seller:["Save this checklist before you list.","Comment SELL and I will send my seller preparation checklist.","Curious what your home is worth? Request a home valuation through the link in my bio.","Send this to someone thinking about selling."],
 market:["Follow along for one clear local update each month.","Send this to someone watching the market.","Comment MARKET and I will send you my local market report.","What would you like me to explain next month? Tell me in the comments."],
 properties:["Comment HOME for price, photos and showing times.","DM me to schedule a private showing.","Save this for your home tour list.","Send this to someone who is house hunting."],
 local:["Save this for your next day out.","Send this to someone new to the area.","What is your favorite local spot? Tell me in the comments.","Follow along for one local spot and one buying tip every week."],
 personality:["Tell me yours in the comments.","Follow along to get to know me and my market.","Send this to a friend who would get it.","Tap the link in my bio to connect with me."]
};
const DESC={
 buyer:"Teach buyers about {topic} in plain words, one step at a time.",
 seller:"Teach sellers about {topic} so they can plan with confidence.",
 market:"Explain {topic} with verified local numbers and a clear takeaway.",
 properties:"Show {topic} in a clean, simple way that earns the next tap.",
 local:"Share {topic} like a local guide people can save and trust.",
 personality:"Share {topic} so people know you, not just your listings."
};
function fill(tpl,title){return tpl.replace(/\{title\}/g,title).replace(/\{topic\}/g,lowerFirst(title));}

function enrich(raw,i){
  const title=raw[0],orig=raw[1],detail=raw[2]||"";
  const cat=primaryCat(title,orig);
  const format=formatFor(title,cat,detail,i);
  let hook=fill(HOOKS[cat][i%HOOKS[cat].length],title);
  let talk=TALK[cat].map(s=>fill(s,title));
  let film=FILM[format];
  let cta=CTAS[cat][i%CTAS[cat].length];
  let desc=fill(DESC[cat],title);
  let formatNote="";
  if(detail){
    const m=detail.match(/Format:\s*(.+?)\.\s*Hook:\s*(.+?)\.\s*CTA:\s*(.+)$/);
    if(m){formatNote=m[1]+".";hook=m[2]+".";cta=m[3];}
    desc="A ready to film listing post. Open it for the format, hook and call to action.";
    talk=["Lead with the strongest verified feature of this home.","Use only current, approved listing details. Check price and status before you post.","End with one clear next step, like a comment keyword or a showing invite."];
    film="Film vertical and steady. "+(formatNote?("Plan: "+formatNote+" "):"")+"Show the best feature first, then the flow of the home.";
  }
  if(/^interview with/i.test(title)){
    const who=title.replace(/^interview with an? /i,"");
    hook="I asked a "+who+" one question buyers and sellers ask all the time.";
    talk=["Ask the question your clients ask most, in plain words.","Let the expert answer in short, clear parts. Ask one follow up.","End by telling viewers how to reach you with their own question."];
    desc="Interview a "+who+" and answer one real client question on camera.";
  }
  if(title==="First-time homebuyer mistakes"){
    hook="Buying your first home in Northern Virginia? These three mistakes could cost you thousands.";
    talk=["Mistake one: thinking the down payment is the only cost. Name the other costs to plan for.","Mistake two: skipping the pre-approval step, or changing jobs or debt before closing.","Mistake three: waiving checks you do not understand. Explain what an inspection protects."];
    film="Film yourself talking to camera at eye level. Put each mistake on screen as big text as you say it.";
    cta="Save this, and send it to a first-time buyer who needs it. Comment GUIDE for my buyer's guide.";
    desc="Name three common first-time buyer mistakes and what to do instead.";
  }
  if(title==="Favorite coffee shop"){
    hook="This is one of my favorite coffee shops in [your area].";
    talk=["Say the name of the shop and the area, and why you keep going back.","Share what you order and one detail people would want to know, like seating or parking. Check facts first.","Tie it to local life: who you meet there, or what is nearby to do after."];
    film="Film the outside sign, your drink, and a short look inside. Ask the shop for permission before you film people.";
    cta="Save this for your next coffee run. What is your favorite local coffee shop? Tell me in the comments.";
    desc="Share a coffee shop you truly love, and why it is part of your local life.";
  }
  return {i,title,orig,detail,cat,catTitle:catById(cat).t,tags:secondaryTags(title,orig),
    audience:audienceFor(title,cat),format,formatNote,hook,talk,film,cta,desc};
}
const IDEAS=D.ideas.map(enrich);
const ideaByTitle=t=>IDEAS.find(x=>x.title===t);

/* ---------- State (module vars plus localStorage) ---------- */
const savedState=store.get("l7_state_v1",{})||{};
const state={
 tab:["content","examples","listing","trends"].includes(savedState.tab)?savedState.tab:"content",
 cat:savedState.cat||"all",aud:savedState.aud||"all",fmt:savedState.fmt||"all",
 q:savedState.q||"",favOnly:!!savedState.favOnly,
 shown:Math.max(12,Number(savedState.shown)||12),
 open:new Set(),highlight:new Set(),personaMsg:""
};
function persist(){store.set("l7_state_v1",{tab:state.tab,cat:state.cat,aud:state.aud,fmt:state.fmt,q:state.q,favOnly:state.favOnly,shown:state.shown});}
const TAB_HASH={content:"ideas",examples:"ideas-examples",listing:"ideas-listing",trends:"ideas-trends"};
function tabForHash(h){
  if(h==="ideas")return "content";
  if(h==="ideas-examples"||h==="inspiration"||h==="intro-examples")return "examples";
  if(h==="ideas-listing")return "listing";
  if(h==="ideas-trends")return "trends";
  return null;
}
/* Direct links: the router in modules.js sends unknown hashes home, so
   rewrite a deep tab hash to #ideas before Hub.init() runs, remember the
   tab, then restore the deep hash with replaceState (no hashchange). */
let pendingRestore="";
(function(){
  const h=(location.hash||"").slice(1);
  const tab=tabForHash(h);
  if(tab)state.tab=tab;
  if(h==="ideas-examples"||h==="ideas-listing"||h==="ideas-trends"){
    pendingRestore=h;
    try{history.replaceState(null,"","#ideas");}catch(e){}
  }
})();

/* ---------- Small helpers ---------- */
const ICONS={
 key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 4l3 3M14 7l3 3"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="8" cy="8" r="2"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 smile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="10" r=".5" fill="currentColor"/><circle cx="15" cy="10" r=".5" fill="currentColor"/></svg>'
};
function photo(src,alt,icon,cls){
  return `<div class="l7-photo ${cls||""}"><span class="l7-photo-icon" aria-hidden="true">${ICONS[icon]||ICONS.home}</span>`+
    `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()"></div>`;
}
function favs(){return store.get("fav_ideas",[])||[];}
function copyIdeaText(x){
  return [x.title,"Category: "+x.catTitle+" | Audience: "+x.audience+" | Format: "+x.format,"",
   "Example hook: "+x.hook,"","What to talk about:",...x.talk.map(s=>"- "+s),"",
   "What to film or show: "+x.film,"","Call to action: "+x.cta,
   x.detail?"\nOriginal listing plan: "+x.detail:""].join("\n");
}
function ideaCard(x,guide){
  const isFav=favs().includes(x.i);
  const open=state.open.has(x.i);
  return `<article class="card l7-idea ${state.highlight.has(x.i)?"l7-highlight":""}" id="${guide?"l7-guide-card-":"l7-card-"}${x.i}">
   <div class="l7-idea-top"><span class="pill">${esc(x.catTitle)}</span>${x.tags.map(t=>`<span class="pill l7-tag">${esc(t)}</span>`).join("")}
   <button type="button" class="btn ghost small l7-fav ${isFav?"on":""}" data-l7-fav="${x.i}" aria-pressed="${isFav}">${isFav?"Saved":"Save favorite"}</button></div>
   <h3>${esc(x.title)}</h3>
   <p class="small muted l7-meta"><strong>Audience:</strong> ${esc(x.audience)} &middot; <strong>Format:</strong> ${esc(x.format)}</p>
   <p>${esc(x.desc)}</p>
   <button type="button" class="btn small" data-l7-expand="${x.i}" aria-expanded="${open}">${open?"Hide plan":"See the plan"}</button>
   <div class="l7-plan" ${open?"":"hidden"}>
     <h4>Example hook</h4><p class="l7-hook">&ldquo;${esc(x.hook)}&rdquo;</p>
     <h4>What to talk about</h4><ul>${x.talk.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
     <h4>What to film or show</h4><p>${esc(x.film)}</p>
     <h4>Call to action</h4><p>${esc(x.cta)}</p>
     ${x.detail?`<h4>Original listing plan</h4><p class="small">${esc(x.detail)}</p>`:""}
     <div class="toolbar no-print"><button type="button" class="btn small" data-l7-copy="${x.i}">Copy Content Idea</button></div>
   </div></article>`;
}
function filtered(){
  const q=state.q.trim().toLowerCase(),f=favs();
  return IDEAS.filter(x=>
    (state.cat==="all"||x.cat===state.cat)&&
    (state.aud==="all"||x.audience===state.aud)&&
    (state.fmt==="all"||x.format===state.fmt)&&
    (!state.favOnly||f.includes(x.i))&&
    (!q||(x.title+" "+x.catTitle+" "+x.orig+" "+x.audience+" "+x.format+" "+x.desc+" "+x.hook+" "+x.tags.join(" ")).toLowerCase().includes(q)));
}
function libraryHtml(){
  const list=filtered(),show=list.slice(0,state.shown);
  if(!list.length)return `<p class="muted">No ideas match. Try another search, or clear the filters.</p>`;
  return show.map(x=>ideaCard(x,false)).join("");
}
function countText(){
  const list=filtered();
  return "Showing "+Math.min(state.shown,list.length)+" of "+list.length+" matching ideas. "+IDEAS.length+" ideas in all.";
}

/* ---------- Tab 1: Content Ideas ---------- */
function contentTab(){
  const audiences=[...new Set(IDEAS.map(x=>x.audience))];
  return `<h2>What do you want to post about?</h2>
  <p class="muted">Pick a topic to filter the library, or search all ${IDEAS.length} ideas below. Open any idea to see a hook, talking points, what to film and a call to action.</p>
  <div class="l7-cat-grid">${CATS.map(c=>{
    const n=IDEAS.filter(x=>x.cat===c.id).length;
    return `<button type="button" class="l7-cat-card ${state.cat===c.id?"on":""}" data-l7-cat-card="${c.id}" aria-pressed="${state.cat===c.id}">
     ${photo(c.photo,c.t+" content photo",c.icon)}
     <span class="l7-cat-body"><span class="l7-cat-icon" aria-hidden="true">${ICONS[c.icon]}</span>
     <strong>${esc(c.t)}</strong><span>${esc(c.d)}</span>
     <span class="l7-cat-count">${n} ideas</span></span></button>`;}).join("")}</div>

  <div class="card l7-persona">
    <h3>Not sure where to start?</h3>
    <p>Use the audience persona you built in Lesson 1. We will point you to the topics and ideas that fit the interests you saved. Nothing leaves this device.</p>
    <div class="toolbar no-print"><button type="button" class="btn" data-l7-persona>Find Ideas for My Audience</button></div>
    <div id="l7-persona-result" aria-live="polite">${state.personaMsg}</div>
  </div>

  <h2 id="l7-library-head">Content idea library</h2>
  <div class="card l7-toolbar" role="search">
    <label>Search ideas<input type="search" id="l7-search" value="${esc(state.q)}" placeholder="Search ${IDEAS.length} ideas..." aria-label="Search content ideas"></label>
    <label>Category<select id="l7-cat" aria-label="Filter by category">
      <option value="all" ${state.cat==="all"?"selected":""}>All categories</option>
      ${CATS.map(c=>`<option value="${c.id}" ${state.cat===c.id?"selected":""}>${esc(c.t)}</option>`).join("")}</select></label>
    <label>Audience<select id="l7-aud" aria-label="Filter by audience">
      <option value="all" ${state.aud==="all"?"selected":""}>All audiences</option>
      ${audiences.map(a=>`<option ${state.aud===a?"selected":""}>${esc(a)}</option>`).join("")}</select></label>
    <label>Format<select id="l7-fmt" aria-label="Filter by format">
      <option value="all" ${state.fmt==="all"?"selected":""}>All formats</option>
      ${FORMATS.map(f=>`<option ${state.fmt===f?"selected":""}>${esc(f)}</option>`).join("")}</select></label>
    <div class="toolbar no-print l7-toolbar-btns">
      <button type="button" class="chip ${state.favOnly?"on":""}" id="l7-fav-toggle" data-l7-fav-toggle aria-pressed="${state.favOnly}">My favorites</button>
      <button type="button" class="btn small" data-l7-surprise>Surprise Me</button>
      <button type="button" class="btn ghost small" data-l7-clear>Clear filters</button>
    </div>
    <p class="small muted" id="l7-count" aria-live="polite">${countText()}</p>
  </div>
  <div id="l7-library" class="l7-idea-grid">${libraryHtml()}</div>
  <div class="toolbar no-print" id="l7-loadmore-wrap">
    <button type="button" class="btn ghost" data-l7-loadmore ${filtered().length<=state.shown?"hidden":""}>Load More</button>
  </div>
  <p class="small muted">Always verify listing details before you post, and follow brokerage, MLS and Fair Housing rules.</p>`;
}

/* ---------- Tab 2: Real Examples ---------- */
const EXAMPLE_SECTIONS=[
 {t:"Educational videos",orig:["Educational talking-head videos"],photo:"assets/photos/content-buyer.jpg",icon:"key",
  study:"Study the first three seconds, the words on screen, and how one clear lesson is taught without jargon."},
 {t:"Neighborhood spotlights",orig:["Neighborhood spotlights"],photo:"assets/photos/content-local.jpg",icon:"pin",
  study:"Study the opening shot, the order of places shown, and how the caption names the area."},
 {t:"Property tours",orig:["Listing content"],photo:"assets/photos/listing-agent.jpg",icon:"home",
  study:"Study which feature opens the tour, how the camera moves, and the call to action at the end."},
 {t:"Interviews and conversations",orig:["Live negotiation"],photo:"assets/photos/content-personality.jpg",icon:"smile",
  study:"Study the questions asked, how answers stay short, and how both people stay on camera."},
 {t:"Introduction posts",orig:["Introductory Reels and carousels"],photo:"assets/photos/content-personality.jpg",icon:"smile",intro:true,
  study:"Study the first line, the specific personal detail, and how the post says who they help."},
 {t:"Creative formats and trends",orig:[],photo:"assets/photos/content-market.jpg",icon:"chart",creative:true,
  study:"Study the format first, then ask how the same shape could teach, tour or tell a local story."}
];
function exampleFormat(title,orig){
  const t=title.toLowerCase();
  if(t.includes("carousel"))return "Carousel";
  if(t.includes("talking-head")||t.includes("talking head"))return "Talking-head video";
  if(t.includes("voiceover"))return "Voiceover video";
  if(t.includes("walkthrough"))return "Property tour video";
  if(orig==="Live negotiation")return "Conversation video";
  if(t.includes("reel"))return "Reel";
  return "Instagram post";
}
function examplesTab(){
  return `<div id="inspiration" class="anchor-card">
  <h2>Learn From Real Content</h2>
  <p class="muted">Real posts to learn from, grouped by type. Open the original, watch the first few seconds, note the hook, and look at the call to action at the end. Then make your own version with your market, your story and your voice.</p>
  ${EXAMPLE_SECTIONS.map(sec=>{
    const items=D.inspiration.filter(x=>sec.orig.includes(x[0]));
    return `<section ${sec.intro?'id="intro-examples" class="anchor-card l7-example-sec"':'class="l7-example-sec"'}>
     <h3>${esc(sec.t)}</h3>
     ${sec.intro?`<p class="muted">Examples for your introduction post. For step by step intro instructions, see <a href="#profiles">Lesson 4: Set Up Your Social Media Profiles</a> and the intro planner in <a href="#brand">Lesson 2: Build Your Personal Brand</a>.</p>`:""}
     ${sec.creative?`<p class="muted">No saved examples in this group yet. Use the <button type="button" class="l7-linkbtn" data-l7-goto-tab="trends">Trends and Inspiration tab</button> to find current formats, then adapt one to real estate.</p>`:""}
     <div class="l7-example-grid">${items.map(x=>`<article class="card l7-example">
       ${photo(sec.photo,sec.t+" example photo",sec.icon)}
       <div class="l7-example-body"><span class="pill">${esc(exampleFormat(x[1],x[0]))}</span>
       <h4>${esc(x[1])}</h4>
       <p class="small"><strong>What to study:</strong> ${esc(sec.study)}</p>
       <a class="btn small" href="${esc(x[2])}" target="_blank" rel="noopener">Open Original Post</a></div>
     </article>`).join("")}</div></section>`;}).join("")}
  </div>`;
}

/* ---------- Tab 3: Listing Marketing ---------- */
const GUIDE_TITLES=["Just listed announcement","Coming soon teaser","Open house invitation",
 "Price improvement update","Just sold celebration","Under contract announcement",
 "Favorite feature tour","Kitchen tour","Backyard reveal","Primary suite tour",
 "Neighborhood around the listing","Listing FAQ","Twilight tour","Staging before and after"];
function listingTab(){
  const guide=GUIDE_TITLES.map(ideaByTitle).filter(Boolean);
  const steps=[["Coming soon teaser","Tease one detail shot before the home is live."],
   ["Just listed announcement","Open with the best feature and the neighborhood."],
   ["Favorite feature tour","Give the standout room or feature its own post."],
   ["Kitchen tour","Show how the kitchen feels to cook and gather in."],
   ["Neighborhood around the listing","Show the coffee shop, park and local spots nearby."],
   ["Open house invitation","Invite people to see it in person, with day and time."],
   ["Just sold celebration","Share what worked, with client permission."]];
  return `<h2>Creative Ways to Market Your Listings</h2>
  <p class="muted">One clean idea per post beats one busy flyer with every detail at once. Here is the difference.</p>
  <div class="l7-compare">
    <figure class="card l7-compare-card">
      <div class="l7-flyer">${photo("assets/photos/listing-flyer.jpg","Crowded listing flyer example","home","l7-compare-photo")}
        <span class="l7-flyer-chip" style="top:6%;left:5%">JUST LISTED</span>
        <span class="l7-flyer-chip" style="top:6%;right:5%">$000,000</span>
        <span class="l7-flyer-chip" style="top:34%;left:4%">4 BEDS</span>
        <span class="l7-flyer-chip" style="top:34%;right:4%">3 BATHS</span>
        <span class="l7-flyer-chip" style="top:58%;left:6%">2,400 SQ FT</span>
        <span class="l7-flyer-chip" style="top:58%;right:6%">OPEN SAT 12-3</span>
        <span class="l7-flyer-chip" style="bottom:8%;left:5%">CALL NOW</span>
        <span class="l7-flyer-chip" style="bottom:8%;right:5%">SCAN QR</span>
      </div>
      <figcaption><strong>The crowded flyer.</strong> Price, beds, baths, size, open house, phone and QR code all fight for attention. On a phone, people scroll past.</figcaption>
    </figure>
    <figure class="card l7-compare-card">
      ${photo("assets/photos/listing-carousel.jpg","Clean listing carousel example","home","l7-compare-photo")}
      <figcaption><strong>The clean carousel.</strong> One room or one feature on each slide, with a reason to keep swiping. End with price, open house details and one clear next step.</figcaption>
    </figure>
  </div>

  <h3>Three ways to show a listing</h3>
  <div class="l7-three">
    ${[["Listing Carousel","assets/photos/listing-carousel.jpg","One room or feature per slide. Big, readable text. Last slide: price, open house details and how to book a showing."],
       ["Narrated Walkthrough","assets/photos/listing-walkthrough.jpg","Film the home in a steady walk, then add your voice over the video. Name what buyers will love as they see it."],
       ["Agent-Led Tour","assets/photos/listing-agent.jpg","Start on camera with the most interesting feature, then guide viewers through the home like a guest."]]
      .map(c=>`<article class="card l7-three-card">${photo(c[1],c[0]+" example photo","home")}
       <div class="l7-example-body"><h4>${esc(c[0])}</h4><p>${esc(c[2])}</p></div></article>`).join("")}
  </div>

  <h3>One listing, multiple posts</h3>
  <p class="muted">The same home can give you a week of posts. Tap a step to open that idea in the guide below.</p>
  <ol class="l7-steps">${steps.map((s,i)=>{
    const idea=ideaByTitle(s[0]);
    return `<li><button type="button" class="l7-step" data-l7-open-idea="${idea?idea.i:""}">
     <span class="l7-step-num">${i+1}</span><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></button></li>`;}).join("")}</ol>

  <details class="l7-guide" id="l7-listing-guide">
    <summary>Listing idea guide: ${guide.length} ready to film posts</summary>
    <p class="muted">These are the same ideas from the Content Ideas library, so favorites and copies stay in one place. Open any card for its format, hook and call to action.</p>
    <div class="l7-idea-grid">${guide.map(x=>ideaCard(x,true)).join("")}</div>
    <p class="small muted">More listing ideas, like seller stories and budget tours, are in the Content Ideas tab under Properties and Listings.</p>
  </details>

  <div class="card"><h3>Before you post a listing</h3>
   <ul>
    <li><strong>Accuracy:</strong> Check price, beds, baths, status and open house times right before you post. Fix or remove posts when details change.</li>
    <li><strong>Permissions:</strong> Get permission for photos, video and client stories. Never share a client story without written permission.</li>
    <li><strong>Brokerage and MLS rules:</strong> Follow Samson Properties and your MLS rules for coming soon, under contract and sold posts, and for required disclosures.</li>
    <li><strong>Fair Housing:</strong> Describe the home and its features, not who should live there. Keep neighborhood descriptions objective, and never target or exclude people based on protected characteristics.</li>
    <li><strong>Staging:</strong> If staging is virtual, say so clearly in the post.</li>
   </ul></div>`;
}

/* ---------- Tab 4: Trends and Inspiration ---------- */
function trendsTab(){
  const cards=[
   ["Find","Watch what people in your market already save and share. Check the trend resources below once a week, and note formats, not just songs."],
   ["Save","Save posts and audio you like in the app, and keep a simple list of ideas. Save the format and the hook, not just the finished post."],
   ["Think","Ask: can this format teach, tour or tell a local story? If you have to force it, skip it. The best trend for you fits your audience."],
   ["Create your own","Film your own version with your market, your story and your voice. Change the words, the place and the lesson. Adapt, do not copy."]];
  return `<h2>How to Find and Use Trends</h2>
  <p class="muted">A trend is a format people already understand. Your job is to put real value inside it.</p>
  <div class="l7-trend-grid">${cards.map((c,i)=>`<article class="card l7-trend">
    <span class="l7-step-num">${i+1}</span><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></article>`).join("")}</div>
  <h3>Where to look</h3>
  <div class="grid c3">
    <div class="card" style="margin:0"><h4>Hook Hotline</h4><p>A broadcast channel from Shannon McKinstrie with current hooks and content ideas.</p>
     <a class="btn small" href="https://www.instagram.com/shannonmckinstrie/" target="_blank" rel="noopener">Open Hook Hotline</a></div>
    <div class="card" style="margin:0"><h4>Trending Instagram audio</h4><p>Buffer keeps a running guide to audio that is trending on Instagram right now.</p>
     <a class="btn small" href="https://buffer.com/resources/trending-instagram-audio/" target="_blank" rel="noopener">Open Buffer Guide</a></div>
    <div class="card" style="margin:0"><h4>Trending TikTok sounds</h4><p>Buffer also explains how to find trending TikTok sounds before they peak.</p>
     <a class="btn small" href="https://buffer.com/resources/how-to-find-trending-tiktok-sounds/" target="_blank" rel="noopener">Open Buffer Guide</a></div>
  </div>
  <div class="card"><h3>Music and licensing</h3>
   <p>Music you can use in a personal post may not be licensed for business use or paid ads. Before you use a song to promote your business, check the license in the app library or use music cleared for commercial use. When in doubt, use your own voice over the video.</p>
   <h3>Adapt, do not copy</h3>
   <p>Use the shape of a trend, not another creator's words, footage or story. Credit the creator when the format is clearly theirs, and always add your own local detail so the post could only come from you.</p></div>`;
}

/* ---------- Persona matching (Lesson 1 builder) ---------- */
function personaData(){
  const s=store.get("persona_builder_v2",null);
  if(!s||typeof s!=="object")return null;
  const chips=[],custom=[];
  Object.values(s.chips||{}).forEach(v=>{if(Array.isArray(v))chips.push(...v);});
  Object.values(s.custom||{}).forEach(v=>{if(Array.isArray(v))custom.push(...v);});
  const text=s.text||{};
  const has=chips.length||custom.length||Object.values(text).some(v=>String(v||"").trim());
  if(!has)return null;
  return {interests:[...chips,...custom],text,
    all:([...chips,...custom,...Object.values(text)]).join(" ").toLowerCase()};
}
const PERSONA_RULES=[
 [/pilates|yoga|fitness|gym|running|pickleball|golf|hiking|outdoor|park|trail/,"local","Local Life & Community"],
 [/coffee|matcha|brunch|restaurant|dining|bakery|food|farmers market/,"local","Local Life & Community"],
 [/shopping|shop|decor|furniture|clothing|grocer|store/,"local","Local Life & Community"],
 [/event|festival|concert|museum|community|volunteer/,"local","Local Life & Community"],
 [/first-time|first time|buyer|buying|pre-approval|down payment/,"buyer","Buyer Education"],
 [/seller|selling|list my|listing my|downsiz/,"seller","Seller Education"],
 [/relocat|moving to|new to the area|commute/,"local","Local Life & Community"],
 [/budget|money|saving|afford|monthly payment|cost/,"buyer","Buyer Education"],
 [/hobby|gardening|cooking|travel|photography|family|parent/,"personality","Personality & Lifestyle"],
 [/market|rate|price|inventory|home value/,"market","Market Updates"]
];
function personaMatches(p){
  const cats=[],words=[];
  PERSONA_RULES.forEach(r=>{
    const m=p.all.match(r[0]);
    if(m){if(!cats.includes(r[1]))cats.push(r[1]);words.push(m[0]);}
  });
  const keys=[...new Set(words)];
  const ids=IDEAS.filter(x=>{
    const hay=(x.title+" "+x.catTitle+" "+x.desc).toLowerCase();
    return cats.includes(x.cat)&&keys.some(k=>hay.includes(k.split(" ")[0]));
  }).map(x=>x.i);
  return {cats,ids};
}
function runPersona(){
  const box=document.getElementById("l7-persona-result");
  const p=personaData();
  if(!p){
    state.personaMsg=`<p>You have not saved an audience persona yet. Build one in <a href="#audience">Lesson 1: Find Your Target Audience</a>, then come back and tap this button again.</p>`;
    if(box)box.innerHTML=state.personaMsg;
    return;
  }
  const m=personaMatches(p);
  const interests=p.interests.slice(0,8);
  if(!m.cats.length){
    state.personaMsg=`<p>Your persona is saved${interests.length?(" with interests like "+esc(interests.join(", "))):""}. A strong start is <strong>Local Life &amp; Community</strong> plus <strong>Buyer Education</strong>. Pick a category above to filter the library.</p>`;
    if(box)box.innerHTML=state.personaMsg;
    return;
  }
  state.cat=m.cats[0];state.shown=12;state.highlight=new Set(m.ids);persist();
  state.personaMsg=`<p>Based on your saved persona${interests.length?(" ("+esc(interests.join(", "))+")"):""}, start with <strong>${esc(catById(m.cats[0]).t)}</strong>${m.cats.length>1?(" and <strong>"+esc(catById(m.cats[1]).t)+"</strong>"):""}. The library below is filtered for you${m.ids.length?(", and "+m.ids.length+" matching idea"+(m.ids.length===1?" is":"s are")+" highlighted"):""}.</p>
   <div class="toolbar no-print">${m.cats.map(c=>`<button type="button" class="btn ghost small" data-l7-cat-card="${c}">Show ${esc(catById(c).t)}</button>`).join("")}
   <button type="button" class="btn ghost small" data-l7-clear-highlight>Clear highlight</button></div>`;
  if(box)box.innerHTML=state.personaMsg;
  renderLibrary();
  const head=document.getElementById("l7-library-head");
  if(head)head.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- DOM updates ---------- */
function renderLibrary(){
  const lib=document.getElementById("l7-library");
  if(!lib)return;
  lib.innerHTML=libraryHtml();
  const count=document.getElementById("l7-count");
  if(count)count.textContent=countText();
  const more=document.querySelector("[data-l7-loadmore]");
  if(more)more.hidden=filtered().length<=state.shown;
  document.querySelectorAll("[data-l7-cat-card]").forEach(b=>{
    const on=b.dataset.l7CatCard===state.cat;
    b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);
  });
  const catSel=document.getElementById("l7-cat");if(catSel)catSel.value=state.cat;
  const audSel=document.getElementById("l7-aud");if(audSel)audSel.value=state.aud;
  const fmtSel=document.getElementById("l7-fmt");if(fmtSel)fmtSel.value=state.fmt;
  const favBtn=document.getElementById("l7-fav-toggle");
  if(favBtn){favBtn.classList.toggle("on",state.favOnly);favBtn.setAttribute("aria-pressed",state.favOnly);}
}
function switchTab(tab,hash){
  state.tab=tab;persist();
  document.querySelectorAll("[data-l7-tab]").forEach(b=>{
    const on=b.dataset.l7Tab===tab;
    b.classList.toggle("on",on);b.setAttribute("aria-selected",on);
  });
  document.querySelectorAll("[data-l7-panel]").forEach(p=>{
    p.hidden=p.dataset.l7Panel!==tab;
  });
  try{history.replaceState(null,"","#"+(hash||TAB_HASH[tab]));}catch(e){}
}

/* ---------- Events: one delegated set, guarded to this lesson ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest&&e.target.closest("[data-l7-tab],[data-l7-goto-tab],[data-l7-cat-card],[data-l7-fav],[data-l7-expand],[data-l7-copy],[data-l7-loadmore],[data-l7-surprise],[data-l7-clear],[data-l7-fav-toggle],[data-l7-persona],[data-l7-clear-highlight],[data-l7-open-idea]");
  if(!t||!document.getElementById("view-ideas"))return;
  if(t.hasAttribute("data-l7-tab")){switchTab(t.dataset.l7Tab);return;}
  if(t.hasAttribute("data-l7-goto-tab")){
    switchTab(t.dataset.l7GotoTab);
    const tabs=document.getElementById("l7-tabs");
    if(tabs)tabs.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  if(t.hasAttribute("data-l7-cat-card")){
    state.cat=t.dataset.l7CatCard;state.shown=12;persist();renderLibrary();
    const head=document.getElementById("l7-library-head");
    if(head&&t.classList.contains("l7-cat-card"))head.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  if(t.hasAttribute("data-l7-fav")){
    const i=Number(t.dataset.l7Fav);
    let f=favs();
    f=f.includes(i)?f.filter(x=>x!==i):[...f,i];
    store.set("fav_ideas",f);
    document.querySelectorAll('[data-l7-fav="'+i+'"]').forEach(b=>{
      const on=f.includes(i);
      b.textContent=on?"Saved":"Save favorite";
      b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);
    });
    if(state.favOnly)renderLibrary();
    toast(f.includes(i)?"Saved to favorites.":"Removed from favorites.");
    return;
  }
  if(t.hasAttribute("data-l7-expand")){
    const i=Number(t.dataset.l7Expand);
    const card=t.closest(".l7-idea"),plan=card&&card.querySelector(".l7-plan");
    const open=plan&&plan.hidden;
    if(plan)plan.hidden=!open;
    t.setAttribute("aria-expanded",!!open);
    t.textContent=open?"Hide plan":"See the plan";
    if(open)state.open.add(i);else state.open.delete(i);
    return;
  }
  if(t.hasAttribute("data-l7-copy")){
    copyText(copyIdeaText(IDEAS[Number(t.dataset.l7Copy)]),"Content idea copied.");
    return;
  }
  if(t.hasAttribute("data-l7-loadmore")){state.shown+=12;persist();renderLibrary();return;}
  if(t.hasAttribute("data-l7-clear")){
    state.cat="all";state.aud="all";state.fmt="all";state.q="";state.favOnly=false;state.shown=12;
    state.highlight=new Set();persist();
    const s=document.getElementById("l7-search");if(s)s.value="";
    renderLibrary();return;
  }
  if(t.hasAttribute("data-l7-fav-toggle")){
    state.favOnly=!state.favOnly;state.shown=12;persist();renderLibrary();return;
  }
  if(t.hasAttribute("data-l7-surprise")){
    let pool=filtered();
    if(!pool.length){
      state.cat="all";state.aud="all";state.fmt="all";state.q="";state.favOnly=false;
      const s=document.getElementById("l7-search");if(s)s.value="";
      pool=IDEAS;
    }
    const pick=pool[Math.floor(Math.random()*pool.length)];
    const list=filtered(),pos=list.findIndex(x=>x.i===pick.i);
    if(pos>=state.shown)state.shown=pos+1;
    state.open.add(pick.i);state.highlight=new Set([pick.i]);persist();renderLibrary();
    const card=document.getElementById("l7-card-"+pick.i);
    if(card)card.scrollIntoView({behavior:"smooth",block:"center"});
    toast("Surprise idea: "+pick.title);
    return;
  }
  if(t.hasAttribute("data-l7-persona")){runPersona();return;}
  if(t.hasAttribute("data-l7-clear-highlight")){
    state.highlight=new Set();renderLibrary();return;
  }
  if(t.hasAttribute("data-l7-open-idea")){
    const guide=document.getElementById("l7-listing-guide");
    if(guide)guide.open=true;
    const i=Number(t.dataset.l7OpenIdea);
    state.open.add(i);
    const card=document.getElementById("l7-guide-card-"+i);
    if(card){
      const plan=card.querySelector(".l7-plan"),btn=card.querySelector("[data-l7-expand]");
      if(plan)plan.hidden=false;
      if(btn){btn.setAttribute("aria-expanded","true");btn.textContent="Hide plan";}
      card.scrollIntoView({behavior:"smooth",block:"center"});
    }
    return;
  }
});
document.addEventListener("input",e=>{
  if(e.target.id==="l7-search"&&document.getElementById("view-ideas")){
    state.q=e.target.value;state.shown=12;persist();renderLibrary();
  }
});
document.addEventListener("change",e=>{
  if(!document.getElementById("view-ideas"))return;
  if(e.target.id==="l7-cat"){state.cat=e.target.value;state.shown=12;persist();renderLibrary();}
  if(e.target.id==="l7-aud"){state.aud=e.target.value;state.shown=12;persist();renderLibrary();}
  if(e.target.id==="l7-fmt"){state.fmt=e.target.value;state.shown=12;persist();renderLibrary();}
});
/* Deep tab hashes: handle here so the router does not send them home.
   This listener is added before Hub.init() adds the router listener. */
window.addEventListener("hashchange",e=>{
  const h=(location.hash||"").slice(1);
  const tab=tabForHash(h);
  if(!tab)return;
  const onIdeas=!!document.getElementById("view-ideas");
  if(onIdeas&&(h.startsWith("ideas-")||h==="inspiration"||h==="intro-examples")){
    e.stopImmediatePropagation();
    switchTab(tab,h);
    const anchor=(h==="inspiration"||h==="intro-examples")?document.getElementById(h):document.getElementById("l7-tabs");
    if(anchor)setTimeout(()=>anchor.scrollIntoView({behavior:"smooth",block:"start"}),30);
  }else if(!onIdeas&&h.startsWith("ideas-")){
    e.stopImmediatePropagation();
    state.tab=tab;pendingRestore=h;persist();
    location.hash="ideas";
  }
});

/* ---------- View ---------- */
register("ideas",()=>{
  const m=D.modules.find(x=>x.id==="ideas")||{n:"7",t:"Content Ideas & Inspiration"};
  const h=(location.hash||"").slice(1);
  const tab=pendingRestore?tabForHash(pendingRestore):tabForHash(h);
  if(tab)state.tab=tab;
  if(pendingRestore){
    const restore=pendingRestore;pendingRestore="";
    setTimeout(()=>{try{history.replaceState(null,"","#"+restore);}catch(e){}},60);
  }
  const tabs=[["content","Content Ideas"],["examples","Real Examples"],["listing","Listing Marketing"],["trends","Trends & Inspiration"]];
  const panel=(id,html)=>`<section data-l7-panel="${id}" ${state.tab===id?"":"hidden"}>${html}</section>`;
  return moduleHead({n:m.n,t:"Content Ideas & Inspiration"},
    "Discover what to post, explore real examples and find content ideas that fit your audience and personal brand.")+`
  <p class="l7-count-line"><strong>${IDEAS.length} content ideas</strong> plus real examples, listing ideas and trend resources.</p>
  <p class="small muted">Need a posting plan first? See <a href="#strategy">Lesson 6: Build Your Social Media Strategy</a>.
  Setting up your profiles and intro post? See <a href="#profiles">Lesson 4: Set Up Your Social Media Profiles</a>.
  Choosing platforms and reusing content? See <a href="#platforms">Lesson 3: Choose Your Social Media Platforms</a>.</p>
  <div class="l7-tabs no-print" id="l7-tabs" role="tablist" aria-label="Lesson 7 sections">
    ${tabs.map(t=>`<button type="button" role="tab" class="l7-tab ${state.tab===t[0]?"on":""}" data-l7-tab="${t[0]}" aria-selected="${state.tab===t[0]}">${esc(t[1])}</button>`).join("")}
  </div>
  ${panel("content",contentTab())}
  ${panel("examples",examplesTab())}
  ${panel("listing",listingTab())}
  ${panel("trends",trendsTab())}
  <!-- Legacy shim: modules.js bindIdeas() still runs for this view and
       expects these ids. It renders into this hidden box only. Visible
       favorites use data-l7-fav and the same fav_ideas storage key. -->
  <div class="l7-legacy" aria-hidden="true" hidden>
    <input type="search" id="idea-search" tabindex="-1">
    <div id="idea-filters"><button type="button" data-idea-cat="All" tabindex="-1">All</button></div>
    <select id="gen-cat" tabindex="-1"><option>All</option></select>
    <button type="button" id="gen-btn" tabindex="-1">Give me an idea</button>
    <p id="gen-out"></p><div id="idea-list"></div>
  </div>
  ${footer()}`;
});
})();
