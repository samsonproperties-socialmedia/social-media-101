/* Lessons 9, 11 and 12 redesign. Load after modules.js, lessons.js,
   audience.js and brand.js, before Hub.init(). Overrides the filming,
   linkbio and leads views and registers one view per tab anchor, because
   the router in modules.js renders the view whose id matches the hash.
   Saved work keys preserved from the old views:
   sm101_ws_reel (planner, same field indices, new fields appended),
   sm101_gen_reel (generated plan), sm101_check_prefilm and
   sm101_check_prepub (same item indices, new items appended). */
(function(){
const {D,$,esc,store,toast,copyText,download,checklist,worksheet,wsText,copyBtn,extCard,register,VIEWS,footer,moduleHead,GEN,genPanel,genOutputHtml,generateFor}=window.HubCore;
const mod=id=>D.modules.find(m=>m.id===id);
const clean=s=>String(s||"").trim().replace(/\s+/g," ");
const orB=(s,f)=>clean(s)||f;

function tabs(lesson,items,active){
  return `<nav class="l9-tabs" aria-label="Lesson sections">${items.map(t=>
    `<a class="l9-tab${t[0]===active?" l9-tab-on":""}" href="#${lesson}-${t[0]}"${t[0]===active?' aria-current="page"':""}>${esc(t[1])}</a>`).join("")}</nav>`;
}
function head(lesson,intro,items,active){
  return moduleHead(mod(lesson),intro)+tabs(lesson,items,active);
}
/* Grouped checklist. Each item carries its storage index, so old
   checkmarks keep their meaning when items are regrouped. Saving is
   done once by the global change handler in modules.js (data-check).
   This file only updates the progress bar. */
function groupedChecklist(id,groups){
  const saved=store.get("check_"+id,{});
  let total=0,done=0;
  const body=groups.map(g=>{
    const items=g[1].map(it=>{
      total++; if(saved[it[0]]) done++;
      return `<label class="check"><input type="checkbox" data-check="${id}:${it[0]}" data-l9-check="${id}" ${saved[it[0]]?"checked":""}><span>${esc(it[1])}</span></label>`;
    }).join("");
    return `<div class="l9-check-group"><h3>${esc(g[0])}</h3>${items}</div>`;
  }).join("");
  const pct=total?Math.round(done/total*100):0;
  return `<div data-l9-checklist="${id}">
    <p class="small muted" data-l9-progress-text="${id}">${done} of ${total} done (${pct}%). Checkmarks save on this device.</p>
    <div class="l9-progress" role="progressbar" aria-label="Checklist progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" data-l9-progress="${id}"><i style="width:${pct}%"></i></div>
    ${body}</div>`;
}
function updateProgress(id){
  const box=document.querySelector(`[data-l9-checklist="${id}"]`); if(!box) return;
  const boxes=box.querySelectorAll("input[type=checkbox]");
  const done=[...boxes].filter(b=>b.checked).length;
  const pct=boxes.length?Math.round(done/boxes.length*100):0;
  const bar=box.querySelector(`[data-l9-progress="${id}"]`);
  if(bar){ bar.setAttribute("aria-valuenow",pct); bar.firstElementChild.style.width=pct+"%"; }
  const txt=box.querySelector(`[data-l9-progress-text="${id}"]`);
  if(txt) txt.textContent=`${done} of ${boxes.length} done (${pct}%). Checkmarks save on this device.`;
}

/* ================= LESSON 9: FILMING AND EDITING ================= */
const F9_TABS=[["plan","Plan"],["film","Film"],["edit","Edit"],["publish","Publish"]];
const F9_INTRO="Learn how to plan, film and edit professional videos using the phone you already own.";

/* Planner fields. Indices 0 to 12 match the old worksheet("reel") order
   exactly, so saved answers stay in the right boxes. Format, location
   and equipment are new and use appended indices 13, 14 and 15. */
const REEL_FIELDS={
  0:["Topic","Example: 3 closing costs first-time buyers forget",2],
  1:["Target audience","Example: first-time buyers in Fairfax",2],
  2:["Goal","Example: get comments and guide requests from new buyers",2],
  13:["Format","Talking head, walkthrough, voiceover, faceless, interview or day in the life",2],
  3:["Spoken hook","The first line you say out loud",2],
  4:["Text hook","The short words on screen at the start",2],
  5:["Visual hook","The first thing viewers see",2],
  6:["Key talking points","One point per line. Keep it to 3 or 4 points.",4],
  7:["Main footage (A-roll)","Example: me talking to the camera in the kitchen",2],
  8:["Supporting footage (B-roll)","Example: front door, street, coffee shop, closing table",2],
  14:["Location","Where you will film, and any permission you need",2],
  15:["Equipment","Example: phone, tripod, small microphone",2],
  9:["Call to action (CTA)","One next step. Example: Comment BUYER for my guide.",2],
  10:["Caption","Draft the words that go under the video",3],
  11:["Filming date","Example: Friday morning",1],
  12:["Publishing date","Example: Monday at lunch",1]
};
const REEL_SECTIONS=[
  ["1. Your idea",[0,1,2,13],"Start with one clear idea for one clear audience."],
  ["2. Your hooks",[3,4,5],'Your hook is the first few seconds. It gives people a reason to keep watching. Need ideas? Open <a href="#hooks">Lesson 8: Hooks, Captions and Calls to Action</a>.'],
  ["3. Your filming plan",[6,7,8,14,15],"Decide what you will say and what you will show before you press record."],
  ["4. Your publishing plan",[9,10,11,12],"Pick one next step for viewers, then set your dates."]
];
function reelField(idx,saved){
  const f=REEL_FIELDS[idx];
  return `<label class="l9-field">${esc(f[0])}<textarea data-ws="reel:${idx}" rows="${f[2]}" placeholder="${esc(f[1])}">${esc(saved[idx]||"")}</textarea></label>`;
}
function personaRef(){
  const p=store.get("persona_builder_v2",null);
  const t=(p&&p.text)||{};
  const strat=store.get("ws_strategy",{});
  const bits=[];
  if(clean(t.audienceType)) bits.push(["Saved audience",clean(t.audienceType)+(clean(t.market)?" in "+clean(t.market):"")]);
  if(clean(t.goals)) bits.push(["Their goals",clean(t.goals)]);
  if(clean(t.searches)) bits.push(["Questions they ask",clean(t.searches)]);
  if(clean(strat[0])) bits.push(["Strategy: who you want to reach",clean(strat[0])]);
  if(clean(strat[1])) bits.push(["Strategy: what you want to achieve",clean(strat[1])]);
  if(!bits.length) return `<div class="card"><h3>Use your saved audience</h3>
    <p>When you finish <a href="#audience">Lesson 1: Find Your Target Audience</a> and <a href="#strategy">Lesson 6: Build Your Social Media Strategy</a>, your saved audience and goals will show up here to help you plan.</p></div>`;
  return `<div class="card"><h3>Your saved audience and strategy</h3>
    ${bits.map(b=>`<p><strong>${esc(b[0])}:</strong> ${esc(b[1])}</p>`).join("")}
    ${clean(t.audienceType)?`<div class="toolbar no-print"><button class="btn ghost small" data-l9-use-audience="${esc(clean(t.audienceType)+(clean(t.market)?" in "+clean(t.market):""))}">Put my saved audience in the planner</button></div>`:""}
    <p class="small muted">From Lesson 1 and Lesson 6, saved on this device.</p></div>`;
}
function planTab(){
  const saved=store.get("ws_reel",{});
  return `${personaRef()}
  <div class="card" data-worksheet="reel"><h3>Plan your Reel</h3>
  <p>Fill in what you can. Short answers are fine. Your answers save automatically on this device as you type.</p>
  ${REEL_SECTIONS.map((s,i)=>`<details ${i===0?"open":""}><summary>${esc(s[0])}</summary>
    <p class="l9-hint">${s[2]}</p>${s[1].map(idx=>reelField(idx,saved)).join("")}</details>`).join("")}
  <div class="toolbar no-print">
    <button class="btn small" data-ws-copy="reel">Copy all answers</button>
    <button class="btn ghost small" data-ws-download="reel">Download</button>
    <button class="btn ghost small" data-ws-reset="reel">Reset answers</button>
  </div>
  <div class="gen-panel">
    <h3>Generate My Reel Plan</h3>
    <p class="small muted">Built on this device from your answers with a template. It is not live AI, and your answers are never sent anywhere. You also get a ready-made prompt, already filled in with your answers, to paste into ChatGPT for a deeper version.</p>
    <div class="toolbar no-print"><button class="btn small" data-l9-gen="reel">Generate My Reel Plan</button></div>
    <div data-gen-slot="reel">${genOutputHtml("reel")}</div>
  </div></div>
  <p class="muted">Next step: <a href="#filming-film">Film your video</a>. Need a topic first? Browse <a href="#ideas">Lesson 7: Content Ideas and Inspiration</a>.</p>`;
}
function buildReelPlan(a){
  const topic=orB(a[0],"[your topic]");
  const points=clean(a[6])?String(a[6]).split(/\n|;/).map(clean).filter(Boolean):[];
  const caption=clean(a[10])||(topic.charAt(0).toUpperCase()+topic.slice(1)+". Save this, and send it to someone who needs it."+(clean(a[9])?" "+clean(a[9]):""));
  const summary=[
    "MY REEL PLAN","",
    "Concept",
    "Topic: "+topic,
    "Format: "+orB(a[13],"[talking head, walkthrough, voiceover, faceless, interview or day in the life]"),
    "Goal: "+orB(a[2],"[what this video should do]"),"",
    "Audience",
    orB(a[1],"[who this video is for]"),"",
    "Hook (first few seconds)",
    "Say: "+(clean(a[3])?'"'+clean(a[3])+'"':"[open with your strongest line, no long introduction]"),
    "Text on screen: "+orB(a[4],"[short text hook, easy to read with sound off]"),
    "First visual: "+orB(a[5],"[show the home, place or result right away]"),"",
    "Talking points",
    points.length?points.map((p,i)=>(i+1)+". "+p).join("\n"):"- Add your key talking points, one idea at a time, then generate again.","",
    "Shot list",
    "Main footage: "+orB(a[7],"you speaking to the camera, vertical, at eye level"),
    "Location: "+orB(a[14],"[where you will film]"),
    "Equipment: "+orB(a[15],"phone, and a tripod if you have one"),"",
    "Supporting footage (B-roll)",
    orB(a[8],"[clips that show what you are talking about]"),"",
    "Call to action",
    orB(a[9],"Follow along for more local real estate tips."),"",
    "Caption draft",
    caption,"",
    "Dates",
    "Film: "+orB(a[11],"[pick a date]"),
    "Publish: "+orB(a[12],"[pick a date]")
  ].join("\n");
  const labels=Object.keys(REEL_FIELDS).map(Number).sort((x,y)=>x-y)
    .filter(i=>clean(a[i])).map(i=>REEL_FIELDS[i][0]+": "+clean(a[i])).join("\n");
  const prompt=[
    "Write a conversational 30 to 45 second Instagram Reel script from my plan below. I am a real estate agent with Samson Properties.",
    "",labels,"",
    "Begin with the hook, deliver the value quickly, mark where supporting footage (B-roll) should cover my talking footage, and finish with the one call to action. Write the way a real person speaks. No long introduction, no generic marketing language, no exaggerated claims. Then give me a caption with relevant local and real estate keywords and up to five hashtags. Do not invent facts."
  ].join("\n");
  return {summary,prompt};
}

function photo(src,alt,caption){
  return `<figure class="l9-photo"><img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.style.display='none'"><figcaption>${caption}</figcaption></figure>`;
}
function filmTab(){
  const styles=[
    ["Talking head","You speak to the camera.","You want to build trust and share what you know.","Answer one buyer question from your car or office."],
    ["Walkthrough","You guide viewers through a home or place.","A listing or local spot is the star.","Start at the front door and end with the best room."],
    ["Voiceover","You record your voice over footage later.","The footage is strong but the sound was not.","Narrate a quiet home tour after you film it."],
    ["Faceless","Text or voice over footage, with no face on camera.","You do not want to be on camera yet.","Show a neighborhood street with tips on screen."],
    ["Interviews","You ask questions on camera.","A lender, inspector or local owner can teach with you.","Ask a lender one question buyers always ask."],
    ["Day in the life","Short clips of your real work day.","You want people to know and remember you.","Showings, coffee, paperwork and a closing."]];
  return `<div class="card"><h2>You Can Start With Your Phone</h2>
  <p>Expensive equipment is unnecessary for getting started. The phone you already own can film clear, professional video. Good light, clear sound and a steady shot matter more than a fancy camera.</p></div>
  <h2>Six things that make phone video look professional</h2>
  <div class="l9-grid2">
    <div class="card l9-card"><h3>1. Face the light</h3>
      <div class="l9-photo-pair">
        ${photo("assets/photos/filming-lighting-good.jpg","Agent facing a window, face bright and clear",'<span class="l9-tag l9-tag-good">Do this</span> Face a window. Light falls on your face.')}
        ${photo("assets/photos/filming-lighting-bad.jpg","Agent with a bright window behind them, face dark",'<span class="l9-tag l9-tag-bad">Avoid</span> Window behind you. Your face goes dark.')}
      </div>
      <p>Stand or sit facing a window. Never put the bright window behind you.</p></div>
    <div class="card l9-card"><h3>2. Camera at eye level</h3>
      ${photo("assets/photos/filming-eyelevel.jpg","Phone on a tripod at eye level in front of an agent","Eye level looks natural and confident.")}
      <p>Prop your phone up so the camera is level with your eyes. Look into the camera lens, not at yourself on screen.</p></div>
    <div class="card l9-card"><h3>3. Film vertical</h3>
      ${photo("assets/photos/filming-vertical.jpg","Phone held upright filming a vertical video","Tall video fills the phone screen.")}
      <p>Hold your phone upright for Reels, TikTok and Shorts. Leave a little space above your head.</p></div>
    <div class="card l9-card"><h3>4. Clear audio</h3>
      ${photo("assets/photos/filming-audio.jpg","Agent speaking close to a phone in a quiet room","Close and quiet beats loud and far away.")}
      <p>Pick a quiet place and stay close to the phone. Turn off fans and TVs. Clear sound keeps people watching.</p></div>
    <div class="card l9-card"><h3>5. Keep it steady</h3>
      ${photo("assets/photos/filming-tripod.jpg","Phone on a small tripod on a table","A small tripod or a stack of books both work.")}
      <p>Use a simple tripod when you can. No tripod yet? Prop your phone on books or a shelf.</p></div>
    <div class="card l9-card"><h3>6. Before you record</h3>
      <ul><li>Clean the camera lens with a soft cloth.</li>
      <li>Check your battery, and bring a charger if needed.</li>
      <li>Record a short test clip.</li>
      <li>Watch it and listen to it. Fix light or sound now, not later.</li>
      <li>Speak like you are talking to one client. Film a second take. It is usually better.</li></ul></div>
  </div>
  <h2>Filming styles: pick the one that fits</h2>
  <div class="l9-grid3">${styles.map(s=>`<div class="card l9-card"><h3>${esc(s[0])}</h3>
    <p><strong>What it is:</strong> ${esc(s[1])}</p><p><strong>Use it when:</strong> ${esc(s[2])}</p>
    <p><strong>Real estate example:</strong> ${esc(s[3])}</p></div>`).join("")}</div>
  <div class="card"><h2>Do not want to be on camera?</h2>
  <p>That is okay. Start with voiceover or faceless videos: home tours, local places and supporting clips with your voice or text on screen. Photo posts work too. You can add your face later, when you are ready. Find ideas that do not need your face in <a href="#ideas">Lesson 7: Content Ideas and Inspiration</a>.</p></div>
  <h2>A-roll and B-roll</h2>
  <div class="l9-grid2">
    <div class="card l9-card"><h3>A-roll: your main footage</h3>
    <p>You speaking to the camera. This carries your message and builds trust.</p></div>
    <div class="card l9-card"><h3>B-roll: your supporting footage</h3>
    <p>Clips that show what you are talking about: opening a front door, walking through a kitchen, a neighborhood street, pouring coffee, reviewing documents, touring a property, visiting a local business. Check the license before using any stock footage or music for business.</p></div>
  </div>
  <div class="card"><h3>How they fit together</h3>
  <div class="l9-timeline" role="img" aria-label="Simple video timeline: hook on camera, B-roll of a kitchen, tip on camera, B-roll of the street, call to action on camera">
    <span class="l9-clip">Hook<br>A-roll</span><span class="l9-clip l9-clip-b">Kitchen<br>B-roll</span>
    <span class="l9-clip">Your tip<br>A-roll</span><span class="l9-clip l9-clip-b">Street<br>B-roll</span>
    <span class="l9-clip">Call to action<br>A-roll</span></div>
  <p class="small muted">A simple pattern: talk, show, talk, show, invite. Your voice can keep playing while B-roll is on screen.</p></div>
  <div class="card"><h2>Instagram safe zones</h2>
  <div class="l9-safe">
    <figure><img src="assets/instagram-safe-zones.png" alt="Instagram Reel safe zones: text hook near the top, eyes in the middle, captions in the lower third">
    <figcaption class="small muted">Keep the important parts where people can see them.</figcaption></figure>
    <div class="l9-safe-points">
      <div class="l9-safe-point"><h3>Text Hook</h3><p>Position your opening text near the upper part of the video, leaving room for the platform's interface.</p></div>
      <div class="l9-safe-point"><h3>Eye Position</h3><p>Keep your eyes and face clearly visible within the frame.</p></div>
      <div class="l9-safe-point"><h3>Captions &amp; Subtitles</h3><p>Place subtitles above the bottom interface so viewers can read them easily.</p></div>
    </div>
  </div>
  <p>Always preview your video in the app before you post. Buttons and labels move and change, and each platform interface is a little different. If text sits under a button, move it.</p></div>
  <h2>Pre-filming checklist</h2>
  <div class="card">${groupedChecklist("prefilm",[
    ["Lighting",[[0,"Lighting checked: face a window or use a soft light."],[7,"No bright window or light behind you."]]],
    ["Audio",[[1,"Audio checked: quiet room, phone close, test clip recorded."],[8,"Fans, TV and other background noise turned off."]]],
    ["Camera",[[2,"Framing checked: vertical, eye level, headroom is balanced."],[9,"Lens cleaned and background checked for clutter or private papers."]]],
    ["Script",[[3,"Script or talking points prepared."],[10,"Hook said out loud once before recording."]]],
    ["Location and permissions",[[4,"Location scouted and permission confirmed if needed."],[11,"People in the video know they are being filmed and agree to it."]]],
    ["Equipment",[[5,"Equipment ready: charged phone, tripod, microphone if using one."],[12,"Charger or battery pack packed if you will film a lot."]]],
    ["Shot list",[[6,"Shot list written, including B-roll."],[13,"One wide shot and a few close-up details planned."]]]
  ])}</div>
  <p class="muted">Filmed your clips? Next: <a href="#filming-edit">Edit with CapCut</a>.</p>`;
}

function editTab(){
  const steps=[
    ["Create a new project","Open CapCut and start a new project. Give it a name you will recognize, like the topic and date."],
    ["Import your footage","Add the clips you filmed. Put them in the order you want viewers to see them."],
    ["Trim clips and remove pauses","Cut each clip down to the useful part. Remove long pauses between sentences so the video keeps moving."],
    ["Remove filler words","Cut extra ums, ahs and repeated starts where you can. Small cuts are fine. Your voice should still sound natural."],
    ["Start with your strongest line","Move your best line to the very start. Do not open with a long hello. Viewers decide in the first few seconds."],
    ["Add B-roll","Place supporting clips over your talking footage where they help show your point. Your voice can keep playing underneath."],
    ["Record a voiceover if needed","Narrate over footage when the original sound is weak, or when you filmed without speaking. Record in a quiet room, close to the microphone."],
    ["Add automatic captions, then correct them","Let CapCut create captions from your voice. Then read every caption and fix errors, especially names, addresses and numbers. Captions help people watch with the sound off."],
    ["Add your text hook",`Put your short opening text near the top of the video. Need a stronger hook? See <a href="#hooks">Lesson 8: Hooks, Captions and Calls to Action</a>.`],
    ["Adjust audio and add licensed music","Make your voice clear and keep music low under it. Only use music you are allowed to use for business. Check the license before you post."],
    ["Export clean and vertical","Export at 1080 by 1920, the tall size for Reels. Check the finished video for any watermark and remove it before posting if your plan allows. Watch the full export once before you publish."]];
  return `<div class="card"><h2>Learn to Edit With CapCut</h2>
  <p>CapCut is a free-to-start video editor for your phone and computer. Pick the tutorial that matches how you like to work. Both teach the same basic steps below.</p>
  <div class="l9-grid2">
    <div class="card l9-card"><h3>Edit on your desktop</h3>
    <p>A bigger screen makes trimming and captions easier to see.</p>
    <p><a class="btn small" href="https://www.youtube.com/watch?v=j5_471mO14c" target="_blank" rel="noopener">Watch the desktop tutorial</a></p></div>
    <div class="card l9-card"><h3>Edit on your phone</h3>
    <p>Edit right where you filmed. Good for quick videos on the go.</p>
    <p><a class="btn small" href="https://www.youtube.com/watch?v=0ec1MLyVz3Q" target="_blank" rel="noopener">Watch the phone tutorial</a></p></div>
  </div>
  <p><a class="btn ghost small" href="https://www.capcut.com/download-guidance" target="_blank" rel="noopener">Download CapCut</a></p></div>
  <div class="card"><h2>Before and after editing</h2>
  <h3>Before: one long clip</h3>
  <div class="l9-timeline" role="img" aria-label="Before editing: a long clip with a slow hello, pauses and filler words">
    <span class="l9-clip l9-clip-gap">Slow hello</span><span class="l9-clip">Talking</span>
    <span class="l9-clip l9-clip-gap">Pause</span><span class="l9-clip">Talking</span>
    <span class="l9-clip l9-clip-gap">Um, repeat</span><span class="l9-clip">Good point, late</span></div>
  <h3>After: tight, clear, captioned</h3>
  <div class="l9-timeline" role="img" aria-label="After editing: strongest line first, B-roll, captions and a clear call to action">
    <span class="l9-clip">Strongest line</span><span class="l9-clip l9-clip-b">B-roll</span>
    <span class="l9-clip">Tip + captions</span><span class="l9-clip l9-clip-b">B-roll</span>
    <span class="l9-clip">Call to action</span></div>
  <p class="small muted">Conceptual illustration of a video timeline. This is not a CapCut screenshot. Editing mostly means cutting the slow parts and helping viewers follow along.</p></div>
  <h2>The 11 editing steps</h2>
  ${steps.map((s,i)=>`<details ${i===0?"open":""}><summary><span class="l9-step-num">${i+1}</span>${esc(s[0])}</summary><p>${s[1]}</p></details>`).join("")}
  <div class="card"><h2>Desktop or phone: what is different?</h2>
  <table><tr><th></th><th>Desktop</th><th>Phone</th></tr>
  <tr><td><strong>Screen</strong></td><td>Bigger. Easier to see small cuts and caption text.</td><td>Smaller. Zoom in to check details.</td></tr>
  <tr><td><strong>Controls</strong></td><td>Mouse and keyboard. Faster for many small cuts.</td><td>Touch. Simple taps and drags, good for quick edits.</td></tr>
  <tr><td><strong>Your clips</strong></td><td>You move clips from your phone to the computer first.</td><td>Clips are already on the phone you filmed with.</td></tr>
  <tr><td><strong>Best for</strong></td><td>Longer videos and batch editing several videos.</td><td>Quick videos and editing between appointments.</td></tr></table>
  <p class="small muted">Screens and buttons change as apps update, so follow the tutorials above for current steps. The editing ideas stay the same on both.</p></div>
  <p class="muted">Making a photo carousel instead? Carousel design is covered with content ideas in <a href="#ideas">Lesson 7</a>.</p>
  <p class="muted">Edited and exported? Next: <a href="#filming-publish">Before you publish</a>.</p>`;
}
function publishTab(){
  return `<div class="card"><h2>Before You Publish</h2>
  <p>Run through this list before every post. It takes two minutes and prevents most mistakes. Need a stronger opening or caption? See <a href="#hooks">Lesson 8: Hooks, Captions and Calls to Action</a>. After you post, track what happens in <a href="#results">Lesson 14: Understand Your Social Media Results</a>.</p></div>
  <div class="card">${groupedChecklist("prepub",[
    ["Video quality",[
      [0,"Strong opening hook in the first two seconds."],
      [1,"Clear single message."],
      [2,"Readable captions, errors corrected."],
      [3,"Clear audio."],
      [11,"Vertical video, 1080 by 1920, clean with no watermark."],
      [12,"Text and captions clear of the top and bottom buttons in the preview."],
      [13,"Full video watched once from start to finish."]]],
    ["Caption and call to action",[
      [5,"Clear CTA."],
      [4,"Relevant geographic terminology included."],
      [14,"Caption adds useful context instead of repeating the video word for word."],
      [15,"A few relevant hashtags, no keyword stuffing."]]],
    ["Cover",[
      [16,"Cover title is short and readable at phone size."],
      [17,"Your face or the home is clear and not covered by the title."],
      [18,"Cover matches what the video is really about."]]],
    ["Accuracy and compliance",[
      [6,"Accurate information, verified."],
      [7,"Brokerage advertising requirements met."],
      [8,"Fair Housing compliance checked."],
      [9,"Client permissions obtained."],
      [10,"Music and footage licensing appropriate."]]]
  ])}</div>
  <p class="muted">All checked? Post it, reply to comments, then review your numbers in <a href="#results">Lesson 14</a>.</p>`;
}
function filmingView(tab){
  const body=tab==="film"?filmTab():tab==="edit"?editTab():tab==="publish"?publishTab():planTab();
  return head("filming",F9_INTRO,F9_TABS,tab)+body+footer();
}
register("filming",()=>filmingView("plan"));
F9_TABS.forEach(t=>register("filming-"+t[0],()=>filmingView(t[0])));

/* ================= LESSON 11: LINK IN BIO ================= */
const B11_TABS=[["include","What to Include"],["choose","Choose Your Website Option"],["build","Build Your Website"],["test","Add and Test Your Link"]];
const B11_INTRO="Give visitors one clear place to take the next step.";

/* Phone mockup carried over from modules.js linkBioExample, same data
   and markup, shown only here in Lesson 11. */
function linkBioMockup(){
  const icon=(paths)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const stars=`<span class="bio-stars" aria-label="5 out of 5 stars">${"&#9733;".repeat(5)}</span>`;
  const reviews=[
    ["Rachel made buying our first home feel simple. She explained every step and never rushed us.","Sarah M.","First-time buyer, Fairfax"],
    ["She priced our home right, marketed it beautifully, and kept us updated the whole way.","David and Priya K.","Sellers, Vienna"],
    ["Responsive, honest, and so knowledgeable about Northern Virginia neighborhoods.","Marcus T.","Buyer, Manassas"]];
  return `<div class="card bio-example-card">
    <div class="bio-example-copy">
      <span class="pill">Illustrative example</span>
      <h2>What an elevated link-in-bio page can look like</h2>
      <p>Not just a list of links. A real mini website: your photo, your proof, your listings, and one clear next step for every visitor.</p>
      <ul>
        <li><strong>Lead with you.</strong> A real headshot, your market, and your brokerage, right at the top.</li>
        <li><strong>Consultation first.</strong> Your highest-value action sits above everything else.</li>
        <li><strong>Buyer and seller paths.</strong> Separate cards, separate forms, cleaner follow-up.</li>
        <li><strong>Show proof.</strong> Client reviews and a featured listing build trust before anyone calls.</li>
        <li><strong>Give something free.</strong> A guide turns a casual visitor into a lead.</li>
      </ul>
      <p class="small muted">Scroll inside the phone to see the full page. This is an educational mockup using Rachel's headshot as the example profile. Demo only: buttons do not link anywhere, and the reviews, listing and details shown are fictional and illustrative. Yours would connect to your booking page, home search, valuation page, inquiry forms, real reviews and phone number.</p>
    </div>
    <div class="bio-phone" role="img" aria-label="Educational mockup of a link-in-bio page using Rachel Vieira as the example profile at Samson Properties, with consultation, home search, valuation, buyer and seller cards, a featured listing, illustrative client reviews, a free guide, and call or text buttons.">
      <div class="bio-notch"></div>
      <div class="bio-screen">
        <div class="bio-hero">
          <img class="bio-photo" src="assets/rachel-headshot.jpg" alt="Rachel Vieira">
          <p class="bio-name">Rachel Vieira</p>
          <p class="bio-sub">Educational mockup<br><span>Samson Properties</span></p>
          <p class="bio-tag">Example profile only. Replace this with your own market, proof and links.</p>
          <div class="bio-socials" aria-hidden="true">
            <span>${icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>')}</span>
            <span>${icon('<path d="M14 8h2.5V4.5H14A4.5 4.5 0 0 0 9.5 9v2.5H7V15h2.5v6H13v-6h2.6l.5-3.5H13V9a1 1 0 0 1 1-1z"/>')}</span>
            <span>${icon('<rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" fill="currentColor" stroke="none"/>')}</span>
            <span>${icon('<path d="M14 4v9.5a3.8 3.8 0 1 1-3-3.7"/><path d="M14 4c.4 2.6 2 4.3 4.8 4.6"/>')}</span>
          </div>
        </div>
        <div class="bio-body">
          <span class="bio-link primary"><span class="bio-ico">${icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')}</span><span class="bio-link-text"><strong>Schedule a Free Consultation</strong><small>Free 30 minute call. No pressure, just a plan.</small></span><span class="bio-arrow" aria-hidden="true">&#8250;</span></span>
          <span class="bio-link"><span class="bio-ico">${icon('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>')}</span><span class="bio-link-text"><strong>Explore Homes for Sale in Northern Virginia</strong><small>Fairfax, Vienna, Manassas and beyond</small></span><span class="bio-arrow" aria-hidden="true">&#8250;</span></span>
          <span class="bio-link"><span class="bio-ico">${icon('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>')}</span><span class="bio-link-text"><strong>What's My Home Worth?</strong><small>Get a free, no-obligation valuation</small></span><span class="bio-arrow" aria-hidden="true">&#8250;</span></span>
          <div class="bio-duo">
            <span class="bio-mini"><span class="bio-ico">${icon('<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M17 6l3 3M14.5 8.5l2.5 2.5"/>')}</span><strong>I'm Looking to Buy</strong><small>Start your home search</small></span>
            <span class="bio-mini"><span class="bio-ico">${icon('<path d="M12 21v-8"/><path d="M12 13H5l2.5-3L5 7h7z"/><path d="M12 10h7l-2.5-3L19 4h-7z"/>')}</span><strong>I'm Looking to Sell</strong><small>Price, prep and list with a plan</small></span>
          </div>
          <div class="bio-listing">
            <div class="bio-listing-art" aria-hidden="true">
              <svg viewBox="0 0 260 110" preserveAspectRatio="xMidYMax slice"><circle cx="218" cy="26" r="15" fill="#ffe9b8" opacity=".9"/><path d="M0 110 L52 58 L96 92 L140 48 L196 88 L260 52 L260 110 Z" fill="rgba(255,255,255,.16)"/><g fill="#ffffff"><path d="M86 110 V66 l34-24 34 24 v44 h-22 V84 a12 12 0 0 0-24 0 v26z" opacity=".95"/><rect x="96" y="70" width="10" height="10" rx="1.5" fill="#0872BA"/><rect x="134" y="70" width="10" height="10" rx="1.5" fill="#0872BA"/></g><path d="M30 110 v-22 M22 92 a9 9 0 1 1 16 0z M222 110 v-26 M213 88 a10 10 0 1 1 18 0z" stroke="#dff1fb" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
              <span class="bio-badge">Featured listing</span>
            </div>
            <div class="bio-listing-copy">
              <strong>Charming colonial in Fairfax</strong>
              <small>4 bed &middot; 3 bath &middot; Updated kitchen, big backyard</small>
              <span class="bio-listing-cta">View the listing &#8250;</span>
            </div>
          </div>
          <div class="bio-reviews-head"><strong>What clients are saying</strong>${stars}<small>Illustrative reviews</small></div>
          ${reviews.map(r=>`<div class="bio-review">${stars}<p>&ldquo;${r[0]}&rdquo;</p><small><strong>${r[1]}</strong> &middot; ${r[2]}</small></div>`).join("")}
          <span class="bio-guide"><span class="bio-ico">${icon('<path d="M12 4v11M7.5 11 12 15.5 16.5 11"/><path d="M4 19h16"/>')}</span><span class="bio-link-text"><strong>Free Northern Virginia Homebuyer Guide</strong><small>Comment BUYER or tap to download</small></span><span class="bio-arrow" aria-hidden="true">&#8250;</span></span>
          <div class="bio-contact">
            <span>${icon('<path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4z"/>')} Call Me</span>
            <span>${icon('<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>')} Text Me</span>
          </div>
          <p class="bio-foot">Samson Properties</p>
          <p class="bio-legal">Illustrative example. Equal Housing Opportunity.</p>
        </div>
      </div>
    </div>
  </div>`;
}
function includeTab(){
  const buttons=[
    ["Schedule a consultation","Your most valuable next step. Put it first. Say what happens: a free call to talk about goals, questions, timeline and next steps."],
    ["Explore homes","A link to search available homes in your market."],
    ["Home valuation","For owners who are curious what their home is worth."],
    ["Buyer form","A short form for people who want to buy. Name, contact info, area and timeline is enough to start."],
    ["Seller form","A short form for people who want to sell. Keep it separate from the buyer form so follow-up stays clean."],
    ["Guides and resources","Free downloads like a buyer guide or seller checklist. A guide turns a casual visitor into a lead."],
    ["Reviews","Real client reviews that build trust before anyone calls. Never invent reviews."],
    ["Contact","Call, text and email buttons that work in one tap."]];
  return `<div class="card"><h2>What is a link in bio?</h2>
  <p>It is the one link on your Instagram profile. It should help a visitor take the next step without hunting for it. Think of it as a small website: your photo, your market, your brokerage, and clear buttons for buyers, sellers and people who just want a guide.</p></div>
  ${linkBioMockup()}
  <h2>Buttons to include, in this order</h2>
  <div class="l9-grid2">${buttons.map((b,i)=>`<div class="card l9-card"><h3><span class="l9-step-num">${i+1}</span>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join("")}</div>
  <div class="card"><h2>At the top and bottom</h2>
  <ul><li><strong>Top:</strong> your real headshot, your name, your market and Samson Properties.</li>
  <li><strong>Bottom:</strong> your social media links, brokerage affiliation and any required disclosures.</li>
  <li>Keep it short. If everything is important, nothing stands out. One clear first button wins.</li></ul>
  <p class="muted">Ready to pick how to build it? <a href="#linkbio-choose">Choose your website option</a>.</p></div>`;
}

function chooseTab(){
  const opts=[
    ["Your existing website, including BoldTrail","https://boldtrail.com","Open BoldTrail",
     ["You may already have it. Link straight to it.","Home search, valuation and inquiry tools can already be connected.","Leads can flow into your CRM for follow-up."],
     ["Design and layout follow your website setup.","You may need brokerage help to change pages or forms."],
     "Depends on your brokerage setup. Ask what is already included before you pay for anything else.",
     "Lowest. Copy your website link into your profile."],
    ["Linktree","https://linktr.ee","Open Linktree",
     ["Ready-made page. Fast to set up from a template.","Free plan lets you start today."],
     ["Free version has limited design choices and shows Linktree branding.","It is a list of links, not a full mini website."],
     "Free plan available. Paid plans start at $9/month, or $7/month billed yearly (checked December 2026). Check current pricing before you pay.",
     "Low. Pick a template, add your links."],
    ["Liinks.co","https://liinks.co","Open Liinks.co",
     ["Ready-made page with more design control, forms and blocks.","Looks more like a mini website than a plain link list."],
     ["There is no free plan. Your page goes live on a paid plan after the trial."],
     "Starter is $5/month ($48/year). Pro is $12/month. A 14-day trial is available (checked December 2026). Check current pricing before you pay.",
     "Low. Pick a template, add your buttons and forms."],
    ["Custom website with AI, hosted on GitHub Pages","https://pages.github.com/","GitHub Pages",
     ["Fully customized around your brand, like the mockup in this lesson.","Free hosting with no monthly fee.","You own the page and can change anything."],
     ["More setup steps than a template tool.","Working forms need a separate form service."],
     "Free hosting on GitHub Pages. A custom domain or form service may cost extra if you choose them.",
     "Medium, with help. Use the copyable prompt in the next tab and Muse will interview you and build it. No coding experience needed."]];
  return `<div class="card"><h2>Four ways to get your link-in-bio page</h2>
  <p>Start with whichever fits your comfort level and budget. You can always upgrade later. If you already have an agent website, including a BoldTrail website, you can link straight to it and skip the rest.</p></div>
  <div class="l9-compare">${opts.map(o=>`<div class="card"><h3>${esc(o[0])}</h3>
    <p><strong>Advantages</strong></p><ul>${o[3].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <p><strong>Limitations</strong></p><ul>${o[4].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <p><strong>Cost:</strong> ${esc(o[5])}</p>
    <p><strong>Effort:</strong> <span class="l9-effort">${esc(o[6])}</span></p>
    <p><a class="btn small" href="${esc(o[1])}" target="_blank" rel="noopener">${esc(o[2])}</a></p></div>`).join("")}</div>
  <div class="card"><h2>Simple way to choose</h2>
  <ul><li>Already have a good agent website? Link to it.</li>
  <li>Want the fastest free start? Linktree.</li>
  <li>Want a polished ready-made page and do not mind $5/month? Liinks.co.</li>
  <li>Want the mockup look, fully yours, with free hosting? Build custom with AI.</li></ul>
  <p class="muted">Building custom? Go to <a href="#linkbio-build">Build your website</a>. Using a ready-made page? Set it up, then go to <a href="#linkbio-test">Add and test your link</a>.</p></div>`;
}
function buildTab(){
  const prompt=D.prompts[14][2];
  return `<div class="card"><h2>You do not have to set any of this up alone</h2>
  <p>Ask Muse to set it up for you. Muse can help you choose between Liinks.co and Linktree, set up your page, and write your buttons and bio. Or ask Muse to build and publish a fully customized free website for you with GitHub Pages, with no coding experience needed on your part.</p></div>
  <h2>Copyable website-building prompt</h2>
  <div class="card"><span class="pill">Prompt 15 from Lesson 10</span>
  <p>Copy the full prompt and paste it into Muse. Muse will interview you one question at a time, build the site, and walk you through publishing it.</p>
  <div class="l9-prompt">${esc(prompt)}</div>
  <div class="toolbar no-print">${copyBtn(prompt,"Copy the full prompt")}</div></div>
  <div class="card"><h2>Publishing steps with GitHub Pages</h2>
  <ol><li>Create a GitHub account at <a href="https://github.com" target="_blank" rel="noopener">github.com</a>.</li>
  <li>Create a new repository for your website, for example yourname-website.</li>
  <li>Add your website files, starting with index.html.</li>
  <li>Open repository Settings, then Pages, and choose the branch to publish from.</li>
  <li>Save and wait for GitHub Pages to publish your site.</li>
  <li>Copy your live website URL from the Pages settings.</li>
  <li>Test the website on your phone, not just your computer.</li>
  <li>Connect an appropriate form service so inquiries reach your email.</li>
  <li>Submit a test inquiry and confirm you receive it.</li>
  <li>Add the website URL to Instagram and Facebook.</li>
  <li>For future updates, edit the files in your repository and commit the changes. The live site updates automatically.</li></ol>
  <p><a class="btn small" href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a>
  <a class="btn ghost small" href="https://docs.github.com/en/pages" target="_blank" rel="noopener">Official documentation</a></p></div>
  <div class="card"><h2>Before you publish, check these four things</h2>
  <ul><li><strong>Branding:</strong> your real headshot, your name, your market and colors that match your profiles. Real photos build trust. Skip AI-generated images of yourself.</li>
  <li><strong>Mobile first:</strong> most visitors tap from Instagram on a phone. Buttons must be big, text must be readable, and nothing should need zooming.</li>
  <li><strong>Forms and privacy:</strong> GitHub Pages hosts static websites, so working inquiry forms require an external form service. Ask only for what you need, tell people what happens with their information, and never expose private credentials, API keys or sensitive client information in public repositories.</li>
  <li><strong>Brokerage identification:</strong> show Samson Properties clearly, with required disclosures and Equal Housing information, following brokerage advertising rules.</li></ul>
  <p class="muted">Page live? Finish with <a href="#linkbio-test">Add and test your link</a>.</p></div>`;
}
function testTab(){
  return `<div class="l9-grid2">
  <div class="card l9-card"><h2>Add your link on Instagram</h2>
  <ol><li>Copy your live link.</li>
  <li>Open your profile and tap Edit profile.</li>
  <li>Paste the link in the website or links area.</li>
  <li>Save, then open your profile like a visitor and tap the link.</li></ol></div>
  <div class="card l9-card"><h2>Add your link on Facebook</h2>
  <ol><li>Copy your live link.</li>
  <li>Open your Facebook Page and find the intro or website area.</li>
  <li>Paste the link and save.</li>
  <li>View your Page like a visitor and tap the link.</li></ol></div></div>
  <p class="small muted">Screens and labels change as apps update. If a label looks different, look for the website or links field in your profile settings.</p>
  <h2>Final test checklist</h2>
  <div class="card">${groupedChecklist("linkbio_test",[["Test like a visitor",[
    [0,"Link opens from my Instagram profile."],
    [1,"Link opens from my Facebook Page."],
    [2,"Every button opens the right page. No broken links."],
    [3,"Schedule a consultation button works."],
    [4,"Explore homes and home valuation buttons work."],
    [5,"Buyer form test sent and received."],
    [6,"Seller form test sent and received."],
    [7,"Guide download works."],
    [8,"Reviews link shows my real reviews."],
    [9,"Call, text and email buttons reach me."],
    [10,"Page looks right on my phone. Big buttons, readable text."],
    [11,"Samson Properties name and required disclosures show on the page."],
    [12,"My link is saved on my Instagram and Facebook profiles."]]]])}</div>
  <p class="muted">All checked? Your page is ready to promote. Learn how it turns views into leads in <a href="#leads">Lesson 12: Generate Leads and Automate Messages</a>.</p>`;
}
function linkbioView(tab){
  const body=tab==="choose"?chooseTab():tab==="build"?buildTab():tab==="test"?testTab():includeTab();
  return head("linkbio",B11_INTRO,B11_TABS,tab)+body+footer();
}
register("linkbio",()=>linkbioView("include"));
B11_TABS.forEach(t=>register("linkbio-"+t[0],()=>linkbioView(t[0])));

/* ================= LESSON 12: LEADS AND AUTOMATION ================= */
const L12_TABS=[["journey","From Views to Leads"],["magnets","Lead Magnets"],["manychat","ManyChat & Automation"],["followup","Follow Up With Your Leads"]];
const L12_INTRO="Turn views into conversations, then follow up in person.";

function journeyTab(){
  const steps=[["Discovery","Reels, shares, local searches and recommendations"],
    ["Profile Visit","They tap your name to see who you are"],
    ["Trust","Educational content, personality and expertise"],
    ["Interest","Stories, Highlights, saves and comments"],
    ["Inquiry","A form, a DM or a consultation request"],
    ["Personal Follow-Up","You reply yourself and build the relationship"]];
  return `<div class="card"><h2>Words to know</h2>
  <ul><li><strong>Lead:</strong> a person who shows interest and gives you a way to follow up.</li>
  <li><strong>Direct message (DM):</strong> a private message on Instagram or Facebook.</li>
  <li><strong>Lead magnet:</strong> a useful free resource, like a buyer guide, that someone asks for.</li>
  <li><strong>Automation:</strong> a tool sends a set message when someone comments a keyword.</li></ul></div>
  <h2>How a viewer becomes a lead</h2>
  <div class="card"><div class="l9-flow" role="img" aria-label="Journey from Discovery to Profile Visit to Trust to Interest to Inquiry to Personal Follow-Up">
  ${steps.map((s,i)=>`${i?'<span class="l9-flow-arrow" aria-hidden="true">&#8594;</span>':""}<div class="l9-flow-step"><strong>${esc(s[0])}</strong><span class="small">${esc(s[1])}</span></div>`).join("")}
  </div>
  <p>Views alone do not pay bills. Each step gives the person a reason to take the next one. Your job is to make every next step clear and easy.</p></div>
  <h2>Two ways people can inquire</h2>
  <div class="l9-grid2">
    <div class="card l9-card"><h3>1. Tap your link in bio</h3>
    <p>Your link-in-bio page holds your consultation button, home search, valuation, buyer and seller forms and free guides. One tap from your profile, and the form does the asking.</p>
    <p><a class="btn small" href="#linkbio">Build your page in Lesson 11</a></p></div>
    <div class="card l9-card"><h3>2. Comment a keyword, get a DM</h3>
    <p>Your post says: "Comment BUYER and I will send you my free homebuyer's guide." They comment, the guide lands in their messages, and a conversation starts.</p>
    <p><a class="btn small" href="#leads-manychat">Set this up with ManyChat</a></p></div>
  </div>
  <div class="card"><p><strong>Example:</strong> You post a buyer education Reel and ask viewers to comment BUYER for a buyer's guide. You send the guide, then follow up in person when it fits. Start with manual replies so you learn what people ask. Add automation after the resource and your reply are ready.</p>
  <p class="small muted">Wondering about QR codes on social posts? See the <a href="#qr-codes">QR code guidance in Lesson 8</a>.</p></div>`;
}
function magnetsTab(){
  const byKeyword={}; D.leadMagnets.forEach(l=>byKeyword[l[1]]=l[0]);
  const cats=[
    ["Buyer guides","A step-by-step guide that explains the buying process in plain words.","First-time buyers and people planning a move.","Buying your first home in Fairfax? Start with these 5 steps.","BUYER",["BUYER","MOVE","NEW"]],
    ["Seller checklists","A simple list of what to fix, clean and prepare before listing.","Homeowners thinking about selling in the next year.","Selling this spring? Do these 7 things before you list.","SELL",["SELL","VALUE"]],
    ["Neighborhood guides","Local spots, parks, schools info and what daily life looks like in one area. Keep descriptions objective.","People moving to or curious about your market.","Moving to Fairfax? Here are the local spots I send every client.","FAIRFAX",["FAIRFAX"]],
    ["Market reports","A short, dated update on prices, inventory and what it means for buyers and sellers. Cite your source.","Buyers, sellers and past clients who own homes.","Fairfax homes are sitting longer. Here is the number that matters.","MARKET",["MARKET"]],
    ["Home maintenance checklists","Seasonal tasks that protect a home, organized by month or season.","Homeowners, including your past clients.","5 home tasks to do before winter, in one checklist.","CHECKLIST",["CHECKLIST"]],
    ["Listing information","Price, photos, showing times and open house details for a specific home.","Buyers watching a listing or planning to tour.","Just listed in Vienna. Comment for price, photos and showing times.","HOME",["HOME","TOUR"]]];
  return `<div class="card"><h2>Make the resource before you promote it</h2>
  <p>A lead magnet only works if it is ready to send. Finish the guide or checklist first, then post about it. Only message people who asked or agreed to hear from you.</p></div>
  ${cats.map(c=>`<details><summary>${esc(c[0])} <span class="pill">Keyword: ${esc(c[4])}</span></summary>
    <p><strong>What it provides:</strong> ${esc(c[1])}</p>
    <p><strong>Who it helps:</strong> ${esc(c[2])}</p>
    <p><strong>Example hook:</strong> "${esc(c[3])}"</p>
    <p><strong>Keyword:</strong> <span class="l9-keyword">${esc(c[4])}</span></p>
    <div class="toolbar no-print">${copyBtn("Comment "+c[4]+" and I will send it to you.","Copy call to action")}</div>
    <h3>From the lead magnet library</h3>
    ${c[5].map(k=>`<p><strong>${esc(byKeyword[k]||k)}</strong> &middot; Keyword: <span class="l9-keyword">${esc(k)}</span> ${copyBtn("Comment "+k+" and I will send it to you.","Copy CTA")}</p>`).join("")}
  </details>`).join("")}
  <p class="muted">Picked your resource? Deliver it by DM with <a href="#leads-manychat">ManyChat automation</a>, or add it to your <a href="#linkbio">link-in-bio page</a>.</p>`;
}
function manychatTab(){
  const flow=[["Your Reel","You teach one useful thing"],
    ["Comment BUYER","Viewer comments the keyword"],
    ["Automated DM","ManyChat sends your message"],
    ["Guide received","They open your resource"],
    ["You follow up","Personally, like a human"]];
  const msgs=[
    ["The automated DM that delivers the guide","Hi [Name], thanks for commenting. Here is my free first-time homebuyer guide: [link]. It covers the steps, costs and timelines most buyers ask about. Reply here if a question comes up. I read every message myself."],
    ["One gentle follow-up question","Quick question so I can help: are you hoping to buy this year, or just starting to learn? Either way is fine."],
    ["If they reply with interest","That helps, thank you. Would a free 30 minute call be useful? We can talk through your goals, questions and timeline, with no pressure. Here is my booking link: [link]."]];
  return `<div class="card"><h2>How comment-to-DM automation works</h2>
  <div class="l9-flow" role="img" aria-label="Flow: your Reel, viewer comments BUYER, automated DM delivers the guide, they receive it, you follow up personally">
  ${flow.map((s,i)=>`${i?'<span class="l9-flow-arrow" aria-hidden="true">&#8594;</span>':""}<div class="l9-flow-step"><strong>${esc(s[0])}</strong><span class="small">${esc(s[1])}</span></div>`).join("")}
  </div>
  <p><strong>Resource ready first.</strong> Finish your guide and your message before you turn on automation. Automation delivers the resource. You build the relationship.</p></div>
  <div class="card"><h2>ManyChat, step by step</h2>
  <ol><li>Create a ManyChat account and connect an eligible Instagram or Facebook professional account.</li>
  <li>Create a new automation and choose the comment-to-DM trigger.</li>
  <li>Select the specific post or Reel, or apply it to future posts.</li>
  <li>Choose one clear keyword, such as BUYER.</li>
  <li>Write the automated message in your own voice, with the resource link or file.</li>
  <li>Add an optional follow-up question or inquiry link.</li>
  <li>Test the automation with your own account before promoting it.</li>
  <li>Review replies personally. Automation delivers the resource; you build the relationship.</li></ol>
  <p><a class="btn small" href="https://manychat.com" target="_blank" rel="noopener">Open ManyChat</a>
  <a class="btn ghost small" href="https://help.manychat.com/" target="_blank" rel="noopener">ManyChat Help Center</a></p>
  <p class="small muted">Free tier available; paid plans raise limits. Check current pricing and platform messaging rules in the Help Center, because rules change.</p></div>
  <h2>Example messages you can copy</h2>
  ${msgs.map(m=>`<div class="card"><h3>${esc(m[0])}</h3><div class="l9-msg">${esc(m[1])}</div>${copyBtn(m[1],"Copy message")}</div>`).join("")}
  <div class="card"><h2>Test before you promote</h2>
  <ol><li>Comment your keyword on the post from your own account or a friend's account.</li>
  <li>Confirm the DM arrives and the resource link opens.</li>
  <li>Reply to the DM and confirm you can see and answer it.</li>
  <li>Check the spelling of your keyword in the post, caption and automation. They must match.</li></ol>
  <p>Follow applicable platform messaging requirements. Only message people who engaged or consented, include privacy information where you collect contact details, and never sell or share lead information without permission.</p></div>`;
}
function followupTab(){
  const examples=[
    ["1. Respond fast, like a person","Hi [Name], thanks for reaching out. I am glad the guide was useful. What part are you working on right now?"],
    ["2. Deliver what you promised","Here is the seller preparation checklist I mentioned: [link]. Page 2 has the fixes that matter most before photos."],
    ["3. Ask one helpful question","Are you hoping to move this year, or are you still in the learning stage? Your answer helps me send the right information, nothing extra."],
    ["4. Offer a consultation","Would a free 30 minute call help? We can talk about your goals, questions, timeline and next steps. No pressure either way. Here is my booking link: [link]."],
    ["5. Organize every lead","Save the name, contact info, what they asked for and your next follow-up date in your CRM, such as BoldTrail, or a simple spreadsheet. Future you will be glad you did."]];
  return `<div class="card"><h2>Automation starts it. You finish it.</h2>
  <p>People inquire because they trust you, not because a tool messaged them. Reply personally, be helpful, and keep it simple. A same-day reply beats a perfect reply next week.</p></div>
  ${examples.map(e=>`<div class="card"><h3>${esc(e[0])}</h3><div class="l9-msg">${esc(e[1])}</div>${copyBtn(e[1],"Copy example")}</div>`).join("")}
  <div class="card"><h2>A simple follow-up rhythm</h2>
  <ul><li><strong>Same day:</strong> thank them and deliver the resource.</li>
  <li><strong>Next day or two:</strong> ask one helpful question.</li>
  <li><strong>A few days later:</strong> share one useful tip or offer a consultation.</li>
  <li><strong>Then:</strong> keep helping through your content. Do not spam. If they ask you to stop, stop.</li></ul></div>
  <div class="card"><h2>Privacy and consent</h2>
  <ul><li>Only message people who engaged or agreed to hear from you.</li>
  <li>Tell people what happens with their information when you collect it.</li>
  <li>Collect only what you need, and honor opt-outs right away.</li>
  <li>Never sell or share lead information without permission.</li>
  <li>Keep lead details in your CRM or a private file, not in public posts or shared documents.</li></ul>
  <p class="muted">Track which posts create real inquiries in <a href="#results">Lesson 14: Understand Your Social Media Results</a>.</p></div>`;
}
function leadsView(tab){
  const body=tab==="magnets"?magnetsTab():tab==="manychat"?manychatTab():tab==="followup"?followupTab():journeyTab();
  return head("leads",L12_INTRO,L12_TABS,tab)+body+footer();
}
register("leads",()=>leadsView("journey"));
L12_TABS.forEach(t=>register("leads-"+t[0],()=>leadsView(t[0])));

/* ---------- Events owned by this file (registered once) ---------- */
if(!window.__l9Bound){
  window.__l9Bound=true;
  document.addEventListener("change",e=>{
    const chk=e.target.closest("[data-l9-check]");
    if(chk) updateProgress(chk.dataset.l9Check);
  });
  document.addEventListener("click",e=>{
    const gen=e.target.closest("[data-l9-gen]");
    if(gen){
      const a={};
      document.querySelectorAll("[data-ws^='reel:']").forEach(el=>{ a[el.dataset.ws.split(":")[1]]=el.value; });
      if(!Object.values(a).some(v=>clean(v))){ toast("Answer at least one question first, then generate."); return; }
      const result=buildReelPlan(a);
      store.set("gen_reel",result);
      const slot=document.querySelector('[data-gen-slot="reel"]');
      if(slot) slot.innerHTML=genOutputHtml("reel");
      toast("Generated and saved on this device.");
      return;
    }
    const use=e.target.closest("[data-l9-use-audience]");
    if(use){
      const box=document.querySelector("[data-ws='reel:1']");
      if(box){
        if(clean(box.value) && !confirm("Replace the target audience already in your planner?")) return;
        box.value=use.dataset.l9UseAudience;
        box.dispatchEvent(new Event("input",{bubbles:true}));
        toast("Saved audience added to your planner.");
      }
    }
  });
}
window.Lesson91112={filmingView,linkbioView,leadsView,buildReelPlan};
})();
