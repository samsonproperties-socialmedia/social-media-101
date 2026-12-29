/* Lesson 2: Build Your Personal Brand. Preview only.
   Brand discovery only. Profile setup and optimization live in Lesson 4
   (lesson34.js). Journal answers and the brand summary generator are
   preserved (see keys below). */
(function(){
const {D,esc,store,register,footer,moduleHead,GEN,genPanel}=window.HubCore;
const head=()=>moduleHead(D.modules.find(m=>m.id==="brand"));

/* ---------- Journal structure ----------
   Original journal field indexes 0 to 16 are kept exactly, so answers saved
   before this redesign stay in the right questions. Two new questions are
   appended as 17 and 18. Display order is grouped, so the generator below
   reads answers by question label, not by position on the page. */
const JOURNAL_GROUPS=[
["Your background",[
[0,"Where did you grow up?"],
[1,"Where do you currently live?"],
[3,"What did you do before real estate?"],
[16,"What experiences have shaped who you are?"]]],
["Your real estate experience",[
[4,"Why did you become a real estate agent?"],
[5,"How many years have you worked in real estate?"],
[2,"What areas do you serve?"],
[8,"What are your specialties?"],
[6,"What professional achievements are you proud of?"]]],
["Your personality",[
[10,"What are your hobbies and interests?"],
[7,"What languages do you speak?"],
[15,"What topics could you confidently talk about?"],
[11,"What do people frequently ask you for advice about?"]]],
["What makes you different",[
[12,"What makes your background unique?"],
[17,"What skills or experiences help you serve clients?"],
[14,"What resources can you offer potential clients?"]]],
["What you want to be known for",[
[9,"Who do you want to reach?"],
[13,"What do you want people to remember about you?"],
[18,"What would make someone want to follow you?"]]]
];
function journalHtml(){
  const saved=store.get("ws_journal",{});
  return `<div class="card" data-worksheet="journal"><h3>Your branding journal</h3>
  <p class="small muted">Your answers save automatically in this browser on this device as you type. Skip any question you are not sure about. You can come back and change answers any time.</p>
  ${JOURNAL_GROUPS.map((g,gi)=>`<details class="brand-group" ${gi===0?"open":""}><summary>${esc(g[0])}</summary>
    ${g[1].map(f=>`<label>${esc(f[1])}${f[0]===9?` <a class="small" href="#audience">Build this in Lesson 1, Target Audience and Audience Persona Builder</a>`:""}<textarea data-ws="journal:${f[0]}" rows="2" placeholder="Type here.">${esc(saved[f[0]]||"")}</textarea></label>`).join("")}
  </details>`).join("")}
  <div class="toolbar no-print">
    <button class="btn small" data-ws-copy="journal">Copy all answers</button>
    <button class="btn ghost small" data-ws-download="journal">Download</button>
    <button class="btn ghost small" data-ws-reset="journal">Reset answers</button>
  </div>
  ${genPanel("journal")}</div>`;
}

/* Brand summary generator: reads by label so grouped display order is safe.
   Template based, on this device, not live AI (labeled in the panel). */
const clean=s=>String(s||"").trim().replace(/\s+/g," ");
const cap=s=>{s=clean(s);return s?s.charAt(0).toUpperCase()+s.slice(1):s;};
const sent=s=>{s=cap(s);return s&&!/[.!?]$/.test(s)?s+".":s;};
function bullets(items){
  const list=items.map(clean).filter(Boolean);
  return list.length?list.map(x=>"- "+sent(x)).join("\n"):"- Add more answers above, then regenerate for a fuller result.";
}
if(GEN.journal){
  GEN.journal.button="Generate my personal brand summary";
  GEN.journal.heading="Generate your personal brand summary";
  GEN.journal.build=function(a,fields){
    const by={}; fields.forEach((f,i)=>{by[f.toLowerCase()]=clean(a[i]);});
    const get=(...keys)=>{for(const k of keys){for(const f in by){if(f.includes(k)&&by[f])return by[f];}}return "";};
    const market=get("areas do you serve","geographic markets")||get("currently live")||"[your market]";
    const specialty=get("specialties")||"[your specialty]";
    const client=get("who do you want to reach","ideal client")||"[your ideal client]";
    const known=get("remember about you","known for");
    const before=get("before real estate");
    const why=get("why did you become");
    const years=get("how many years","years of real estate experience");
    const achievements=get("achievements");
    const languages=get("languages");
    const unique=get("background unique","distinctive");
    const skills=get("skills or experiences");
    const resources=get("resources can you offer");
    const hobbies=get("hobbies");
    const advice=get("ask you for advice");
    const topics=get("confidently talk","talk about on camera");
    const follow=get("want to follow you");
    const grew=get("grow up"), live=get("currently live"), shaped=get("shaped who you are");
    let bioName="[Your Name]";
    try{const b=JSON.parse(localStorage.getItem("sm101_brand_bio_builder")||"{}"); if(b.name)bioName=b.name;}catch(e){}
    const summary=[
      "MY PERSONAL BRAND SUMMARY","",
      "Personal brand summary",
      known?("I help "+client+" in "+market+", and I want to be known for "+known.replace(/\.$/,"")+".")
           :("I help "+client+" in "+market+" with "+specialty+"."),"",
      "Professional background",
      bullets([before?"Before real estate: "+before:"",why?"Why real estate: "+why:"",
        grew?"Grew up in "+grew+(live?", now based in "+live:""):"",shaped?"Shaped by: "+shaped:""]),"",
      "Areas of expertise",
      bullets([specialty!=="[your specialty]"?"Specialties: "+specialty:"",
        years?"Experience: "+years:"",achievements?"Achievements: "+achievements:"",
        languages?"Languages: "+languages:""]),"",
      "What makes you different",
      bullets([unique,skills,resources?"Resources I can offer: "+resources:""]),"",
      "Personality and interests",
      bullets([hobbies?"Interests: "+hobbies:"",advice?"People ask me about: "+advice:"",
        follow?"Why follow me: "+follow:""]),"",
      "Suggested content topics",
      bullets([topics,advice?"Answer the questions people already ask me: "+advice:"",
        "Local life and market updates in "+market,
        before?"My story: from "+before+" to real estate":"My story: how I got into real estate"]),"",
      "Suggested Instagram display name",
      bioName+" | "+market+" Realtor","",
      "Suggested bio (check the 150-character limit)",
      specialty+" | "+market+"\nSamson Properties\n"+(resources?"↓ "+cap(resources):"↓ Schedule a free consultation"),"",
      "Introduction post ideas",
      bullets(["Introductory Reel: start with "+(before?("your path from "+before+" to real estate"):"one true, specific detail about you")+", then say who you help in "+market+".",
        "Introductory carousel: use the eight-slide planner in Lesson 4 with real photos.",
        "Pin the introduction post at the top of your profile."])
    ].join("\n");
    const answerLines=fields.map((f,i)=>clean(a[i])?f+" "+clean(a[i]):null).filter(Boolean).join("\n");
    const prompt=[
      "Act as my personal branding strategist. I am a real estate agent with Samson Properties. Here are my answers from a personal branding journal:",
      "",answerLines,"",
      "Using only these facts, do the following:",
      "1. Write a short personal brand summary and a one-sentence positioning statement.",
      "2. Name my three strongest differentiators and explain why each one matters to the people I want to reach.",
      "3. Suggest a searchable Instagram display name.",
      "4. Write five distinct Instagram bios within the 150-character bio limit. Include Samson Properties and a specific call to action.",
      "5. Suggest ten content topics that match my personality, market and specialties.",
      "6. Give me an introductory Reel script outline and an eight-slide introductory carousel outline.",
      "",
      "Do not invent achievements or credentials. Avoid generic phrases such as local expertise, personalized guidance, passionate about real estate, dream home or start your journey. Prioritize specific facts, personality and business objectives. Ask me about anything important that is missing instead of guessing."
    ].join("\n");
    return {summary,prompt};
  };
}

document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-brand-scroll]"); if(!b)return;
  const el=document.getElementById(b.dataset.brandScroll);
  if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
});

