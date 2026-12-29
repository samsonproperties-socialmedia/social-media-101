/* Lessons 3 and 4 redesign. Preview only. Loaded after brand.js.
   Lesson 3: Choose Your Social Media Platforms.
   Lesson 4: Set Up and Optimize Your Social Media Profiles.
   Saved work keys are preserved: sm101_platform_tool, sm101_brand_bio_builder,
   sm101_bio_builder (older Lesson 4 builder, read as a seed and kept in sync),
   sm101_ws_intro-carousel, sm101_ws_intro-script, sm101_check_brand_audit_v2
   seeded from sm101_check_audit. */
(function(){
const {D,esc,store,toast,copyText,copyBtn,extCard,register,footer,moduleHead,checklist,genPanel}=window.HubCore;
const head=id=>moduleHead(D.modules.find(m=>m.id===id));
const sectionHead=(id,n,title)=>`<h2 id="${id}" class="aud-section-head p34-head"><span>${n}</span>${esc(title)}</h2>`;
const toc=items=>`<nav class="card aud-toc" aria-label="Lesson contents"><h2 style="margin-top:0">In this lesson</h2>
<ol>${items.map(s=>`<li><button type="button" data-p34-scroll="${s[0]}">${esc(s[1])}</button></li>`).join("")}</ol></nav>`;
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-p34-scroll]"); if(!b)return;
  const el=document.getElementById(b.dataset.p34Scroll);
  if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
});
const img=(src,alt,cls)=>`<img class="${cls||"p34-photo"}" src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.style.display='none'">`;

