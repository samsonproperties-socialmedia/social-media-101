/* Sections 04-10, extra pages, and all interaction wiring. */
(function(){
const {D,$,esc,store,toast,copyText,download,checklist,worksheet,wsText,copyBtn,extCard,register,VIEWS,footer,moduleHead}=window.HubCore;
/* ---------- LINK-IN-BIO EXAMPLE ---------- */
function linkBioExample(){
  const icon=(paths)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const stars=`<span class="bio-stars" aria-label="5 out of 5 stars">${"&#9733;".repeat(5)}</span>`;
  const reviews=[
    ["Rachel made buying our first home feel simple. She explained every step and never rushed us.","Sarah M.","First-time buyer, Fairfax"],
    ["She priced our home right, marketed it beautifully, and kept us updated the whole way.","David and Priya K.","Sellers, Vienna"],
    ["Responsive, honest, and so knowledgeable about Northern Virginia neighborhoods.","Marcus T.","Buyer, Manassas"]
  ];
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
      <p class="small muted">Scroll inside the phone to see the full page. Demo only, buttons do not link anywhere and reviews shown are illustrative. Yours would connect to your booking page, home search, valuation page, inquiry forms, real reviews and phone number.</p>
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



/* ---------- SECTION 04 ---------- */
register("prompts",()=>{
  const cats=["All",...new Set(D.prompts.map(p=>p[1]))];
  return moduleHead(D.modules.find(m=>m.id==="prompts"))+`
  <div class="card"><h2>How to use a prompt</h2><ol><li>Open ChatGPT.</li><li>Copy a prompt.</li><li>Paste it into ChatGPT.</li><li>Replace the information inside brackets.</li><li>Review the answer and make it sound like you.</li></ol></div>
  <div class="grid c2"><div class="card" style="margin:0"><h3>AI can help with</h3><ul><li>Brainstorming</li><li>Research</li><li>Scripting</li><li>Captions</li><li>Planning</li><li>Organization</li></ul></div><div class="card" style="margin:0"><h3>Your content should still reflect</h3><ul><li>Your voice</li><li>Your personality</li><li>Your experiences</li><li>Your expertise</li><li>Real photos and videos</li></ul></div></div>
  <p class="muted">Search or filter, then copy. Replace bracketed placeholders like [MARKET] with your details before sending. Verify facts and protect confidential client information. Never paste private client details into AI tools.</p>
  <input type="search" id="prompt-search" placeholder="Search prompts..." aria-label="Search prompts">
  <div class="filters" id="prompt-filters">${cats.map((c,i)=>`<button class="chip ${i===0?"on":""}" data-prompt-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <div class="card anchor-card" id="prompt-bio-quick"><span class="pill">Personal branding</span><h2>Quick Instagram bio prompt</h2><p style="white-space:pre-line">${esc(D.quickBioPrompt)}</p>${copyBtn(D.quickBioPrompt,"Copy prompt")} <a class="small" href="#prompt-bio-quick">Direct link to this prompt</a></div>
  <div id="prompt-list"></div>
  <h2>More prompts for your strategy</h2>
  ${[["Build an audience persona","Interview me one question at a time to build an audience persona for my real estate business with Samson Properties. Ask who I want to reach, what areas I serve, what they need help with, their questions and concerns, their goals, hobbies, weekend routines, favorite local places, events they may enjoy, resources they may find useful, questions they search for online, platforms they use, and videos they would watch, save or share. Then summarize the persona, suggest real estate and lifestyle content topics, and write five hooks. Label assumptions clearly and tell me how to test them with conversations, polls and insights. Follow Fair Housing guidance and do not use protected characteristics for targeting or exclusion."],
  ["Create a social media strategy","Act as my social media strategist. I am a real estate agent with Samson Properties serving [MARKET]. My audience is [AUDIENCE], my specialties are [SPECIALTIES], and I can post [NUMBER] times per week. Build a simple strategy using Personality, Expertise and Properties, with about 80% professional and 20% personal content. Include goals, topics, formats, hooks, calls to action and a weekly workflow I can keep up with."],
  ["Develop recurring content series","Help me create three recurring social media series for [AUDIENCE] in [MARKET]. For each series, give it a clear name, explain who it helps, list the first five episode ideas, and write a hook and call to action for each episode. Keep the ideas realistic to film with a phone."],
  ["Create a weekly content workflow","Build a weekly content workflow for a busy real estate agent who can post [NUMBER] times per week. Include time blocks for choosing topics, writing hooks, filming, editing, captions, scheduling, replying to comments and reviewing results. Keep the total time realistic and tell me what I can batch."]].map(p=>`<details><summary>${esc(p[0])} <span class="pill">Strategy</span></summary><p style="white-space:pre-line">${esc(p[1])}</p>${copyBtn(p[1],"Copy prompt")}</details>`).join("")}
  ${footer()}`;
});

/* ---------- SECTION 05 ---------- */
register("filming",()=>moduleHead(D.modules[8])+`
  <div class="card"><h2>You can start with your phone</h2>
  <p>Expensive equipment is unnecessary for getting started.</p>
  <ul><li>Clean the camera lens before every shoot.</li><li>Film vertically for Reels, TikTok and Shorts.</li>
  <li>Face a window for natural lighting. Never put the window behind you.</li>
  <li>Position the camera at eye level.</li><li>Choose a quiet filming location and record clear audio close to the phone.</li>
  <li>Use a simple tripod when helpful.</li><li>Speak naturally, like you are talking to one client.</li>
  <li>Film multiple takes when necessary. The second take is usually better.</li></ul></div>
  <div class="card"><h2>Content production styles</h2>
  <ul><li><strong>Talking-head videos:</strong> you speaking to camera. Best for trust and expertise.</li>
  <li><strong>Faceless videos:</strong> voiceover or text over footage of places and properties.</li>
  <li><strong>Property walkthroughs:</strong> guided tours with a hook and a reason to keep watching.</li>
  <li><strong>Voiceovers:</strong> narrate footage after filming, useful for tours and local spots.</li>
  <li><strong>Interviews:</strong> lenders, title professionals, inspectors and local business owners.</li>
  <li><strong>Day-in-the-life videos:</strong> showings, coffee, closings and the work behind the scenes.</li>
  <li><strong>Educational carousels:</strong> swipeable slides, one idea per slide.</li></ul></div>
  <div class="card"><h2>A-roll and B-roll</h2>
  <p><strong>A-roll</strong> is your primary footage, such as you speaking to the camera. <strong>B-roll</strong> is supporting footage that visually illustrates the story: opening a front door, walking through a kitchen, a neighborhood street, pouring coffee, reviewing documents, touring a property, visiting a local business. Appropriately licensed stock footage can supplement your own clips. Check the license before using any stock or music commercially.</p></div>
  <div class="card"><h2>CapCut beginner guide</h2>
  <ol><li>Start a new project.</li><li>Import your footage.</li><li>Trim clips to the useful parts.</li>
  <li>Remove unnecessary pauses and filler words.</li><li>Rearrange clips so the strongest line opens the video.</li>
  <li>Add B-roll over your talking footage.</li><li>Record a voiceover if needed.</li>
  <li>Generate automatic captions.</li><li>Correct caption errors, especially names and numbers.</li>
  <li>Add on-screen text for your hook.</li><li>Adjust audio levels so your voice is clear and music stays low.</li><li>Add appropriately licensed music.</li>
  <li>Export a vertical video, 1080 by 1920.</li></ol>
  <p><a class="btn small" href="https://www.capcut.com/download-guidance" target="_blank" rel="noopener">Download CapCut</a>
  <a class="btn small ghost" href="https://www.youtube.com/watch?v=j5_471mO14c" target="_blank" rel="noopener">Learn to edit CapCut on your desktop</a>
  <a class="btn small ghost" href="https://www.youtube.com/watch?v=0ec1MLyVz3Q" target="_blank" rel="noopener">Learn to edit CapCut on your phone</a></p></div>
  <div class="card"><h2>Social-first design</h2>
  <ul><li>One primary idea per carousel slide.</li><li>Readable typography at phone size.</li>
  <li>Clear visual hierarchy: headline first, detail second.</li><li>Authentic photography over generic graphics.</li>
  <li>Reel covers with a short, readable title.</li><li>Avoid overcrowded flyer-style graphics.</li>
  <li>Design for mobile viewing, because that is where your audience is.</li></ul>
  <h3>Instagram safe zones</h3>
  <p>Instagram puts buttons, your caption and your profile name over the top and bottom of a Reel. Keep the important parts inside the safe zones so nothing gets covered.</p>
  <figure style="margin:1rem 0;text-align:center"><img src="assets/instagram-safe-zones.png" alt="Instagram Reel safe zones: text hook near the top, eyes in the middle, captions in the lower third" style="max-width:320px;width:100%;height:auto;border-radius:12px">
  <figcaption class="small muted" style="margin-top:.5rem">Text hook near the top. Eyes in the middle. Captions in the lower third, above the caption and buttons.</figcaption></figure>
  <ul><li><strong>Text hook:</strong> near the top, but below the top edge where Instagram shows its own icons.</li>
  <li><strong>Eyes and face:</strong> in the middle of the frame, not cut off at the top.</li>
  <li><strong>Captions:</strong> in the lower third, high enough to stay clear of your caption, username and the like, comment and share buttons.</li>
  <li>Keep logos, prices and calls to action away from the very top and very bottom edges.</li>
  <li>Preview before you post. If text sits under a button, move it up.</li></ul></div>
  <div class="card"><h2>Film it well, in simple terms</h2><div class="grid c3">
  <div class="mini-card"><h3>Face a window</h3><p>Light on your face looks clear. A window behind you makes you look dark.</p></div>
  <div class="mini-card"><h3>Camera at eye level</h3><p>Prop your phone up. Do not film down at yourself.</p></div>
  <div class="mini-card"><h3>Film vertical</h3><p>Use tall video for Reels, TikTok and Shorts.</p></div>
  <div class="mini-card"><h3>Clear audio</h3><p>Stay close to the phone. Pick a quiet place.</p></div>
  <div class="mini-card"><h3>Safe text</h3><p>Keep words away from the top and bottom buttons.</p></div>
  <div class="mini-card"><h3>No face needed</h3><p>Film property tours, local places and supporting clips. Add a voiceover or make a photo carousel.</p></div></div>
  <p><strong>On-screen text</strong> is the hook or title people see on the video. <strong>Subtitles</strong> are the words you say, shown as text. The <strong>caption</strong> is the written post under the video.</p></div>
  <h2>Interactive Reel planner</h2>
  ${worksheet("reel","Plan your Reel",["Topic","Target audience","Objective","Verbal hook","Text hook","Visual hook","Key talking points","A-roll","B-roll","CTA","Caption","Filming date","Publishing date"])}
  <h2>Pre-filming checklist</h2>
  <div class="card">${checklist("prefilm",["Lighting checked: face a window or use a soft light.","Audio checked: quiet room, phone close, test clip recorded.","Framing checked: vertical, eye level, headroom is balanced.","Script or talking points prepared.","Location scouted and permission confirmed if needed.","Equipment ready: charged phone, tripod, microphone if using one.","Shot list written, including B-roll."])}</div>
  <h2>Pre-publishing checklist</h2>
  <div class="card">${checklist("prepub",["Strong opening hook in the first two seconds.","Clear single message.","Readable captions, errors corrected.","Clear audio.","Relevant geographic terminology included.","Clear CTA.","Accurate information, verified.","Brokerage advertising requirements met.","Fair Housing compliance checked.","Client permissions obtained.","Music and footage licensing appropriate."])}</div>
  ${footer()}`);

/* ---------- SECTION 06 ---------- */
register("tools",()=>moduleHead({n:"",t:"Recommended Tools",d:"The toolkit from class, with official links."})+`
  <p class="muted">Free and paid features differ by tool. Nothing here promises every feature is free. Check current pricing on each official site.</p>
  ${[["Start Here",["Instagram","Facebook","Meta Business Suite","Canva","CapCut"]],["Planning and Content",["ChatGPT","Notion","Cardinal Nest","Muse"]],["Growing Your Business",["ManyChat","Linktree","Liinks","BoldTrail","GitHub"]]].map(g=>`<h2>${g[0]}</h2><div class="grid c2">${D.tools.filter(t=>g[1].includes(t[0])).map(t=>`<div class="card" style="margin:0"><h3>${esc(t[0])}</h3><p>${esc(t[2])}</p>${t[3]?`<p class="small muted">${esc(t[3])}</p>`:""}${t[1]&&t[1]!=="#"?`<a class="btn small" href="${esc(t[1])}" target="_blank" rel="noopener">Open ${esc(t[0])}</a>`:`<span class="pill">Free through your Meta account</span>`}${t[4]?` <a class="btn ghost small" href="${esc(t[4][1])}" target="_blank" rel="noopener">${esc(t[4][0])}</a>`:""}</div>`).join("")}</div>`).join("")}
  <h2>Additional platform resources</h2>
  <div class="grid c3">
    ${extCard("Instagram Help Center","https://help.instagram.com/","","Open")}
    ${extCard("Instagram for Creators","https://creators.instagram.com/","","Open")}
    ${extCard("Meta Business Help Center","https://www.facebook.com/business/help","","Open")}
    ${extCard("Meta Advertising Standards","https://transparency.meta.com/policies/ad-standards/","","Open")}
    ${extCard("HUD Fair Housing","https://www.hud.gov/fairhousing","","Open")}
    ${extCard("ManyChat Help Center","https://help.manychat.com/","","Open")}
  </div>${footer()}`);

/* ---------- SECTION 07 ---------- */
register("leads",()=>moduleHead(D.modules[11])+`
  <div class="card"><h2>Words to know</h2><ul><li><strong>Lead:</strong> a person who shows interest and gives you a way to follow up.</li><li><strong>Direct message (DM):</strong> a private message on Instagram or Facebook.</li><li><strong>Lead generation:</strong> helping interested people take a clear next step.</li><li><strong>Lead magnet:</strong> a useful free resource, like a buyer guide, that someone asks for.</li><li><strong>Automation:</strong> a tool sends a set message when someone comments a keyword.</li></ul>
  <p><strong>Example:</strong> You post a buyer education Reel and ask viewers to comment BUYER for a buyer's guide. You send the guide, then follow up in person when it fits. Start with manual replies so you learn what people ask. Add automation after the resource and your reply are ready.</p>
  <div class="step-flow">${["Someone comments a keyword.","The automation is triggered.","The requested resource is delivered by DM.","The person may choose to submit an inquiry.","The agent follows up personally."].map((x,i)=>`<div><span>${i+1}</span><p>${x}</p></div>`).join("")}</div>
  <p>Make the resource before you promote it. Only message people who asked or agreed to hear from you.</p></div>
  <h2>Turn engagement into business</h2>
  <div class="funnel" aria-label="Social media funnel">
    <p class="muted">Discovery → Profile visit → Trust → Interest → Inquiry → Personal follow-up</p><div><strong>Discovery</strong><br><span class="small">Reels, shares, local searches and recommendations</span></div>
    <div><strong>Trust</strong><br><span class="small">Educational content, personality and expertise</span></div>
    <div><strong>Interest</strong><br><span class="small">Profile visits, Stories, Highlights and engagement</span></div>
    <div><strong>Conversion</strong><br><span class="small">DMs, inquiry forms and appointments</span></div>
    <div><strong>Relationship</strong><br><span class="small">Personal follow-up, client relationships and referrals</span></div>
  </div>
  <div class="card anchor-card" id="qr-codes"><span class="pill">Remove friction</span><h2>QR codes create extra steps on social media</h2>
  <p>Think about how someone is seeing your post. They are already on their phone. Scanning a code on the same screen is awkward, and most people will not grab a second phone or screenshot your post to scan it later. Every extra step loses people.</p>
  <p><strong>On social media, use only two funnels:</strong></p>
  <ul><li><strong>Tap the link in bio.</strong> One tap takes them straight to your page, form or resource.</li>
  <li><strong>Comment a keyword to get a DM.</strong> For example: "Comment BUYER and I will send you the guide." The resource lands in their messages.</li></ul>
  <div class="grid c2">
    <div><h3>Do not put QR codes on</h3><ul><li>Facebook posts or graphics</li><li>Instagram posts, Reels, Stories or carousels</li><li>TikTok videos or graphics</li><li>Any flyer-style image you are posting to social media</li></ul></div>
    <div><h3>QR codes are great on</h3><ul><li>Printed flyers, postcards and signs</li><li>Open house sheets and business cards</li><li>Presentation slides shown on a screen</li><li>YouTube videos people watch on a TV, where they can point their phone at the screen</li></ul></div>
  </div>
  <p><strong>The simple test:</strong> can the person point their phone camera at it? If they are viewing on their phone, use tap link in bio or comment to DM. If it is printed, on a TV, or on a screen across the room, a QR code is perfect. <a class="small" href="#qr-codes">Direct link to this guidance</a></p></div>
  <div class="card"><h2>ManyChat automation, step by step</h2>
  <p><strong>Example:</strong> you publish a first-time homebuyer Reel. Your CTA says: "Comment BUYER and I will send you my free homebuyer's guide." The keyword triggers an automated DM, the DM delivers the resource, the recipient can optionally submit an inquiry, and you follow up personally with interested prospects who have consented.</p>
  <ol><li>Create a ManyChat account and connect an eligible Instagram or Facebook professional account.</li>
  <li>Create a new automation and choose the comment-to-DM trigger.</li>
  <li>Select the specific post or Reel, or apply it to future posts.</li>
  <li>Choose one clear keyword, such as BUYER.</li>
  <li>Write the automated message in your own voice, with the resource link or file.</li>
  <li>Add an optional follow-up question or inquiry link.</li>
  <li>Test the automation with your own account before promoting it.</li>
  <li>Review replies personally. Automation delivers the resource; you build the relationship.</li></ol>
  <p>Follow applicable platform messaging requirements. Only message people who engaged or consented, include privacy information where you collect contact details, and never sell or share lead information without permission. Platform rules change, so confirm current requirements in the <a href="https://help.manychat.com/" target="_blank" rel="noopener">ManyChat Help Center</a>.</p></div>
  <h2>Lead magnet library</h2>
  <div class="grid c2">${D.leadMagnets.map(l=>`<div class="card" style="margin:0"><h3>${esc(l[0])}</h3><p>Keyword: <strong>${esc(l[1])}</strong></p>${copyBtn("Comment "+l[1]+" and I will send it to you.","Copy CTA")}</div>`).join("")}</div>
  <div class="card"><h2>What your link-in-bio page can include</h2>
  <ul><li>Professional introduction</li><li>Contact information</li><li>Schedule a free consultation</li>
  <li>Search available homes</li><li>Request a home valuation</li><li>Buyer inquiry form</li><li>Seller inquiry form</li>
  <li>Downloadable resources</li><li>Client testimonials</li><li>YouTube videos</li><li>Social media profiles</li>
  <li>Brokerage affiliation</li><li>Required disclosures</li></ul>
  <p>A free consultation is an opportunity for potential clients to discuss their real estate goals, questions, timeline and next steps. Say exactly that, so booking feels safe and clear.</p></div>
  ${linkBioExample()}
  ${footer()}`);

/* ---------- SECTION 08 ---------- */
register("linkbio",()=>{
  const prompt=D.prompts[14][2];
  return moduleHead(D.modules[10])+`
  <div class="card"><h2>What is a link in bio?</h2><p>It is the one link on your Instagram profile. It should help a visitor take the next step without hunting for it. Good buttons include: schedule a free consultation, explore available homes, what is my home worth, I am looking to buy, I am looking to sell, download my buyer guide, read my client reviews, and call or text me.</p><p>If you already have an agent website, including a BoldTrail website, you can link straight to it. Use your brokerage resources where they fit.</p></div><p>You have three simple ways to get a link-in-bio page. Start with whichever fits your comfort level. You can always upgrade later.</p>
  <div class="grid c3">
    <div class="card" style="margin:0"><h3>Liinks.co</h3><p>A ready-made link-in-bio page you set up from a template. There is no free plan. Starter is $5/month ($48/year) and Pro is $12/month, with a 14-day trial.</p><p><a class="btn small" href="https://liinks.co" target="_blank" rel="noopener">Open Liinks.co</a></p></div>
    <div class="card" style="margin:0"><h3>Linktree</h3><p>Another ready-made option, at linktr.ee. It also has free and paid options. The free version is quick, but design choices are limited.</p><p><a class="btn small" href="https://linktr.ee" target="_blank" rel="noopener">Open Linktree</a></p></div>
    <div class="card" style="margin:0"><h3>GitHub Pages, fully customized and free</h3><p>Your own website, designed around your brand, hosted free on GitHub Pages. More customized than the free Linktree option, with no monthly fee.</p><p><a class="btn small" href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a></p></div>
  </div>
  <div class="card"><h2>You do not have to set any of this up alone</h2>
  <p>Ask Muse to set it up for you. Muse can help you choose between Liinks.co and Linktree, set up your page, and write your buttons and bio. Or ask Muse to build and publish a fully customized free website for you with GitHub Pages, with no coding experience needed on your part. Use the copyable prompt below and Muse will interview you, build the site, and walk you through publishing it.</p></div>
  ${linkBioExample()}
  <h2>Copyable website-building prompt</h2>
  <div class="card"><p style="white-space:pre-line">${esc(prompt)}</p>${copyBtn(prompt,"Copy the full prompt")}</div>
  <div class="card"><h2>GitHub Pages publishing guide</h2>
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
  <p>GitHub Pages hosts static websites. Working inquiry forms require an external form service or backend. Never expose private credentials, API keys or sensitive client information in public repositories.</p>
  <p><a class="btn small" href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a>
  <a class="btn ghost small" href="https://docs.github.com/en/pages" target="_blank" rel="noopener">Official documentation</a></p></div>
  <div class="card"><h2>Add and test your link</h2><ol><li>Copy your live link.</li><li>On Instagram, open Edit profile and paste it in the website or links area.</li><li>On Facebook, add it to your Page intro or website area.</li><li>Open your profile like a visitor and tap the link.</li><li>Tap every button. Send yourself a test inquiry.</li><li>Fix any broken link before you promote it.</li></ol><p>Check current pricing and terms on each service before you pay. Fictional reviews, listings and credentials in examples must stay clearly labeled.</p></div>
  ${footer()}`;});
})();

/* ---------- SECTIONS 09-10 + EXTRAS + INIT ---------- */
(function(){
const {D,$,esc,store,toast,copyText,download,checklist,worksheet,wsText,copyBtn,extCard,register,VIEWS,footer,moduleHead}=window.HubCore;

register("ads",()=>moduleHead(D.modules[12])+`
  <div class="card"><h2>Organic versus paid content</h2>
  <p><strong>Organic</strong> content reaches people through feeds, search, shares and recommendations without ad spend. <strong>Boosting</strong> puts money behind an existing post with simplified settings. <strong>Meta Ads Manager</strong> campaigns give you full control of objective, audience, placements, budget and measurement. Boosting is easy; Ads Manager is where lead generation gets deliberate.</p></div>
  <div class="card"><h2>Words to know</h2><ul><li><strong>Organic post:</strong> a normal post with no ad spend.</li><li><strong>Boosted post:</strong> you pay to show an existing post to more people, with simple settings.</li><li><strong>Ads Manager ad:</strong> you build the campaign, audience, budget and ad with more control.</li><li><strong>Campaign:</strong> your goal. <strong>Ad set:</strong> audience, budget and schedule. <strong>Ad:</strong> the video or image, message and call to action.</li></ul></div><div class="card"><h2>Campaign objectives</h2>
  <ul><li><strong>Awareness:</strong> more people in your market know you exist.</li>
  <li><strong>Traffic:</strong> send people to a listing, guide or valuation page.</li>
  <li><strong>Engagement:</strong> comments, shares and profile activity.</li>
  <li><strong>Leads:</strong> collect inquiries through a lead form or messages.</li></ul>
  <p>Choose the objective that matches the business outcome you actually want.</p></div>
  <div class="grid c3">
    <div class="card" style="margin:0"><h3>Campaign</h3><p>Your objective.</p></div>
    <div class="card" style="margin:0"><h3>Ad set</h3><p>Your audience, budget, placements and schedule.</p></div>
    <div class="card" style="margin:0"><h3>Ad</h3><p>Your creative, copy and CTA.</p></div>
  </div>
  <div class="card"><h2>Audience selection and housing rules</h2>
  <p>Housing ads fall under Meta's Special Ad Category. That means narrower targeting options, including limits on age, gender and ZIP code targeting, designed to prevent discriminatory advertising. Use geographic targeting at the level Meta permits, broad audiences, and custom or retargeting audiences only where permitted for housing. Never use targeting that excludes people based on protected characteristics.</p>
  <p>Rules change. Always confirm current requirements in Meta's official guidance before launching:
  <a href="https://transparency.meta.com/policies/ad-standards/" target="_blank" rel="noopener">Meta Advertising Standards</a> and
  <a href="https://www.facebook.com/business/help" target="_blank" rel="noopener">Meta Business Help Center</a>.</p></div>
  <div class="card"><h2>Example campaign</h2>
  <ul><li>Objective: generate seller inquiries.</li><li>Offer: home valuation.</li><li>Market: Fairfax, Virginia.</li>
  <li>Daily budget: $10.</li><li>Duration: seven days.</li><li>Total illustrative budget: $70.</li></ul>
  <p class="muted">Illustrative only. No specific number of leads or results is promised.</p></div>
  <div class="grid c2">
    <div class="card" style="margin:0"><h3>Budget calculator</h3>
      <label>Daily budget ($)<input type="number" id="calc-daily" value="10" min="0"></label>
      <label>Campaign days<input type="number" id="calc-days" value="7" min="0"></label>
      <p><strong>Total spend: <span id="calc-total">$70.00</span></strong></p></div>
    <div class="card" style="margin:0"><h3>Cost-per-lead calculator</h3>
      <label>Total ad spend ($)<input type="number" id="cpl-spend" value="70" min="0"></label>
      <label>Number of leads<input type="number" id="cpl-leads" value="0" min="0"></label>
      <label>Number of appointments<input type="number" id="cpl-appts" value="0" min="0"></label>
      <p id="cpl-out"><strong>Enter leads to calculate.</strong></p></div>
  </div>
  ${worksheet("campaign","Campaign planning worksheet",["Campaign objective","Offer","Geographic market","Audience","Creative concept","Hook","CTA","Daily budget","Campaign duration","Lead form","Follow-up process","Success metrics"])}
  <div class="card"><h2>Advertising best practices</h2>
  <ul><li>Strong creative: real people, real places, clear first two seconds.</li>
  <li>A relevant offer people actually want.</li><li>One clear CTA.</li>
  <li>Appropriately licensed music.</li><li>Accurate information, verified before launch.</li>
  <li>A landing page that works on mobile and loads fast.</li>
  <li>Prompt, personal follow-up. Speed matters.</li>
  <li>Evaluate results against appointments, not just clicks.</li>
  <li>Fair Housing compliance in creative, copy and targeting.</li></ul></div>
  ${footer()}`);

register("plan",()=>{
  const weeks=[
  ["Week 1: Establish your digital presence",["Identify your target audience and geographic market.","Complete your personal branding journal.","Ensure your profile picture is current, authentic and representative of how you look in person. Avoid artificial-looking AI headshots.","Optimize your Instagram display name and bio.","Connect your Instagram and Facebook accounts.","Review and update your link in bio.","Create or organize your Instagram Highlights."]],
  ["Week 2: Develop your content strategy",["Establish your three content pillars.","Create and pin your introductory Reel or carousel.","Brainstorm eight professional and two personal video ideas.","Identify two recurring content series.","Create your content calendar.","Identify relevant calls to action and lead generation opportunities."]],
  ["Week 3: Create and publish",["Batch film your first videos.","Practice editing videos in CapCut.","Publish two to three pieces of content.","Share Instagram Stories throughout the week.","Respond to comments and direct messages.","Engage with local businesses and community accounts.","Experiment with different hooks and content formats."]],
  ["Week 4: Evaluate and improve",["Review your social media insights.","Identify your highest-performing content.","Evaluate watch time, shares, saves and profile visits.","Track inquiries and leads generated.","Identify what your audience wants to see more of.","Develop your content calendar for the following month."]]];
  return moduleHead(D.modules.find(m=>m.id==="plan"))+`
  <div class="card"><p>Work through the four weeks at your own pace. Your checkmarks save on this device, so you can come back whenever.</p>
  <div class="toolbar no-print">
  <button class="btn ghost small" id="plan-download">Download checklist</button>
  <button class="btn ghost small" id="plan-reset">Reset checklist</button></div></div>
  <div class="card"><h2>Help for each week</h2><p><a href="#audience">Week 1: Audience</a> · <a href="#brand">Brand</a> · <a href="#profiles">Profiles</a></p><p><a href="#strategy">Week 2: Strategy</a> · <a href="#ideas">Content ideas</a></p><p><a href="#filming">Week 3: Filming and editing</a> · <a href="#hooks">Hooks</a> · <a href="#leads">Leads</a></p><p><a href="#results">Week 4: Results</a> · <a href="#prompts">AI prompts</a></p></div>
  ${weeks.map((w,i)=>`<div class="card"><h2>${w[0]}</h2>${checklist("plan"+i,w[1])}</div>`).join("")}
  ${footer()}`;});

/* ---------- EXTRA PAGES ---------- */
register("compliance",()=>`<p class="eyebrow">Best practices</p><h1>Social Media Compliance & Best Practices</h1>
  <div class="card"><ul>
  <li><strong>Fair Housing:</strong> never state or imply a preference or limitation based on protected characteristics in content, targeting or neighborhood descriptions. Describe properties and amenities objectively.</li>
  <li><strong>Brokerage advertising requirements:</strong> include required brokerage identification and disclosures. When uncertain, ask your broker before posting.</li>
  <li><strong>Accurate property information:</strong> verify price, status, features and photos before publishing, and update or remove outdated posts.</li>
  <li><strong>Client privacy and permissions:</strong> get permission before sharing client photos, stories, testimonials or transaction details.</li>
  <li><strong>Testimonials:</strong> use real words from real clients, with permission, without editing them into claims they did not make.</li>
  <li><strong>Music and stock licensing:</strong> use audio and footage licensed for your commercial use. A trending sound is not automatically licensed for business promotion.</li>
  <li><strong>AI-generated imagery:</strong> do not present AI images as real people, real properties or real results. Disclose virtual staging and digitally altered property images.</li>
  <li><strong>Market statistics:</strong> cite your source and date, and do not cherry-pick numbers to mislead.</li>
  <li><strong>Lead generation privacy:</strong> tell people what happens with their information, collect only what you need, and honor opt-outs.</li>
  </ul>
  <p><a class="btn small" href="https://www.hud.gov/fairhousing" target="_blank" rel="noopener">HUD Fair Housing</a>
  <a class="btn ghost small" href="https://transparency.meta.com/policies/ad-standards/" target="_blank" rel="noopener">Meta Advertising Standards</a></p>
  <p class="muted">Educational summary only, not legal advice. Consult your broker when uncertain about advertising requirements.</p></div>
  ${footer()}`);

register("sources",()=>`<p class="eyebrow">References</p><h1>Sources & Further Reading</h1>
  <p>Class content is based on Rachel Vieira's Social Media 101 presentation. Official guidance below is the place to verify current platform rules.</p>
  <div class="grid c2">
    ${extCard("Meta Advertising Standards","https://transparency.meta.com/policies/ad-standards/","Current ad policies, including housing Special Ad Category rules.","Open")}
    ${extCard("Meta Business Help Center","https://www.facebook.com/business/help","Ads Manager, Business Suite and account help.","Open")}
    ${extCard("Instagram Help Center","https://help.instagram.com/","Account, content and feature documentation.","Open")}
    ${extCard("Instagram for Creators","https://creators.instagram.com/","Creator education and feature updates.","Open")}
    ${extCard("HUD Fair Housing","https://www.hud.gov/fairhousing","Fair Housing law and guidance.","Open")}
    ${extCard("GitHub Pages documentation","https://docs.github.com/en/pages","Publishing and maintaining a static website.","Open")}
    ${extCard("ManyChat Help Center","https://help.manychat.com/","Automation setup and messaging requirements.","Open")}
    ${extCard("Cardinal Nest","https://cardinalnest.net/","Samson and Cardinal marketing templates and resources.","Open")}
    ${extCard("Canva listing templates","https://www.canva.com/templates/s/listing/","Ready-made Canva templates for listing posts, flyers and marketing graphics. Customize them with your listing photos, details and branding.","Browse templates")}
    ${extCard("Hook Hotline","https://www.instagram.com/shannonmckinstrie/","Shannon McKinstrie shares fresh hooks in her Hook Hotline broadcast channel. Open her Instagram profile and join the channel from her bio.","Open Instagram")}
    ${extCard("Buffer: trending Instagram audio","https://buffer.com/resources/trending-instagram-audio/","Current trending Instagram audio, updated by Buffer.","Open")}
    ${extCard("Buffer: trending TikTok sounds","https://buffer.com/resources/how-to-find-trending-tiktok-sounds/","How to find trending TikTok sounds, from Buffer.","Open")}
  </div>
  <div class="card"><h2>Statistics cited in class</h2>
  <p>These are the sources behind the numbers in the Social Media 101 presentation. Each study measured something specific. Treat the findings as guidance, not a guarantee for every post.</p>
  <ul>
  <li><strong>Authentic visuals help trust.</strong> Getty Images VisualGPS research reports that consumers value authentic visuals. <a href="https://www.gettyimages.com/about/visualgps" target="_blank" rel="noopener">Read about Getty VisualGPS</a></li>
  <li><strong>42% more engagement for real photos.</strong> Picmim image performance study, 200 posts across 50 business accounts, 2026. <a href="https://blog.picmim.com/blog/do-ai-generated-social-media-images-actually-perform-better-data-study" target="_blank" rel="noopener">Read the Picmim study</a></li>
  <li><strong>38% of U.S. consumers refuse to engage with AI-generated content.</strong> Bain &amp; Company, <em>You Can Trust Us: Established Media's Edge in the AI Age</em>, 2026. <a href="https://www.fastcompany.com/91663008/gen-zs-hate-for-ai-grows-53-reject-ai-content-says-report" target="_blank" rel="noopener">Read the Bain findings</a></li>
  <li><strong>Visible AI in marketing costs trust.</strong> Klaviyo and Datalily consumer survey of 8,000 consumers, December 2025, reported by EMARKETER. <a href="https://www.emarketer.com/content/visible-ai-marketing-four-times-more-likely-cost-brands-trust-than-build" target="_blank" rel="noopener">Read the EMARKETER report</a></li>
  <li><strong>2x more people sign up when you use simple words.</strong> Landing pages written at a 5th-7th grade reading level converted at 11.1%, compared with 5.3% for professional-level copy. Unbounce Conversion Benchmark Report, based on 41,000 landing pages. <a href="https://unbounce.com/landing-pages/whats-a-good-conversion-rate/" target="_blank" rel="noopener">Read the Unbounce finding</a></li>
  </ul></div>
  ${footer()}`);

register("connected",()=>`<p class="eyebrow">Stay Connected</p><h1>Follow us!</h1>
  <p>Follow Samson Properties and Cardinal Title Group for education, industry insights, company updates, content inspiration and real estate resources. Study what works, then make it your own.</p>
  <div class="grid c2">
    ${extCard("Samson Properties on Instagram","https://www.instagram.com/samsonproperties","Education, company updates and content inspiration.","Follow")}
    ${extCard("Samson Properties on Facebook","https://www.facebook.com/samsonproperties/","Industry insights, events and real estate resources.","Follow")}
    ${extCard("Cardinal Nest","https://cardinalnest.net/","Marketing templates, design resources and educational materials.","Open")}
    ${extCard("Cardinal Title Group on Instagram","https://www.instagram.com/CardinalTitleGroup","Education, company updates and content inspiration.","Follow")}
    ${extCard("Cardinal Title Group on Facebook","https://www.facebook.com/cardinaltitlegroup","Industry insights, events and real estate resources.","Follow")}
  </div>
  <div class="card" style="text-align:center"><h2>Keep learning from real examples.</h2>
  <p>Social media gives you an opportunity to turn visibility into relationships and relationships into business.</p>
  <p>Give people a reason to follow you before they are ready to buy or sell a home.</p>
  <p class="serif" style="font-size:1.3rem">Done is better than perfect. Post. Learn. Improve.</p></div>
  ${footer()}`);

/* ---------- RENDER + INTERACTIONS ---------- */
const NAV=[["home","Dashboard",""],...D.modules.map(m=>[m.id,m.t,m.n]),
  ["tools","Recommended Tools",""],["compliance","Compliance & Best Practices",""],
  ["sources","Sources & Further Reading",""],["connected","Stay Connected",""]];
let current="home";
function renderNav(){
  let html=`<a href="#home" data-nav="home" class="${current==="home"?"active":""}">Dashboard</a>`;
  ["Getting Started","Create Content","Grow Your Business"].forEach(cat=>{
    html+=`<p class="nav-cat">${cat}</p>`+D.modules.filter(m=>m.cat===cat).map(m=>`<a href="#${m.id}" data-nav="${m.id}" class="${m.id===current?"active":""}"><span class="num">${m.n}</span>${esc(m.t)}</a>`).join("");
  });
  html+=`<p class="nav-cat">Resources</p>`+[["tools","Recommended Tools"],["compliance","Compliance & Best Practices"],["sources","Sources & Further Reading"],["connected","Stay Connected"]].map(n=>`<a href="#${n[0]}" data-nav="${n[0]}" class="${n[0]===current?"active":""}">${esc(n[1])}</a>`).join("");
  $("#main-nav").innerHTML=html;
}
const ANCHOR_ROUTES={"prompt-02":"prompts","prompt-bio-quick":"prompts","intro-examples":"profiles","inspiration":"ideas","qr-codes":"hooks"};
const ALIASES={"m01":"brand","m02":"ideas","m03":"hooks","m04":"prompts","m05":"filming","m06":"tools","m07":"leads","m08":"linkbio","m09":"ads","m10":"plan"};
function show(id,anchor){
  if(!VIEWS[id]) id="home";
  current=id;
  $("#main").innerHTML=`<section class="view on" id="view-${id}">${VIEWS[id]()}</section>`;
  renderNav(); bindView(id);
  $("#sidebar").classList.remove("open");
  if(anchor){
    requestAnimationFrame(()=>setTimeout(()=>{
      const el=document.getElementById(anchor);
      if(!el){window.scrollTo(0,0);return;}
      if(el.tagName==="DETAILS") el.open=true;
      el.classList.add("anchor-flash");
      if(el.scrollIntoView) el.scrollIntoView({behavior:"smooth",block:"start"}); else window.scrollTo(0,el.offsetTop-96);
      setTimeout(()=>el.classList.remove("anchor-flash"),2400);
    },30));
  }else window.scrollTo(0,0);
}
function showFromHash(){
  const hash=(location.hash||"#home").slice(1);
  if(ANCHOR_ROUTES[hash]) return show(ANCHOR_ROUTES[hash],hash);
  if(/^prompt-\d{2}$/.test(hash)) return show("prompts",hash);
  if(ALIASES[hash]) return show(ALIASES[hash]);
  return show(hash);
}
function refreshCheckProgress(){ /* Checkmarks save silently. No progress tracking. */ }
function bindView(id){
  refreshCheckProgress();
  if(id==="ideas") bindIdeas();
  if(id==="hooks") bindHooks();
  if(id==="prompts") bindPrompts();
  if(id==="ads") bindCalcs();
  if(id==="plan") bindPlan();
}
/* Ideas */
let ideaCat="All";
function bindIdeas(){
  const render=()=>{
    const q=($("#idea-search").value||"").toLowerCase();
    const favs=store.get("fav_ideas",[]);
    const list=D.ideas.map((x,i)=>({t:x[0],c:x[1],d:x[2]||"",i})).filter(x=>
      (ideaCat==="All"||x.c===ideaCat||(ideaCat==="Favorites"&&favs.includes(x.i))) &&
      (x.t+" "+x.d).toLowerCase().includes(q));
    $("#idea-list").innerHTML=list.length?list.map(x=>`<div class="card" style="margin:0"><span class="pill">${esc(x.c)}</span>
      <p><strong>${esc(x.t)}</strong></p>${x.d?`<p class="small muted">${esc(x.d)}</p>`:""}<div class="toolbar">
      <button class="btn ghost small" data-fav="${x.i}">${favs.includes(x.i)?"Saved":"Save favorite"}</button>
      <button class="btn ghost small" data-copy="${esc(x.d?x.t+". "+x.d:x.t)}">Copy idea</button></div></div>`).join("")
      :`<p class="muted">No ideas match. Try another search or category.</p>`;
  };
  $("#idea-search").addEventListener("input",render);
  $("#idea-filters").addEventListener("click",e=>{
    const b=e.target.closest("[data-idea-cat]"); if(!b) return;
    ideaCat=b.dataset.ideaCat;
    document.querySelectorAll("#idea-filters .chip").forEach(c=>c.classList.toggle("on",c===b));
    render();
  });
  $("#gen-btn").addEventListener("click",()=>{
    const cat=$("#gen-cat").value;
    const pool=D.ideas.filter(x=>x[1]===cat);
    const pick=pool[Math.floor(Math.random()*pool.length)];
    $("#gen-out").textContent=pick?pick[0]:"No idea in that category yet.";
  });
  render();
}
/* Hooks */
let hookCat="All";
function bindHooks(){
  const render=()=>{
    const q=($("#hook-search").value||"").toLowerCase();
    const list=D.hooks.filter(h=>(hookCat==="All"||h[1]===hookCat)&&h[0].toLowerCase().includes(q));
    $("#hook-list").innerHTML=list.length?list.map(h=>`<div class="card" style="margin:0"><span class="pill">${esc(h[1])}</span><p><strong>${esc(h[0])}</strong></p>${copyBtn(h[0],"Copy hook")}</div>`).join("")
      :`<p class="muted">No hooks match your search.</p>`;
  };
  $("#hook-search").addEventListener("input",render);
  $("#hook-filters").addEventListener("click",e=>{
    const b=e.target.closest("[data-hook-cat]"); if(!b) return;
    hookCat=b.dataset.hookCat;
    document.querySelectorAll("#hook-filters .chip").forEach(c=>c.classList.toggle("on",c===b));
    render();
  });
  render();
}
/* Prompts */
let promptCat="All";
function bindPrompts(){
  const render=()=>{
    const q=($("#prompt-search").value||"").toLowerCase();
    const list=D.prompts.map((p,i)=>({p,i})).filter(x=>(promptCat==="All"||x.p[1]===promptCat)&&(x.p[0]+" "+x.p[2]).toLowerCase().includes(q));
    const target=(location.hash||"").slice(1);
    $("#prompt-list").innerHTML=list.length?list.map(x=>{const pid="prompt-"+String(x.i+1).padStart(2,"0");return `<details class="anchor-card" id="${pid}" ${x.i===0||target===pid?"open":""}><summary>Prompt ${String(x.i+1).padStart(2,"0")}: ${esc(x.p[0])} <span class="pill">${esc(x.p[1])}</span></summary>
      <p style="white-space:pre-line">${esc(x.p[2])}</p>${copyBtn(x.p[2],"Copy prompt")} <a class="small" href="#${pid}">Direct link to this prompt</a></details>`;}).join("")
      :`<p class="muted">No prompts match your search.</p>`;
  };
  $("#prompt-search").addEventListener("input",render);
  $("#prompt-filters").addEventListener("click",e=>{
    const b=e.target.closest("[data-prompt-cat]"); if(!b) return;
    promptCat=b.dataset.promptCat;
    document.querySelectorAll("#prompt-filters .chip").forEach(c=>c.classList.toggle("on",c===b));
    render();
  });
  render();
}
/* Calculators */
function bindCalcs(){
  const money=n=>"$"+n.toFixed(2);
  const upd=()=>{
    const daily=parseFloat($("#calc-daily").value)||0, days=parseFloat($("#calc-days").value)||0;
    $("#calc-total").textContent=money(daily*days);
    const spend=parseFloat($("#cpl-spend").value)||0, leads=parseFloat($("#cpl-leads").value)||0, appts=parseFloat($("#cpl-appts").value)||0;
    $("#cpl-out").innerHTML = leads>0
      ? `<strong>Cost per lead: ${money(spend/leads)}</strong><br>`+
        (appts>0?`Cost per appointment: ${money(spend/appts)}<br>Lead-to-appointment rate: ${(appts/leads*100).toFixed(1)}%`:"Enter appointments for cost per appointment.")
      : "<strong>Enter leads to calculate.</strong>";
  };
  ["calc-daily","calc-days","cpl-spend","cpl-leads","cpl-appts"].forEach(id=>$("#"+id).addEventListener("input",upd));
  upd();
}
/* 30-day plan */
function bindPlan(){
  $("#plan-download").addEventListener("click",()=>{
    const weeks=["Week 1","Week 2","Week 3","Week 4"];
    let out="Your 30-Day Social Media Action Plan\n\n";
    weeks.forEach((w,i)=>{const s=store.get("check_plan"+i,{});
      out+=w+": "+Object.values(s).filter(Boolean).length+" steps complete\n";});
    download("30-day-action-plan.txt",out);
  });
  $("#plan-reset").addEventListener("click",()=>{
    if(!confirm("Reset the 30-day checklist?")) return;
    [0,1,2,3].forEach(i=>store.set("check_plan"+i,{}));
    show("plan"); toast("Checklist reset.");
  });
}
/* ---------- GLOBAL EVENTS + INIT ---------- */
window.Hub={
  init(){
    $("#app").classList.add("on");
    window.addEventListener("hashchange",showFromHash);
    showFromHash();
    $("#menu-btn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
    $("#reset-all").addEventListener("click",()=>{
      if(!confirm("Reset all saved worksheets, checklists and favorites on this device?")) return;
      Object.keys(localStorage).filter(k=>k.startsWith("sm101_")).forEach(k=>localStorage.removeItem(k));
      show("home"); toast("All saved work reset.");
    });
    /* Global search across rendered section text */
    const index=NAV.map(n=>{const div=document.createElement("div"); div.innerHTML=VIEWS[n[0]]();
      return {id:n[0],title:n[1],text:div.textContent.toLowerCase()};});
    $("#global-search").addEventListener("input",e=>{
      const q=e.target.value.trim().toLowerCase(), box=$("#search-results");
      if(q.length<2){box.innerHTML="";return;}
      const hits=index.filter(x=>x.text.includes(q)||x.title.toLowerCase().includes(q)).slice(0,8);
      box.innerHTML=hits.length?hits.map(h=>`<a href="#${h.id}" style="display:block;padding:.45rem .7rem;font-weight:600">${esc(h.title)}</a>`).join("")
        :`<p class="small muted" style="padding:.45rem .7rem">No matches found.</p>`;
    });
    document.addEventListener("click",e=>{
      const go=e.target.closest("[data-go]"); if(go){location.hash=go.dataset.go;return;}
      const cp=e.target.closest("[data-copy]"); if(cp){copyText(cp.dataset.copy);return;}
      const fav=e.target.closest("[data-fav]");
      if(fav){let f=store.get("fav_ideas",[]); const i=Number(fav.dataset.fav);
        f=f.includes(i)?f.filter(x=>x!==i):[...f,i]; store.set("fav_ideas",f); bindIdeas(); return;}
      const gr=e.target.closest("[data-gen-run]"); if(gr){window.HubCore.generateFor(gr.dataset.genRun);return;}
      const gcs=e.target.closest("[data-gen-copy-summary]");
      if(gcs){const s=store.get("gen_"+gcs.dataset.genCopySummary,null); if(s) copyText(s.summary,"Generated result copied."); return;}
      const gcp=e.target.closest("[data-gen-copy-prompt]");
      if(gcp){const s=store.get("gen_"+gcp.dataset.genCopyPrompt,null); if(s) copyText(s.prompt,"Prompt copied. Paste it into ChatGPT."); return;}
      const gd=e.target.closest("[data-gen-download]");
      if(gd){const s=store.get("gen_"+gd.dataset.genDownload,null);
        if(s) download(gd.dataset.genDownload+"-generated.txt",s.summary+"\n\nREADY-MADE PROMPT FOR CHATGPT\n\n"+s.prompt); return;}
      const gcl=e.target.closest("[data-gen-clear]");
      if(gcl && confirm("Clear the generated result? Your worksheet answers stay saved.")){
        store.set("gen_"+gcl.dataset.genClear,null);
        const slot=document.querySelector(`[data-gen-slot="${gcl.dataset.genClear}"]`);
        if(slot) slot.innerHTML=window.HubCore.genOutputHtml(gcl.dataset.genClear);
        toast("Generated result cleared."); return;}
      const wc=e.target.closest("[data-ws-copy]"); if(wc){copyText(wsText(wc.dataset.wsCopy),"Worksheet answers copied.");return;}
      const wd=e.target.closest("[data-ws-download]"); if(wd){download(wd.dataset.wsDownload+"-worksheet.txt",wsText(wd.dataset.wsDownload));return;}
      const wr=e.target.closest("[data-ws-reset]");
      if(wr && confirm("Reset this worksheet and its generated result?")){store.set("ws_"+wr.dataset.wsReset,{}); store.set("gen_"+wr.dataset.wsReset,null); show(current); toast("Worksheet reset.");}
    });
    document.addEventListener("change",e=>{
      const chk=e.target.closest("[data-check]"); if(!chk) return;
      const [id,i]=chk.dataset.check.split(":");
      const s=store.get("check_"+id,{}); s[i]=chk.checked; store.set("check_"+id,s);
      refreshCheckProgress();
    });
    document.addEventListener("input",e=>{
      const ta=e.target.closest("[data-ws]"); if(!ta) return;
      const [id,i]=ta.dataset.ws.split(":");
      const s=store.get("ws_"+id,{}); s[i]=ta.value; store.set("ws_"+id,s);
    });
  }
};
})();
