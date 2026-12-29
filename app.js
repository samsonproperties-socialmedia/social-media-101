/* Core engine. Content lists live in data.js. Section prose lives in app.js and modules.js. */
window.Hub = (function(){
const D = window.HUB_DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k,f){ try{ const v=localStorage.getItem("sm101_"+k); return v===null?f:JSON.parse(v);}catch(e){return f;} },
  set(k,v){ try{ localStorage.setItem("sm101_"+k,JSON.stringify(v)); }catch(e){} }
};
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2200); }
function copyText(text,msg){
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(()=>toast(msg||"Copied to clipboard.")); }
  else{ const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast(msg||"Copied to clipboard."); }
}
function download(name,text,type){
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:type||"text/plain"})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
/* Reusable interactive blocks */
function checklist(id,items){
  const saved=store.get("check_"+id,{});
  return `<div data-checklist="${id}">`+items.map((it,i)=>
    `<label class="check"><input type="checkbox" data-check="${id}:${i}" ${saved[i]?"checked":""}><span>${esc(it)}</span></label>`).join("")+
    `</div>`;
}
function worksheet(id,title,fields,rows){
  const saved=store.get("ws_"+id,{});
  return `<div class="card" data-worksheet="${id}"><h3>${esc(title)}</h3>`+
    fields.map((f,i)=>`<label>${esc(f)}<textarea data-ws="${id}:${i}" rows="${rows||2}" placeholder="Type here. It saves automatically on this device.">${esc(saved[i]||"")}</textarea></label>`).join("")+
    `<div class="toolbar no-print">
      <button class="btn small" data-ws-copy="${id}">Copy all answers</button>
      <button class="btn ghost small" data-ws-download="${id}">Download</button>
      <button class="btn ghost small" data-ws-reset="${id}">Reset answers</button>
    </div><p class="small muted">Saved locally in your browser as you type.</p>${genPanel(id)}</div>`;
}
function wsText(id){
  const box=document.querySelector(`[data-worksheet="${id}"]`); if(!box) return "";
  const title=box.querySelector("h3").textContent;
  const lines=[title,""];
  box.querySelectorAll("label").forEach(l=>{ const ta=l.querySelector("textarea"); if(ta && ta.value.trim()){ lines.push(l.childNodes[0].textContent.trim()); lines.push(ta.value.trim()); lines.push(""); }});
  return lines.join("\n");
}
/* ---------- Generated summaries and populated prompts ----------
   Built on the device from the user's own answers with smart templates.
   This is not live AI and no answers leave the browser. Each result also
   includes a ready-made prompt the user can paste into ChatGPT. */
