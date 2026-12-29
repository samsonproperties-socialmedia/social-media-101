/* Lesson 8 redesign (Dec 29 brief): Hooks, Captions & Calls to Action.
   Tabs: Build a Reel (#hooks), Hooks (#hooks-hooks), Captions
   (#hooks-captions), Calls to Action (#hooks-cta). The QR code guidance
   moved here from Lesson 12 and keeps its #qr-codes anchor.
   Coordinator: add <script src="lesson8.js"></script> after brand.js and
   point ANCHOR_ROUTES["qr-codes"] at "hooks" in modules.js.
   Note: modules.js bindHooks() still runs for the "hooks" view and expects
   #hook-search, #hook-filters and #hook-list to exist, so this file keeps
   those ids (the old list target is hidden) and does its own rendering. */
(function(){
const {D,esc,store,toast,copyText,copyBtn,register,footer,moduleHead,checklist}=window.HubCore;

/* ---------- Tabs ---------- */
const TABS=[
  ["build","Build a Reel","hooks"],
  ["hooks","Hooks","hooks-hooks"],
  ["captions","Captions","hooks-captions"],
  ["cta","Calls to Action","hooks-cta"]
];
function tabFromHash(){
  const h=((typeof location!=="undefined"&&location.hash)||"").slice(1);
  if(h==="hooks-hooks") return "hooks";
  if(h==="hooks-captions") return "captions";
  if(h==="hooks-cta"||h==="qr-codes") return "cta";
  return "build";
}

/* ---------- Hook library data (every D.hooks entry is preserved) ---------- */
const TOPICS=["All","Buyers","Sellers","Property tours","Local lifestyle","Market updates","Personal content"];
const STYLES=["All styles","Curiosity","Education","Questions","Storytelling","Comparison","List"];
function hookTopic(h){
  const cat=h[1], t=h[0].toLowerCase();
  if(cat==="First-time buyers") return "Buyers";
  if(cat==="Sellers") return "Sellers";
  if(cat==="Property tours") return "Property tours";
  if(cat==="Local expertise") return "Local lifestyle";
  if(cat==="Market updates") return "Market updates";
  if(cat==="Personal content") return "Personal content";
  /* Curiosity and Educational content are sorted by what the hook is about. */
  if(/seller|selling|list your|listing/.test(t)) return "Sellers";
  if(/moving to a new city|neighborhood|local/.test(t)) return "Local lifestyle";
  if(/tour|kitchen|backyard/.test(t)) return "Property tours";
  if(/rates|inventory|market/.test(t)) return "Market updates";
  if(/i was wrong|i wish|my vacation|friend/.test(t)) return "Personal content";
  return "Buyers";
}
function hookStyle(h){
  const t=h[0], low=t.toLowerCase();
  if(/\?\s*$/.test(t)) return "Questions";
  if(/ or |versus| vs /.test(low)) return "Comparison";
  if(/\bthree\b|\b3\b/.test(low)) return "List";
  if(/^i |i wish|i was|i planned|i recently|i did not expect|shared with a friend/.test(low)) return "Storytelling";
  if(/wait until|nobody tells|question every|mistake that|walks past|not your only|not the finish line|stop doing|surprises|number that matters|what buyers notice|discovered this sooner/.test(low)) return "Curiosity";
  return "Education";
}
const HOOKS=D.hooks.map((h,i)=>({i,text:h[0],cat:h[1],topic:hookTopic(h),style:hookStyle(h)}));

let hookTopicSel="All", hookStyleSel="All styles", hookQuery="", hookShown=12, hookFavOnly=false;
const hookFavs=()=>store.get("hook_favs",[]); /* stored as sm101_hook_favs */
function filteredHooks(){
  const favs=hookFavs(), q=hookQuery.trim().toLowerCase();
  return HOOKS.filter(h=>
    (hookTopicSel==="All"||h.topic===hookTopicSel)&&
    (hookStyleSel==="All styles"||h.style===hookStyleSel)&&
    (!hookFavOnly||favs.includes(h.i))&&
    (!q||(h.text+" "+h.topic+" "+h.style+" "+h.cat).toLowerCase().includes(q)));
}
function hookFiltersHtml(){
  return `<div class="filters" id="hook-filters" role="group" aria-label="Filter hooks by audience or topic">
    ${TOPICS.map(t=>`<button type="button" class="chip ${hookTopicSel===t?"on":""}" onclick="L8.setTopic(this.dataset.v)" data-v="${esc(t)}">${esc(t)}</button>`).join("")}
    <button type="button" class="chip ${hookFavOnly?"on":""}" aria-pressed="${hookFavOnly}" onclick="L8.toggleFavOnly()">Favorites</button></div>
  <div class="filters" role="group" aria-label="Filter hooks by style">
    ${STYLES.map(s=>`<button type="button" class="chip ${hookStyleSel===s?"on":""}" onclick="L8.setStyle(this.dataset.v)" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
}
function hookListHtml(){
  const favs=hookFavs(), list=filteredHooks(), shown=list.slice(0,hookShown);
  if(!list.length) return `<p class="muted">No hooks match. Try another search or clear a filter.</p>`;
  return `<p class="small muted">Showing ${shown.length} of ${list.length} hooks.</p>
  <div class="grid c2">${shown.map(h=>`<div class="card" style="margin:0">
    <span class="pill">${esc(h.topic)}</span> <span class="pill">${esc(h.style)}</span>
    <p><strong>${esc(h.text)}</strong></p>
    <div class="toolbar">${copyBtn(h.text,"Copy hook")}
    <button type="button" class="btn ghost small" aria-pressed="${favs.includes(h.i)}" onclick="L8.toggleFav(${h.i})">${favs.includes(h.i)?"Saved":"Save favorite"}</button></div>
  </div>`).join("")}</div>
  ${list.length>hookShown?`<div class="toolbar"><button type="button" class="btn small" onclick="L8.loadMoreHooks()">Load more hooks</button></div>`:""}`;
}
function refreshHooks(){
  const f=document.getElementById("l8-hook-filters"); if(f) f.innerHTML=hookFiltersHtml();
  const l=document.getElementById("l8-hook-list"); if(l) l.innerHTML=hookListHtml();
}

/* ---------- CTA library data (every D.ctas entry is preserved) ---------- */
const CTA_GROUPS=["Comments","Saves","Shares","Follows","Direct messages","Resource downloads","Listing inquiries","Website traffic","Consultations"];
function ctaGroup(c){
  if(c[0]==="Direct inquiries") return "Direct messages";
  if(c[0]==="Resource delivery") return "Resource downloads";
  if(c[0]==="Seller inquiries") return "Listing inquiries";
  return c[0];
}
const CTAS=D.ctas.map(c=>({group:ctaGroup(c),text:c[1]})).concat([
  {group:"Listing inquiries",text:"Comment HOME and I will send the price, photos and showing times."},
  {group:"Listing inquiries",text:"DM me HOME for the full listing details."},
  {group:"Resource downloads",text:"Comment VALUE and I will send you a home value estimate."}
]);
let ctaQuery="", ctaGroupSel="All";
function ctaFiltersHtml(){
  return `<div class="filters" role="group" aria-label="Filter calls to action by type">
    ${["All",...CTA_GROUPS].map(g=>`<button type="button" class="chip ${ctaGroupSel===g?"on":""}" onclick="L8.setCtaGroup(this.dataset.v)" data-v="${esc(g)}">${esc(g)}</button>`).join("")}</div>`;
}
function ctaListHtml(){
  const q=ctaQuery.trim().toLowerCase();
  const groups=CTA_GROUPS.map(g=>({g,items:CTAS.filter(c=>c.group===g&&(ctaGroupSel==="All"||ctaGroupSel===g)&&(!q||(c.text+" "+c.group).toLowerCase().includes(q)))}))
    .filter(x=>x.items.length);
  if(!groups.length) return `<p class="muted">No calls to action match. Try another search.</p>`;
  return groups.map(x=>`<details ${q||ctaGroupSel!=="All"?"open":""}><summary>${esc(x.g)} <span class="pill">${x.items.length}</span></summary>
    ${x.items.map(c=>`<p class="l8-copyline"><strong>${esc(c.text)}</strong> ${copyBtn(c.text,"Copy")}</p>`).join("")}
  </details>`).join("");
}
function refreshCtas(){
  const f=document.getElementById("l8-cta-filters"); if(f) f.innerHTML=ctaFiltersHtml();
  const l=document.getElementById("l8-cta-list"); if(l) l.innerHTML=ctaListHtml();
}

/* ---------- Caption builder (template based, on this device) ---------- */
const CAP_FIELDS=[
  ["topic","Topic","Example: three things to know before you start your home search"],
  ["audience","Audience","Example: first-time homebuyers"],
  ["market","Market","Example: Fairfax, Virginia"],
  ["message","Main message","The one point you want people to remember."],
  ["context","Context","Extra detail that adds to the video. Do not repeat the video word for word."],
  ["cta","Call to action","Example: Save this for when you are ready, or comment HOME for details."]
];
const capState=()=>store.get("l8_caption_builder",{});
function capBuilderHtml(){
  const s=capState();
  return `<div class="l8-cap-grid">
  ${CAP_FIELDS.map(f=>`<label>${esc(f[1])}<input type="text" value="${esc(s[f[0]]||"")}" placeholder="${esc(f[2])}" oninput="L8.capField('${f[0]}',this.value)"></label>`).join("")}
  <label>Platform<select onchange="L8.capField('platform',this.value)">
    ${["Instagram","Facebook","Both"].map(p=>`<option ${((s.platform||"Instagram")===p)?"selected":""}>${p}</option>`).join("")}
  </select></label></div>
  <div class="toolbar no-print">
    <button type="button" class="btn small" onclick="L8.capGenerate()">Build my caption draft</button>
    <button type="button" class="btn ghost small" onclick="L8.capReset()">Reset</button>
  </div>
  <div id="l8-cap-out">${s.draft?capOutHtml(s):`<p class="small muted">Fill in what you can, then build your draft. It saves on this device as you type.</p>`}</div>`;
}
function capOutHtml(s){
  return `<p class="small muted">Template-generated draft, made on this device from your answers. It is not live AI. Read it, fix it and make it sound like you before you post.</p>
  <h3>Caption draft</h3><div class="gen-out">${esc(s.draft)}</div>
  <div class="toolbar no-print"><button type="button" class="btn small" onclick="L8.capCopy('draft')">Copy caption</button></div>
  <h3>ChatGPT prompt</h3><p class="small muted">Want a second version? Paste this into ChatGPT.</p>
  <div class="gen-out">${esc(s.prompt)}</div>
  <div class="toolbar no-print"><button type="button" class="btn ghost small" onclick="L8.capCopy('prompt')">Copy prompt</button></div>`;
}
const capFirst=s=>{s=String(s||"").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):s;};
const sent=s=>{s=capFirst(s);return s&&!/[.!?]$/.test(s)?s+".":s;};
function buildCaption(s){
  const topic=(s.topic||"").trim(), audience=(s.audience||"").trim(), market=(s.market||"").trim(),
    message=(s.message||"").trim(), context=(s.context||"").trim(), cta=(s.cta||"").trim(),
    platform=s.platform||"Instagram";
  const opening=topic
    ? sent((audience?capFirst(audience):"Homebuyers and sellers")+(market?" in "+market:"")+", here is what to know about "+topic.replace(/[.!?]+$/,""))
    : sent((audience?capFirst(audience):"Thinking about your next move")+(market?" in "+market:"")+", start here");
  const lines=[opening];
  if(message) lines.push(sent(message));
  if(context) lines.push(sent(context));
  if(cta){
    let c=sent(cta);
    if(platform==="Facebook"&&/link in (my |the )?bio/i.test(c)) c+=" You can also tap the link in this post.";
    if(platform==="Instagram"&&/https?:\/\//i.test(c)) c=c.replace(/https?:\/\/\S+/g,"the link in my bio");
    lines.push(c);
  }
  const tags=[];
  if(market) tags.push("#"+market.replace(/[^A-Za-z0-9 ]/g,"").split(/\s+/).map(w=>capFirst(w.toLowerCase())).join(""));
  tags.push("#NorthernVirginiaRealEstate","#SamsonProperties");
  lines.push(tags.slice(0,5).join(" "));
  const draft=lines.join("\n\n");
  const prompt="Write a social media caption for a real estate agent with Samson Properties.\n"+
    "Topic: "+(topic||"[topic]")+"\nAudience: "+(audience||"[audience]")+"\nMarket: "+(market||"[market]")+"\n"+
    "Main message: "+(message||"[main message]")+"\nContext: "+(context||"[context]")+"\n"+
    "Call to action: "+(cta||"[call to action]")+"\nPlatform: "+platform+"\n"+
    "Start with a clear opening line. Add helpful context and natural local keywords, like the city and the type of home. Do not repeat the video word for word. End with one clear call to action and up to five relevant hashtags. Use plain, friendly words. Do not invent facts, prices or results.";
  return {draft,prompt};
}

/* ---------- Handlers (inline onclick, same pattern as Aud) ---------- */
window.L8={
  go(tab){
    const t=TABS.find(x=>x[0]===tab); if(!t) return;
    document.querySelectorAll("[data-l8-panel]").forEach(p=>{p.hidden=p.dataset.l8Panel!==tab;});
    document.querySelectorAll("[data-l8-tab]").forEach(b=>{
      const on=b.dataset.l8Tab===tab;
      b.classList.toggle("on",on); b.setAttribute("aria-selected",on?"true":"false");
    });
    /* Update the address bar without firing hashchange, so the router does
       not re-render the page and lose the reader's place or filters. */
    try{ history.replaceState(null,"","#"+t[2]); }catch(e){}
  },
  setTopic(v){ hookTopicSel=v; hookShown=12; refreshHooks(); },
  setStyle(v){ hookStyleSel=v; hookShown=12; refreshHooks(); },
  toggleFavOnly(){ hookFavOnly=!hookFavOnly; hookShown=12; refreshHooks(); },
  hookSearch(v){ hookQuery=v; hookShown=12; const l=document.getElementById("l8-hook-list"); if(l) l.innerHTML=hookListHtml(); },
  loadMoreHooks(){ hookShown+=12; const l=document.getElementById("l8-hook-list"); if(l) l.innerHTML=hookListHtml(); },
  toggleFav(i){
    let f=hookFavs(); f=f.includes(i)?f.filter(x=>x!==i):[...f,i];
    store.set("hook_favs",f); refreshHooks();
    toast(f.includes(i)?"Hook saved to favorites.":"Hook removed from favorites.");
  },
  setCtaGroup(v){ ctaGroupSel=v; refreshCtas(); },
  ctaSearch(v){ ctaQuery=v; const l=document.getElementById("l8-cta-list"); if(l) l.innerHTML=ctaListHtml(); },
  capField(k,v){ const s=capState(); s[k]=v; store.set("l8_caption_builder",s); },
  capGenerate(){
    const s=capState(), out=buildCaption(s);
    s.draft=out.draft; s.prompt=out.prompt; store.set("l8_caption_builder",s);
    const el=document.getElementById("l8-cap-out"); if(el) el.innerHTML=capOutHtml(s);
    toast("Caption draft built and saved on this device.");
  },
  capCopy(which){ const s=capState(); if(s[which]) copyText(s[which],which==="draft"?"Caption copied.":"Prompt copied. Paste it into ChatGPT."); },
  capReset(){
    store.set("l8_caption_builder",{});
    const el=document.getElementById("l8-cap-builder"); if(el) el.innerHTML=capBuilderHtml();
    toast("Caption builder cleared.");
  }
};

/* ---------- Tab 1: Build a Reel ---------- */
const REEL_CAPTION="Selling your home doesn't have to mean spending thousands on renovations. Before making major changes, consider which updates will actually make a difference in your local market. Save this for when you're ready to sell.";
function buildTab(){
  return `
  <div class="card"><h2>What makes a good Reel</h2>
    <div class="reel-row"><span class="reel-num">1</span><div><h3>Hook</h3><p>Give people a reason to stop scrolling.</p><p class="muted">"Before you spend money renovating your home, watch this."</p></div></div>
    <div class="reel-row"><span class="reel-num">2</span><div><h3>Value</h3><p>Teach something useful, entertain or tell a story.</p><p class="muted">Explain three updates sellers can consider before listing their homes.</p></div></div>
    <div class="reel-row"><span class="reel-num">3</span><div><h3>Call to action</h3><p>Give viewers a clear next step.</p><p class="muted">"Save this for when you're ready to sell."</p></div></div>
  </div>

  <h2>Before you create</h2>
  <p class="muted">Answer these four questions first. They keep every post clear and useful.</p>
  <div class="grid c2">${[
    ["Who is it for?","Pick one audience, like first-time buyers in Fairfax or sellers getting ready to list."],
    ["What value does it provide?","Name what they will learn, feel or be able to do after watching."],
    ["Why would someone watch it?","Give a clear reason to stop, stay and finish the video."],
    ["What do I want to achieve?","Choose one goal, like saves, comments, shares or consultation requests."]
  ].map(c=>`<div class="card" style="margin:0"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join("")}</div>
  <p>Not sure who you are talking to yet? Start with <a href="#audience">Lesson 1: Find Your Target Audience</a>.</p>

  <div class="card"><h2>A complete Reel, step by step</h2>
  <p class="muted">One full example, from the first shot to the caption. Copy the shape and make it yours.</p>
  <div class="l8-story">
    <div class="l8-shot"><span class="pill">Opening shot</span><p>You open the front door and walk toward the kitchen, talking to the camera.</p></div>
    <div class="l8-shot"><span class="pill">Spoken hook</span><p><strong>"Before you spend money renovating your home, watch this."</strong></p></div>
    <div class="l8-shot"><span class="pill">Text hook on screen</span><p><strong>3 updates to consider before you list.</strong></p></div>
    <div class="l8-shot"><span class="pill">Value</span>
      <ul><li><strong>Paint.</strong> Fresh, light paint makes rooms feel clean and bright in photos and in person.</li>
      <li><strong>Lighting.</strong> Brighter bulbs and open blinds help buyers see the space at its best.</li>
      <li><strong>Deep clean.</strong> A spotless home tells buyers the home has been cared for.</li></ul></div>
    <div class="l8-shot"><span class="pill">Call to action</span><p><strong>"Save this for when you're ready to sell."</strong></p></div>
    <div class="l8-shot"><span class="pill">Caption</span><p>${esc(REEL_CAPTION)}</p>${copyBtn(REEL_CAPTION,"Copy caption")}</div>
  </div>
  <p><strong>One main call to action.</strong> The video and the caption ask for the same one thing: save this post. When you ask for five things, people usually do none of them.</p></div>

  <div class="card"><h2>Keep people watching</h2>
  ${checklist("l8watch",["Cut long pauses and filler words.","Add subtitles so the video works with the sound off.","Change camera angles so the video keeps moving.","Use supporting footage that shows what you are talking about.","Tell a story, not just a list of facts.","Give useful value all the way through, not only at the end."])}
  <p>Ready to film it? <a href="#filming">Lesson 9: Filming &amp; Editing Videos</a> walks you through setup and CapCut.</p></div>`;
}

/* ---------- Tab 2: Hooks ---------- */
const HOOK_STYLES=[
  ["Questions","Ask the question your audience is already thinking.","Buying your first home in Northern Virginia? Here are three things to know.","Selling this spring? Start with these three fixes."],
  ["Curiosity","Open a loop the viewer wants to close. Then close it in the video.","Wait until you see the backyard on this one.","The room everyone walks past, and why it sells this home."],
  ["Common mistakes","Name a mistake people want to avoid.","3 mistakes first-time homebuyers make.","Stop doing this before your home inspection."],
  ["Surprising facts","Lead with a fact that makes people pause. Check the fact before you post it.","Your down payment is not your only expense when you buy.","Homes are sitting longer in Fairfax. Here is the number that matters."],
  ["Personal stories","Share a real moment from your life or your work.","I was wrong about this, and it changed how I work.","Here is a tip I recently shared with a friend."],
  ["Local recommendations","Be the local guide people save and send to friends.","Three places I take every friend who visits Northern Virginia.","Thinking about moving to Fairfax? Save these local spots."],
  ["Comparisons","Put two choices side by side so people can pick.","Condo or townhouse in Northern Virginia? The monthly math surprises people.","What $500K actually buys in three Northern Virginia neighborhoods."],
  ["Useful lists","Promise a short, clear list and deliver it fast.","I always check these three things when touring a house.","Three things I would never do before closing on a house."]
];
function hooksTab(){
  return `
  <div class="card"><h2>What is a hook?</h2>
  <p style="font-size:1.1rem">A hook is the first thing people see, hear or read. It gives them a reason to stop scrolling and learn more.</p></div>

  <div class="grid c3">${[
    ["assets/photos/hook-spoken.jpg","Spoken hook","What you say in the first seconds.","\"Buying your first home? Here are three things you should know.\""],
    ["assets/photos/hook-text.jpg","Text hook","The words on the screen. Big, short and easy to read.","\"3 first-time buyer mistakes\""],
    ["assets/photos/hook-visual.jpg","Visual hook","What people see first: opening a front door, walking into a kitchen, holding a prop, walking and talking, or showing the best feature first.","Open the door, walk in, and start talking. Do not start with a blank wall."]
  ].map(c=>`<div class="card l8-photo-card" style="margin:0">
    <div class="l8-photo"><img src="${c[0]}" alt="" loading="lazy" onerror="this.style.display='none'"></div>
    <h3>${c[1]}</h3><p>${c[2]}</p><p class="muted">${c[3]}</p></div>`).join("")}</div>
  <p><strong>Use all three together.</strong> Many people watch with the sound off. Your spoken hook, text hook and visual hook should all say the same thing, so the message lands either way.</p>

  <div class="card"><h2>Weak hook, strong hook</h2>
  <p><span class="pill">Weak</span> Homebuying tips.</p>
  <p><span class="pill">Better</span> 3 mistakes first-time homebuyers make.</p>
  <p><span class="pill">Stronger</span> <strong>Buying your first home in Northern Virginia? Avoid these three mistakes.</strong></p>
  <p>The stronger hook names the person, the place and the problem. Good hooks are <strong>specific</strong>, <strong>easy to understand</strong> and <strong>relevant</strong> to the viewer. Your video must deliver what the hook promises. Do not use clickbait that the video does not back up. It costs trust fast.</p></div>

  <h2>Hook styles to try</h2>
  ${HOOK_STYLES.map(s=>`<details><summary>${esc(s[0])}</summary><p>${esc(s[1])}</p>
    <p class="l8-copyline"><strong>${esc(s[2])}</strong> ${copyBtn(s[2],"Copy")}</p>
    <p class="l8-copyline"><strong>${esc(s[3])}</strong> ${copyBtn(s[3],"Copy")}</p></details>`).join("")}

  <h2>Hook library</h2>
  <p class="muted">Search, filter by audience and style, copy a hook, and save your favorites on this device.</p>
  <input type="search" id="hook-search" placeholder="Search hooks..." aria-label="Search hooks" value="${esc(hookQuery)}" oninput="L8.hookSearch(this.value)">
  <div id="l8-hook-filters">${hookFiltersHtml()}</div>
  <div id="l8-hook-list">${hookListHtml()}</div>
  <div id="hook-list" hidden aria-hidden="true"></div>`;
}

/* ---------- Tab 3: Captions ---------- */
const CAPTION_EXAMPLES=[
  ["Educational Reel",
   "Buying your first home in Fairfax, Virginia? Here are three things to know before starting your home search. Your down payment is only part of the cost, so plan for closing costs and moving costs too. Save this for when you start house hunting. #FairfaxVA #FirstTimeHomebuyer #NorthernVirginiaRealEstate",
   "Same caption works on Facebook. You can add a clickable link to your buyer guide in the post."],
  ["Property tour",
   "Tour this Fairfax, Virginia home with me. The kitchen gets morning light, the backyard is made for cookouts, and the primary suite is tucked away from the other bedrooms. Comment HOME and I will send the price, photos and showing times. #FairfaxVA #HomeTour #NorthernVirginiaRealEstate",
   "On Facebook, add the listing link right in the post so people can tap straight through."],
  ["Neighborhood spotlight",
   "Thinking about moving to Vienna, Virginia? Start with a Saturday morning on Church Street, coffee in hand, then a walk on the W and OD Trail. This is everyday life here, not just a house on a map. Comment VIENNA and I will send my local guide. #ViennaVA #NorthernVirginiaLiving #SamsonProperties",
   "Same caption works on Facebook. Tag the local businesses you mention, with their permission."],
  ["Market update",
   "Fairfax, Virginia market update: homes are sitting a little longer, and that changes how buyers and sellers should plan. Buyers may have more time to decide. Sellers need the right price from day one. Tap the link in my bio for this month's numbers. #FairfaxVA #MarketUpdate #NorthernVirginiaRealEstate",
   "On Facebook, paste the link to the full market report in the post instead of sending people to your bio."],
  ["Client success story",
   "These first-time buyers in Manassas, Virginia almost gave up after losing two homes. We changed the plan, stayed patient, and found the right one. Your timeline matters more than the market noise. DM me if you want to talk through your next step. #ManassasVA #FirstTimeHomebuyer #ClientStory",
   "Same caption works on Facebook. Only share client stories and photos with written permission."],
  ["Personal and lifestyle",
   "Saturday in Northern Virginia looks like this for our family: coffee, a farmers market run, and a walk before the day gets busy. I help people buy and sell here, and I love living here too. Follow along for local spots and home tips each week. #NorthernVirginiaLiving #LocalLife #SamsonProperties",
   "Same caption works on Facebook, where personal posts often start the best conversations."],
  ["Listing announcement",
   "Just listed in Fairfax, Virginia. This 4 bedroom home has a bright kitchen, a big backyard and space to gather. Comment HOME and I will send the price, photos and showing times. #JustListed #FairfaxVA #NorthernVirginiaRealEstate",
   "On Facebook, add the listing link in the post. On Instagram, the comment keyword keeps the next step simple."]
];
function captionsTab(){
  return `
  <div class="card"><h2>What is a caption?</h2>
  <p style="font-size:1.1rem">A caption is the written text under your post. It adds context, local detail and one clear next step.</p>
  <div class="grid c3">
    <div class="mini-card"><h3>Caption</h3><p>The words under the post. This is where you add context and your call to action.</p></div>
    <div class="mini-card"><h3>On-screen text</h3><p>Words placed on the video itself, like your text hook. Short and big.</p></div>
    <div class="mini-card"><h3>Subtitles</h3><p>The words you say, shown as text on the video so people can follow with the sound off.</p></div>
  </div></div>

  <div class="card"><h2>The 4 parts of a strong caption</h2>
    <div class="reel-row"><span class="reel-num">1</span><div><h3>Opening line</h3><p>Say who it is for and what it is about, right away. The first line is what people see before they tap "more."</p></div></div>
    <div class="reel-row"><span class="reel-num">2</span><div><h3>Context</h3><p>Add the helpful detail the video did not cover. A Reel caption adds context. It does not repeat the video word for word.</p></div></div>
    <div class="reel-row"><span class="reel-num">3</span><div><h3>Keywords</h3><p>Use the city, neighborhood and home words people search for, written in a natural way.</p></div></div>
    <div class="reel-row"><span class="reel-num">4</span><div><h3>Call to action</h3><p>End with one clear next step, like save this, comment a word, or tap the link in bio.</p></div></div>
  <p><strong>Hashtags:</strong> add a few relevant ones at the end, like your city and your topic. Relevant beats a long list of generic tags.</p></div>

  <div class="grid c2">
    <div class="card" style="margin:0"><span class="pill">Weak caption</span>
      <p>New listing! DM me for info. #realestate #forsale #home #house #realtor #dreamhome</p>
      <p class="muted">No place, no detail, no reason to care, and the hashtags could fit any post anywhere.</p></div>
    <div class="card" style="margin:0"><span class="pill">Strong caption</span>
      <p>Just listed in Fairfax, Virginia. This 4 bedroom home has a bright kitchen, a big backyard and space to gather. Comment HOME and I will send the price, photos and showing times. #JustListed #FairfaxVA #NorthernVirginiaRealEstate</p>
      <p class="muted">Place, detail and one clear next step. A local buyer knows in seconds if this post is for them.</p></div>
  </div>

  <h2>Caption examples you can copy</h2>
  <p class="muted">Swap in your city, your listing and your words. Where Instagram and Facebook differ, both versions are shown.</p>
  ${CAPTION_EXAMPLES.map(c=>`<details><summary>${esc(c[0])}</summary>
    <p class="small muted">Instagram</p><p>${esc(c[1])}</p>${copyBtn(c[1],"Copy caption")}
    <p class="small muted" style="margin-top:1rem">Facebook</p><p>${esc(c[2])}</p></details>`).join("")}

  <details><summary>Help people find you: SEO, GEO and local search</summary>
  <p><strong>SEO</strong> means search engine optimization. It helps search engines, and search inside apps like Instagram and Facebook, understand what your post is about so the right people can find it.</p>
  <p><strong>GEO</strong> stands for Generative Engine Optimization. It means sharing clear, reliable information so AI search tools may find, understand and reference you when someone asks a question. Clear facts about who you help, where you work and what you know help these tools describe you correctly.</p>
  <p><strong>Local SEO</strong> is its own thing. It is about showing up for place-based searches, like "homes for sale in Fairfax." Naming your city and neighborhoods in captions, your bio and your link page supports it.</p>
  <p>No one can promise you a top ranking in search or in AI answers. Anyone who promises that is guessing. Clear, helpful, local content is the honest way to be found.</p>
  <h3>Before and after</h3>
  <p><span class="pill">Before</span> Thinking about buying? Here are three helpful tips.</p>
  <p><span class="pill">After</span> Buying your first home in <mark class="l8-mark">Fairfax, Virginia</mark>? Here are three things to know before starting your <mark class="l8-mark">home search</mark>.</p>
  <p>The after version names the person, the place and the topic in plain words. Use keywords like these in a natural way, the way you would say them out loud. Do not stuff a caption full of repeated words. It reads badly and helps no one.</p>
  </details>

  <div class="card"><h2>Caption builder</h2>
  <p class="muted">Answer a few questions and build a caption draft plus a ChatGPT prompt. The draft is template-generated on this device, not live AI.</p>
  <div id="l8-cap-builder">${capBuilderHtml()}</div></div>`;
}

/* ---------- Tab 4: Calls to Action + QR guidance ---------- */
function ctaTab(){
  return `
  <div class="card"><h2>What is a call to action?</h2>
  <p style="font-size:1.1rem">A call to action, or CTA, tells people the one next step to take. Save, comment, send, follow, tap the link. Pick the step that matches your goal.</p></div>

  <div class="card"><h2>Match the CTA to your goal</h2>
  <table><tr><th>Your goal</th><th>Say this</th></tr>
  ${[
    ["Start a conversation","\"What is your favorite feature?\""],
    ["Get people to come back to it","\"Save this home tour for later.\""],
    ["Reach more people","\"Send this to someone who is moving.\""],
    ["Grow your audience","\"Follow for Northern Virginia home tips.\""],
    ["Get inquiries","\"Comment HOME for the details.\""],
    ["Send people to your website","\"Tap the link in my bio to explore homes.\""],
    ["Book consultations","\"Tap the link in my bio to schedule a consultation.\""]
  ].map(r=>`<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td></tr>`).join("")}
  </table>
  <p><strong>One primary CTA.</strong> Choose one main next step per post. Say it in the video and repeat the same step in the caption, so both work together. Asking for saves, shares, comments and follows all at once usually gets you none of them.</p></div>

  <h2>CTA library</h2>
  <p class="muted">Open a group, search, and copy the line that fits your goal.</p>
  <input type="search" placeholder="Search calls to action..." aria-label="Search calls to action" value="${esc(ctaQuery)}" oninput="L8.ctaSearch(this.value)">
  <div id="l8-cta-filters">${ctaFiltersHtml()}</div>
  <div id="l8-cta-list">${ctaListHtml()}</div>

  <div class="card"><h2>Make the next step easy</h2>
  <div class="grid c2">
    <div class="mini-card"><h3>On Instagram</h3><ul>
      <li><strong>Link in bio.</strong> Links in captions are not clickable, so send people to the link in your bio.</li>
      <li><strong>DMs.</strong> Ask people to message you a word, like HOME or GUIDE.</li>
      <li><strong>Comment keywords.</strong> "Comment HOME" is easy to do and easy to follow up.</li>
      <li><strong>Story stickers.</strong> Polls, questions and link stickers make replying one tap.</li></ul></div>
    <div class="mini-card"><h3>On Facebook</h3><ul>
      <li><strong>Clickable links.</strong> You can put the real link right in the post.</li>
      <li><strong>DMs.</strong> Messenger works well for questions and showing requests.</li>
      <li><strong>Comments.</strong> Ask a question people can answer in a few words.</li></ul></div>
  </div>
  <p>Set up the page people land on in <a href="#linkbio">Lesson 11: Build Your Link-in-Bio Page</a>, and learn follow-up and message automation in <a href="#leads">Lesson 12: Generate Leads &amp; Automate Messages</a>.</p></div>

  <div class="card anchor-card" id="qr-codes"><span class="pill">Remove friction</span><h2>QR codes create extra steps on social media</h2>
  <p>Think about how someone is seeing your post. They are already on their phone. A QR code on that same screen asks them to do extra work, like grabbing a second phone or saving a screenshot to scan later. Most people will not do that, and every extra step loses people.</p>
  <p><strong>On social media, use two simple paths:</strong></p>
  <ul><li><strong>Tap the link in bio.</strong> One tap takes them straight to your page, form or resource.</li>
  <li><strong>Comment a keyword to get a DM.</strong> For example: "Comment BUYER and I will send you the guide." The resource lands in their messages.</li></ul>
  <div class="grid c2">
    <div><h3>Do not put QR codes on</h3><ul><li>Facebook posts or graphics</li><li>Instagram posts, Reels, Stories or carousels</li><li>TikTok videos or graphics</li><li>Any flyer-style image you are posting to social media</li></ul></div>
    <div><h3>QR codes are great on</h3><ul><li>Printed flyers, postcards and signs</li><li>Open house sheets and business cards</li><li>Presentation slides shown on a screen</li><li>TV screens, like a YouTube video people watch on a TV, where they can point their phone at the screen</li></ul></div>
  </div>
  <p><strong>The simple test:</strong> can the person point their phone camera at it? If they are viewing on their phone, use tap link in bio or comment to DM. If it is printed, on a TV, or on a screen across the room, a QR code is perfect. <a class="small" href="#qr-codes">Direct link to this guidance</a></p></div>`;
}

/* ---------- View ---------- */
function lesson8View(){
  const m=D.modules.find(x=>x.id==="hooks")||D.modules[7];
  const active=tabFromHash();
  const panels={build:buildTab,hooks:hooksTab,captions:captionsTab,cta:ctaTab};
  return moduleHead(m,"Learn how to capture attention, keep people watching and encourage them to take the next step.")+`
  <div class="l8-tabs no-print" role="tablist" aria-label="Lesson 8 sections">
    ${TABS.map(t=>`<button type="button" role="tab" data-l8-tab="${t[0]}" aria-selected="${active===t[0]}" class="l8-tab ${active===t[0]?"on":""}" onclick="L8.go('${t[0]}')">${t[1]}</button>`).join("")}
  </div>
  ${TABS.map(t=>`<section role="tabpanel" data-l8-panel="${t[0]}" ${active===t[0]?"":"hidden"}>${panels[t[0]]()}</section>`).join("")}
  ${footer()}`;
}
register("hooks",lesson8View);
/* Direct anchors: the router shows a view by hash name, so register the tab
   hashes (and qr-codes as a fallback) to this same view. The view reads
   location.hash and opens the matching tab. */
register("hooks-hooks",lesson8View);
register("hooks-captions",lesson8View);
register("hooks-cta",lesson8View);
register("qr-codes",lesson8View);
})();