/* ---------- Shared pieces ---------- */
const SECTIONS=[
["brand-s1","What Is a Personal Brand?"],
["brand-s2","Personal Branding Journal"],
["brand-s3","Generate Your Personal Brand Summary"]];
const sectionHead=(n,title)=>`<h2 id="brand-s${n}" class="aud-section-head"><span>${n}</span>${esc(title)}</h2>`;

/* ---------- Lesson 2 view: personal brand only.
   Profile setup and optimization live in Lesson 4 (lesson34.js). ---------- */
register("brand",()=>{
  return head()+`
  <nav class="card aud-toc" aria-label="Lesson contents"><h2 style="margin-top:0">In this lesson</h2>
  <ol>${SECTIONS.map(s=>`<li><button type="button" data-brand-scroll="${s[0]}">${esc(s[1])}</button></li>`).join("")}</ol></nav>

  ${sectionHead(1,"What Is a Personal Brand?")}
  <div class="card"><p>Your personal brand is how people know, remember and describe you. Your background, experience, personality, interests and knowledge of your local area can all be part of your brand.</p>
  <p>Every agent has a unique mix of professional experience, personality, interests, local knowledge and life experiences. That mix is what sets you apart. A former teacher who became a Northern Virginia real estate agent has a story no one else can copy word for word. Use yours.</p>
  <div class="grid c2">
    <div class="mini-card"><h3>Generic introduction</h3><p>"Passionate about helping you find your dream home."</p><p class="small muted">This could describe almost any agent. There is nothing to remember.</p></div>
    <div class="mini-card"><h3>More specific introduction</h3><p>"Former Fairfax teacher with 12 years in the classroom, now helping first-time buyers navigate homeownership in Northern Virginia."</p><p class="small muted">Specific, truthful details help people remember you and know who you help.</p></div>
  </div>
  <p>Specific beats generic. In this lesson you will find your specific details, then turn them into a clear brand summary. In Lesson 4 you will put that brand on your profiles.</p></div>

  ${sectionHead(2,"Personal Branding Journal")}
  <p class="muted">Work through the five groups below. Open one group at a time, answer what you can, and skip the rest for now.</p>
  ${journalHtml()}

  ${sectionHead(3,"Generate Your Personal Brand Summary")}
  <div class="card"><p>Use the generator at the end of your journal above. It builds a structured summary from your own answers: your personal brand summary, professional background, areas of expertise, what makes you different, personality and interests, and suggested content topics.</p>
  <p>The summary is made on this device with a built-in template. It is not live AI. You also get a personalized prompt you can copy into ChatGPT for a deeper version.</p>
  <button type="button" class="btn small" data-brand-scroll="brand-s2">Go to my journal and generator</button></div>

  <div class="card"><h2>Ready to put your brand to work?</h2>
  <p>Your brand summary gives you the words. Next, place them where people will see them: your profile picture, display name, bio, link in bio, pinned posts and Highlights.</p>
  <p><a class="btn" href="#profiles">Put Your Personal Brand Into Action</a></p></div>
  ${footer()}`;
});
})();