const clean = s => String(s||"").trim().replace(/\s+/g," ");
const cap = s => { s=clean(s); return s ? s.charAt(0).toUpperCase()+s.slice(1) : s; };
const sent = s => { s=cap(s); return s && !/[.!?]$/.test(s) ? s+"." : s; };
const orBlank = (s,fallback) => clean(s) || fallback;
function answerBlock(fields,answers){
  return fields.map((f,i)=>clean(answers[i])?f+" "+clean(answers[i]):null).filter(Boolean).join("\n");
}
function bulletList(items){
  const list=items.map(clean).filter(Boolean);
  return list.length ? list.map(x=>"- "+sent(x)).join("\n") : "- Add more answers above, then regenerate for a fuller result.";
}
const GEN = {
  "journal":{
    button:"Generate my brand summary",
    heading:"Turn your journal into a brand summary",
    build(a,fields){
      const market=orBlank(a[2],orBlank(a[1],"[your market]"));
      const specialty=orBlank(a[8],"[your specialty]");
      const client=orBlank(a[9],"[your ideal client]");
      const known=clean(a[13]);
      const positioning = known
        ? "I help "+client+" in "+market+", and I want to be known for "+known.replace(/\.$/,"")+"."
        : "I help "+client+" in "+market+" with "+specialty+".";
      const story=[a[3]?"Before real estate: "+sent(a[3]):"",a[4]?"Why real estate: "+sent(a[4]):"",
        a[0]?"Roots: grew up in "+clean(a[0])+(clean(a[1])?", now based in "+clean(a[1])+".":"."):"",
        a[16]?"Shaped by: "+sent(a[16]):""].filter(Boolean);
      const proof=[a[5]?"Experience: "+clean(a[5]):"",a[6]?"Achievements: "+clean(a[6]):"",
        a[7]?"Languages: "+clean(a[7]):"",a[12]?"Distinctive background: "+clean(a[12]):""].filter(Boolean);
      const summary=[
        "MY BRAND SUMMARY","",
        "Positioning statement",positioning,"",
        "My story",bulletList(story),"",
        "Proof points",bulletList(proof),"",
        "Personality and connection",
        bulletList([a[10]?"Interests: "+clean(a[10]):"",a[11]?"People ask me about: "+clean(a[11]):""]),"",
        "Content I can confidently create",
        bulletList([a[15]?clean(a[15]):"",a[11]?"Answer the questions people already ask me: "+clean(a[11]):"",
          "Local life and market updates in "+market,
          "My story: "+orBlank(a[3],"how I got into real estate")]),"",
        "What I can offer and my call to action",
        bulletList([a[14]?clean(a[14]):"","Invite followers to tap the link in my bio or send me a DM to start a conversation."]),"",
        "Bio draft to refine (check the 150-character limit)",
        specialty+" | "+market+"\nSamson Properties\n"+(clean(a[14])?"↓ "+cap(a[14]):"↓ Schedule a free consultation")
      ].join("\n");
      const prompt=[
        "Act as my personal branding strategist. I am a real estate agent with Samson Properties. Here are my answers from a personal branding journal:",
        "",answerBlock(fields,a),"",
        "Using only these facts, do the following:",
        "1. Identify my three strongest differentiators and explain why each one matters to my ideal client.",
        "2. Write a one-sentence positioning statement.",
        "3. Write five distinct Instagram bios within the 150-character bio limit. Include Samson Properties and a specific call to action.",
        "4. Recommend a searchable Instagram display name separately.",
        "5. Suggest ten content topics that match my personality, market and specialties, split between personality, expertise and properties.",
        "",
        "Do not invent achievements or credentials. Avoid generic phrases such as local expertise, personalized guidance, passionate about real estate, dream home or start your journey. Prioritize specific facts, personality and business objectives. Ask me about anything important that is missing instead of guessing."
      ].join("\n");
      return {summary,prompt};
    }
  },
  "audience":{
    button:"Generate my target audience profile",
    heading:"Turn your answers into a target audience profile",
    build(a,fields){
      const market=orBlank(a[0],"[your market]");
      const focus=orBlank(a[1],"[buyers, sellers, or both]");
      const summary=[
        "MY TARGET AUDIENCE PROFILE","",
        "Who I serve",
        "I serve "+focus+" in "+market+(clean(a[2])?", with a focus on "+clean(a[2])+".":"."),"",
        "What they need most",
        bulletList([a[3]?"Questions they ask: "+clean(a[3]):"",a[4]?"Challenges they face: "+clean(a[4]):""]),"",
        "Content that serves them",
        bulletList([a[5]?clean(a[5]):"",
          a[3]?"Turn each common question into its own Reel or carousel: "+clean(a[3]):"",
          "Local guides and market updates for "+market,
          a[7]?clean(a[7]):""]),"",
        "How this supports my business",
        bulletList([a[6]?clean(a[6]):"","Every post should end with one clear next step: a comment keyword, a DM, or the link in my bio."]),"",
        "Fair Housing reminder",
        "Target by geography, services and the needs described above. Never target or exclude people based on race, color, religion, sex, disability, familial status, national origin or any other protected characteristic. Keep neighborhood descriptions objective."
      ].join("\n");
      const prompt=[
        "Help me sharpen my target audience as a real estate agent with Samson Properties. Here are my worksheet answers:",
        "",answerBlock(fields,a),"",
        "Using only these facts, do the following:",
        "1. Write a clear target audience profile: who they are, where they are, what they need and what worries them.",
        "2. List the ten questions this audience is most likely to ask, ranked by urgency.",
        "3. Turn those questions into ten social media content ideas with a hook and a call to action for each.",
        "4. Suggest two recurring content series for this audience.",
        "5. Flag anything in my answers that could raise Fair Housing concerns and suggest compliant wording.",
        "",
        "All marketing must comply with Fair Housing requirements. Target by geography, life stage needs and services offered, never by protected characteristics. Do not invent facts about me or my market."
      ].join("\n");
      return {summary,prompt};
    }
  },
  "intro-carousel":{
    button:"Generate my carousel outline",
    heading:"Turn your outline into a ready-to-build carousel",
    build(a,fields){
      const defaults=["Get to know me.","Where I am from and where I am based.","My background before real estate.",
        "Why I became a real estate agent.","My experience and specialties.","A little about my life outside real estate.",
        "My favorite local places or personal interests.","How to connect with me."];
      const slides=defaults.map((d,i)=>"Slide "+(i+1)+": "+(clean(a[i])?sent(a[i]):d+" [add your detail]"));
      const summary=[
        "MY INTRODUCTORY CAROUSEL OUTLINE","",slides.join("\n"),"",
        "Caption starter",
        "New here? Start with this. I am a Samson Properties agent, and this is the short version of who I am, where I work and how I can help. Follow along, and send me a DM any time you have a real estate question.","",
        "Before you post",
        bulletList(["Use real photos of you, your market and your life. Skip AI-generated images of yourself.",
          "One idea per slide, big readable text.",
          "Pin it to the top of your profile when it is live."])
      ].join("\n");
      const prompt=[
        "Help me polish an introductory Instagram carousel. I am a real estate agent with Samson Properties. Here is my draft outline:",
        "",answerBlock(fields,a),"",
        "Rewrite each of the eight slides in warm, specific, conversational language, one idea per slide, short enough to read on a phone. Then write a caption with a clear call to action and up to five relevant hashtags. Do not invent facts about me. Flag any slide where you need more detail from me instead of guessing."
      ].join("\n");
      return {summary,prompt};
    }
  },
  "reel":{
    button:"Generate my Reel script outline",
    heading:"Turn your plan into a script outline",
    build(a,fields){
      const topic=orBlank(a[0],"[your topic]");
      const hook=orBlank(a[3],orBlank(a[10],""));
      const points=clean(a[6])?clean(a[6]).split(/\n|;|•/).map(clean).filter(Boolean):[];
      const summary=[
        "MY REEL SCRIPT OUTLINE","",
        "Topic: "+topic,
        "Audience: "+orBlank(a[1],"[who this is for]"),
        "Objective: "+orBlank(a[2],"[what this video should do]"),"",
        "0 to 3 seconds, the hook",
        "Say: "+(hook?'"'+hook+'"':"[open with the strongest line, no long introduction]"),
        "On-screen text: "+orBlank(a[4],"[short text hook, readable with sound off]"),
        "First visual: "+orBlank(a[5],"[show the place, property or result right away]"),"",
        "Middle, deliver the value",
        points.length?points.map((p,i)=>(i+1)+". "+sent(p)).join("\n"):"- Add your key talking points above, one idea at a time, then regenerate.",
        "A-roll: "+orBlank(a[7],"you speaking to camera, vertical, eye level"),
        "B-roll to film: "+orBlank(a[8],"supporting clips that show what you are describing"),"",
        "Ending, one clear call to action",
        orBlank(a[9],"Follow along for more local real estate tips."),"",
        "Caption draft",
        orBlank(a[10],cap(topic)+". Save this, and send it to someone who needs it."),"",
        "Schedule",
        "Film: "+orBlank(a[11],"[pick a date]")+"  |  Publish: "+orBlank(a[12],"[pick a date]")
      ].join("\n");
      const prompt=[
        "Write a conversational 30 to 45 second Instagram Reel script from my plan below. I am a real estate agent with Samson Properties.",
        "",answerBlock(fields,a),"",
        "Begin with the hook, deliver the value quickly, mark where B-roll should cover my talking footage, and finish with the one call to action. Write the way a real person speaks. No long introduction, no generic marketing language, no exaggerated claims. Then give me a caption with relevant geographic keywords and up to five hashtags. Do not invent facts."
      ].join("\n");
      return {summary,prompt};
    }
  },
  "campaign":{
    button:"Generate my campaign brief",
    heading:"Turn your worksheet into a campaign brief",
    build(a,fields){
      const daily=parseFloat(String(a[7]||"").replace(/[^0-9.]/g,""));
      const days=parseFloat(String(a[8]||"").replace(/[^0-9.]/g,""));
      const total=(daily>0&&days>0)?"Estimated total budget: $"+(daily*days).toFixed(2)+" ("+clean(a[7])+" for "+clean(a[8])+").":"Add a daily budget and duration above to see the estimated total.";
      const summary=[
        "MY CAMPAIGN BRIEF","",
        "Objective: "+orBlank(a[0],"[leads, traffic, engagement or awareness]"),
        "Offer: "+orBlank(a[1],"[what people get]"),
        "Market: "+orBlank(a[2],"[geographic market]"),
        "Audience: "+orBlank(a[3],"[who should see this]"),"",
        "Creative",
        bulletList([a[4]?"Concept: "+clean(a[4]):"",a[5]?"Hook: "+clean(a[5]):"",a[6]?"Call to action: "+clean(a[6]):"",
          "Use real photos or video of you and your market. Confirm music and footage licensing."]),"",
        "Budget and timing",total,"",
        "Lead capture and follow-up",
        bulletList([a[9]?"Lead form: "+clean(a[9]):"",a[10]?"Follow-up: "+clean(a[10]):"",
          "Follow up personally and promptly with everyone who opts in."]),"",
        "How I will judge success",
        bulletList([a[11]?clean(a[11]):"","Appointments and real conversations matter more than clicks alone."]),"",
        "Compliance reminder",
        "Housing ads run under Meta's Special Ad Category, which limits targeting options. Use only permitted geographic and audience settings, never target or exclude by protected characteristics, and confirm current rules in Meta's official guidance before launching. No results are guaranteed."
      ].join("\n");
      const prompt=[
        "Act as a Meta advertising strategist for a real estate agent with Samson Properties. Here is my campaign plan:",
        "",answerBlock(fields,a),"",
        "Turn this into a launch-ready plan: campaign objective, ad set settings, three ad copy options with hooks and calls to action, a shot list for the creative, lead form questions, and a follow-up message sequence for new leads. Housing ads must use Meta's Special Ad Category. Flag anything that could violate Fair Housing requirements or Meta housing ad rules, and suggest compliant alternatives. Do not promise lead volume or results, and do not invent facts about my market or offer."
      ].join("\n");
      return {summary,prompt};
    }
  }

};
function genOutputHtml(id){
  const saved=store.get("gen_"+id,null);
  if(!saved) return `<p class="small muted" data-gen-empty="${id}">Answer the questions above, then generate. Your result is saved on this device and you can regenerate it any time your answers change.</p>`;
  return `<div data-gen-result="${id}">
    <h4>Your generated result</h4>
    <div class="gen-out">${esc(saved.summary)}</div>
    <h4>Ready-made prompt for ChatGPT</h4>
    <p class="small muted">Paste this into ChatGPT for a deeper, personalized version. It already includes your answers.</p>
    <div class="gen-out">${esc(saved.prompt)}</div>
    <div class="toolbar no-print">
      <button class="btn small" data-gen-copy-summary="${id}">Copy result</button>
      <button class="btn small" data-gen-copy-prompt="${id}">Copy prompt for ChatGPT</button>
      <button class="btn ghost small" data-gen-download="${id}">Download both</button>
      <button class="btn ghost small" data-gen-run="${id}">Regenerate</button>
      <button class="btn ghost small" data-gen-clear="${id}">Clear result</button>
    </div></div>`;
}
function genPanel(id){
  const g=GEN[id]; if(!g) return "";
  return `<div class="gen-panel" data-gen-panel="${id}">
    <h3>${esc(g.heading)}</h3>
    <p class="small muted">Generated on this device from your answers using a built-in template. It is not live AI, and your answers are never sent anywhere. You also get a ready-made prompt, already filled in with your answers, to paste into ChatGPT for a deeper version.</p>
    <div class="toolbar no-print"><button class="btn small" data-gen-run="${id}">${esc(g.button)}</button></div>
    <div data-gen-slot="${id}">${genOutputHtml(id)}</div>
  </div>`;
}
function generateFor(id){
  const g=GEN[id]; if(!g) return null;
  const box=document.querySelector(`[data-worksheet="${id}"]`);
  let fields=[],answers=[];
  if(box){
    box.querySelectorAll("label").forEach(l=>{
      const ta=l.querySelector("textarea"); if(!ta) return;
      fields.push(l.childNodes[0].textContent.trim()); answers.push(ta.value);
    });
  }
  if(!answers.some(x=>clean(x))){ toast("Answer at least one question first, then generate."); return null; }
  const result=g.build(answers,fields);
  store.set("gen_"+id,result);
  const slot=document.querySelector(`[data-gen-slot="${id}"]`);
  if(slot) slot.innerHTML=genOutputHtml(id);
  toast("Generated and saved on this device.");
  return result;
}
function copyBtn(text,label){ return `<button class="btn ghost small" data-copy="${esc(text)}">${label||"Copy"}</button>`; }
function extCard(title,url,note,btn){
  const link = url ? `<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener">${btn||"Open"}</a>` : `<span class="pill">Link to be added</span>`;
  return `<div class="card" style="margin:0"><h3>${esc(title)}</h3>${note?`<p>${note}</p>`:""}${link}</div>`;
}
const VIEWS = {}; /* id -> function returning html */
function register(id,fn){ VIEWS[id]=fn; }