/* ================= LESSON 3: PLATFORMS ================= */
const PEW_AGES=["18-29","30-49","50-64","65+"];
const PEW=[
["Instagram",[79,64,41,21]],
["Facebook",[69,78,71,59]],
["TikTok",[65,45,31,11]],
["YouTube",[95,91,85,65]],
["LinkedIn",[41,37,32,13]]];
function pewTable(){
  const cell=v=>{
    const a=(0.08+(v/100)*0.92).toFixed(2);
    return `<td class="p34-heat" style="background:rgba(8,114,186,${a});color:${v>55?"#fff":"#17242e"}">${v}%</td>`;
  };
  return `<div class="p34-table-wrap"><table class="p34-pew">
  <caption>Percentage of U.S. adults in each age group who say they use each platform.</caption>
  <thead><tr><th scope="col">Platform</th>${PEW_AGES.map(a=>`<th scope="col">Ages ${a}</th>`).join("")}</tr></thead>
  <tbody>${PEW.map(r=>`<tr><th scope="row">${r[0]}</th>${r[1].map(cell).join("")}</tr>`).join("")}</tbody></table></div>
  <p class="small muted">Darker blue means a higher percentage. Source: Pew Research Center, "Americans' Use of Social Media in 2026," survey of 5,511 U.S. adults conducted January 30 to June 18, 2026. <a href="https://www.pewresearch.org/internet/fact-sheet/social-media/" target="_blank" rel="noopener">Read the Pew fact sheet</a>.</p>`;
}
const MARKS={
"Instagram":`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="11" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="35" cy="13" r="3" fill="currentColor"/></svg>`,
"Facebook":`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="4"/><text x="24" y="35" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">f</text></svg>`,
"TikTok":`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 6v22.5a8.5 8.5 0 1 1-6-8.2" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M30 6c1 6 5 10 12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
"YouTube":`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="11" width="40" height="26" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M21 18l11 6-11 6z" fill="currentColor"/></svg>`,
"LinkedIn":`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="7" fill="none" stroke="currentColor" stroke-width="4"/><text x="24" y="33" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">in</text></svg>`};
const PLATFORMS=[
{name:"Instagram",rec:true,who:"Use is highest with adults ages 18 to 29 (79%) and 30 to 49 (64%). It is lower at ages 50 to 64 (41%) and 65 and older (21%).",
strengths:"Personal branding, discovery, visual storytelling and education. People can find you, get to know you and message you in one place.",
examples:"Home tours, neighborhood spots, buyer and seller tips, your story and local life.",
formats:"Reels, Stories, carousels, Highlights and direct messages. Your profile and link in bio turn views into next steps.",
goals:"Be discovered, build trust and start conversations.",
effort:"Medium. Short video helps most, and you can reuse the same video on Facebook.",
when:"Start here if you want one main home base for your brand."},
{name:"Facebook",rec:true,who:"Use stays strong in every age group: 69% at ages 18 to 29, 78% at 30 to 49, 71% at 50 to 64 and 59% at 65 and older.",
strengths:"Community, relationships, referrals and events. It works well for local updates and people who already know you.",
examples:"Open houses, community events, market updates, client stories with permission and local business spotlights.",
formats:"Business Page posts, Reels, photos, events, groups and clickable links in posts.",
goals:"Stay top of mind, grow referrals and share useful local news.",
effort:"Low to medium, especially when you share Instagram content across.",
when:"Start here with Instagram. Join local groups only where you can take part honestly, and always respect each group's rules. Do not drop ads in groups that do not allow them."},
{name:"TikTok",who:"Use is highest at ages 18 to 29 (65%) and 30 to 49 (45%). It drops to 31% at ages 50 to 64 and 11% at 65 and older.",
strengths:"Short video discovery. A helpful or fun video can reach people who do not follow you yet. Trends can help, but a clear idea matters more.",
examples:"Quick home tours, one tip at a time, local spots and honest answers to common questions.",
formats:"Short vertical videos and Lives.",
goals:"Reach new people and show your personality fast.",
effort:"Medium to high. Trends move fast, and steady posting helps.",
when:"Consider it after Instagram and Facebook feel steady, or sooner if you love short video and your audience is there."},
{name:"YouTube",who:"Use is high in every age group: 95% at ages 18 to 29, 91% at 30 to 49, 85% at 50 to 64 and 65% at 65 and older.",
strengths:"Searchable, long-term content. Videos can keep helping people for months or years. It is strong for relocation and local guides.",
examples:"Neighborhood tours, moving to Northern Virginia guides, buyer lessons and full home tours.",
formats:"Shorts for quick tips and longer videos for deeper teaching. Longer videos take more planning, filming and editing.",
goals:"Teach, build trust and be found when people search.",
effort:"Low for Shorts you reuse. Higher for longer videos.",
when:"Consider Shorts early if you already film vertical video. Add longer videos when you can plan them well."},
{name:"LinkedIn",who:"Use is 41% at ages 18 to 29, 37% at 30 to 49, 32% at 50 to 64 and 13% at 65 and older.",
strengths:"Professional credibility, networking and referrals. It shows your experience and community work.",
examples:"Milestones, market insight, community service, helpful lessons and thank-you posts for partners.",
formats:"Written posts, image posts and video.",
goals:"Build professional trust and referral relationships.",
effort:"Low. A few strong posts a month can work.",
when:"Consider it if referrals from professionals matter to your business, or if you like writing more than filming."}];
function platformCards(){
  return `<div class="p34-platform-grid">${PLATFORMS.map(p=>`
  <details class="card p34-platform" ${p.rec?"open":""}>
    <summary><span class="p34-mark" aria-hidden="true">${MARKS[p.name]}</span>
    <span class="p34-platform-name">${p.name}${p.rec?` <span class="pill">Recommended starting point</span>`:""}</span>
    <span class="small muted">Tap to open</span></summary>
    <div class="p34-platform-body">
      <p><strong>Who uses it:</strong> ${p.who}</p>
      <p><strong>Strengths:</strong> ${p.strengths}</p>
      <p><strong>Real estate examples:</strong> ${p.examples}</p>
      <p><strong>Formats:</strong> ${p.formats}</p>
      <p><strong>Business goals it supports:</strong> ${p.goals}</p>
      <p><strong>Time and effort:</strong> ${p.effort}</p>
      <p><strong>When to consider it:</strong> ${p.when}</p>
    </div>
  </details>`).join("")}</div>`;
}
function metaDiagram(){
  return `<div class="card"><h3>Instagram and Facebook can work as one system</h3>
  <div class="p34-meta" role="img" aria-label="Diagram: Instagram and Facebook connect to Meta Business Suite, which helps you publish across both, manage messages, schedule posts, review performance and reduce duplicate work.">
    <div class="p34-meta-node"><span class="p34-mark">${MARKS.Instagram}</span><strong>Instagram</strong><span class="small muted">Reels, Stories, carousels, profile</span></div>
    <div class="p34-meta-link" aria-hidden="true"></div>
    <div class="p34-meta-center"><strong>Meta Business Suite</strong><span class="small">One place to manage both accounts</span></div>
    <div class="p34-meta-link" aria-hidden="true"></div>
    <div class="p34-meta-node"><span class="p34-mark">${MARKS.Facebook}</span><strong>Facebook</strong><span class="small muted">Page, community, events, links</span></div>
  </div>
  <div class="grid c3">
    ${[["Publish across both","Share one post or Reel to Instagram and Facebook when it fits both places."],
       ["Manage messages","Read and reply to comments and messages in one inbox."],
       ["Schedule ahead","Plan posts for the week in one sitting."],
       ["Review performance","See what people watched, saved and shared."],
       ["Reduce duplicate work","Make the content once, then adjust the caption for each place."],
       ["Keep it simple","One connected workflow is easier to keep up than two separate ones."]]
      .map(x=>`<div class="mini-card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}
  </div>
  <p class="small muted">Meta Business Suite is free with a Meta business account. Screens and feature names can change, so check Meta's official help if your screen looks different. <a href="https://business.facebook.com/" target="_blank" rel="noopener">Open Meta Business Suite</a>.</p>
  <p>Next, set up both accounts well: <a href="#profiles">Lesson 4: Set Up &amp; Optimize Your Social Media Profiles</a>.</p></div>`;
}

/* ----- Recommendation tool ----- */
const TOOL_GOALS=["Reach new people","Build local relationships","Educate buyers and sellers","Generate inquiries","Build professional referrals","Become a local resource"];
const TOOL_AGES=["18-29","30-49","50-64","65+","I'm not sure yet"];
const TOOL_TIME=["1-2 hours","3-5 hours","6+ hours"];
const TOOL_CONTENT=["Short videos","Photos","Carousels","Longer educational videos","Written posts","I haven't started yet"];
const TOOL_CAMERA=["I love being on camera","I can do it with practice","I prefer voiceover or showing places","I do not want to be on camera"];
const AUDIENCE_TYPES=["First-time buyers","Home sellers","People relocating to my area","Downsizing homeowners","Investors","Local residents","Past clients and my sphere","Another audience"];
function toolState(){
  let s=store.get("platform_tool",null);
  if(!s||typeof s!=="object")s={};
  s.goal=s.goal||"";s.audience=s.audience||"";s.ages=Array.isArray(s.ages)?s.ages:[];
  s.time=s.time||"";s.content=Array.isArray(s.content)?s.content:[];s.camera=s.camera||"";
  s.result=s.result||null;
  return s;
}
function personaSummary(){
  const p=store.get("persona_builder_v2",null);
  if(!p||typeof p!=="object")return null;
  const t=p.text||{},chips=p.chips||{};
  const parts=[];
  if(t.audienceType)parts.push(String(t.audienceType).trim());
  if(t.market)parts.push("in "+String(t.market).trim());
  const ages=[...(chips.ages||[]),...((p.custom||{}).ages||[])];
  const plats=[...(chips.platforms||[]),...((p.custom||{}).platforms||[])];
  if(!parts.length&&!ages.length&&!plats.length)return null;
  return {text:parts.join(" "),ages,platforms:plats};
}
function chipRow(field,options,multi,selected){
  return `<div class="aud-chips" role="group">${options.map(o=>{
    const on=multi?selected.includes(o):selected===o;
    return `<button type="button" class="aud-chip ${on?"on":""}" aria-pressed="${on}" data-p34-chip="${field}" data-v="${esc(o)}">${on?"✓ ":""}${esc(o)}</button>`;
  }).join("")}</div>`;
}
function toolHtml(){
  const s=toolState(),persona=personaSummary();
  const audienceValue=s.audience||(persona?persona.text:"");
  return `<div class="card" id="p34-tool">
  <p class="small muted">Answer six quick questions. Your answers and result save in this browser on this device. This is a starting point, not a rule. Your own results matter more over time.</p>
  <fieldset class="aud-fieldset"><legend>1. What is your main goal?</legend>
  ${chipRow("goal",TOOL_GOALS,false,s.goal)}</fieldset>
  <fieldset class="aud-fieldset"><legend>2. Who do you want to reach?</legend>
  ${persona?`<div class="aud-callout"><strong>From your Lesson 1 persona:</strong> ${esc(persona.text||"Saved persona found.")}${persona.ages.length?`<br><span class="small">Age ranges you noted: ${esc(persona.ages.join(", "))}. Use this for research and content planning only.</span>`:""}${persona.platforms.length?`<br><span class="small">Platforms you noted: ${esc(persona.platforms.join(", "))}.</span>`:""}<br><span class="small muted">You can edit the box below. <a href="#audience">Review your persona in Lesson 1</a>.</span></div>`
    :`<p class="small muted">No saved persona found yet. You can type your audience here, or <a href="#audience">build your persona in Lesson 1</a> first.</p>`}
  <label>Your audience, in your own words<input type="text" id="p34-audience" value="${esc(audienceValue)}" placeholder="Example: First-time buyers in Fairfax" oninput="P34.setAudience(this.value)"></label>
  <label>Or pick a starting point<select id="p34-audience-select" onchange="P34.pickAudience(this.value)">
    <option value="">Choose one to fill the box</option>
    ${AUDIENCE_TYPES.map(a=>`<option ${audienceValue===a?"selected":""}>${esc(a)}</option>`).join("")}
  </select></label></fieldset>
  <fieldset class="aud-fieldset"><legend>3. Which age ranges do you mostly serve?</legend>
  <p class="small muted">Pick all that fit. This helps with research and content planning only. Never use age to target or exclude people in housing ads.</p>
  ${chipRow("ages",TOOL_AGES,true,s.ages)}</fieldset>
  <fieldset class="aud-fieldset"><legend>4. How much time can you give social media each week?</legend>
  ${chipRow("time",TOOL_TIME,false,s.time)}</fieldset>
  <fieldset class="aud-fieldset"><legend>5. What content do you enjoy making?</legend>
  <p class="small muted">Pick all that fit.</p>
  ${chipRow("content",TOOL_CONTENT,true,s.content)}</fieldset>
  <fieldset class="aud-fieldset"><legend>6. How do you feel about being on camera?</legend>
  ${chipRow("camera",TOOL_CAMERA,false,s.camera)}</fieldset>
  <div class="toolbar no-print">
    <button type="button" class="btn" onclick="P34.generate()">Show my platform recommendation</button>
    <button type="button" class="btn ghost small" onclick="P34.reset()">Start over</button>
  </div>
  <div id="p34-tool-result" aria-live="polite">${s.result?resultHtml(s.result):`<p class="muted">Your recommendation will appear here.</p>`}</div>
  </div>`;
}
function resultHtml(r){
  return `<div class="p34-result">
  <h3>Your platform strategy</h3>
  <div class="grid c3">
    <div class="mini-card"><span class="pill">Primary focus</span><h3>${esc(r.primary)}</h3><p>${esc(r.primaryWhy)}</p></div>
    <div class="mini-card"><span class="pill">Secondary focus</span><h3>${esc(r.secondary||"Not yet")}</h3><p>${esc(r.secondaryWhy||"Keep one home base strong first. Add a second platform when your routine feels steady.")}</p></div>
    <div class="mini-card"><span class="pill">Optional later</span><h3>${esc(r.optional||"None for now")}</h3><p>${esc(r.optionalWhy||"You do not need another platform yet.")}</p></div>
  </div>
  <h4>Why this fits your answers</h4>
  <ul>${r.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
  <h4>Formats to start with</h4>
  <p>${esc(r.formats)}</p>
  <h4>A realistic weekly plan</h4>
  <ul>${r.plan.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
  <p class="small muted">Age research was only one small part of this result. Your goal, time, content style and camera comfort mattered too. Check your own insights after a few weeks and adjust.</p>
  <div class="toolbar no-print"><button type="button" class="btn small" onclick="P34.copyResult()">Copy My Platform Strategy</button></div>
  </div>`;
}
const FORMAT_MAP={
"Instagram":"Instagram Reels, carousels and Stories. Keep your profile and link in bio clear.",
"Facebook":"Facebook Page posts and Reels, community updates, events and clickable links.",
"TikTok":"Short vertical videos with one clear idea and a strong first line.",
"YouTube":"YouTube Shorts first. Add longer searchable videos when you can plan them.",
"LinkedIn":"Written posts, image posts and short video about your work and community."};
function recommend(s){
  const score={"Instagram":6,"Facebook":6,"TikTok":2,"YouTube":3,"LinkedIn":1};
  const why=[];
  const add=(n,v)=>{score[n]+=v;};
  const goalMap={
    "Reach new people":[["Instagram",3],["TikTok",3],["YouTube",2]],
    "Build local relationships":[["Facebook",4],["Instagram",2]],
    "Educate buyers and sellers":[["YouTube",4],["Instagram",2],["Facebook",1]],
    "Generate inquiries":[["Instagram",3],["Facebook",3]],
    "Build professional referrals":[["LinkedIn",5],["Facebook",1],["Instagram",1]],
    "Become a local resource":[["Facebook",3],["Instagram",3],["YouTube",2]]};
  (goalMap[s.goal]||[]).forEach(x=>add(x[0],x[1]));
  if(s.goal)why.push("Your main goal is to "+s.goal.toLowerCase()+", so the plan favors platforms that support that goal.");
  const contentMap={
    "Short videos":[["Instagram",3],["TikTok",3],["YouTube",2],["Facebook",2]],
    "Photos":[["Instagram",3],["Facebook",2]],
    "Carousels":[["Instagram",3],["LinkedIn",2],["Facebook",1]],
    "Longer educational videos":[["YouTube",5],["Facebook",1]],
    "Written posts":[["LinkedIn",4],["Facebook",3]],
    "I haven't started yet":[["Instagram",2],["Facebook",2]]};
  s.content.forEach(c=>(contentMap[c]||[]).forEach(x=>add(x[0],x[1])));
  if(s.content.length)why.push("You enjoy "+s.content.join(", ").toLowerCase()+", so the formats match what you will actually make.");
  if(s.camera==="I love being on camera"){add("Instagram",2);add("TikTok",2);add("YouTube",2);why.push("You like being on camera, so video-first platforms can work well for you.");}
  if(s.camera==="I can do it with practice"){add("Instagram",1);add("Facebook",1);why.push("You are willing to practice on camera. Short, simple videos are a good start.");}
  if(s.camera==="I prefer voiceover or showing places"){add("Instagram",1);add("Facebook",1);add("YouTube",1);why.push("Voiceover and place-based video can carry your content while you build camera confidence.");}
  if(s.camera==="I do not want to be on camera"){add("LinkedIn",3);add("Facebook",2);add("Instagram",1);add("TikTok",-3);add("YouTube",-2);why.push("You do not want to be on camera, so the plan leans on carousels, photos, writing and voiceover.");}
  const ages=s.ages.filter(a=>PEW_AGES.includes(a));
  if(ages.length){
    PEW.forEach(r=>{
      const vals=ages.map(a=>r[1][PEW_AGES.indexOf(a)]);
      add(r[0],(vals.reduce((x,y)=>x+y,0)/vals.length)/25);
    });
    why.push("National research shows where adults ages "+ages.join(" and ")+" spend time. That is a research clue, not proof of local reach.");
  }else if(s.ages.includes("I'm not sure yet")){
    why.push("You are not sure about age ranges yet, so the plan does not guess. Learn from real conversations and your own insights.");
  }
  if(s.audience)why.push("You want to reach "+s.audience+". Keep that person in mind for every topic and caption.");
  const beginner=s.content.includes("I haven't started yet")||!s.content.length;
  let ranked=Object.keys(score).sort((a,b)=>score[b]-score[a]);
  if(beginner&&s.goal!=="Build professional referrals"){
    ranked=["Instagram","Facebook",...ranked.filter(n=>n!=="Instagram"&&n!=="Facebook")];
    why.push("Instagram and Facebook are the default starting point for beginners because they can work together in one workflow.");
  }
  const limited=s.time==="1-2 hours";
  const primary=ranked[0];
  let secondary=ranked[1],optional=ranked[2];
  if(limited&&!((primary==="Instagram"&&secondary==="Facebook")||(primary==="Facebook"&&secondary==="Instagram"))){
    optional=secondary;secondary=null;
  }
  if(s.time==="6+ hours"){/* optional can start sooner, wording below */}
  const whyFor={
    "Instagram":"Strong for branding, discovery, visual education and direct messages.",
    "Facebook":"Strong for community, relationships, referrals, events and clickable links.",
    "TikTok":"Strong for short video discovery when you post with a steady rhythm.",
    "YouTube":"Strong for searchable teaching and relocation content that lasts.",
    "LinkedIn":"Strong for professional credibility, networking and referrals."};
  const planByTime={
    "1-2 hours":["Make 1 to 2 posts this week. Quality beats quantity.","Film or build both posts in one short sitting.","Share across Instagram and Facebook in one connected workflow when both are in your plan.","Spend 15 minutes replying to comments and messages."],
    "3-5 hours":["Make 2 to 3 posts this week.","Batch filming or design in one session, then edit and caption in another.","Use Stories or a community update between main posts if time allows.","Spend 20 to 30 minutes replying and reviewing what worked."],
    "6+ hours":["Make 3 to 4 posts this week, with room to test one new format.","Batch plan, film and edit so posting days stay light.","Add the optional platform only after your main routine feels steady.","Review insights weekly and repeat topics people saved or shared."]};
  const plan=planByTime[s.time]||planByTime["3-5 hours"];
  if(limited)plan.push("With limited time, one connected workflow beats spreading thin across many apps.");
  const formats=[primary,secondary].filter(Boolean).map(n=>FORMAT_MAP[n]).join(" ");
  const result={primary,secondary,optional,
    primaryWhy:whyFor[primary],secondaryWhy:secondary?whyFor[secondary]:"",
    optionalWhy:optional?(whyFor[optional]+(s.time==="6+ hours"?" You have time to test it after your main routine is steady.":" Add it later, after your main routine feels steady.")):"",
    why,formats,plan};
  result.text=["MY PLATFORM STRATEGY","Samson Properties | Social Media 101","",
    "Goal: "+(s.goal||"Not chosen yet"),
    "Audience: "+(s.audience||"Not added yet"),
    "Age ranges I serve (research and content planning only): "+(s.ages.join(", ")||"Not chosen yet"),
    "Time each week: "+(s.time||"Not chosen yet"),
    "Content I enjoy: "+(s.content.join(", ")||"Not chosen yet"),
    "Camera comfort: "+(s.camera||"Not chosen yet"),"",
    "Primary focus: "+primary+" - "+result.primaryWhy,
    "Secondary focus: "+(secondary?secondary+" - "+result.secondaryWhy:"Not yet. Keep one home base strong first."),
    "Optional later: "+(optional?optional+" - "+result.optionalWhy:"None for now."),"",
    "Why this fits","- "+why.join("\n- "),"",
    "Formats to start with",formats,"",
    "My weekly plan","- "+plan.join("\n- "),"",
    "Reminder: National age research is a clue for planning, not proof of local reach. Never use age to target or exclude people in housing ads."
  ].join("\n");
  return result;
}
window.P34={
  setAudience(v){const s=toolState();s.audience=v;store.set("platform_tool",s);},
  pickAudience(v){if(!v)return;const s=toolState();s.audience=v;store.set("platform_tool",s);
    const input=document.getElementById("p34-audience");if(input)input.value=v;},
  generate(){
    const s=toolState();
    const input=document.getElementById("p34-audience");
    if(input)s.audience=input.value.trim();
    if(!s.goal||!s.time){toast("Pick your main goal and weekly time first.");return;}
    s.result=recommend(s);store.set("platform_tool",s);
    const box=document.getElementById("p34-tool-result");
    if(box){box.innerHTML=resultHtml(s.result);box.scrollIntoView({behavior:"smooth",block:"start"});}
    toast("Recommendation saved on this device.");
  },
  copyResult(){const s=toolState();if(s.result&&s.result.text)copyText(s.result.text,"Platform strategy copied.");else toast("Generate your recommendation first.");},
  reset(){store.set("platform_tool",{});const box=document.getElementById("p34-tool");
    if(box)box.outerHTML=toolHtml();toast("Tool answers cleared.");}
};
document.addEventListener("click",e=>{
  const chip=e.target.closest&&e.target.closest("[data-p34-chip]");if(!chip)return;
  const s=toolState(),field=chip.dataset.p34Chip,value=chip.dataset.v;
  if(field==="ages"||field==="content"){
    const list=s[field];
    if(list.includes(value))s[field]=list.filter(x=>x!==value);
    else{
      if(field==="ages"&&value==="I'm not sure yet")s[field]=[value];
      else if(field==="ages")s[field]=[...list.filter(x=>x!=="I'm not sure yet"),value];
      else s[field]=[...list,value];
    }
  }else s[field]=value;
  const input=document.getElementById("p34-audience");
  if(input)s.audience=input.value.trim();
  store.set("platform_tool",s);
  const box=document.getElementById("p34-tool");
  if(box)box.outerHTML=toolHtml();
});
function oneVideo(){
  const cards=[
  ["Instagram Reel","Comment HOME for listing details.","Use your link in bio and direct messages for the next step."],
  ["Facebook Reel","View more photos and listing information using the link below.","Facebook posts can include a clickable link."],
  ["TikTok","Would you live here?","Ask a simple question to start comments."],
  ["YouTube Short","Subscribe for more Northern Virginia home tours.","Give viewers a reason to follow the channel."]];
  return `<div class="card"><p>Film one strong video, then adjust it for each platform. Example: a 40-second Northern Virginia townhome walkthrough.</p>
  <div class="p34-video-wrap">
    ${img("assets/photos/platform-video.jpg","Vertical video frame from a Northern Virginia townhome walkthrough","p34-video-img")}
    <div class="p34-video-grid">
    ${cards.map(c=>`<div class="mini-card"><h3>${c[0]}</h3><p><strong>Caption or call to action:</strong> "${c[1]}"</p><p class="small muted">${c[2]}</p>${copyBtn(c[1],"Copy call to action")}</div>`).join("")}
    </div>
  </div>
  <h3>Before you reuse a video</h3>
  <ul>
    <li>Export a clean copy with no watermark from another app.</li>
    <li>Adjust captions and the call to action for each platform.</li>
    <li>Write a clear title and description where the platform uses them, like YouTube.</li>
    <li>Check music licensing for each platform. A song that is fine in one app may not be licensed in another or in an ad.</li>
    <li>Preview the full video on your phone. Check text placement, sound, captions and the first three seconds.</li>
    <li>Confirm listing details, permissions and brokerage and MLS rules before posting.</li>
  </ul></div>`;
}
register("platforms",()=>{
  const m=D.modules.find(x=>x.id==="platforms");
  return head("platforms")+`
  ${toc([["p34-s1","Where should you spend your time?"],["p34-s2","What the research says"],["p34-s3","Meet the platforms"],["p34-s4","Instagram and Facebook together"],["p34-s5","Which platforms should you focus on?"],["p34-s6","One video, four opportunities"],["p34-s7","Compare your options"],["p34-s8","Your platform checklist"]])}
  ${sectionHead("p34-s1",1,"Where should you spend your time?")}
  <div class="card"><p>You do not need to be active on every social media platform. Start by understanding where your audience spends time, what content they enjoy and what you can realistically create. For many real estate agents, Instagram and Facebook are a great place to start because they can work together. As your confidence and experience grow, you can explore additional platforms that support your business goals.</p>
  <p>Start with the people, not the apps. If you have not built your audience picture yet, go back to <a href="#audience">Lesson 1: Find Your Target Audience</a>.</p></div>
  ${sectionHead("p34-s2",2,"What the research says")}
  <div class="card"><h3>National platform use by age group</h3>
  ${pewTable()}
  <div class="grid c2">
    <div class="mini-card"><h3>How to use this table</h3><p>Use it for research and content planning. It can help you decide where to look first and what formats to test.</p></div>
    <div class="mini-card"><h3>What it does not prove</h3><p>This is national usage. It is not a breakdown of your audience, and it does not guarantee local reach. Your town, price range and relationships may look different.</p></div>
  </div>
  <p>Pair this research with your own insights. After a few weeks, check who viewed, saved, shared and messaged you on each platform. Real conversations with clients matter too.</p>
  <div class="aud-callout"><strong>Fair Housing reminder:</strong> Use age research to plan content. Do not use age to target or exclude people in housing ads. Housing ads have special rules, covered in <a href="#ads">Lesson 13</a>.</div></div>
  ${sectionHead("p34-s3",3,"Meet the platforms")}
  <p class="muted">Open each card to see who uses it, what it does well and when to consider it.</p>
  ${platformCards()}
  ${sectionHead("p34-s4",4,"Instagram and Facebook together")}
  ${metaDiagram()}
  ${sectionHead("p34-s5",5,"Which platforms should you focus on?")}
  ${toolHtml()}
  ${sectionHead("p34-s6",6,"One video, four opportunities")}
  ${oneVideo()}
  ${sectionHead("p34-s7",7,"Compare your options")}
  <div class="card"><div class="p34-table-wrap"><table>
  <thead><tr><th>Platform</th><th>Best use</th><th>Formats</th><th>Typical effort</th><th>Why choose it</th></tr></thead>
  <tbody>
  ${[["Instagram","Branding and discovery","Reels, Stories, carousels, Highlights","Medium","People can find you, learn from you and message you."],
     ["Facebook","Community and relationships","Page posts, Reels, events, groups, links","Low to medium","Strong local reach, referrals and clickable links."],
     ["TikTok","Short video discovery","Short vertical video, Lives","Medium to high","New people can find you through helpful, fun video."],
     ["YouTube","Search and long-term teaching","Shorts and longer videos","Low for Shorts, higher for long video","Videos can keep helping people who search later."],
     ["LinkedIn","Credibility and referrals","Written, image and video posts","Low","Shows experience and builds professional trust."]]
     .map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}
  </tbody></table></div>
  <p><strong>Start with a plan you can maintain.</strong> One to three posts per week is a reasonable start for many agents. Adapt your Instagram and Facebook content first, learn what your audience responds to, and expand to another platform only when your routine feels steady.</p></div>
  ${sectionHead("p34-s8",8,"Your platform checklist")}
  <div class="card">${checklist("platforms_choice",[
    "I understand who I want to reach.",
    "I researched where my audience spends time.",
    "I chose my primary platform.",
    "I chose a secondary platform, if one fits my time and goals.",
    "I know which content types I will start with.",
    "I have a realistic weekly schedule."])}
  <p class="small muted">Progress saves automatically in this browser on this device.</p>
  <p><a class="btn" href="#profiles">Next: Lesson 4, Set Up &amp; Optimize Your Profiles</a></p></div>
  ${footer()}`;
});

/* ================= LESSON 4: PROFILES ================= */
function profileMockup(){
  return `<div class="profile-mock brand-mock" role="img" aria-label="Illustrative mockup of a fictional Instagram profile for Jane Smith, a Northern Virginia Realtor, showing profile picture, display name and bio, link in bio, Highlights and pinned posts">
  <p class="small muted" style="margin-top:0"><span class="pill">Illustrative example</span> Fictional agent. This is not a real licensed agent profile. Replace every detail with your own accurate information.</p>
  <div class="profile-head">
    <div class="brand-pic-wrap"><div class="p34-mock-pic">${img("assets/photos/profile-headshot.jpg","Illustrative profile picture for fictional agent Jane Smith","p34-mock-pic-img")}</div><span class="brand-callout-num">1</span></div>
    <div>
      <p style="margin:.1rem 0"><strong>janesmithrealestate</strong></p>
      <p style="margin:.1rem 0"><strong>Jane Smith | Northern VA Realtor</strong> <span class="brand-callout-num">2</span></p>
      <p style="margin:.1rem 0">Former Fairfax teacher helping first-time buyers<br>Samson Properties<br><a href="#linkbio">janesmith.example/guide</a> <span class="brand-callout-num">3</span></p>
    </div>
  </div>
  <p>${["About Me","Buy With Me","Sell With Me","Listings","Client Love"].map(x=>`<span class="brand-highlight"><span class="brand-highlight-dot"></span>${x}</span>`).join(" ")}</p>
  <div class="grid c3">
    <div class="mini-card"><strong>Pinned</strong><p>Introduction post <span class="brand-callout-num">4</span></p></div>
    <div class="mini-card"><strong>Pinned</strong><p>Top-performing tip</p></div>
    <div class="mini-card"><strong>Pinned</strong><p>Recent milestone</p></div>
  </div></div>`;
}
const BIO_FIELDS=[
["name","Agent name","Jane Smith"],
["market","Geographic market","Northern Virginia"],
["specialty","Real estate specialty","Helping first-time buyers"],
["experience","Experience or verified accomplishment","Former teacher, 12 years in the classroom"],
["brokerage","Brokerage affiliation","Samson Properties"],
["cta","Call to action","Tap below for my buyer guide"]];
function bioSaved(){
  let v={};
  try{v=JSON.parse(localStorage.getItem("sm101_brand_bio_builder")||"{}");}catch(e){}
  if(!Object.values(v).some(x=>String(x||"").trim())){
    /* Seed from the older Lesson 4 builder so saved answers are not lost. */
    try{
      const old=JSON.parse(localStorage.getItem("sm101_bio_builder")||"[]");
      if(Array.isArray(old)&&old.some(Boolean)){
        v={name:"",market:old[1]||"",specialty:old[0]||"",experience:old[2]||"",
           brokerage:old[3]||"Samson Properties",cta:old[4]||""};
      }
    }catch(e){}
  }
  return v;
}
function bioTextFrom(v){
  const line1=[v.specialty,v.market].filter(Boolean).join(" in ");
  return [line1,v.experience,v.brokerage||"Samson Properties",v.cta?"↓ "+v.cta.replace(/^↓\s*/,""):""].filter(Boolean).join("\n");
}
window.HubBrandBio=function(){
  const v={};BIO_FIELDS.forEach(f=>{const e=document.getElementById("brand-bio-"+f[0]);v[f[0]]=e?e.value.trim():"";});
  const text=bioTextFrom(v);
  const out=document.getElementById("brand-bio-out"),count=document.getElementById("brand-bio-count"),btn=document.getElementById("brand-bio-copy");
  if(out)out.textContent=text||"Your bio will appear here.";
  if(count)count.textContent=text.length+" / 150 characters"+(text.length>150?" - too long, shorten it.":"");
  if(btn)btn.dataset.copy=text;
  try{
    localStorage.setItem("sm101_brand_bio_builder",JSON.stringify(v));
    localStorage.setItem("sm101_bio_builder",JSON.stringify([v.specialty,v.market,v.experience,v.brokerage,v.cta]));
  }catch(e){}
};
function bioBuilderHtml(){
  const v=bioSaved(),text=bioTextFrom(v);
  return `<div class="card"><h3>Instagram bio builder</h3>
  ${BIO_FIELDS.map(f=>`<label>${esc(f[1])}<input type="text" id="brand-bio-${f[0]}" value="${esc(v[f[0]]||"")}" placeholder="${esc(f[2])}" oninput="HubBrandBio()"></label>`).join("")}
  <p class="small muted">Live preview. Check it reads clearly and stays at 150 characters or less.</p>
  <p class="gen-out" id="brand-bio-out" style="white-space:pre-line">${esc(text||"Your bio will appear here.")}</p>
  <p class="small muted" id="brand-bio-count">${text.length} / 150 characters${text.length>150?" - too long, shorten it.":""}</p>
  <button class="btn small" id="brand-bio-copy" data-copy="${esc(text)}">Copy bio</button>
  <p class="small muted">Saved in this browser on this device.</p></div>`;
}
const BIO_EXAMPLES=[
["Experience-focused","🏡 Northern Virginia Realtor | 12+ years\n🔑 200+ families served\n📍 Samson Properties\n↓ Explore homes in Northern Virginia"],
["Specialty-focused","Military relocation & first-time buyers\nFairfax, Loudoun & Arlington\nSamson Properties\n↓ Download my buyer's guide"],
["Personality-focused","Northern VA Realtor & mom of 2\nReal estate, local favorites & family life\nSamson Properties\n↓ Schedule a free consultation"],
["Professional-background-focused","Former teacher turned Northern VA Realtor\nSamson Properties\n↓ Get my first-time buyer's guide"]];
const BIO_PROFILES=[
["Chris Perry","@chrisperryrealestate","https://www.instagram.com/chrisperryrealestate/?hl=en"],
["Sajaa El Haj","@sajaaelhaj","https://www.instagram.com/sajaaelhaj/"],
["Mich Doh","@michdoh","https://www.instagram.com/michdoh/"],
["The Cory Malveaux","@thecorymalveaux","https://www.instagram.com/thecorymalveaux/"],
["David Shiling","@davidshiling_realtor","https://www.instagram.com/davidshiling_realtor/"]];
const CAROUSEL_SLIDES=[
"Get to know me.","Where I'm from and where I'm based.","My background before real estate.",
"Why I became a real estate agent.","My experience and specialties.","My life outside real estate.",
"My favorite local places or interests.","Let's connect."];
function carouselHtml(){
  const saved=store.get("ws_intro-carousel",{});
  return `<div class="card" data-worksheet="intro-carousel"><h3>Your eight-slide introduction carousel</h3>
  <p class="small muted">Click a slide and add your own words. Answers save automatically in this browser on this device.</p>
  <div class="brand-slide-grid">
  ${CAROUSEL_SLIDES.map((s,i)=>`<label class="brand-slide"><span class="brand-slide-num">${i+1}</span>Slide ${i+1}: ${esc(s)}<textarea data-ws="intro-carousel:${i}" rows="3" placeholder="Add your text for this slide.">${esc(saved[i]||"")}</textarea></label>`).join("")}
  </div>
  <div class="toolbar no-print">
    <button class="btn small" data-ws-copy="intro-carousel">Copy all answers</button>
    <button class="btn ghost small" data-ws-download="intro-carousel">Download</button>
    <button class="btn ghost small" data-ws-reset="intro-carousel">Reset answers</button>
  </div>
  ${genPanel("intro-carousel")}</div>`;
}
const SCRIPT_FIELDS=[
"My opening line (a true, specific detail, not a generic hello)",
"Who I help and where I work",
"What makes me different",
"What followers can expect from my content",
"My closing invitation to follow along",
"Where I will film and what I will show"];
function scriptHtml(){
  const saved=store.get("ws_intro-script",{});
  return `<div class="card" data-worksheet="intro-script"><h3>Introductory Reel script planner</h3>
  <p class="small muted">Answers save automatically in this browser on this device.</p>
  ${SCRIPT_FIELDS.map((f,i)=>`<label>${esc(f)}<textarea data-ws="intro-script:${i}" rows="2" placeholder="Type here.">${esc(saved[i]||"")}</textarea></label>`).join("")}
  <div class="toolbar no-print">
    <button class="btn small" data-ws-copy="intro-script">Copy script plan</button>
    <button class="btn ghost small" data-ws-download="intro-script">Download</button>
    <button class="btn ghost small" data-ws-reset="intro-script">Reset answers</button>
  </div></div>`;
}
/* Final checklist. Item indexes match the earlier brand_audit_v2 order so
   saved answers stay put. Display groups follow this lesson's categories. */
const CHECK_ITEMS=[
"My profile picture is recent and recognizable.",
"My username is easy to remember.",
"My display name clearly communicates what I do and where I work.",
"My contact information is current.",
"My bio explains what makes me different.",
"My brokerage is clearly identified.",
"My bio includes a clear next step.",
"My link in bio works.",
"My website and resources work on mobile devices.",
"Visitors can easily contact me.",
"I have an introduction post pinned.",
"My other pinned posts, if any, showcase relevant content or accomplishments.",
"My Highlights are organized and up to date.",
"My Instagram and Facebook professional accounts are connected, if appropriate.",
"Two-factor authentication is enabled.",
"My profile follows applicable brokerage advertising requirements."];
const CHECK_GROUPS=[
["Profile picture",[0]],
["Display name",[1,2]],
["Bio",[4,5,6]],
["Links",[7,8,9]],
["Pinned posts",[10,11]],
["Highlights",[12]],
["Account settings",[3,13,14,15]]];
const OLD_TO_NEW={0:0,2:2,3:4,4:5,5:6,6:7,7:13,8:12,9:10,10:3,11:14};
function seedChecklist(){
  if(store.get("check_brand_audit_v2",null)!==null)return;
  const old=store.get("check_audit",{}),next={};
  Object.keys(OLD_TO_NEW).forEach(k=>{if(old[k])next[OLD_TO_NEW[k]]=true;});
  store.set("check_brand_audit_v2",next);
}
function checklistHtml(){
  seedChecklist();
  const saved=store.get("check_brand_audit_v2",{});
  const done=CHECK_ITEMS.filter((_,i)=>saved[i]).length;
  const pct=Math.round(done/CHECK_ITEMS.length*100);
  return `<div class="card"><div class="brand-progress-wrap">
  <p><strong id="brand-check-label">${pct}% complete</strong> <span class="small muted">(${done} of ${CHECK_ITEMS.length})</span></p>
  <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" id="brand-check-bar-wrap"><i id="brand-check-bar" style="width:${pct}%"></i></div></div>
  ${CHECK_GROUPS.map(g=>`<h3>${esc(g[0])}</h3><div data-checklist="brand_audit_v2">${g[1].map(i=>
    `<label class="check"><input type="checkbox" data-check="brand_audit_v2:${i}" ${saved[i]?"checked":""}><span>${esc(CHECK_ITEMS[i])}</span></label>`).join("")}</div>`).join("")}
  <p class="small muted">Progress saves automatically in this browser on this device.</p></div>`;
}
document.addEventListener("change",e=>{
  const chk=e.target.closest&&e.target.closest('[data-check^="brand_audit_v2:"]');if(!chk)return;
  setTimeout(()=>{
    const boxes=document.querySelectorAll('[data-check^="brand_audit_v2:"]');
    if(!boxes.length)return;
    const done=[...boxes].filter(b=>b.checked).length;
    const pct=Math.round(done/boxes.length*100);
    const label=document.getElementById("brand-check-label"),bar=document.getElementById("brand-check-bar"),wrap=document.getElementById("brand-check-bar-wrap");
    if(label)label.textContent=pct+"% complete";
    if(bar)bar.style.width=pct+"%";
    if(wrap)wrap.setAttribute("aria-valuenow",pct);
  },0);
});
register("profiles",()=>{
  const bioPrompt="Act as my personal branding strategist. Interview me one question at a time to uncover what makes me distinctive as a real estate agent. Ask about my geographic market, years of experience, measurable achievements, professional background, languages, specialties, personal interests, ideal clients and available client resources.\n\nIdentify my strongest differentiators and write five distinct Instagram bios within the 150-character bio limit. Include Samson Properties and a specific call to action. Recommend a searchable display name separately.\n\nDo not invent achievements or use generic phrases such as local expertise, personalized guidance, passionate about real estate, dream home or start your journey. Prioritize specific facts, personality and business objectives.";
  const introExamples=D.inspiration.filter(i=>i[0].startsWith("Introductory"));
  return head("profiles")+`
  ${toc([["p34-part1","Part 1: Set Up Your Accounts"],["p34-part2","Part 2: Your Profile Is Your First Impression"],["p34-part3","Part 3: Optimize Your Profile"],["p34-part4","Part 4: Review Your Profile"]])}

  ${sectionHead("p34-part1",1,"Part 1: Set Up Your Accounts")}
  <div class="card"><p>Already have Instagram and Facebook accounts set up and connected? Skip ahead.</p>
  <p><button type="button" class="btn small" data-p34-scroll="p34-part2">I already have accounts. Go to Part 2</button></p>
  <p>Platform screens change. If a button name looks different, check the official help links in <a href="#tools">Recommended Tools</a>.</p>
  <ol>
    <li><strong>Create an Instagram account.</strong> Use a clear username, ideally your name with your market or real estate. Keep it short and easy to spell.</li>
    <li><strong>Switch to a professional account.</strong> In Settings, look for account type. A professional account unlocks insights and contact buttons.</li>
    <li><strong>Business or creator?</strong> Many agents use a business account for contact tools, scheduling and ads. A creator account can fit if you post like a public figure. Pick one, and keep your brokerage clear either way.</li>
    <li><strong>Create a Facebook business Page.</strong> Use your professional name, a clear photo and your market. A Page is separate from your personal Facebook profile.</li>
    <li><strong>Connect Instagram and Facebook.</strong> Link Instagram to your Facebook business Page, not only to a personal profile.</li>
    <li><strong>Cross-post when it fits.</strong> When you post a Reel on Instagram, choose to share it to Facebook too. Adjust the caption if the next step is different.</li>
    <li><strong>Open Meta Business Suite.</strong> Use it to publish across both accounts, schedule posts, manage messages and review performance in one place.</li>
    <li><strong>Turn on two-factor authentication.</strong> This adds a code step that helps protect your account if your password is ever guessed or shared.</li>
    <li><strong>Add your contact information.</strong> Check your phone, email and service area on both accounts. Make it easy for a real person to reach you.</li>
  </ol></div>

  ${sectionHead("p34-part2",2,"Part 2: Your Profile Is Your First Impression")}
  <div class="card"><p>When someone discovers your content, they may visit your profile to learn more about you. Within seconds, they should be able to understand who you are, what you do, where you work and why they should follow you. Start by improving the four areas people are likely to notice first.</p>
  <div class="brand-first-grid">
    ${profileMockup()}
    <div class="brand-callouts">
      ${[["1","Profile picture","A recent, clear photo where people can recognize you.","p34-pic"],
         ["2","Display name and bio","Your name, what you do, where you work, your brokerage and one clear next step.","p34-bio"],
         ["3","Link in bio","One easy place for visitors to take the next step.","p34-link"],
         ["4","Pinned posts","Your introduction and best content, kept at the top of your profile.","p34-pinned"]]
        .map(c=>`<button type="button" class="brand-callout" data-p34-scroll="${c[3]}"><span class="brand-callout-num">${c[0]}</span><span><strong>${c[1]}</strong><br><span class="small muted">${c[2]}</span></span></button>`).join("")}
    </div>
  </div></div>

  ${sectionHead("p34-part3",3,"Part 3: Optimize Your Profile")}
  <h3 id="p34-pic" class="p34-subhead">1. Choose your profile picture</h3>
  <div class="grid c2">
    ${[["Clear professional headshot","assets/photos/profile-headshot.jpg","Your face is large, bright and easy to see at a small size. This is a strong choice.","Good choice"],
       ["Authentic lifestyle photograph","assets/photos/profile-lifestyle.jpg","A real photo of you in your market or daily life. It should still show your face clearly.","Good choice"],
       ["Group photograph","assets/photos/profile-group.jpg","If several people are in the photo, visitors may not know which person is you.","Avoid"],
       ["Outdated or heavily altered photograph","assets/photos/profile-outdated.jpg","If it no longer looks like you, people may not recognize you in person.","Avoid"]]
      .map(x=>`<div class="card p34-photo-card" style="margin:0">${img(x[1],x[0]+" example photo")}<span class="pill">${x[3]}</span><h3>${x[0]}</h3><p>${x[2]}</p></div>`).join("")}
  </div>
  <div class="card"><h3>Your profile picture should be</h3>
  <ul><li>Recent</li><li>Recognizable</li><li>Clear at a small size</li><li>Consistent across platforms</li><li>An accurate representation of you</li></ul>
  <p>Choose authentic photography. Skip AI headshots that change how you look.</p></div>

  <h3 id="p34-bio" class="p34-subhead">2. Write your username, display name and bio</h3>
  <div class="card"><h3>Three different things</h3>
  <p><strong>Username:</strong> @janesmithrealestate<br><span class="small muted">Your handle. Keep it short, easy to remember and easy to spell out loud.</span></p>
  <p><strong>Display name:</strong> Jane Smith | Northern VA Realtor<br><span class="small muted">The bold name on your profile. A searchable display name may help people discover you when they search for an agent in your area. Add your market or specialty if it fits.</span></p>
  <p><strong>Bio:</strong> Former Fairfax teacher helping first-time buyers. Samson Properties. Tap below for my buyer guide.<br><span class="small muted">A short description of who you are, where you work, your brokerage and one clear next step. Keep it at 150 characters or less.</span></p>
  <h3>A simple bio framework</h3>
  <div class="step-flow">
    <div><span>1</span><p>What you do and where you work.</p></div>
    <div><span>2</span><p>What makes you different.</p></div>
    <div><span>3</span><p>Your brokerage.</p></div>
    <div><span>4</span><p>A clear call to action.</p></div>
  </div>
  <p class="small muted">Need the words for step 2? Your answers from <a href="#brand">Lesson 2: Build Your Personal Brand</a> are the raw material.</p></div>
  <h3>Instagram bio examples</h3>
  <p class="muted">Illustrative examples only. Replace every detail with your own accurate information and check the 150-character bio limit.</p>
  <div class="grid c2">
    ${BIO_EXAMPLES.map(b=>`<div class="card" style="margin:0"><h3>${b[0]}</h3><p style="white-space:pre-line">${esc(b[1])}</p>${copyBtn(b[1],"Copy example")}</div>`).join("")}
  </div>
  <h3>Instagram bio inspiration</h3>
  <p class="muted">Study how each live profile uses the display name, bio, brokerage and next step. Then write yours in your own words.</p>
  <div class="grid c2">
    ${BIO_PROFILES.map(p=>extCard(p[0],p[2],"View the live profile and study the bio, display name and call to action. "+p[1],"View profile")).join("")}
  </div>
  ${bioBuilderHtml()}
  <div class="card anchor-card" id="prompt-02"><h3>Prompt 02: Write your Instagram bio</h3><p style="white-space:pre-line">${esc(bioPrompt)}</p>${copyBtn(bioPrompt,"Copy prompt")}</div>
  <div class="card anchor-card" id="prompt-bio-quick"><h3>Quick Instagram bio prompt</h3><p style="white-space:pre-line">${esc(D.quickBioPrompt)}</p>${copyBtn(D.quickBioPrompt,"Copy prompt")}</div>

  <h3 id="p34-link" class="p34-subhead">3. Set up your link in bio</h3>
  <div class="card"><p>Your link in bio gives potential clients an easy way to take the next step after visiting your profile.</p>
  <p>Choose links that support your business goals and give visitors something useful. Good options include exploring homes for sale, scheduling a consultation, requesting a home valuation, downloading a buyer or seller guide, and contacting you. You do not need every option.</p>
  <p>On Instagram, direct people to your link in bio, a Story link sticker or a direct message. On Facebook, you can also include a clickable link in your post. Save QR codes for printed materials, signs and presentations where people can easily scan them. <a href="#qr-codes">See the QR code guidance</a>.</p>
  <p><a class="btn small" href="#linkbio">Lesson 11: Build Your Link-in-Bio Page</a></p></div>

  <h3 id="p34-pinned" class="p34-subhead">4. Choose your pinned posts</h3>
  <p>Pinned posts help you introduce yourself and highlight important content near the top of your Instagram profile.</p>
  <div class="grid c3">
    ${[["Option 1: Introduction Post","assets/photos/content-personality.jpg","Introduce yourself, your background, your real estate experience and what people can expect from following you."],
       ["Option 2: Top-Performing Post","assets/photos/content-listing.jpg","Highlight a successful post that demonstrates your expertise, creativity or personality."],
       ["Option 3: Recent Achievement","assets/photos/content-market.jpg","Highlight a recent award, professional accomplishment, milestone or meaningful client success story."]]
      .map(x=>`<div class="card p34-photo-card" style="margin:0">${img(x[1],x[0]+" example photo")}<h3>${x[0]}</h3><p>${x[2]}</p></div>`).join("")}
  </div>
  <div class="card"><p>You do not need to fill every pinned post slot. One strong introduction post is a great starting point. Update your pinned posts as your business and content evolve.</p>
  <h3>How to pin and unpin a post</h3>
  <ol>
    <li>Open Instagram and go to your profile.</li>
    <li>Open the post or Reel you want to pin.</li>
    <li>Tap the three dots on the post.</li>
    <li>Choose <strong>Pin to your profile</strong> (the wording may say Pin to profile).</li>
    <li>To unpin, open the pinned post, tap the three dots, and choose <strong>Unpin from profile</strong>.</li>
  </ol>
  <p class="small muted">Screens and wording change. If your app looks different, check the <a href="https://help.instagram.com/" target="_blank" rel="noopener">Instagram Help Center</a> for current steps.</p></div>

  <h3 id="p34-intro" class="p34-subhead">5. Create your introduction post</h3>
  <div class="grid c2">
    <div class="card" style="margin:0"><h3>Option 1: Introductory Reel</h3><p>Use your voice, personality and story. Speak to one new follower.</p></div>
    <div class="card" style="margin:0"><h3>Option 2: Introductory Carousel</h3><p>Use real photos and short words on each slide. Pin it to the top of your profile when it is live.</p></div>
  </div>
  <div class="anchor-card" id="intro-examples">
  <h3>Real introduction examples</h3>
  <div class="grid c3">${introExamples.map(i=>extCard(i[1],i[2],"","Watch on Instagram")).join("")}</div>
  </div>
  <div class="card"><h3>Introductory Reel framework</h3>
  <p>Introduce yourself without starting with a generic introduction. Open with a true, specific detail, then say who you help.</p>
  <ol><li>Begin with an interesting fact, story or personal detail.</li>
  <li>Introduce yourself and your geographic market.</li>
  <li>Share something that makes you distinctive.</li>
  <li>Explain what followers can expect from your content.</li>
  <li>End with a warm invitation to follow along.</li></ol>
  <p>Avoid generic openings such as "Hi, my name is Jane, and I am a real estate agent." Stronger starts:</p>
  <ul><li>I have lived in Northern Virginia for over 20 years, and there are still places I am discovering.</li>
  <li>Before becoming a real estate agent, I spent 15 years in the classroom.</li>
  <li>If you are thinking about moving to Northern Virginia, you will want to stick around.</li>
  <li>I have moved seven times, so I know a thing or two about starting over.</li></ul></div>
  ${scriptHtml()}
  <h3>Introductory carousel planner</h3>
  ${carouselHtml()}

  <h3 id="p34-highlights" class="p34-subhead">6. Organize your Instagram Highlights</h3>
  <div class="card"><p>Highlights keep your best Stories on your profile after the first 24 hours. They help new visitors find important information fast.</p>
  <p>${["About Me","Buy With Me","Sell With Me","Listings","Client Love","Resources","Local Life"].map(x=>`<span class="brand-highlight"><span class="brand-highlight-dot"></span>${x}</span>`).join(" ")}</p>
  <p>Optional personal categories: Travel, Fitness, Food, Hobbies and Giving Back. Add Family, Faith, Fashion or Pets only if they fit your life and brand.</p>
  <p>Use Story link stickers to direct people to resources, inquiry forms and websites. Say where the link goes before they tap. Keep Highlights current, remove expired listings and details, and get permission before sharing client content.</p>
  <h3>How to add and organize Highlights</h3>
  <ol>
    <li>Post the Story first, or find it later in your Story archive.</li>
    <li>Open the Story and tap <strong>Highlight</strong>, or go to your profile and tap <strong>New</strong> under the Highlights row.</li>
    <li>Choose the Stories for that Highlight, name it clearly, and save.</li>
    <li>To edit, press and hold the Highlight on your profile, then choose <strong>Edit highlight</strong> to add or remove Stories, rename it, or change the cover.</li>
  </ol>
  <p class="small muted">Screens and wording change. If your app looks different, check the <a href="https://help.instagram.com/" target="_blank" rel="noopener">Instagram Help Center</a> for current steps.</p></div>

  ${sectionHead("p34-part4",4,"Part 4: Review Your Profile")}
  <p class="muted">Check each item on your real profile. Fix one group at a time.</p>
  ${checklistHtml()}
  <div class="card"><p>Your profile is ready when a new visitor can tell who you are, what you do, where you work and how to take the next step.</p>
  <p><a class="btn" href="#how">Next: Lesson 5, How Social Media Works</a></p></div>
  ${footer()}`;
});
})();
