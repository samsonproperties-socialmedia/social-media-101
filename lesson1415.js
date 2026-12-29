/* Lessons 14 and 15 redesign. Load after modules.js and lessons.js, before Hub.init().
   Registers "results" and "plan", replacing the earlier versions of those two views.
   Tab anchors: #results, #results-metrics, #results-success, #results-analyze, #results-tracker.
   The shared router does not know the suffix hashes, so this file handles them itself. */
(function(){
const {D,$,esc,store,toast,copyText,download,register,footer,moduleHead}=window.HubCore;
const mod=id=>D.modules.find(m=>m.id===id)||{id:id,n:"",t:id,d:""};
const hasDom=typeof document!=="undefined"&&document&&typeof document.addEventListener==="function";
const confirmBox=msg=>typeof window!=="undefined"&&typeof window.confirm==="function"?window.confirm(msg):true;
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
function monthLabel(v){
  const m=/^(\d{4})-(\d{2})$/.exec(String(v||""));
  return m?MONTHS[Number(m[2])-1]+" "+m[1]:"";
}
function currentMonth(){
  const d=new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
}
function num(v){
  if(v===null||v===undefined||String(v).trim()==="")return null;
  const n=parseFloat(String(v).replace(/,/g,"").replace(/[^0-9.\-]/g,""));
  return isNaN(n)?null:n;
}
function fmtNum(n){
  if(n===null||n===undefined||isNaN(n))return "";
  return Number.isInteger(n)?n.toLocaleString("en-US"):String(Math.round(n*100)/100);
}
function netAudience(rec){
  const s=num(rec&&rec.audience&&rec.audience.start),e=num(rec&&rec.audience&&rec.audience.end);
  return (s===null||e===null)?null:e-s;
}
function baseUrl(){
  try{return String(location.href).split("#")[0];}catch(e){return "";}
}

/* ================= LESSON 14: RESULTS ================= */
const TABS=[
  ["metrics","Understand Your Metrics"],
  ["success","What Success Looks Like"],
  ["analyze","Analyze & Improve"],
  ["tracker","Monthly Performance Tracker"]
];
function tabFromHash(){
  try{
    const h=String(location.hash||"").slice(1);
    const m=/^results-(metrics|success|analyze|tracker)$/.exec(h);
    return m?m[1]:(h==="results"?"metrics":null);
  }catch(e){return null;}
}
function resultsHead(active){
  return moduleHead(mod("results"),"Learn what your numbers mean, see what is working and improve your content over time.")+
  `<nav class="l1415-tabs no-print" role="tablist" aria-label="Lesson 14 sections">`+
  TABS.map(t=>`<a role="tab" aria-selected="${t[0]===active}" class="l1415-tab${t[0]===active?" l1415-tab-on":""}" href="#results-${t[0]}" data-l1415-tab="${t[0]}">${esc(t[1])}</a>`).join("")+
  `</nav>`;
}

/* ---------- Tab 1: Understand Your Metrics ---------- */
const METRICS=[
["Views","The total number of times your content was played or shown. One person can count more than once."],
["Reach","The number of accounts that saw your content at least once."],
["Watch time","How long people spent watching your video. Check the label to see if it is a total or an average."],
["Likes","Quick taps that show a fast, positive reaction."],
["Comments","Written replies. Comments show conversation, questions and real interest."],
["Shares","Times people sent your post to someone else or shared it. A share says, this is worth passing on."],
["Saves","Times people saved your post to come back to it. Saves often mean your content was useful."],
["Profile visits","Times people tapped through to your profile to learn more about you."],
["Follows","New people who chose to follow your account."],
["Link clicks","Taps on your link in bio or on a link in a post."],
["Inquiries","Messages, forms or calls from people asking about buying, selling or working with you. Count them the same way each month."],
["Appointments","Booked calls, consultations or showings that came from your social media."],
["Closings","Closed deals you can reasonably connect to social media. These can take months, so note where each client first found you."]
];
function tabMetrics(){
  return `<div class="card"><h2>Where to find your numbers</h2>
  <p>Insights are the built in reports inside Instagram, Facebook and Meta Business Suite. You need a professional Instagram account and a Facebook business Page. If your account is not set up yet, start with <a href="#profiles">Lesson 4: Set Up &amp; Optimize Your Social Media Profiles</a>.</p>
  <div class="grid c3">
    <div class="mini-card"><h3>Instagram Insights</h3><ol>
      <li>Open Instagram and go to your profile.</li>
      <li>Tap <strong>Professional dashboard</strong>, or tap the menu and look for <strong>Insights</strong>.</li>
      <li>Pick a date range, such as the last 30 days.</li>
      <li>Tap a post or Reel, then tap <strong>View insights</strong> to see that one post.</li></ol>
      <p class="small">Names on screen can change. Check the <a href="https://help.instagram.com/" target="_blank" rel="noopener">Instagram Help Center</a> for current steps.</p></div>
    <div class="mini-card"><h3>Facebook Page Insights</h3><ol>
      <li>Open Facebook and go to your business Page.</li>
      <li>Look for <strong>Professional dashboard</strong> or <strong>Insights</strong>.</li>
      <li>Pick the same date range you use for Instagram.</li>
      <li>Open your content list to see which posts did best.</li></ol>
      <p class="small">Use your Page, not your personal profile. A personal profile does not give you the same reports.</p></div>
    <div class="mini-card"><h3>Meta Business Suite</h3><ol>
      <li>Go to <a href="https://business.facebook.com/" target="_blank" rel="noopener">Meta Business Suite</a> and sign in.</li>
      <li>Choose your business, your Facebook Page and your Instagram account.</li>
      <li>Open <strong>Insights</strong> in the menu.</li>
      <li>Set your date range, then look at overview, content and audience.</li></ol>
      <p class="small">Need help? Use the <a href="https://www.facebook.com/business/help" target="_blank" rel="noopener">Meta Business Help Center</a>.</p></div>
  </div>
  <p class="small muted">Beginner tip: always use the same date range and the same platform when you compare two months. Write the numbers down once a month in the <a href="#results-tracker" data-l1415-tab="tracker">Monthly Performance Tracker</a> tab.</p></div>

  <div class="card"><h2>What each metric means</h2>
  <div class="l1415-table-wrap"><table class="l1415-table"><thead><tr><th>Metric</th><th>What it means in plain words</th></tr></thead>
  <tbody>${METRICS.map(m=>`<tr><td><strong>${esc(m[0])}</strong></td><td>${esc(m[1])}</td></tr>`).join("")}</tbody></table></div></div>

  <div class="card l1415-callout"><h2>Views and reach are not the same</h2>
  <p><strong>Reach</strong> counts accounts. <strong>Views</strong> count plays or shows. The same person can watch your Reel three times. That can be 3 views but only 1 account reached.</p>
  <p>Example: 100 views could come from 60 accounts, because some people watched more than once. That is normal, not a mistake.</p>
  <p>Each platform defines its numbers in its own way, and labels can change over time. Compare Instagram with Instagram and Facebook with Facebook, using the same date range. Do not treat a view on one platform as exactly the same as a view on another.</p></div>`;
}

/* ---------- Tab 2: What Success Looks Like ---------- */
function tabSuccess(){
  const goals=[
    ["Grow awareness","More people in your market know your name and what you do.",["Reach","Views","Shares","Profile visits"]],
    ["Build trust","People see that you know your market and that you are easy to talk to.",["Saves","Comments","Profile visits","Follows","Replies to your Stories"]],
    ["Generate leads","Interested people take a clear next step toward working with you.",["Profile visits","Link clicks","Inquiries","Qualified leads","Appointments"]],
    ["Grow your audience","The right local people choose to follow you and stay.",["Follows","Reach","Shares","Profile visits"]]
  ];
  return `<div class="card"><h2>More followers does not always mean more business</h2>
  <p>These two accounts are made up examples. Look at what people do, not just how many followers there are.</p>
  <div class="grid c2 l1415-equal">
    <div class="card l1415-account"><span class="pill">Illustrative example</span><h3>Account A</h3>
      <p class="l1415-big">80,000 followers</p>
      <ul><li>About 10 likes per post</li><li>About 1 comment per post</li><li>About 3 inquiries per week</li></ul></div>
    <div class="card l1415-account"><span class="pill">Illustrative example</span><h3>Account B</h3>
      <p class="l1415-big">850 followers</p>
      <ul><li>40 to 100 likes per post</li><li>10 to 20 comments per post</li><li>4 to 10 inquiries per week</li></ul></div>
  </div>
  <p><strong>A smaller audience of genuinely interested people can be more valuable than a large audience that does not care.</strong> Local followers who comment, save, share and ask questions are worth more than a big number with no action behind it.</p></div>

  <div class="card"><h2>The same post can be a win or a miss</h2>
  <div class="grid c2 l1415-equal">
    <div class="card l1415-account"><h3>Reel A</h3><p class="l1415-big">100,000 views</p><p>0 inquiries</p></div>
    <div class="card l1415-account"><h3>Reel B</h3><p class="l1415-big">2,000 views</p><p>3 inquiries</p></div>
  </div>
  <p>Which one worked better? It depends on the goal. If the goal was awareness, Reel A put your name in front of far more people. If the goal was leads, Reel B did the job, because three people reached out. Judge each post by the job you gave it.</p></div>

  <h2>Pick the goal first, then pick the numbers</h2>
  <div class="grid c2 l1415-equal">${goals.map(g=>`<div class="card l1415-goal"><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p>
    <p><strong>Track these:</strong></p><ul>${g[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>

  <div class="card l1415-callout"><h2>Not every post needs to bring a lead</h2>
  <p>Some posts teach. Some posts help people get to know you. Some posts keep you top of mind with past clients and friends. Those posts build the trust that makes a future inquiry happen. A healthy account mixes awareness, trust and lead posts. See <a href="#strategy">Lesson 6: Build Your Social Media Strategy</a> for how to plan that mix.</p></div>`;
}

/* ---------- Tab 3: Analyze and Improve ---------- */
const SCENARIOS=[
["Low reach","The hook may be unclear, the topic may not fit your audience, or the post may not give people a reason to stop.","Test a clearer first line that names the place and the person it helps. Try a local topic your audience already asks about."],
["People stop watching early","The start may be slow, the promise may be unclear, or there may be a long introduction before the value.","Say the main point in the first few seconds. Cut pauses. Add captions and on screen text."],
["High views, few profile visits","The post was fun or interesting, but people may not know who you are, where you work or why to follow you.","Say your name and market in the video. End with one next step, such as follow for local tips or tap the link in bio."],
["High profile visits, few follows","People were curious, but your photo, bio or pinned posts may not make it clear who you help.","Improve your bio, pin an introduction post and tidy your Highlights. See Lesson 4."],
["Lots of saves","People found the post useful enough to keep. Checklists, guides and clear steps often get saved.","Make it a series. Post a follow up. Offer the full guide with a comment keyword or link."],
["Lots of shares","People thought someone else needed to see it. Local guides and relatable posts often get shared.","Make more local, helpful posts. Ask people to send it to someone who is moving or thinking about it."],
["High engagement, few inquiries","People like the content but may not be ready, may not see a next step, or may be other agents instead of local clients.","Add one soft next step, such as a free guide or a DM keyword. Check that your topics speak to buyers and sellers in your market."],
["Link clicks, few submissions","Your page or form may be hard to use on a phone, ask for too much, or not match what the post promised.","Open the page on your phone and test it. Shorten the form. Make the headline match your post."],
["Inquiries, few appointments","Follow up may be slow, the next step may be unclear, or some inquiries may not be ready yet.","Reply fast and in person. Offer two clear times to talk. Make booking simple, and keep a kind follow up plan."]
];
function tabAnalyze(){
  return `<div class="card"><h2>What a pattern might mean</h2>
  <p>Use this table to form a guess, then test it. These are possible reasons, not diagnoses. One post rarely proves anything. Look for the same pattern across several posts.</p>
  <div class="l1415-table-wrap"><table class="l1415-table"><thead><tr><th>What you see</th><th>Possible reasons</th><th>What to test next</th></tr></thead>
  <tbody>${SCENARIOS.map(s=>`<tr><td><strong>${esc(s[0])}</strong></td><td>${esc(s[1])}</td><td>${esc(s[2])}</td></tr>`).join("")}</tbody></table></div></div>

  <div class="card"><h2>Study your best 3 to 5 posts from the last 30 days</h2>
  <p>Open Insights, sort by what matters for your goal, and look at your top posts side by side. Ask these questions:</p>
  <ul>
    <li>What was the topic, and who was it for?</li>
    <li>What was the first line or hook?</li>
    <li>Was it a Reel, a carousel, a photo or a Story? How long was it?</li>
    <li>Did people save it, share it or comment on it? Which one was strongest?</li>
    <li>Did it bring profile visits, follows, link clicks or inquiries?</li>
    <li>What call to action did you use?</li>
    <li>What do the top posts have in common?</li>
    <li>What is one thing you can repeat, and one thing you can test?</li>
  </ul>
  <div class="l1415-callout"><h3>Example: Northern Virginia neighborhood guides</h3>
  <p>Say your neighborhood guides keep getting the most saves, shares and profile visits. The pattern is clear. Local, useful content is working. Make it a series, one neighborhood at a time. Keep descriptions objective and follow Fair Housing guidance. End each guide with one next step, such as comment the neighborhood name for the full guide.</p></div></div>

  <div class="card"><h2>Check who is really watching</h2>
  <p>In Insights, look at your audience age ranges, top locations, most active times, follower growth and how people respond in comments and messages. Then compare what you see with the persona you built in <a href="#audience">Lesson 1: Find Your Target Audience</a>.</p>
  <ul>
    <li>Are viewers mostly in the areas you serve?</li>
    <li>Do the questions in your comments match the questions in your persona?</li>
    <li>Are you reaching buyers and sellers, or mostly other agents?</li>
    <li>Do active times match when you post? Test a new time for a few weeks.</li>
  </ul>
  <p>Insights describe the audience you have now, not always the audience you want. Small accounts can swing a lot from one post, so look at a full month. Use audience information to plan better content. Never use it to exclude people or steer clients.</p></div>

  <div class="card"><h2>Your monthly review, in 5 steps</h2>
  <ol class="l1415-steps">
    <li><strong>Gather your numbers.</strong> Use the same platform and date range each month. Fill in the tracker tab.</li>
    <li><strong>Compare with your own last month.</strong> Your progress is the benchmark that matters.</li>
    <li><strong>Study your best 3 to 5 posts.</strong> Look for the pattern, not just the biggest number.</li>
    <li><strong>Pick one thing to repeat and one thing to test.</strong> Small tests teach you more than changing everything at once.</li>
    <li><strong>Plan next month.</strong> Choose topics, formats and calls to action based on what you learned.</li>
  </ol>
  <p>There is no single good number that fits every agent, market and goal, and no post or plan can promise leads or closings. Compare your account with your own past months, and let real inquiries and appointments tell you if the work is paying off.</p></div>

  <div class="grid c3">
    <div class="card" style="margin:0"><h3>Lesson 1: Find Your Target Audience</h3><p>Compare your real audience with the people you want to reach.</p><a class="btn small" href="#audience">Open Lesson 1</a></div>
    <div class="card" style="margin:0"><h3>Lesson 6: Build Your Social Media Strategy</h3><p>Turn what you learn into next month's topics and rhythm.</p><a class="btn small" href="#strategy">Open Lesson 6</a></div>
    <div class="card" style="margin:0"><h3>Lesson 12: Generate Leads &amp; Automate Messages</h3><p>Turn interest into conversations, then follow up in person.</p><a class="btn small" href="#leads">Open Lesson 12</a></div>
  </div>`;
}

/* ---------- Tab 4: Monthly Performance Tracker ---------- */
const PLAN_QUESTIONS=[
"What worked best this month?",
"What will I do more of next month?",
"What will I stop or change?",
"What one thing will I test next month?",
"What topics will I post about next month?"
];
const TOP_FIELDS=[
["link","Post link","text"],["title","Title or first line","text"],["topic","Topic","text"],["format","Format","text"],
["views","Views","number"],["reach","Reach","number"],["saves","Saves","number"],["shares","Shares","number"],
["inquiries","Inquiries","number"],["learned","What I learned","textarea"]
];
let idSeq=0;
function newId(){return "m"+Date.now().toString(36)+"-"+(++idSeq)+"-"+Math.floor(Math.random()*1e6).toString(36);}
function blankTop(){const t={};TOP_FIELDS.forEach(f=>t[f[0]]="");return t;}
function blankRecord(month){
  return {id:newId(),legacy:false,
    period:{month:month||"",monthLabel:"",platform:"",posts:""},
    audience:{start:"",end:"",reach:"",views:""},
    engagement:{likes:"",comments:"",shares:"",saves:"",avgWatch:""},
    business:{profileVisits:"",linkClicks:"",inquiries:"",qualifiedLeads:"",appointments:"",closings:""},
    top:[blankTop(),blankTop(),blankTop(),blankTop(),blankTop()],
    plan:{q1:"",q2:"",q3:"",q4:"",q5:""}};
}
function normalizeRecord(r){
  const b=blankRecord("");
  if(!r||typeof r!=="object")return b;
  b.id=r.id||b.id;b.legacy=!!r.legacy;
  ["period","audience","engagement","business","plan"].forEach(k=>{
    if(r[k]&&typeof r[k]==="object")Object.keys(b[k]).forEach(f=>{if(r[k][f]!==undefined&&r[k][f]!==null)b[k][f]=String(r[k][f]);});
  });
  if(Array.isArray(r.top))r.top.slice(0,5).forEach((t,i)=>{
    if(t&&typeof t==="object")TOP_FIELDS.forEach(f=>{if(t[f[0]]!==undefined&&t[f[0]]!==null)b.top[i][f[0]]=String(t[f[0]]);});
  });
  return b;
}
/* Old worksheet key: sm101_ws_tracker, fields in lessons.js order:
   Month, Posts published, Views, Reach, Watch time notes, Likes, Comments, Shares,
   Saves, Profile visits, Link clicks, Inquiries, Appointments, Closings,
   Best post and why, What I will test next month. The old key is left untouched. */
function legacyRecord(old){
  if(!old||typeof old!=="object")return null;
  const v=i=>old[i]===undefined||old[i]===null?"":String(old[i]);
  if(![0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].some(i=>v(i).trim()!==""))return null;
  const r=blankRecord("");
  r.legacy=true;
  r.period.monthLabel=v(0);r.period.posts=v(1);
  r.audience.views=v(2);r.audience.reach=v(3);
  r.engagement.avgWatch=v(4);r.engagement.likes=v(5);r.engagement.comments=v(6);
  r.engagement.shares=v(7);r.engagement.saves=v(8);
  r.business.profileVisits=v(9);r.business.linkClicks=v(10);r.business.inquiries=v(11);
  r.business.appointments=v(12);r.business.closings=v(13);
  if(v(14).trim())r.top[0].learned="Best post and why: "+v(14);
  r.plan.q4=v(15);
  return r;
}
function loadMonths(){
  let s=store.get("results_months_v2",null);
  if(!s||typeof s!=="object"||!Array.isArray(s.records)){
    const legacy=legacyRecord(store.get("ws_tracker",{}));
    const records=legacy?[legacy]:[blankRecord(currentMonth())];
    s={version:2,activeId:records[0].id,compareA:"",compareB:"",records:records};
    store.set("results_months_v2",s);
    return s;
  }
  s.records=s.records.map(normalizeRecord);
  if(!s.records.length)s.records=[blankRecord(currentMonth())];
  if(!s.records.some(r=>r.id===s.activeId))s.activeId=s.records[0].id;
  return s;
}
function saveMonths(s){store.set("results_months_v2",s);}
function activeRecord(s){return s.records.find(r=>r.id===s.activeId)||s.records[0];}
function recordLabel(r){
  const base=monthLabel(r.period.month)||String(r.period.monthLabel||"").trim()||"Untitled month";
  const plat=String(r.period.platform||"").trim();
  return (r.legacy?"Earlier tracker entry: ":"")+base+(plat?" ("+plat+")":"");
}
function sortedRecords(s){
  return s.records.slice().sort((a,b)=>String(b.period.month||"").localeCompare(String(a.period.month||"")));
}
const COMPARE_ROWS=[
["Posts published",r=>r.period.posts],
["Audience at start",r=>r.audience.start],
["Audience at end",r=>r.audience.end],
["Net audience change",r=>{const n=netAudience(r);return n===null?"":String(n);}],
["Reach",r=>r.audience.reach],
["Views",r=>r.audience.views],
["Likes",r=>r.engagement.likes],
["Comments",r=>r.engagement.comments],
["Shares",r=>r.engagement.shares],
["Saves",r=>r.engagement.saves],
["Average watch time",r=>r.engagement.avgWatch],
["Profile visits",r=>r.business.profileVisits],
["Link clicks",r=>r.business.linkClicks],
["Inquiries",r=>r.business.inquiries],
["Qualified leads",r=>r.business.qualifiedLeads],
["Appointments",r=>r.business.appointments],
["Closings",r=>r.business.closings]
];
function compareHtml(a,b){
  if(!a||!b)return `<p class="muted">Save two months to compare them here.</p>`;
  const cell=v=>String(v===undefined||v===null?"":v).trim()===""?`<span class="muted">Not entered</span>`:esc(v);
  const rows=COMPARE_ROWS.map(row=>{
    const va=row[1](a),vb=row[1](b),na=num(va),nb=num(vb);
    const change=(na===null||nb===null)?`<span class="muted">Not entered</span>`:
      esc((nb-na>0?"+":"")+fmtNum(nb-na));
    return `<tr><td><strong>${esc(row[0])}</strong></td><td>${cell(va)}</td><td>${cell(vb)}</td><td>${change}</td></tr>`;
  }).join("");
  return `<div class="l1415-table-wrap"><table class="l1415-table"><thead><tr><th>Metric</th><th>${esc(recordLabel(a))}</th><th>${esc(recordLabel(b))}</th><th>Change</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="small muted">Change is the second month minus the first month. A blank field means not entered. It does not mean zero.</p>`;
}
function fieldHtml(path,label,value,type,help){
  const input=type==="textarea"
    ?`<textarea rows="2" data-l1415-field="${path}" placeholder="Type here. It saves automatically on this device.">${esc(value)}</textarea>`
    :`<input type="${type||"text"}"${type==="number"?' inputmode="decimal" min="0"':""} data-l1415-field="${path}" value="${esc(value)}" placeholder="Leave blank if you do not have it">`;
  return `<label class="l1415-field">${esc(label)}${input}${help?`<span class="small muted">${esc(help)}</span>`:""}</label>`;
}
function tabTracker(){
  const s=loadMonths(),r=activeRecord(s),sorted=sortedRecords(s);
  const net=netAudience(r);
  let cmpA=s.records.find(x=>x.id===s.compareA),cmpB=s.records.find(x=>x.id===s.compareB);
  if(!cmpB)cmpB=r;
  if(!cmpA)cmpA=sorted.find(x=>x.id!==cmpB.id)||cmpB;
  const opts=sel=>sorted.map(x=>`<option value="${esc(x.id)}"${x.id===sel?" selected":""}>${esc(recordLabel(x))}</option>`).join("");
  return `<div class="card"><h2>Monthly Performance Tracker</h2>
  <p>Fill this in once a month, using the same platform and date range each time. Leave a field blank if you do not have that number. Blank means not entered, not zero. Everything saves automatically in this browser on this device. Nothing is sent anywhere.</p>
  ${r.legacy?`<p class="l1415-callout">This record came from your earlier tracker worksheet. Your old answers were copied here and kept as they were. Add the month, platform and any missing numbers when you are ready.</p>`:""}
  <div class="l1415-grid">
    <label class="l1415-field">Saved month<select data-l1415-select="active">${opts(r.id)}</select></label>
  </div>
  <div class="toolbar no-print">
    <button type="button" class="btn small" data-l1415-action="tracker-new">Start a new month</button>
    <button type="button" class="btn ghost small" data-l1415-action="tracker-copy">Copy tracker</button>
    <button type="button" class="btn ghost small" data-l1415-action="tracker-download">Download tracker</button>
    <button type="button" class="btn ghost small" data-l1415-action="tracker-delete">Delete this month</button>
  </div>

  <h3>Reporting period</h3>
  <div class="l1415-grid">
    <label class="l1415-field">Month and year<input type="month" data-l1415-field="period.month" value="${esc(r.period.month)}"></label>
    ${fieldHtml("period.platform","Platform",r.period.platform,"text","For example Instagram or Facebook. Use one record per platform.")}
    ${fieldHtml("period.posts","Posts published",r.period.posts,"number")}
  </div>

  <h3>Audience</h3>
  <div class="l1415-grid">
    ${fieldHtml("audience.start","Audience at start of month",r.audience.start,"number","Followers at the start of the month.")}
    ${fieldHtml("audience.end","Audience at end of month",r.audience.end,"number","Followers at the end of the month.")}
    <div class="l1415-field"><span>Net audience change</span><p class="l1415-net" data-l1415-net>${net===null?"Add the start and end numbers to see the change.":esc((net>0?"+":"")+fmtNum(net))}</p><span class="small muted">Worked out for you: end minus start.</span></div>
    ${fieldHtml("audience.reach","Reach",r.audience.reach,"number")}
    ${fieldHtml("audience.views","Views",r.audience.views,"number")}
  </div>

  <h3>Engagement</h3>
  <div class="l1415-grid">
    ${fieldHtml("engagement.likes","Likes",r.engagement.likes,"number")}
    ${fieldHtml("engagement.comments","Comments",r.engagement.comments,"number")}
    ${fieldHtml("engagement.shares","Shares",r.engagement.shares,"number")}
    ${fieldHtml("engagement.saves","Saves",r.engagement.saves,"number")}
    ${fieldHtml("engagement.avgWatch","Average watch time",r.engagement.avgWatch,"text","For example 23 seconds, or the label your platform shows.")}
  </div>

  <h3>Business results</h3>
  <div class="l1415-grid">
    ${fieldHtml("business.profileVisits","Profile visits",r.business.profileVisits,"number")}
    ${fieldHtml("business.linkClicks","Link clicks",r.business.linkClicks,"number")}
    ${fieldHtml("business.inquiries","Inquiries",r.business.inquiries,"number")}
    ${fieldHtml("business.qualifiedLeads","Qualified leads",r.business.qualifiedLeads,"number","Inquiries from people who fit your market and are ready to talk.")}
    ${fieldHtml("business.appointments","Appointments",r.business.appointments,"number")}
    ${fieldHtml("business.closings","Closings",r.business.closings,"number")}
  </div>

  <h3>Top content</h3>
  <p class="muted">Add up to five of your best posts. You do not need to fill in every box.</p>
  ${r.top.map((t,i)=>`<details class="l1415-top"${i===0&&(t.title||t.learned)?" open":""}><summary>Top post ${i+1}${t.title?": "+esc(t.title):""}</summary>
    <div class="l1415-grid">${TOP_FIELDS.map(f=>fieldHtml("top."+i+"."+f[0],f[1],t[f[0]],f[2])).join("")}</div></details>`).join("")}

  <h3>Plan next month</h3>
  ${PLAN_QUESTIONS.map((q,i)=>fieldHtml("plan.q"+(i+1),q,r.plan["q"+(i+1)],"textarea")).join("")}
  </div>

  <div class="card"><h2>Compare two months</h2>
  <div class="l1415-grid">
    <label class="l1415-field">First month<select data-l1415-select="compareA">${opts(cmpA.id)}</select></label>
    <label class="l1415-field">Second month<select data-l1415-select="compareB">${opts(cmpB.id)}</select></label>
  </div>
  ${sorted.length<2?`<p class="muted">You have one saved month so far. Start a new month next month, then compare the two here.</p>`:""}
  <div data-l1415-compare>${compareHtml(cmpA,cmpB)}</div></div>

  <div class="card"><h2>Analyze with AI</h2>
  <p>Use <a href="#prompt-10">Prompt 10: Analyze your performance</a> in Lesson 10, or copy this month as a ready made prompt for ChatGPT. The prompt asks for patterns, topics to repeat and one improvement to test.</p>
  <p><strong>Privacy:</strong> do not paste private client information into AI tools. Leave out client names, phone numbers, email addresses, private messages and anything a client told you in confidence. Numbers and post topics are enough.</p>
  <div class="toolbar no-print">
    <a class="btn small" href="#prompt-10">Open Prompt 10</a>
    <button type="button" class="btn ghost small" data-l1415-action="tracker-ai">Copy tracker as a ChatGPT prompt</button>
  </div></div>`;
}
function lineOut(label,value){
  const v=String(value===undefined||value===null?"":value).trim();
  return label+": "+(v===""?"Not entered":v);
}
function trackerText(r){
  const net=netAudience(r);
  const out=["Monthly Performance Tracker","Samson Properties | Social Media 101","",
    "REPORTING PERIOD",
    lineOut("Month",monthLabel(r.period.month)||r.period.monthLabel),
    lineOut("Platform",r.period.platform),
    lineOut("Posts published",r.period.posts),"",
    "AUDIENCE",
    lineOut("Audience at start of month",r.audience.start),
    lineOut("Audience at end of month",r.audience.end),
    "Net audience change: "+(net===null?"Not entered":(net>0?"+":"")+fmtNum(net)),
    lineOut("Reach",r.audience.reach),
    lineOut("Views",r.audience.views),"",
    "ENGAGEMENT",
    lineOut("Likes",r.engagement.likes),
    lineOut("Comments",r.engagement.comments),
    lineOut("Shares",r.engagement.shares),
    lineOut("Saves",r.engagement.saves),
    lineOut("Average watch time",r.engagement.avgWatch),"",
    "BUSINESS RESULTS",
    lineOut("Profile visits",r.business.profileVisits),
    lineOut("Link clicks",r.business.linkClicks),
    lineOut("Inquiries",r.business.inquiries),
    lineOut("Qualified leads",r.business.qualifiedLeads),
    lineOut("Appointments",r.business.appointments),
    lineOut("Closings",r.business.closings),"",
    "TOP CONTENT"];
  let anyTop=false;
  r.top.forEach((t,i)=>{
    if(!TOP_FIELDS.some(f=>String(t[f[0]]||"").trim()!==""))return;
    anyTop=true;
    out.push("Top post "+(i+1));
    TOP_FIELDS.forEach(f=>{if(String(t[f[0]]||"").trim()!=="")out.push(lineOut(f[1],t[f[0]]));});
    out.push("");
  });
  if(!anyTop)out.push("Not entered","");
  out.push("PLAN NEXT MONTH");
  PLAN_QUESTIONS.forEach((q,i)=>out.push(lineOut(q,r.plan["q"+(i+1)])));
  return out.join("\n");
}
function aiPromptText(r){
  return ["Analyze my social media performance for one month. I am a real estate agent with Samson Properties.",
  "A field marked Not entered means I did not record that number. It does not mean zero. Do not invent missing data.",
  "","Here is my tracker:","",trackerText(r),"",
  "Please do the following:",
  "1. Point out the clearest patterns in these numbers and in my top posts.",
  "2. Separate attention numbers, such as views and likes, from business results, such as inquiries, qualified leads and appointments.",
  "3. Tell me which topics and formats I should repeat, and why.",
  "4. Suggest one improvement to test next month, and how I will know if it worked.",
  "5. Ask me about anything important that is missing instead of guessing.",
  "","Keep the language simple and clear. Do not promise leads, appointments or closings."].join("\n");
}
function resultsHtml(tab){
  const active=TABS.some(t=>t[0]===tab)?tab:"metrics";
  const body=active==="success"?tabSuccess():active==="analyze"?tabAnalyze():active==="tracker"?tabTracker():tabMetrics();
  return resultsHead(active)+body+footer();
}
register("results",()=>resultsHtml(tabFromHash()||"metrics"));

/* ================= LESSON 15: 30-DAY PLAN ================= */
const LESSON_LINKS={
  audience:[1,"Find Your Target Audience"],
  brand:[2,"Build Your Personal Brand"],
  platforms:[3,"Choose Your Social Media Platforms"],
  profiles:[4,"Set Up & Optimize Your Social Media Profiles"],
  strategy:[6,"Build Your Social Media Strategy"],
  ideas:[7,"Content Ideas & Inspiration"],
  hooks:[8,"Hooks, Captions & Calls to Action"],
  filming:[9,"Filming & Editing Videos"],
  prompts:[10,"AI Prompt Library"],
  linkbio:[11,"Build Your Link-in-Bio Page"],
  leads:[12,"Generate Leads & Automate Messages"],
  results:[14,"Understand Your Social Media Results"]
};
const WEEKS=[
{n:1,days:"Days 1 to 7",title:"Build Your Foundation",
 goal:"Set up a clear, trustworthy home base so people can find you and know how you help.",
 tasks:[
  "Identify your target audience and geographic market.",
  "Complete your personal branding journal.",
  "Make sure your profile picture is current, real and looks like you in person.",
  "Optimize your Instagram display name and bio.",
  "Connect your Instagram and Facebook professional accounts.",
  "Build or update your link in bio and test every button.",
  "Create or organize your Instagram Highlights."],
 resources:["audience","brand","platforms","profiles","linkbio"],
 outcome:"By the end of Week 1, a new visitor can see who you help, where you work and how to contact you."},
{n:2,days:"Days 8 to 14",title:"Plan Your Content",
 goal:"Decide what you will post, so you are never starting from a blank page.",
 tasks:[
  "Establish your three content pillars: Personality, Expertise and Properties.",
  "Brainstorm eight professional and two personal video ideas.",
  "Identify two recurring content series you can repeat.",
  "Create your content calendar for the next two weeks.",
  "Identify relevant calls to action and lead generation opportunities for your planned posts.",
  "Create and pin your introductory Reel or carousel."],
 resources:["strategy","ideas","hooks","prompts"],
 outcome:"By the end of Week 2, you have topics, two series and a simple calendar ready to film."},
{n:3,days:"Days 15 to 21",title:"Create & Publish",
 goal:"Film, edit and publish your first posts, then talk with the people who respond.",
 tasks:[
  "Batch film your first videos.",
  "Practice editing your videos in CapCut and add captions.",
  "Publish two to three pieces of content.",
  "Share Instagram Stories throughout the week.",
  "Respond to comments and direct messages.",
  "Engage with local businesses and community accounts.",
  "Experiment with different hooks and content formats.",
  "Check that each post has one clear call to action and a working link in bio."],
 resources:["ideas","hooks","filming","leads"],
 outcome:"By the end of Week 3, your first posts are live and you are part of the conversation."},
{n:4,days:"Days 22 to 30",title:"Review & Improve",
 goal:"Look at your numbers, learn what worked and plan your next month.",
 tasks:[
  "Review your social media insights.",
  "Identify your highest-performing content.",
  "Evaluate watch time, shares, saves and profile visits.",
  "Track inquiries, qualified leads and appointments.",
  "Fill in your Monthly Performance Tracker in Lesson 14.",
  "Identify what your audience wants to see more of.",
  "Choose one thing to test next month and develop your content calendar for the following month."],
 resources:["strategy","results","prompts"],
 outcome:"By the end of Week 4, you know what to repeat, what to test and what to post next month."}
];
/* Old plan tasks from modules.js, saved under sm101_check_plan0 to sm101_check_plan3.
   Kept here only so saved checkmarks can be matched to the new wording. Old keys stay untouched. */
const OLD_WEEKS=[
["Identify your target audience and geographic market.","Complete your personal branding journal.","Ensure your profile picture is current, authentic and representative of how you look in person. Avoid artificial-looking AI headshots.","Optimize your Instagram display name and bio.","Connect your Instagram and Facebook accounts.","Review and update your link in bio.","Create or organize your Instagram Highlights."],
["Establish your three content pillars.","Create and pin your introductory Reel or carousel.","Brainstorm eight professional and two personal video ideas.","Identify two recurring content series.","Create your content calendar.","Identify relevant calls to action and lead generation opportunities."],
["Batch film your first videos.","Practice editing videos in CapCut.","Publish two to three pieces of content.","Share Instagram Stories throughout the week.","Respond to comments and direct messages.","Engage with local businesses and community accounts.","Experiment with different hooks and content formats."],
["Review your social media insights.","Identify your highest-performing content.","Evaluate watch time, shares, saves and profile visits.","Track inquiries and leads generated.","Identify what your audience wants to see more of.","Develop your content calendar for the following month."]];
const STOP={a:1,an:1,the:1,your:1,my:1,to:1,of:1,and:1,or:1,in:1,on:1,for:1,with:1,you:1,it:1};
const SYN={ensure:"sure",authentic:"real",representative:"look",looks:"look",artificial:"ai"};
function tokens(text){
  return new Set(String(text||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/)
    .filter(w=>w&&!STOP[w])
    .map(w=>SYN[w]||w)
    .map(w=>w.length>5?w.replace(/(ing|ed)$/,""):w)
    .map(w=>w.length>4?w.replace(/s$/,""):w));
}
function similarity(a,b){
  const A=tokens(a),B=tokens(b);
  if(!A.size||!B.size)return 0;
  let hit=0;A.forEach(w=>{if(B.has(w))hit++;});
  return hit/(A.size+B.size-hit);
}
/* Match each checked old task to the closest new task in the same week, one to one. */
function mapOldPlan(oldByWeek){
  const done={};
  WEEKS.forEach((week,wi)=>{
    const old=oldByWeek[wi]||{};
    const pairs=[];
    OLD_WEEKS[wi].forEach((oldTask,oi)=>{
      if(!old[oi])return;
      week.tasks.forEach((newTask,ni)=>pairs.push({oi:oi,ni:ni,score:similarity(oldTask,newTask)}));
    });
    pairs.sort((x,y)=>y.score-x.score);
    const usedOld={},usedNew={};
    pairs.forEach(p=>{
      if(p.score<0.3||usedOld[p.oi]||usedNew[p.ni])return;
      usedOld[p.oi]=true;usedNew[p.ni]=true;
      done[wi+":"+p.ni]=true;
    });
  });
  return done;
}
function loadPlan(){
  let s=store.get("plan30_v2",null);
  if(!s||typeof s!=="object"||!s.done||typeof s.done!=="object"){
    const old=[0,1,2,3].map(i=>store.get("check_plan"+i,{}));
    s={version:2,done:mapOldPlan(old)};
    store.set("plan30_v2",s);
  }
  return s;
}
function savePlan(s){store.set("plan30_v2",s);}
function planCounts(done){
  const perWeek=WEEKS.map((w,wi)=>w.tasks.filter((t,ti)=>done[wi+":"+ti]).length);
  const total=WEEKS.reduce((n,w)=>n+w.tasks.length,0);
  const finished=perWeek.reduce((n,x)=>n+x,0);
  return {perWeek:perWeek,total:total,finished:finished,pct:total?Math.round(finished/total*100):0};
}
function progressHtml(doneCount,total,label,dataAttr){
  const pct=total?Math.round(doneCount/total*100):0;
  return `<span class="l1415-progress-wrap"><span class="l1415-progress-label" ${dataAttr?`data-l1415-count="${dataAttr}"`:""}>${esc(label)}</span>
  <span class="l1415-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" ${dataAttr?`data-l1415-barwrap="${dataAttr}"`:""}><i style="width:${pct}%" ${dataAttr?`data-l1415-bar="${dataAttr}"`:""}></i></span></span>`;
}
function resourceLinks(week,absolute){
  return week.resources.map(id=>{
    const info=LESSON_LINKS[id],m=mod(id);
    const title=id==="profiles"?info[1]:(m.t&&m.t!==id?m.t:info[1]);
    const href=(absolute?baseUrl():"")+"#"+id;
    return {id:id,n:info[0],title:title,href:href};
  });
}
function weekExtra(wi){
  if(wi===1)return `<div class="l1415-callout"><h4>Your three content pillars, with examples</h4>
    <ul><li><strong>Personality:</strong> who you are. Local favorites, your story, a day in your life.</li>
    <li><strong>Expertise:</strong> what you know. Buyer mistakes, seller prep, a plain language market update.</li>
    <li><strong>Properties:</strong> what you showcase. A home tour, a favorite feature, an open house invite.</li></ul>
    <p>Aim for about 80% professional content and 20% personal content. It is a starting point, not a strict rule.</p></div>`;
  if(wi===2)return `<div class="l1415-callout"><h4>Three good first posts</h4>
    <ol><li><strong>Introduce yourself.</strong> Who you help, where you work and one thing that makes you different. Pin it to your profile.</li>
    <li><strong>Share a local guide.</strong> Three favorite spots in a neighborhood you serve. Ask people to save it or send it to a friend.</li>
    <li><strong>Answer one common question.</strong> Pick a buyer or seller question you hear all the time and answer it in plain words.</li></ol></div>`;
  return "";
}
function planHtml(){
  const plan=loadPlan(),done=plan.done,counts=planCounts(done);
  const firstOpen=WEEKS.findIndex((w,wi)=>counts.perWeek[wi]<w.tasks.length);
  const head=`<p class="eyebrow">Lesson 15</p><h1>Your 30-Day Social Media Action Plan</h1>
  <p class="serif" style="font-size:1.15rem">Build your social media presence one week at a time.</p>`;
  const intro=`<div class="card"><p>You do not need to do everything at once. Work through the four weeks in order, check off each step as you finish it, and use the lesson links when you need help. Your checkmarks save automatically in this browser on this device.</p>
  <p><strong data-l1415-count="overall">Overall progress: ${counts.finished} of ${counts.total} steps complete (${counts.pct}%)</strong></p>
  ${progressHtml(counts.finished,counts.total,"","overall")}
  <div class="toolbar no-print">
    <button type="button" class="btn ghost small" id="plan-download" data-l1415-action="plan-download">Download Checklist</button>
    <button type="button" class="btn ghost small" id="plan-reset" data-l1415-action="plan-reset">Reset Plan</button>
  </div></div>`;
  const weeks=WEEKS.map((w,wi)=>{
    const doneCount=counts.perWeek[wi];
    return `<details class="card l1415-week" data-l1415-week="${wi}"${wi===firstOpen?" open":""}>
    <summary class="l1415-week-summary">
      <span class="l1415-week-kicker">Week ${w.n} &middot; ${esc(w.days)}</span>
      <span class="l1415-week-title">${esc(w.title)}</span>
      <span class="l1415-week-goal"><strong>Goal:</strong> ${esc(w.goal)}</span>
      ${progressHtml(doneCount,w.tasks.length,doneCount+" of "+w.tasks.length+" steps complete","week"+wi)}
    </summary>
    <div class="l1415-week-body">
      <div>${w.tasks.map((t,ti)=>`<label class="check"><input type="checkbox" data-l1415-plan="${wi}:${ti}"${done[wi+":"+ti]?" checked":""}><span>${esc(t)}</span></label>`).join("")}</div>
      ${weekExtra(wi)}
      <h4>Help for this week</h4>
      <ul class="l1415-resources">${resourceLinks(w,false).map(l=>`<li><a href="${esc(l.href)}">Lesson ${l.n}: ${esc(l.title)}</a></li>`).join("")}</ul>
      <p class="l1415-outcome"><strong>Outcome:</strong> ${esc(w.outcome)}</p>
      ${wi===3?`<p>Thirty days is a starting point, not a finish line. Keep the weekly and monthly habits below, and your account will keep getting stronger.</p>`:""}
    </div></details>`;
  }).join("");
  const habits=`<div class="card"><h2>Keep going after Day 30</h2>
  <div class="grid c2 l1415-equal">
    <div class="mini-card"><h3>Every week</h3><ul>
      <li>Post one to three times, at a pace you can keep.</li>
      <li>Reply to comments and messages in person.</li>
      <li>Engage with local businesses and community accounts.</li>
      <li>Save new ideas, questions and hooks as they come up.</li>
      <li>Share Stories that show your work and your local life.</li></ul></div>
    <div class="mini-card"><h3>Every month</h3><ul>
      <li>Fill in your Monthly Performance Tracker in Lesson 14.</li>
      <li>Study your best 3 to 5 posts and look for the pattern.</li>
      <li>Plan next month's topics, series and calendar.</li>
      <li>Update your bio, Highlights and link in bio.</li>
      <li>Choose one thing to test, then review it next month.</li></ul></div>
  </div></div>`;
  return head+intro+weeks+habits+footer();
}
register("plan",()=>planHtml());
function planText(){
  const done=loadPlan().done,counts=planCounts(done);
  const out=["Your 30-Day Social Media Action Plan","Samson Properties | Social Media 101",
    "Build your social media presence one week at a time.","",
    "Overall progress: "+counts.finished+" of "+counts.total+" steps complete ("+counts.pct+"%)",""];
  WEEKS.forEach((w,wi)=>{
    out.push("WEEK "+w.n+" ("+w.days+"): "+w.title);
    out.push("Goal: "+w.goal);
    out.push("Progress: "+counts.perWeek[wi]+" of "+w.tasks.length+" steps complete");
    w.tasks.forEach((t,ti)=>out.push("["+(done[wi+":"+ti]?"x":" ")+"] "+t));
    out.push("Help for this week:");
    resourceLinks(w,true).forEach(l=>out.push("- Lesson "+l.n+": "+l.title+" ("+l.href+")"));
    out.push("Outcome: "+w.outcome,"");
  });
  out.push("KEEP GOING AFTER DAY 30","","Every week:",
    "- Post one to three times, at a pace you can keep.",
    "- Reply to comments and messages in person.",
    "- Engage with local businesses and community accounts.",
    "- Save new ideas, questions and hooks as they come up.",
    "- Share Stories that show your work and your local life.","","Every month:",
    "- Fill in your Monthly Performance Tracker in Lesson 14.",
    "- Study your best 3 to 5 posts and look for the pattern.",
    "- Plan next month's topics, series and calendar.",
    "- Update your bio, Highlights and link in bio.",
    "- Choose one thing to test, then review it next month.");
  return out.join("\n");
}

/* ================= RENDERING AND EVENTS ================= */
function renderInPlace(id,html,scrollTop){
  if(!hasDom)return;
  const main=document.querySelector("#main");
  if(!main)return;
  const y=typeof window!=="undefined"&&window.scrollY?window.scrollY:0;
  main.innerHTML=`<section class="view on" id="view-${id}">${html}</section>`;
  document.querySelectorAll("#main-nav a").forEach(a=>a.classList.toggle("active",a.dataset&&a.dataset.nav===id));
  const side=document.querySelector("#sidebar");
  if(side)side.classList.remove("open");
  if(typeof window!=="undefined"&&window.scrollTo)window.scrollTo(0,scrollTop?0:y);
}
function showResults(tab,scrollTop){renderInPlace("results",resultsHtml(tab),scrollTop);}
function showPlan(scrollTop){renderInPlace("plan",planHtml(),scrollTop);}
function expandForPrint(selector){
  if(!hasDom)return;
  const closed=[...document.querySelectorAll(selector+":not([open])")];
  closed.forEach(d=>{d.open=true;});
  if(typeof window!=="undefined"&&window.addEventListener){
    const restore=()=>{closed.forEach(d=>{d.open=false;});window.removeEventListener("afterprint",restore);};
    window.addEventListener("afterprint",restore);
  }
}
function updatePlanProgressDom(){
  if(!hasDom)return;
  const counts=planCounts(loadPlan().done);
  const setBar=(key,doneCount,total)=>{
    const pct=total?Math.round(doneCount/total*100):0;
    const bar=document.querySelector(`[data-l1415-bar="${key}"]`);
    const wrap=document.querySelector(`[data-l1415-barwrap="${key}"]`);
    if(bar)bar.style.width=pct+"%";
    if(wrap)wrap.setAttribute("aria-valuenow",String(pct));
  };
  const overall=document.querySelector('[data-l1415-count="overall"]');
  if(overall)overall.textContent="Overall progress: "+counts.finished+" of "+counts.total+" steps complete ("+counts.pct+"%)";
  setBar("overall",counts.finished,counts.total);
  WEEKS.forEach((w,wi)=>{
    const label=document.querySelector(`[data-l1415-count="week${wi}"]`);
    if(label)label.textContent=counts.perWeek[wi]+" of "+w.tasks.length+" steps complete";
    setBar("week"+wi,counts.perWeek[wi],w.tasks.length);
  });
}
function setField(record,path,value){
  const parts=path.split(".");
  if(parts[0]==="top"&&record.top[Number(parts[1])])record.top[Number(parts[1])][parts[2]]=value;
  else if(record[parts[0]])record[parts[0]][parts[1]]=value;
}
function refreshTrackerBits(s){
  if(!hasDom)return;
  const r=activeRecord(s),net=netAudience(r);
  const netEl=document.querySelector("[data-l1415-net]");
  if(netEl)netEl.textContent=net===null?"Add the start and end numbers to see the change.":(net>0?"+":"")+fmtNum(net);
  document.querySelectorAll("[data-l1415-select]").forEach(sel=>{
    [...sel.options].forEach(opt=>{
      const rec=s.records.find(x=>x.id===opt.value);
      if(rec)opt.textContent=recordLabel(rec);
    });
  });
  const box=document.querySelector("[data-l1415-compare]");
  if(box){
    let a=s.records.find(x=>x.id===s.compareA),b=s.records.find(x=>x.id===s.compareB);
    if(!b)b=r;
    if(!a)a=sortedRecords(s).find(x=>x.id!==b.id)||b;
    box.innerHTML=compareHtml(a,b);
  }
}
if(hasDom){
  /* Capture phase, so the older plan download and reset handlers in modules.js
     never also fire on the buttons this file renders. */
  document.addEventListener("click",e=>{
    const tabEl=e.target.closest&&e.target.closest("[data-l1415-tab]");
    if(tabEl){
      e.preventDefault();e.stopPropagation();
      const tab=tabEl.dataset.l1415Tab;
      try{history.replaceState(null,"","#results-"+tab);}catch(err){}
      showResults(tab,false);
      return;
    }
    const btn=e.target.closest&&e.target.closest("[data-l1415-action]");
    if(!btn)return;
    e.preventDefault();e.stopPropagation();
    const action=btn.dataset.l1415Action;
    if(action==="plan-print"){expandForPrint(".l1415-week");window.print();}
    else if(action==="plan-download"){download("30-day-social-media-action-plan.txt",planText());toast("Checklist downloaded.");}
    else if(action==="plan-reset"){
      if(!confirmBox("Reset the 30-day plan? This clears only your plan checkmarks on this device."))return;
      savePlan({version:2,done:{}});
      showPlan(true);toast("Plan reset.");
    }
    else if(action.indexOf("tracker-")===0){
      const s=loadMonths(),r=activeRecord(s);
      if(action==="tracker-new"){
        const rec=blankRecord(currentMonth());
        s.records.push(rec);s.activeId=rec.id;saveMonths(s);
        showResults("tracker",true);toast("New month started.");
      }else if(action==="tracker-copy"){copyText(trackerText(r),"Tracker copied.");}
      else if(action==="tracker-ai"){copyText(aiPromptText(r),"Prompt copied. Paste it into ChatGPT.");}
      else if(action==="tracker-download"){
        const name="monthly-performance-tracker"+(r.period.month?"-"+r.period.month:"")+".txt";
        download(name,trackerText(r));toast("Tracker downloaded.");
      }else if(action==="tracker-print"){expandForPrint(".l1415-top");window.print();}
      else if(action==="tracker-delete"){
        if(!confirmBox("Delete the saved month \""+recordLabel(r)+"\"? This cannot be undone."))return;
        s.records=s.records.filter(x=>x.id!==r.id);
        if(!s.records.length)s.records=[blankRecord(currentMonth())];
        s.activeId=s.records[0].id;
        if(s.compareA===r.id)s.compareA="";
        if(s.compareB===r.id)s.compareB="";
        saveMonths(s);
        showResults("tracker",true);toast("Month deleted.");
      }
    }
  },true);
  document.addEventListener("change",e=>{
    const chk=e.target.closest&&e.target.closest("[data-l1415-plan]");
    if(chk){
      const s=loadPlan();
      if(chk.checked)s.done[chk.dataset.l1415Plan]=true;
      else delete s.done[chk.dataset.l1415Plan];
      savePlan(s);updatePlanProgressDom();
      return;
    }
    const sel=e.target.closest&&e.target.closest("[data-l1415-select]");
    if(sel){
      const s=loadMonths();
      if(sel.dataset.l1415Select==="active"){s.activeId=sel.value;saveMonths(s);showResults("tracker",false);}
      else{
        if(sel.dataset.l1415Select==="compareA")s.compareA=sel.value;
        if(sel.dataset.l1415Select==="compareB")s.compareB=sel.value;
        saveMonths(s);refreshTrackerBits(s);
      }
    }
  });
  document.addEventListener("input",e=>{
    const f=e.target.closest&&e.target.closest("[data-l1415-field]");
    if(!f)return;
    const s=loadMonths(),r=activeRecord(s);
    setField(r,f.dataset.l1415Field,f.value);
    saveMonths(s);refreshTrackerBits(s);
  });
  /* Suffix hashes such as #results-tracker are not known to the shared router,
     which falls back to the dashboard. Re-render Lesson 14 after it runs. */
  window.addEventListener("hashchange",()=>{
    const tab=tabFromHash();
    if(tab&&tab!=="metrics")setTimeout(()=>showResults(tab,true),0);
  });
  setTimeout(()=>{
    const tab=tabFromHash();
    if(tab&&tab!=="metrics")showResults(tab,true);
  },0);
}
window.Lesson1415={TABS:TABS,METRICS:METRICS,SCENARIOS:SCENARIOS,WEEKS:WEEKS,OLD_WEEKS:OLD_WEEKS,
  similarity:similarity,mapOldPlan:mapOldPlan,planCounts:planCounts,planText:planText,
  blankRecord:blankRecord,legacyRecord:legacyRecord,loadMonths:loadMonths,loadPlan:loadPlan,
  netAudience:netAudience,trackerText:trackerText,aiPromptText:aiPromptText,
  compareHtml:compareHtml,recordLabel:recordLabel,resultsHtml:resultsHtml,planHtml:planHtml};
})();