function footer(){
  return `<footer><p class="wordmark">SAMSON PROPERTIES | HQ2U</p>
  <p>Social Media 101 Digital Resource Hub</p><p><strong>Rachel Vieira</strong><br>Social Media Manager at Samson Properties<br>2027</p>
  <p>Educational resources for Samson Properties agents.</p></footer>`;
}
function moduleHead(m,intro){
  return `<p class="eyebrow">${m.n?("Lesson "+m.n):"Resources"}</p><h1>${esc(m.t)}</h1><p class="serif" style="font-size:1.15rem">${esc(intro||m.d)}</p>
`;
}

/* ---------- HOME ---------- */
register("home",()=>{
  const cats=["Getting Started","Create Content","Grow Your Business"];
  return `<div class="hero"><p class="eyebrow">Samson Properties | HQ2U</p>
  <h1>Your Social Media 101 Toolkit</h1>
  <p>Welcome to the Samson Social Media Toolkit! This is your go-to resource for learning how to use social media to grow your real estate business.</p>
  <p>Learn how to set up your Instagram and Facebook accounts, write a strong Instagram bio, choose the right platforms, build a social media strategy, edit videos with CapCut and set up your link in bio.</p>
  <p>You'll also find easy-to-follow guides, links to real content examples, catchy hooks and creative ideas for your next post.</p>
  <p>Whether you're new to social media or looking to improve your skills, this toolkit will help you build your brand, connect with your audience and show up online with confidence.</p>
  <div class="toolbar"><a class="btn" href="#audience">I'm New to Social Media</a><a class="btn ghost" href="#ideas">I'm Ready to Create Content</a><a class="btn ghost" href="#linkbio">I'm Ready to Grow My Business</a><a class="btn" href="#plan">Your 30-Day Action Plan</a></div>
  </div>
  <div class="card"><h2>Why social media helps</h2><p style="font-size:1.12rem">You already have the knowledge, experience and relationships. Social media helps you share them with a larger audience.</p>
  <div class="grid c3">${[["Visibility","Help people discover you."],["Trust","Give people confidence in your abilities."],["Credibility","Show what you know."],["Community","Build meaningful connections."],["Lead generation","Start conversations with potential clients."],["Stay top of mind","Give people a reason to remember you."]].map(x=>`<div class="mini-card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div></div>
  ${cats.map(cat=>`<h2>${cat}</h2><div class="grid c2">${D.modules.filter(m=>m.cat===cat).map(m=>`<button class="mod-card" data-go="${m.id}"><span class="num">${m.n}</span><h3>${esc(m.t)}</h3><p class="muted small">${esc(m.d)}</p></button>`).join("")}</div>`).join("")}
  <section class="dashboard-resources" aria-labelledby="dashboard-resources-heading">
  <div class="section-divider" aria-hidden="true"></div>
  <p class="eyebrow">Keep handy</p>
  <h2 id="dashboard-resources-heading">Resources</h2>
  <div class="grid c3">
    ${extCard("Recommended Tools","#tools","Start here, planning and business tools with official links.","Open tools").replace('target="_blank" rel="noopener"',"")}
    ${extCard("Compliance & best practices","#compliance","Fair Housing, advertising, privacy and licensing basics.","Read").replace('target="_blank" rel="noopener"',"")}
    ${extCard("Sources & further reading","#sources","Official platform guidance and research references.","Read").replace('target="_blank" rel="noopener"',"")}
    ${extCard("Stay Connected","#connected","Follow Samson Properties and Cardinal Title Group.","Follow").replace('target="_blank" rel="noopener"',"")}
  </div>
  </section>${footer()}`;
});

/* ---------- SECTION 01 ---------- */
register("brand",()=>{
  const m=D.modules[1];
  const journal=["Where did you grow up?","Where do you currently live?","What geographic markets do you serve?","What did you do before real estate?","Why did you become a real estate agent?","How many years of real estate experience do you have?","What professional achievements are you proud of?","What languages do you speak?","What are your real estate specialties?","Who is your ideal client?","What are your hobbies and personal interests?","What do people frequently ask you for advice about?","What makes your professional background distinctive?","What do you want to be known for?","What resources can you offer potential clients?","What topics could you confidently talk about on camera?","What experiences have shaped who you are today?"];
  const bioPrompt="Act as my personal branding strategist. Interview me one question at a time to uncover what makes me distinctive as a real estate agent. Ask about my geographic market, years of experience, measurable achievements, professional background, languages, specialties, personal interests, ideal clients and available client resources.\n\nIdentify my strongest differentiators and write five distinct Instagram bios within the 150-character bio limit. Include Samson Properties and a specific call to action. Recommend a searchable display name separately.\n\nDo not invent achievements or use generic phrases such as local expertise, personalized guidance, passionate about real estate, dream home or start your journey. Prioritize specific facts, personality and business objectives.";
  return moduleHead(m)+`
  <div class="card"><h2>Discover what makes you different</h2><p>Your personal brand is how people know, remember and describe you. Your experience, personality, interests and knowledge of your local area can all be part of your brand.</p>
  <p>Every agent has a unique combination of professional experience, personality, interests, geographic expertise and life experiences. Those differentiators should inform your personal brand and your content strategy. Specific beats generic. "Former teacher, 12 years in Fairfax classrooms, now helping first-time buyers in Northern Virginia" tells a story. "Passionate about helping you find your dream home" could describe anyone.</p></div>
  <h2>Personal branding journal</h2><p class="muted">The questions cover your background, your real estate experience, your personality, what makes you different, and what you want to be known for.</p>
  ${worksheet("journal","Your branding journal",journal)}
  <h2>Instagram profile audit</h2>
  <div class="card">${checklist("audit",["My profile picture is current and authentically represents how I look in person.","My profile picture does not look artificially AI-generated.","My display name includes relevant searchable information.","My bio communicates specific differentiators.","My brokerage affiliation is clearly displayed.","My bio includes a relevant call to action.","My link in bio works.","My Instagram and Facebook professional accounts are connected.","My Highlights are organized and current.","I have pinned an introductory post.","My contact information is accurate.","Two-factor authentication is enabled."])}</div>
  <h2>Instagram bio inspiration</h2>
  <div class="grid c2">
    ${extCard("Chris Perry","https://www.instagram.com/chrisperryrealestate/?hl=en","Another real estate personal branding and Instagram bio inspiration example.","View profile")}
  </div>
  <h2>Instagram bio examples</h2>
  <p class="muted">Illustrative examples only. Replace every detail with your own accurate information and check the 150-character bio limit.</p>
  <div class="grid c2">
    ${[["Experience-focused","🏡 Northern Virginia Realtor | 12+ years\n🔑 200+ families served\n📍 Samson Properties\n↓ Explore homes in Northern Virginia"],
       ["Specialty-focused","Military relocation & first-time buyers\nFairfax, Loudoun & Arlington\nSamson Properties\n↓ Download my buyer's guide"],
       ["Personality-focused","Northern VA Realtor & mom of 2\nReal estate, local favorites & family life\nSamson Properties\n↓ Schedule a free consultation"],
       ["Professional-background-focused","Former teacher turned Northern VA Realtor\nSamson Properties\n↓ Get my first-time buyer's guide"]]
      .map(b=>`<div class="card" style="margin:0"><h3>${b[0]}</h3><p style="white-space:pre-line">${esc(b[1])}</p>${copyBtn(b[1],"Copy example")}</div>`).join("")}
  </div>
  <h2>Instagram bio AI prompt</h2>
  <div class="card anchor-card" id="prompt-02"><h3>Prompt 02: Write your Instagram bio</h3><p style="white-space:pre-line">${esc(bioPrompt)}</p>${copyBtn(bioPrompt,"Copy prompt")}</div>
  <div class="card anchor-card" id="prompt-bio-quick"><h3>Quick Instagram bio prompt</h3><p style="white-space:pre-line">${esc(D.quickBioPrompt)}</p>${copyBtn(D.quickBioPrompt,"Copy prompt")}</div>
  <h2>Create your introductory pinned post</h2>
  <p>An introductory Reel or carousel gives new profile visitors a chance to get to know you in under a minute. Three approaches work well: a trending introductory Reel, a personal storytelling carousel, or a conversational talking-head video.</p>
  <div class="grid c2"><div class="card" style="margin:0"><h3>Option 1: Introductory Reel</h3><p>Use your voice, personality and story. Speak to one new follower.</p></div><div class="card" style="margin:0"><h3>Option 2: Introductory carousel</h3><p>Use real photos and short words on each slide. Pin it to the top of your profile when it is live.</p></div></div><div class="grid c3">${D.inspiration.filter(i=>i[0].startsWith("Introductory")).map(i=>extCard(i[1],i[2],"","Watch on Instagram")).join("")}</div>
  <h3>Introductory carousel template</h3>
  ${worksheet("intro-carousel","Customize your 8-slide outline",["Slide 1: Get to know me.","Slide 2: Where I am from and where I am based.","Slide 3: My background before real estate.","Slide 4: Why I became a real estate agent.","Slide 5: My experience and specialties.","Slide 6: A little about my life outside real estate.","Slide 7: My favorite local places or personal interests.","Slide 8: How to connect with me."])}
  <div class="card"><h3>Introductory Reel framework</h3>
  <ol><li>Begin with an interesting fact, story or personal detail.</li><li>Introduce yourself and your geographic market.</li><li>Share something that makes you distinctive.</li><li>Explain what followers can expect from your content.</li><li>End with a warm invitation to follow along.</li></ol>
  <p>Avoid generic openings such as "Hi, my name is Jane, and I am a real estate agent." Stronger starts:</p>
  <ul><li>I have lived in Northern Virginia for over 20 years, and there are still places I am discovering.</li>
  <li>Before becoming a real estate agent, I spent 15 years in the classroom.</li>
  <li>If you are thinking about moving to Northern Virginia, you will want to stick around.</li>
  <li>I have moved seven times, so I know a thing or two about starting over.</li></ul>
  <p>Pin your introductory post, and where appropriate, existing high-performing content that represents your expertise or personality. You do not need three pinned posts.</p></div>
  <div class="card"><h3>Instagram Highlights</h3>
  <p>Highlights keep valuable Stories on your profile beyond their original 24-hour availability. Recommended categories: Meet Me, Buy With Me, List With Me, Client Love, Local Life and Personal Interests. You can add Travel, Family, Fitness, Faith, Fashion, Pets, Food, Hobbies or Giving Back.</p>
  <p>Clickable Story link stickers can send visitors to buyer inquiry forms, seller inquiry forms, home searches, home valuations, consultation booking pages and client resources. Keep Highlights current, remove expired information, and get permission before sharing client content.</p></div>
  <div class="card"><h3>Your link in bio is the funnel. QR codes are not.</h3>
  <p>People viewing your post are already on their phone, so a QR code on that same screen adds extra steps. Most people will not grab a second phone or screenshot your post to scan it later. On Facebook, Instagram and TikTok, send people one of two ways: <strong>tap the link in bio</strong>, or <strong>comment a keyword to get a DM</strong>. Save QR codes for printed flyers, signs, slides and TV screens. <a href="#qr-codes">See when and where to use QR codes</a>.</p></div>
  ${footer()}`;
});

/* ---------- SECTION 02 ---------- */
register("ideas",()=>{
  const m=D.modules[6];
  const cats=["All",...new Set(D.ideas.map(i=>i[1]))];
  return moduleHead(m)+`
  <div class="card"><h2>Five content formats</h2><div class="grid c3">${[["Reels","Short videos for storytelling, education and discovery."],["Carousels","Multiple slides people can swipe through."],["Stories","Short updates, polls, questions and links."],["Single-image posts","Announcements, milestones and photos."],["Live videos","Real-time conversations and Q&A sessions."]].map(x=>`<div class="mini-card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div></div>
  <div class="grid c3">
    <div class="card" style="margin:0"><h3>Personality</h3><p>Build familiarity and connection.</p></div>
    <div class="card" style="margin:0"><h3>Expertise</h3><p>Build credibility and trust.</p></div>
    <div class="card" style="margin:0"><h3>Properties</h3><p>Showcase homes and real estate opportunities.</p></div>
  </div>
  <div class="card"><h2>The 80/20 content strategy</h2>
  <p>Aim for roughly <strong>80% professional content</strong> and <strong>20% personal content</strong>. Treat it as a flexible starting point, not a strict rule. Personality should still come through in professional content, and personal content can teach or entertain beyond real estate: a useful AI tool, a money-saving discovery, a travel recommendation, a parenting tip, a favorite local restaurant, a productivity shortcut, or something interesting you recently learned.</p></div>
  <div class="anchor-card" id="inspiration">
  <h2>Real estate content inspiration library</h2>
  <p class="muted">Real examples, organized by type. Links open the original posts. Watch the first few seconds, note the hook, and look at the call to action at the end. <a class="small" href="#inspiration">Direct link to the inspiration library</a></p>
  ${[...new Set(D.inspiration.map(i=>i[0]))].map(cat=>{const intro=cat.startsWith("Introductory");return `<div${intro?' class="anchor-card" id="intro-examples"':""}><h3>${esc(cat)}</h3>${intro?'<p class="muted">Scan-ready examples for your introduction post. <a class="small" href="#intro-examples">Direct link to these examples</a></p>':""}<div class="grid c3">${D.inspiration.filter(i=>i[0]===cat).map(i=>extCard(i[1],i[2],"",i[1].includes("Reel")?"Watch Reel":"Open example")).join("")}</div></div>`}).join("")}
  </div>
  <h2>Content idea library</h2>
  <p class="muted">68 ideas, including a Listings category with format, hook and CTA for house listing content. Search, filter, save favorites, or let the generator pick for you. Always verify listing details and follow brokerage, MLS and Fair Housing rules before posting.</p>
  <input type="search" id="idea-search" placeholder="Search 68 ideas..." aria-label="Search content ideas">
  <div class="filters" id="idea-filters">${cats.map((c,i)=>`<button class="chip ${i===0?"on":""}" data-idea-cat="${esc(c)}">${esc(c)}</button>`).join("")}<button class="chip" data-idea-cat="Favorites">My favorites</button></div>
  <div class="card"><h3>Idea generator</h3>
    <label>Category<select id="gen-cat">${cats.slice(1).map(c=>`<option>${esc(c)}</option>`).join("")}</select></label>
    <button class="btn small" id="gen-btn">Give me an idea</button>
    <p id="gen-out" style="font-weight:700"></p></div>
  <div id="idea-list" class="grid c2"></div>
  <div class="card"><h3>Neighborhood spotlights</h3>
  <p>Neighborhood spotlight videos establish local expertise, introduce potential buyers to a community and provide value beyond traditional listing content. Feature local amenities, restaurants, coffee shops, parks, architecture, local businesses, community events and nearby attractions. Keep descriptions objective and follow Fair Housing guidance when discussing communities and schools.</p></div>
  <div class="card"><h2>Become a local resource</h2>
  <p>You can create valuable content about your geographic market even when you do not have an active listing: neighborhood guides, restaurants, coffee shops, local businesses, events, parks, amenities and relocation resources. Local value builds the audience that later needs an agent.</p></div>
  <div class="card"><h2>Repurpose your content</h2>
  <p>One well-planned piece can create many publishing opportunities. Example: a long-form YouTube video about Fairfax Circle becomes an Instagram Reel, a Facebook Reel, a TikTok video, an educational carousel, Instagram Stories and a local resource guide.</p>
  <p><strong>Example CTA:</strong> Comment FAIRFAX and I will send you the full neighborhood guide. ${copyBtn("Comment FAIRFAX and I will send you the full neighborhood guide.")}</p></div>
  <div class="card"><h2>Market properties creatively</h2><p>A traditional listing flyer puts every detail in one busy image. A social media listing carousel is cleaner: one room or one feature on each slide, with a reason to keep swiping.</p>
  <div class="grid c3"><div class="mini-card"><h3>Listing carousel</h3><p>One room or feature per slide. End with price, open house details and a clear next step.</p></div><div class="mini-card"><h3>Narrated walkthrough</h3><p>Film the home, then add your voice over the video.</p></div><div class="mini-card"><h3>Agent-led tour</h3><p>Start with an interesting feature and guide viewers through the home.</p></div></div>
  <p>Use accurate listing details. Get permission for photos and client stories. Follow brokerage and MLS rules.</p></div>
  <div class="card"><h2>How to find and use trends</h2><p>Save posts and audio you like. Look for a format you can adapt to real estate, not a trend you have to force. Check what is current in the <a href="https://buffer.com/resources/trending-instagram-audio/" target="_blank" rel="noopener">Buffer trending Instagram audio guide</a> and the <a href="https://www.instagram.com/shannonmckinstrie/" target="_blank" rel="noopener">Hook Hotline</a> broadcast channel from Shannon McKinstrie.</p><p>Music you can use in an organic post may not be licensed for commercial use or paid ads. Check the license before you use it to promote your business.</p></div>
  ${footer()}`;
});

/* ---------- SECTION 03 ---------- */
register("hooks",()=>{
  const m=D.modules[7];
  const cats=["All",...new Set(D.hooks.map(h=>h[1]))];
  return moduleHead(m)+`
  <div class="grid c3"><div class="card" style="margin:0"><h3>Hook</h3><p>The first words, text or image. It gives people a reason to stop scrolling.</p></div><div class="card" style="margin:0"><h3>Caption</h3><p>The words under your post. Add context, local detail and one next step.</p></div><div class="card" style="margin:0"><h3>Call to action</h3><p>One clear next step, like save this, send this, comment a word, or tap the link in bio.</p></div></div>
  <div class="card reel-card"><h2>What makes a good Reel?</h2>
  <div class="reel-row"><span class="reel-num">1</span><div><h3>Hook</h3><p>Give people a reason to stop scrolling.</p><p class="muted">"Before you spend money renovating your home, watch this."</p></div></div>
  <div class="reel-row"><span class="reel-num">2</span><div><h3>Value</h3><p>Teach something useful, entertain or tell a story.</p><p class="muted">Explain three updates sellers can consider before listing their homes.</p></div></div>
  <div class="reel-row"><span class="reel-num">3</span><div><h3>Call to action</h3><p>Give viewers a clear next step.</p><p class="muted">"Save this for when you're ready to sell."</p></div></div></div>
  <div class="card"><h2>How to keep people watching</h2><div class="grid c3">${["Cut long pauses.","Add subtitles.","Show different camera angles.","Use supporting footage.","Tell a story.","Deliver useful information throughout the video."].map(x=>`<div class="mini-card"><p><strong>${x}</strong></p></div>`).join("")}</div>
  <h3>Before you create a post</h3><ol><li>Who is it for?</li><li>What value does it provide?</li><li>Why would someone watch it?</li><li>What do I want to achieve?</li></ol></div>
  <div class="card"><h2>A complete Reel example</h2><p><strong>Spoken hook:</strong> "Before you spend money renovating your home, watch this."</p><p><strong>Text hook:</strong> 3 updates to consider before you list.</p><p><strong>Visual hook:</strong> You open the front door and walk toward the kitchen.</p><p><strong>Value:</strong> Paint, lighting and a deep clean. Explain what each one helps buyers notice.</p><p><strong>Call to action:</strong> "Save this for when you're ready to sell."</p><p><strong>Caption:</strong> Selling in Fairfax? Start with paint, lighting and a deep clean before you plan a big remodel. Save this checklist, and tap the link in my bio to schedule a free consultation. #FairfaxVA #NorthernVirginiaRealEstate</p><p>On Instagram, send people to the link in bio. On Facebook, you can also add a clickable link in the post.</p></div>
  <div class="card"><h2>Give people a reason to stop scrolling</h2>
  <p>Effective hooks combine a specific audience, a relevant topic or problem, and a compelling reason to keep watching.</p>
  <p><span class="pill">Weak</span> Homebuying tips you should know.</p>
  <p><span class="pill">Good</span> 3 mistakes first-time homebuyers make.</p>
  <p><span class="pill">Excellent</span> <strong>Buying your first home in Northern VA? These 3 mistakes could cost you thousands.</strong></p>
  <p>Specificity, geographic relevance and meaningful stakes make the final version compelling. Your content must deliver on the promise the hook makes.</p></div>
  <h2>Hook library</h2>
  <input type="search" id="hook-search" placeholder="Search hooks..." aria-label="Search hooks">
  <div class="filters" id="hook-filters">${cats.map((c,i)=>`<button class="chip ${i===0?"on":""}" data-hook-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <div id="hook-list" class="grid c2"></div>
  <div class="card"><h2>Three types of hooks</h2>
  <ul><li><strong>Verbal hook:</strong> what you say. "Buying your first home in Northern VA? Do not make these three mistakes."</li>
  <li><strong>Text hook:</strong> what appears on screen. "3 first-time buyer mistakes that cost thousands."</li>
  <li><strong>Visual hook:</strong> what the viewer sees first. You at a front door with keys, mid-tour, or pointing at the feature you are about to explain.</li></ul>
  <p>Use all three together so the message lands with sound on or off.</p></div>
  <h2>CTA library</h2>
  <p class="muted">Choose one clear primary CTA based on the purpose of the content.</p>
  <div class="grid c2">${D.ctas.map(c=>`<div class="card" style="margin:0"><span class="pill">${esc(c[0])}</span><p><strong>${esc(c[1])}</strong></p>${copyBtn(c[1])}</div>`).join("")}</div>
  <div class="card"><h2>Searchable captions: SEO and GEO in plain language</h2>
  <p><strong>SEO</strong> is for Google and platform search, like Instagram, TikTok and YouTube search. It helps search engines understand what your content is about so people can find it.</p>
  <p><strong>GEO</strong> stands for Generative Engine Optimization. It is for AI chat answers, like ChatGPT, Gemini and Google AI Overviews. It means writing and presenting your information clearly so AI tools can find you, understand what you do, and cite or recommend you when someone asks a question.</p>
  <p>Example: someone asks ChatGPT, "Who is a good first-time buyer agent in Fairfax?" GEO is everything that helps the AI know your name, your area, your specialty and why you are credible, so it can mention you in the answer.</p>
  <h3>How to do both</h3>
  <ul><li>Answer real questions clearly and directly, in captions, videos and on your website or link-in-bio page.</li>
  <li>Say your name, area and specialty the same way everywhere: profile, bio, captions, website and reviews.</li>
  <li>Use specific facts, not vague claims. Years, neighborhoods, specialties and real results are easier for search and AI to trust and quote.</li>
  <li>Use clear headings and FAQ sections on your website or link page, written the way people actually ask questions.</li>
  <li>Keep profiles accurate and current, and earn real reviews that name your area and specialty.</li>
  <li>Write content AI can quote: short, clear answers with the key fact up front.</li></ul>
  <p>Naming the places you serve still matters. That is local SEO, a separate point from GEO. Use geographic keywords and real estate terms naturally in captions, spoken words, on-screen text and YouTube titles.</p>
  <h3>Caption framework</h3>
  <ol><li>Opening hook</li><li>Useful context or perspective</li><li>Relevant geographic and real estate terminology</li><li>Clear CTA</li><li>Relevant hashtags where appropriate</li></ol>
  <p>Avoid keyword stuffing and repetitive generic captions.</p></div>
  ${footer()}`;
});

window.HubCore={D,$,esc,store,toast,copyText,download,checklist,worksheet,wsText,copyBtn,extCard,register,VIEWS,footer,moduleHead,GEN,genPanel,genOutputHtml,generateFor};
})();
