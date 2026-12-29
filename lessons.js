/* Dec 29 improvement brief: new lessons 1,3,4,5,6,14. Existing lessons stay in app.js/modules.js. */
(function(){
const {D,$,esc,store,copyBtn,extCard,register,footer,moduleHead,worksheet,checklist,GEN}=window.HubCore;
const head=id=>moduleHead(D.modules.find(m=>m.id===id));
const cards=items=>`<div class="grid c3">${items.map(x=>`<div class="card" style="margin:0"><h3>${esc(x[0])}</h3><p>${x[1]}</p></div>`).join("")}</div>`;

/* Generators for new worksheets (template based, on device, not live AI) */
function simpleGen(button,heading,title,promptIntro){
  return {button,heading,build(a,fields){
    const lines=fields.map((f,i)=>String(a[i]||"").trim()?f+" "+String(a[i]).trim():null).filter(Boolean);
    return {summary:title+"\n\n"+(lines.length?lines.join("\n"):"Add answers above, then regenerate."),
      prompt:promptIntro+"\n\n"+lines.join("\n")+"\n\nUse only these facts. Do not invent details. Keep the language simple and clear."};
  }};
}
GEN["persona"]=simpleGen("Generate my audience persona","Turn your answers into a persona summary","MY AUDIENCE PERSONA",
 "Help me build an audience persona as a Samson Properties real estate agent. Summarize who they are, suggest content topics and hooks, label assumptions, and follow Fair Housing guidance. My answers:");
GEN["series"]=simpleGen("Generate my series plan","Turn your answers into a series plan","MY CONTENT SERIES",
 "Help me plan a recurring social media series as a Samson Properties real estate agent. Name the series, outline five episodes, and write a hook and call to action for each. My answers:");
GEN["strategy"]=simpleGen("Generate my strategy summary","Turn your answers into a strategy summary","MY SOCIAL MEDIA STRATEGY",
 "Help me turn this into a simple social media strategy as a Samson Properties real estate agent. Include pillars, posting rhythm, weekly workflow and how I will review results. My answers:");

/* ---------- 1 AUDIENCE ---------- */
register("audience",()=>head("audience")+`
<div class="card"><h2>Who are you trying to reach?</h2>
<p>Your target audience is the group of people you want to reach through social media. Understanding who they are, what questions they have and what they need help with makes it easier to know what to post.</p></div>
<h2>Different audiences connect with different topics</h2>
${cards([
["First-time homebuyers","<strong>What they want to know:</strong> How much money do I need to buy a home?<br><strong>Example hook:</strong> \"How much money do you actually need to buy your first home?\""],
["Home sellers","<strong>What they want to know:</strong> How can I get the most for my home?<br><strong>Example hook:</strong> \"Before you spend thousands fixing up your home, watch this.\""],
["People relocating to Northern Virginia","<strong>What they want to know:</strong> What is it like to live here?<br><strong>Example hook:</strong> \"Moving to Fairfax? Here are three things to know.\""],
["Investors","<strong>What they want to know:</strong> What numbers should I check first?<br><strong>Example hook:</strong> \"Before you buy a rental, check these three numbers.\""],
["Downsizing homeowners","<strong>What they want to know:</strong> How do I make this move feel manageable?<br><strong>Example hook:</strong> \"Downsizing does not have to happen all at once. Start here.\""],
["Luxury clients","<strong>What they want to know:</strong> How will my home be presented with care?<br><strong>Example hook:</strong> \"The details buyers notice first in a luxury listing.\""]])}
<div class="card"><h2>Build Your Audience Persona</h2>
<p>Knowing who you want to reach is a great starting point. Learning about their interests, hobbies, routines and needs can help you create content they enjoy, even when they are not looking to buy or sell a home.</p>
<table><tr><th></th><th>Target audience</th><th>Audience persona</th></tr>
<tr><td><strong>What it is</strong></td><td>The group you want to reach.</td><td>A fuller picture of one typical person in that group.</td></tr>
<tr><td><strong>Example</strong></td><td>First-time buyers in Fairfax.</td><td>A first-time buyer who likes coffee shops, saving money and weekend events.</td></tr>
<tr><td><strong>How it helps</strong></td><td>It sets your main topics.</td><td>It gives you local and lifestyle ideas too.</td></tr></table></div>
${worksheet("audience","Target audience worksheet",["Geographic market","Buyer or seller focus","Real estate specialties","Common client questions","Client challenges","Relevant educational topics","Business objectives","Content opportunities"])}
<h2>Audience persona worksheet</h2>
<p class="muted">Example answers are in the questions to help you start. Replace them with what you learn from real people.</p>
${worksheet("persona","Build your audience persona",[
"Who am I trying to reach? Example: first-time buyers in Northern Virginia.",
"What areas do I serve? Example: Fairfax, Vienna and nearby areas.",
"What real estate services do they need? Example: help with pre-approval, tours and closing costs.",
"What questions do they have? Example: how much money do I need up front?",
"What are their biggest concerns? Example: monthly payment and bidding wars.",
"What are their goals? Example: buy a first home near work and parks.",
"What are their hobbies and interests? Example: home decor, coffee and DIY projects.",
"What might they do on weekends? Example: farmers markets and local events.",
"Where might they like to shop? Example: affordable furniture stores.",
"What local businesses, restaurants or coffee shops might interest them?",
"What events or activities might they enjoy?",
"What products, services or resources might they find useful?",
"What questions might they search for online?",
"What platforms might they use?",
"What types of videos would they watch, save or share?",
"What would give them a reason to follow me today?"])}
<div class="card"><span class="pill">Illustrative persona</span><h2>First-time homebuyers exploring Northern Virginia</h2>
<p><strong>Potential interests</strong></p>
<p>${["Home décor","Local restaurants","Saving money","Coffee shops","Weekend activities","DIY projects"].map(x=>`<span class="pill" style="margin:.15rem">${x}</span>`).join(" ")}</p>
<h3>Content ideas inspired by this persona</h3><ul>
<li>Three affordable places to shop for furniture in Northern Virginia.</li>
<li>What I would buy before moving into my first home.</li>
<li>My favorite coffee shops in Fairfax.</li>
<li>Three expenses first-time buyers often forget to budget for.</li>
<li>Free things to do in Northern Virginia this weekend.</li></ul>
<p>This is how persona ideas support the 80/20 strategy in <a href="#strategy">Lesson 6</a>: most content stays professional, and some content connects through local life and interests. Test your guesses with conversations, polls, insights and audience feedback.</p>
<p><strong>Fair Housing:</strong> Use this for education and content planning. Do not use it to exclude people or steer anyone. Housing ad targeting has separate rules in <a href="#ads">Lesson 13</a>.</p></div>
${footer()}`);

/* ---------- 3 PLATFORMS ---------- */
register("platforms",()=>head("platforms")+`
<div class="card"><p>Start where your clients already spend time and where you can post with ease. For many Samson agents, <strong>Instagram and Facebook</strong> are a practical starting point. You do not need to be active on every platform. One clear home base beats five quiet accounts.</p></div>
${cards([
["Instagram","<strong>Useful for:</strong> Reels, carousels, Stories and profile discovery.<br><strong>Formats:</strong> Reels, photos, carousels, Stories, Lives.<br><strong>For real estate:</strong> tours, tips, local life and link in bio.<br><strong>Effort:</strong> medium. Short video helps most."],
["Facebook","<strong>Useful for:</strong> community, events and longer posts.<br><strong>Formats:</strong> posts, Reels, photos, Lives, groups.<br><strong>For real estate:</strong> local updates, open houses and clickable links.<br><strong>Effort:</strong> low to medium, especially with cross-posting."],
["TikTok","<strong>Useful for:</strong> fast discovery with short video.<br><strong>Formats:</strong> vertical video and Lives.<br><strong>For real estate:</strong> quick tips and personality.<br><strong>Effort:</strong> medium to high. Trends move fast."],
["YouTube","<strong>Useful for:</strong> search and longer teaching videos.<br><strong>Formats:</strong> Shorts and long videos.<br><strong>For real estate:</strong> neighborhood guides and buyer lessons.<br><strong>Effort:</strong> higher for long videos, lower for Shorts."],
["LinkedIn","<strong>Useful for:</strong> professional trust and referrals.<br><strong>Formats:</strong> posts, articles and short video.<br><strong>For real estate:</strong> milestones, market insight and community work.<br><strong>Effort:</strong> low. A few strong posts a month can work."]])}
<div class="card"><h2>One video, more than one place</h2>
<p>Film one clear vertical video. Post it as an Instagram Reel, a Facebook Reel, a TikTok video and a YouTube Short. Change the caption a little for each place. Check music rights for each platform, because a sound that is fine in one app may not be fine in another.</p>
<p>We do not use fixed age ranges here. Audiences change. Use your own insights and real conversations to learn who watches you.</p></div>
${footer()}`);

/* ---------- 4 PROFILES ---------- */
window.HubBio=function(){
  const v=id=>{const e=document.getElementById(id);return e?e.value.trim():"";};
  const lines=[v("bio-do"),v("bio-where"),v("bio-help"),v("bio-broker")||"Samson Properties",v("bio-next")].filter(Boolean);
  const text=lines.join("\n");
  const out=document.getElementById("bio-out"), count=document.getElementById("bio-count"), btn=document.getElementById("bio-copy");
  if(out) out.textContent=text||"Your bio will appear here.";
  if(count) count.textContent=text.length+" / 150 characters"+(text.length>150?" - too long, shorten it.":"");
  if(btn) btn.dataset.copy=text;
  try{localStorage.setItem("sm101_bio_builder",JSON.stringify(lines));}catch(e){}
};
register("profiles",()=>{
  let saved=[]; try{saved=JSON.parse(localStorage.getItem("sm101_bio_builder")||"[]");}catch(e){}
  const val=i=>esc(saved[i]||"");
  const bioText=saved.filter(Boolean).join("\n");
  return head("profiles")+`
<div class="card"><h2>Start here, step by step</h2>
<p>Platform screens change. If a button name looks different, check the official help links in <a href="#tools">Recommended Tools</a>.</p>
<ol>
<li><strong>Create an Instagram account.</strong> Use a clear username, ideally your name and market or real estate.</li>
<li><strong>Switch to a professional account.</strong> In Settings, look for account type. Professional accounts unlock insights and contact buttons.</li>
<li><strong>Business or creator?</strong> Many agents use a business account for contact tools and ads. Creator can fit if you post like a public figure. Pick one and keep your brokerage clear either way.</li>
<li><strong>Create a Facebook business Page.</strong> Use your professional name, a clear photo and your market.</li>
<li><strong>Connect Instagram and Facebook.</strong> Link Instagram to your Facebook business Page, not only a personal profile.</li>
<li><strong>Cross-post.</strong> When you post a Reel on Instagram, choose to share it to Facebook too when it fits.</li>
<li><strong>Open Meta Business Suite.</strong> Use it to schedule posts, read messages and check insights in one place.</li>
<li><strong>Turn on two-factor authentication.</strong> This adds a code step that helps protect your account.</li>
<li><strong>Add contact information.</strong> Check your phone, email and service area.</li>
<li><strong>Choose a profile picture.</strong> Use a current, real photo of you. It should look like you in person, not like an AI image.</li>
<li><strong>Username and display name.</strong> Make the display name searchable, for example your name plus Realtor and your area.</li>
<li><strong>Write your bio.</strong> Use the builder below.</li>
<li><strong>Add your link in bio.</strong> See <a href="#linkbio">Lesson 11</a>.</li>
<li><strong>Set up Highlights.</strong> Save your best Stories by topic.</li>
<li><strong>Pin important posts.</strong> Pin your introduction post first.</li></ol></div>
<div class="card"><h2>Your profile is your first impression</h2>
<div class="profile-mock" role="img" aria-label="Labeled mockup of an Instagram profile showing profile picture, username, searchable display name, bio, brokerage, link in bio, Highlights and pinned posts">
<div class="profile-head"><div class="profile-pic">Photo</div><div><p><strong>yourname.realtor</strong> <span class="pill">Username</span></p>
<p><strong>Your Name | Fairfax Realtor</strong> <span class="pill">Searchable display name</span></p>
<p>Helping first-time buyers in Fairfax<br>Samson Properties <span class="pill">Brokerage</span><br><a href="#linkbio">your link in bio</a></p></div></div>
<p>${["About Me","Buy With Me","Sell With Me","Client Love","Listings","Resources","Local Life"].map(x=>`<span class="pill" style="margin:.15rem">${x}</span>`).join(" ")} <span class="small muted">Highlights</span></p>
<div class="grid c3"><div class="mini-card"><strong>Pinned intro</strong><p>Start here post</p></div><div class="mini-card"><strong>Pinned tip</strong><p>Useful lesson</p></div><div class="mini-card"><strong>Pinned tour</strong><p>Listing or local spot</p></div></div>
<p class="small muted">Mockup only. Replace every detail with your own accurate information.</p></div></div>
<div class="card"><h2>Five parts of a strong bio</h2><ol>
<li>What you do.</li><li>Where you work.</li><li>Who you help or what makes you different.</li>
<li>Your brokerage.</li><li>One clear next step.</li></ol>
<h3>Instagram bio builder</h3>
<label>What you do<input type="text" id="bio-do" value="${val(0)}" placeholder="Northern Virginia Realtor" oninput="HubBio()"></label>
<label>Where you work<input type="text" id="bio-where" value="${val(1)}" placeholder="Fairfax and Vienna" oninput="HubBio()"></label>
<label>Who you help or what makes you different<input type="text" id="bio-help" value="${val(2)}" placeholder="Helping first-time buyers" oninput="HubBio()"></label>
<label>Your brokerage<input type="text" id="bio-broker" value="${val(3)}" placeholder="Samson Properties" oninput="HubBio()"></label>
<label>One clear next step<input type="text" id="bio-next" value="${val(4)}" placeholder="Tap below for my buyer guide" oninput="HubBio()"></label>
<p class="gen-out" id="bio-out" style="white-space:pre-line">${esc(bioText||"Your bio will appear here.")}</p>
<p class="small muted" id="bio-count">${bioText.length} / 150 characters</p>
<button class="btn small" id="bio-copy" data-copy="${esc(bioText)}">Copy bio</button>
<p class="small muted">Saved in this browser on this device.</p></div>
<div class="card"><h2>Highlights and Story links</h2>
<p>Good Highlight groups: About Me, Buy With Me, Sell With Me, Client Love, Listings, Resources and Local Life. Keep them current. Remove old listings and expired details.</p>
<p>In Stories, use a link sticker when you want people to tap to a form, guide, booking page or home search. Say where the link goes before they tap.</p></div>
<div class="card"><h2>Profile checklist</h2>${checklist("audit",["My profile picture is current and authentically represents how I look in person.","My profile picture does not look artificially AI-generated.","My display name includes relevant searchable information.","My bio communicates specific differentiators.","My brokerage affiliation is clearly displayed.","My bio includes a relevant call to action.","My link in bio works.","My Instagram and Facebook professional accounts are connected.","My Highlights are organized and current.","I have pinned an introductory post.","My contact information is accurate.","Two-factor authentication is enabled."])}</div>
<p>Need bio wording help? Use <a href="#prompt-bio-quick">the quick bio prompt</a> or <a href="#prompt-02">Prompt 02</a>. More bio examples are in <a href="#brand">Lesson 2</a>.</p>
${footer()}`;});

/* ---------- 5 HOW IT WORKS ---------- */
register("how",()=>head("how")+`
<div class="card"><p>Social media platforms use algorithms to decide what content to show each person. They look at what people watch, like, share and interact with to predict what they might enjoy seeing next.</p>
<p>Ranking signals vary by platform and format, and they may change. Check official platform guidance in <a href="#sources">Sources</a> for current details.</p></div>
${cards([
["1. Watch time","How long people watch your content. A clear hook and useful points help people stay."],
["2. Likes per reach","How often people like your content compared with the number of accounts reached."],
["3. Sends per reach","How often people send your content to others compared with the number of accounts reached. Sends can show that a post was worth sharing."]])}
<div class="card"><h2>How organic growth can happen</h2>
<div class="step-flow">${["You publish useful content.","People discover and watch it.","Some viewers engage, save or share it.","The platform may recommend it to more people.","Interested viewers may follow you or reach out.","Familiarity and trust can develop into business opportunities."].map((x,i)=>`<div><span>${i+1}</span><p>${x}</p></div>`).join("")}</div></div>
<div class="card"><h2>Why you should never buy followers</h2>
<div class="grid c2">
<div class="mini-card"><img src="assets/photos/restaurant-a.jpg" alt="People waiting outside a busy restaurant" loading="lazy" style="width:100%;height:150px;object-fit:cover;border-radius:12px"><h3>Restaurant A</h3><p>Imagine paying 100 people to stand in line outside your restaurant. It looks popular, but none of them buy food.</p></div>
<div class="mini-card"><img src="assets/photos/restaurant-b.jpg" alt="Real customers enjoying a meal" loading="lazy" style="width:100%;height:150px;object-fit:cover;border-radius:12px"><h3>Restaurant B</h3><p>Across the street, real customers are enjoying their meals. They leave reviews, recommend it to friends and come back.</p></div></div>
<p>Buying followers works the same way. It can inflate your follower count, distort your analytics and provide little business value. Focus on building an audience that is genuinely interested in what you share.</p></div>
${footer()}`);

/* ---------- 6 STRATEGY ---------- */
register("strategy",()=>head("strategy")+`
<div class="card"><p>A social media strategy is a plan for what you will post, who you want to reach and what you hope to achieve.</p>
<h2>Start with five questions</h2><ol>
<li>Who am I trying to reach?</li><li>What do I want to achieve?</li><li>What will I post about?</li>
<li>How often can I realistically post?</li><li>How will I know if it is working?</li></ol></div>
<h2>The three content pillars</h2>
${cards([["PERSONALITY","<strong>Who you are.</strong><br>Personal stories, hobbies, daily routines and interests."],
["EXPERTISE","<strong>What you know.</strong><br>Buyer tips, seller questions, market updates and real estate education."],
["PROPERTIES","<strong>What you showcase.</strong><br>Home tours, listing features and open houses."]])}
<div class="card"><h2>The 80/20 content strategy</h2>
<div class="bar8020" role="img" aria-label="80 percent professional content and 20 percent personal content"><span style="width:80%">80% professional</span><span style="width:20%">20% personal</span></div>
<p>Use it as a flexible starting point, not a strict requirement. Personality should still come through in professional content.</p></div>
<h2>Create recurring content series</h2>
${cards([["Neighborhood Spotlight","One local area, one clear reason to visit or live there."],
["Market Monday","One market number, explained in plain words."],
["Common Questions","Answer one real buyer or seller question."],
["Local Favorites","Coffee, parks, shops and places you truly like."],
["Property of the Week","One home or feature, with a clear next step."],
["Ask an Agent","Invite questions, then answer one on camera."]])}
${worksheet("series","Build a content series",["Series topic","Series name","Who it helps","Episode 1 idea","Episode 2 idea","Episode 3 idea","Episode 4 idea","Episode 5 idea"])}
<div class="card"><h2>When and how often should I post?</h2>
<p>Start with <strong>one to three posts per week</strong> if you are new. Quality and a rhythm you can keep matter more than posting every day.</p>
<p>To find audience activity times, open Instagram Insights or Facebook Insights and look for when your followers are active. Test a few times, watch your results in <a href="#results">Lesson 14</a>, and adjust. There is no one best time for everyone.</p></div>
<div class="card"><h2>Example weekly workflow</h2>
<table><tr><th>Day</th><th>Task</th><th>Time</th></tr>
<tr><td>Monday</td><td>Choose topics and write hooks.</td><td>30 minutes</td></tr>
<tr><td>Tuesday</td><td>Film two or three videos.</td><td>60 minutes</td></tr>
<tr><td>Wednesday</td><td>Edit videos and write captions.</td><td>60 minutes</td></tr>
<tr><td>Thursday</td><td>Schedule posts.</td><td>15 minutes</td></tr>
<tr><td>Friday</td><td>Review results and collect new ideas.</td><td>15 minutes</td></tr></table>
<p class="small muted">Times are illustrative. Make the plan fit your week.</p></div>
${worksheet("strategy","My social media strategy and planner",["Who I want to reach","What I want to achieve","My Personality topics","My Expertise topics","My Properties topics","Posts per week I can keep up with","My weekly workflow","This month I will post","How I will know it is working"])}
<div class="card"><h2>Busy schedule? Three ways to manage it</h2>
<ul><li><strong>Do it yourself</strong> with a simple weekly rhythm.</li>
<li><strong>Use AI to help</strong> with planning, writing and organization. Keep your voice and real photos.</li>
<li><strong>Hire professional help</strong>, such as a videographer or social media manager, for the parts you cannot keep up with.</li></ul></div>
${footer()}`);

/* ---------- 14 RESULTS ---------- */
register("results",()=>head("results")+`
<div class="card"><h2>Find your Insights</h2>
<p>On Instagram, open your professional account and look for Insights or your professional dashboard. On Facebook, open your Page and look for Insights in Meta Business Suite. Screens change, so check official help if names look different.</p>
<p><strong>Views</strong> count plays or views. <strong>Reach</strong> counts accounts that saw your content. <strong>Watch time</strong> shows how long people stayed. Likes, comments, shares and saves show different kinds of interest. Profile visits, link clicks, inquiries, appointments and closings show business steps.</p></div>
<div class="grid c2">
<div class="card" style="margin:0"><h2>Account A</h2><p style="font-size:1.6rem"><strong>80,000 followers</strong></p><ul><li>10 likes per post</li><li>1 comment per post</li><li>About 3 inquiries per week</li></ul></div>
<div class="card" style="margin:0"><h2>Account B</h2><p style="font-size:1.6rem"><strong>850 followers</strong></p><ul><li>40 to 100 likes per post</li><li>10 to 20 comments per post</li><li>4 to 10 inquiries per week</li></ul></div></div>
<p class="muted">Numbers are illustrative. A smaller audience can be more valuable when its members are genuinely interested and take meaningful actions.</p>
<div class="card"><h2>What each metric can help you understand</h2>
<table><tr><th>Metric</th><th>Question it helps answer</th></tr>
${[["Reach","Are people discovering me?"],["Watch time","Are people staying interested?"],["Shares","Do people find my content worth sharing?"],["Saves","Is my content useful?"],["Profile visits","Do people want to know more about me?"],["Link clicks","Are people exploring my resources?"],["Inquiries","Is my content starting conversations?"],["Appointments","Is my content creating business opportunities?"]].map(x=>`<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td></tr>`).join("")}</table>
<p>Appointments and closings show real business. Views alone do not.</p></div>
${worksheet("tracker","Monthly performance tracker",["Month","Posts published","Views","Reach","Watch time notes","Likes","Comments","Shares","Saves","Profile visits","Link clicks","Inquiries","Appointments","Closings","Best post and why","What I will test next month"])}
<div class="card"><h2>Review with AI</h2><p>Paste your numbers into the performance prompt. Do not paste private client information.</p>
<p><a class="btn small" href="#prompt-10">Open Prompt 10: Analyze your performance</a></p></div>
${footer()}`);
})();
