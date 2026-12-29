/* Dec 29 Target Audience redesign. Preview only until Rachel approves.
   Template generator on device. Not live AI. No answers leave the browser. */
(function(){
const {D,$,esc,store,toast,copyText,download,register,footer,moduleHead}=window.HubCore;
const head=()=>moduleHead(D.modules.find(m=>m.id==="audience"));
const NAR_URL="https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40";
const list=items=>`<ul>${items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const pills=items=>items.filter(Boolean).map(x=>`<span class="pill aud-pill">${esc(x)}</span>`).join(" ");

/* ---------- Audience library data: no fixed demographics assigned ---------- */
const AUDIENCES=[
["First-time homebuyers",["buyers"],"Learning the process and planning a first purchase with confidence.",
["Understand the full cost","Get ready to make an offer","Find a home that fits daily life"],
["How much money do I need up front?","What does pre-approval really mean?","What happens after my offer is accepted?","Which closing costs should I plan for?","How do I compare monthly payments?","What should I look for on a tour?"],
["Five costs first-time buyers often forget","Pre-approval in plain words","What happens between contract and closing","How to read a monthly payment estimate","Tour checklist for a first home"],
["A local weekend guide for new residents","Home basics every new owner should know","Simple first-week moving tips"],
["How much money do you actually need to buy your first home?","Before your first tour, check these three things.","This closing cost surprises a lot of first-time buyers."],
["Reels","Carousels","Stories with polls"]],
["Home sellers",["sellers","homeowners"],"Preparing a home, pricing it well and planning the next step.",
["Price with a clear plan","Prepare without overspending","Sell on a timeline that works"],
["What should I fix before I list?","How is my list price chosen?","How long could selling take?","What do buyers notice first?","Should I buy before I sell?","What costs come out at closing?"],
["Three updates to consider before listing","How agents help set a list price","What happens during the first week on the market","Seller closing costs explained","How to get ready for photos"],
["Local homes and features buyers are seeing","A calm declutter plan for one room at a time","Neighborhood spots to enjoy before you move"],
["Before you spend thousands fixing up your home, watch this.","The first thing buyers notice is not the kitchen.","Thinking of selling this year? Start with these numbers."],
["Reels","Carousels","Listing tours"]],
["Relocating buyers",["buyers","local"],"Learning a new area from a distance and narrowing choices before a visit.",
["Learn neighborhoods and routines","Plan a focused visit","Move with fewer surprises"],
["What is daily life like there?","How long are common drives?","Which areas fit my budget and needs?","Can I tour from a distance?","When should I start looking?","What should I do during a short visit?"],
["How to research a new area from home","A two-day home search visit plan","Questions to ask on a video tour","Moving timeline from offer to keys","What to check about a commute"],
["A Saturday in the area, hour by hour","Local coffee, parks and errands in one route","Weekend events new residents can try"],
["Moving to Northern Virginia? Here are three things to know.","Do not choose a neighborhood until you check this.","Here is how I would plan a two-day relocation visit."],
["Neighborhood Reels","Carousels","Live Q and A"]],
["Real estate investors",["investors"],"Comparing numbers, risk and long-term plans before buying.",
["Check the numbers first","Understand costs and risk","Plan for tenants and upkeep"],
["What numbers should I check first?","How do I estimate rent and expenses?","What repairs could change the return?","How do financing choices affect cash flow?","What local rules should I confirm?","When does a deal not make sense?"],
["Five numbers to check before a rental purchase","Vacancy and repairs in a simple budget","Questions for a lender about investment loans","How to compare two rental homes","Local rules to confirm before you buy"],
["Local areas through an investor lens","Property upkeep lessons from real homes","Books and tools for learning the numbers"],
["Before you buy a rental, check these three numbers.","A low price does not always mean a good deal.","Here is the expense new investors often leave out."],
["Carousels","Talking-head Reels","Worksheets"]],
["Luxury buyers and sellers",["buyers","sellers"],"Looking for careful presentation, privacy and a smooth process.",
["Protect privacy","Present the home with care","Make confident decisions"],
["How will my home be presented?","How is privacy handled during tours?","What details matter most at this price?","How do we reach the right buyers?","What should I expect from marketing?","How are offers compared beyond price?"],
["Details buyers notice in a luxury listing","How private tours can be planned","Preparing a home for high-end photos","What strong listing media includes","Comparing offers beyond the top number"],
["Local dining and design inspiration","Craft and detail in beautiful homes","A quiet look at local architecture"],
["The details buyers notice first in a luxury listing.","Luxury is not just size. Watch for these details.","Here is how careful presentation changes a tour."],
["Cinematic Reels","Photo carousels","Stories"]],
["Downsizing homeowners",["sellers","homeowners"],"Making a move to a home that is easier to manage, at a comfortable pace.",
["Simplify the move","Sort years of belongings","Find a home that fits the next stage"],
["Where do I start?","What should I keep, donate or sell?","How do I time buying and selling?","What features make daily life easier?","How much could my current home sell for?","Who can help with the move?"],
["Downsizing in small steps","A room-by-room sorting plan","Features that can make a home easier to manage","Timing a sale and a purchase","Questions to ask a mover"],
["Local services that help with a move","Simple home routines that save effort","Community activities to explore"],
["Downsizing does not have to happen all at once. Start here.","Keep these three things until the end of your move.","A smaller home can still hold what matters most."],
["Calm talking-head Reels","Checklist carousels","Stories"]],
["Buyers looking for larger homes",["buyers"],"Needing more room for work, guests, hobbies or daily routines.",
["Gain useful space","Balance size and location","Plan rooms with a purpose"],
["How much space do we really need?","Which rooms matter most each day?","How do I compare floor plans?","What will a larger home cost to maintain?","Should we renovate or move?","What storage should we look for?"],
["How to test if a floor plan fits your life","Home office needs to check on a tour","Storage ideas that add real value","Renovate or move: questions to compare","Costs that can rise with a larger home"],
["Room setups for work and guests","Local parks and activities near larger homes","Organizing ideas for busy households"],
["A bigger home is not always a better fit. Check this first.","Before you tour, decide how each room will be used.","This floor plan detail can change daily life."],
["Home tours","Carousels","Reels"]],
["New construction buyers",["buyers"],"Comparing builders, lots, timelines and upgrade choices.",
["Understand the build timeline","Choose upgrades with care","Compare total cost, not just base price"],
["What is included in the base price?","Which upgrades are worth it?","How long will building take?","What deposits are required?","Can I tour during construction?","What warranty is included?"],
["Base price versus final price","Upgrades to decide before signing","New construction timeline in plain words","Questions to ask at a model home","What to confirm about warranties"],
["Design choices that age well","Local new communities to research","Model home details worth photographing"],
["The base price is only the start. Ask these questions.","Three upgrades to think about before you sign.","Do not tour a model home without checking this."],
["Model home Reels","Carousels","Checklists"]],
["Condo and townhome buyers",["buyers"],"Comparing fees, rules, maintenance and shared spaces.",
["Understand monthly fees","Know the community rules","Compare upkeep and amenities"],
["What does the monthly fee cover?","Are there rental or pet rules?","What repairs am I responsible for?","How healthy is the reserve fund?","What parking and storage are included?","How are special assessments handled?"],
["Condo fees explained in plain words","Documents to read before you buy","Townhome upkeep: owner or association?","Questions about parking, pets and rentals","What a special assessment means"],
["Low-upkeep living ideas","Shared spaces and local amenities","Small-space storage that works"],
["Before you buy a condo, read this one document.","The monthly fee is not the whole story.","Townhome or condo? Compare these three things."],
["Carousels","Reels","Q and A Stories"]],
["Renters considering homeownership",["buyers","local"],"Comparing renting and buying while building a plan and savings.",
["Compare true monthly costs","Build savings and credit readiness","Learn the buying steps early"],
["Is buying right for me now?","How much should I save first?","What credit steps help?","How do rent and a mortgage compare?","What help programs should I research?","When should I talk to a lender?"],
["Rent versus buy questions to ask","A simple first-home savings plan","Credit habits that can help over time","Down payment help: where to research","What a lender looks at first"],
["Apartment-friendly home ideas","Local free and low-cost weekend plans","Budget habits that still leave room for fun"],
["Renting now? Here is how to tell if buying could fit.","You may not need as much saved as you think. Check this.","Start these three habits before you house hunt."],
["Reels","Carousels","Polls"]],
["Military relocation and PCS-related moves",["buyers","sellers","local"],"Moving on a set timeline and learning a new duty station area.",
["Plan around report dates","Learn the area quickly","Buy, sell or rent with a clear timeline"],
["When should I start the home search?","Should I buy or rent for this tour length?","How do video tours work?","What benefits should I ask a lender about?","How do I sell from a distance?","What should I check near base?"],
["A PCS home search timeline","Buy or rent: questions for a short tour","How remote tours and closings can work","Selling a home after you have moved","What to research near a new duty station"],
["First weekend in a new area","Local resources for military families","Making a temporary home feel settled"],
["PCS orders in hand? Start your home plan here.","Do not wait until you arrive to check these things.","Buy or rent on this tour? Ask these questions first."],
["Reels","Checklist carousels","Live Q and A"]],
["People buying and selling at the same time",["buyers","sellers","homeowners"],"Coordinating two moves, two contracts and one timeline.",
["Line up both timelines","Avoid carrying two homes longer than planned","Reduce stress between moves"],
["Which home should go under contract first?","What is a rent-back?","Can my offer depend on selling?","How do bridge options work?","What if dates do not line up?","Where can we stay between homes?"],
["Buying and selling timeline explained","Rent-back in plain words","Offer terms that can help timing","Questions for a lender about bridge options","A backup plan if dates shift"],
["Packing in stages without chaos","Local short-stay and storage ideas","Keeping routines steady during a move"],
["Buying and selling at once? This timeline matters.","One contract detail can make your move much easier.","Here is a backup plan if your dates do not line up."],
["Carousels","Talking-head Reels","Checklists"]],
["Current homeowners",["homeowners","local"],"Caring for a home, building equity and planning future moves.",
["Protect home value","Plan repairs and updates","Know when a move could make sense"],
["Which updates are worth it?","What maintenance should I do each season?","How much equity might I have?","When should I refinance or move?","What records should I keep?","How do I prepare years before selling?"],
["Seasonal home care checklist","Updates that help daily life and resale","How home equity works","Records every homeowner should keep","Small repairs to handle before they grow"],
["Local home services and shops","Weekend projects with a clear budget","Neighborhood life for current residents"],
["Homeowners, check this before the season changes.","This small repair can prevent a bigger bill.","Your home may be worth more than you think. Here is how to check."],
["Reels","Carousels","Stories"]],
["Local residents",["local","homeowners"],"Enjoying the area, finding local favorites and staying connected.",
["Discover local places","Support local businesses","Feel connected to the community"],
["What is happening this weekend?","Which local spots are worth trying?","How is the area changing?","What new businesses are opening?","Where can I meet neighbors?","What should visitors see first?"],
["A local weekend plan in one post","New businesses and openings to know","Neighborhood changes explained simply","Local history in sixty seconds","Best first stops for visitors"],
["Coffee, dining and farmers market finds","Parks, trails and community events","Local makers and small shops to feature"],
["Three local spots you may have driven past for years.","Spend a Saturday with me in this neighborhood.","Here is what is changing in our area."],
["Local Reels","Photo carousels","Stories"]],
["Buyers exploring multigenerational living",["buyers"],"Finding a home layout that supports privacy, care and shared life.",
["Balance privacy and togetherness","Plan for changing needs","Compare layouts and local rules"],
["What layout gives everyone privacy?","Are there rules about extra living spaces?","What accessibility features help?","How do we share costs fairly?","What should we check about parking?","Can the home adapt over time?"],
["Floor plan features for shared living","Questions about accessory living spaces","Accessibility details to check on tours","Planning shared and private spaces","Local rules to confirm before buying"],
["Homes that bring people together","Meal and gathering ideas at home","Local activities for every age"],
["One home, more than one household. Check this layout first.","Privacy matters in a shared home. Here is what to look for.","This feature can make multigenerational living easier."],
["Home tours","Carousels","Reels"]],
["Buyers interested in rural properties or land",["buyers","local"],"Checking land, utilities, access and daily routines beyond the house.",
["Understand the land","Confirm utilities and access","Plan for upkeep and distance"],
["What utilities are available?","How is water and septic handled?","What can I build or keep on the land?","How is road access maintained?","What surveys or tests should I order?","How far are daily essentials?"],
["Land buying questions to ask first","Well and septic basics in plain words","Zoning and permitted uses explained","Surveys, easements and access roads","Daily life checks for a rural move"],
["Farmers markets and country roads","Gardening and outdoor routines","Local makers, farms and seasonal events"],
["Before you buy land, ask these five questions.","A beautiful view is not enough. Check access and utilities.","Here is what rural buyers should confirm first."],
["Property Reels","Carousels","Checklists"]],
["People selling inherited properties",["sellers","homeowners"],"Handling a home, belongings and paperwork during a hard season.",
["Understand the process","Sort belongings with care","Decide whether to sell, keep or rent"],
["What paperwork is needed to sell?","Should we clean out before listing?","How is the home valued?","What repairs are worth doing?","Can family members buy the home?","Who can help with belongings?"],
["First steps with an inherited home","Sorting belongings with a simple plan","Repairs to consider and repairs to skip","Questions for an estate attorney","Sell, keep or rent: how to compare"],
["Local donation and estate sale resources","Keeping family stories and photos safe","A gentle timeline for hard decisions"],
["Inherited a home? Start with these calm first steps.","You do not have to decide everything this week.","Before you clean out, check for these items."],
["Calm Reels","Checklist carousels","Q and A"]]
];
const FILTERS=[["all","All audiences"],["buyers","Buyers"],["sellers","Sellers"],["investors","Investors"],["homeowners","Homeowners"],["local","Local lifestyle"]];
const AUD_PHOTOS={"First-time homebuyers":"audience-firsttime","Home sellers":"audience-sellers","Relocating buyers":"audience-relocating","Real estate investors":"audience-investors","Luxury buyers and sellers":"audience-luxury","Downsizing homeowners":"audience-downsizing","Buyers looking for larger homes":"audience-larger","New construction buyers":"audience-newconstruction","Condo and townhome buyers":"audience-condo","Renters considering homeownership":"audience-renters","Military relocation and PCS-related moves":"audience-military","People buying and selling at the same time":"audience-buy-sell","Current homeowners":"audience-homeowners","Local residents":"audience-local","Buyers exploring multigenerational living":"audience-multigen","Buyers interested in rural properties or land":"audience-rural","People selling inherited properties":"audience-inherited"};
const TILE_PHOTOS={"Groceries":"lifestyle-market","Clothing":"lifestyle-wellness","Home decor":"lifestyle-decor","Wellness":"lifestyle-pilates","Dining":"lifestyle-brunch","Weekends":"lifestyle-coffee"};
let audFilter="all";
function audienceCard(a){
 return `<details class="aud-lib-card" data-cats="${a[1].join(" ")}">
 <div class="aud-visual"><img src="assets/photos/${AUD_PHOTOS[a[0]]||"content-local"}.jpg" alt="" loading="lazy"></div>
 <summary><strong>${esc(a[0])}</strong><span>${esc(a[2])}</span><em>Open ideas</em></summary>
 <div class="aud-lib-body">
 <p>${pills(a[1].map(c=>FILTERS.find(f=>f[0]===c)[1]))}</p>
 <h4>Common goals</h4>${list(a[3])}
 <h4>Common real estate questions</h4>${list(a[4])}
 <h4>Educational content ideas</h4>${list(a[5])}
 <h4>Lifestyle and community ideas</h4>${list(a[6])}
 <h4>Reel hooks you can copy</h4>${a[7].map(h=>`<p class="aud-hook">${esc(h)} <button class="btn ghost small" data-copy="${esc(h)}">Copy</button></p>`).join("")}
 <h4>Recommended formats</h4><p>${pills(a[8])}</p>
 </div></details>`;
}
function libraryHtml(){
 const items=AUDIENCES.filter(a=>audFilter==="all"||a[1].includes(audFilter));
 return `<div class="filters" role="group" aria-label="Filter audiences">${FILTERS.map(f=>`<button class="chip ${audFilter===f[0]?"on":""}" onclick="Aud.filter('${f[0]}')">${f[1]}</button>`).join("")}</div>
 <p class="small muted">${items.length} audience${items.length===1?"":"s"} shown. Open a card for goals, questions, ideas and hooks.</p>
 <div class="aud-lib-grid">${items.map(audienceCard).join("")}</div>`;
}

/* ---------- Example personas ---------- */
function personaCard(p){
 return `<article class="card aud-persona"><span class="pill">Illustrative example</span>
 <div class="aud-persona-visual"><img src="assets/photos/${p.photo}.jpg" alt="" loading="lazy"></div>
 <h3>${esc(p.title)}</h3>
 <p><strong>Example age range:</strong> ${esc(p.age)}<br><strong>Market:</strong> ${esc(p.market)}<br><strong>Goal:</strong> ${esc(p.goal)}</p>
 ${p.tiles?`<div class="aud-tile-grid">${p.tiles.map(t=>`<div class="aud-tile"><img src="assets/photos/${TILE_PHOTOS[t[0]]||"lifestyle-coffee"}.jpg" alt="" loading="lazy"><strong>${esc(t[0])}: ${esc(t[1])}</strong><small>${esc(t[2])}</small></div>`).join("")}</div>`:""}
 <h4>Shopping preferences</h4><p>${pills(p.shopping)}</p>
 <h4>Hobbies and interests</h4><p>${pills(p.hobbies)}</p>
 <h4>Lifestyle habits</h4>${list(p.habits)}
 <h4>Common questions</h4>${list(p.questions)}
 <h4>Suggested social media content</h4>${list(p.content)}
 </article>`;
}
const EXAMPLE_PERSONAS=[
{photo:"persona-lifestyle",title:"Persona 1: The Lifestyle-Focused Buyer",age:"28 to 40",market:"Northern Virginia",
 goal:"Find a home with convenient access to shopping, dining and activities they enjoy.",
 tiles:[["Groceries","Trader Joe's and Whole Foods","Weekly food shopping"],["Clothing","Alo Yoga and Lululemon","Activewear and everyday style"],["Home decor","West Elm and Crate & Barrel","Modern furniture and decor"],["Wellness","Pilates and fitness classes","Classes near home"],["Dining","Matcha, brunch and coffee","Local cafes to try"],["Weekends","Events and farmers markets","Shopping and local plans"]],
 shopping:["Trader Joe's","Whole Foods","Alo Yoga","Lululemon","West Elm","Crate & Barrel"],
 hobbies:["Pilates","Fitness classes","Brunch","Coffee shops","Local events","Farmers markets"],
 habits:["Plans weekends around local events and dining.","Values an easy drive to shops and classes.","Saves local guides and home ideas."],
 questions:["Which areas put shopping and dining close by?","What does my budget buy near the places I love?","How do I compare commute and lifestyle?"],
 content:["Five Pilates studios to explore in Northern Virginia.","Spend a Saturday with me at Mosaic District.","My favorite local coffee shops.","Where to shop for modern home decor.","What $800K buys you in Fairfax."]},
{photo:"persona-budget",title:"Persona 2: The Budget-Conscious Buyer",age:"25 to 45",market:"Northern Virginia",
 goal:"Purchase a home while managing everyday expenses.",
 shopping:["Costco","Aldi","Trader Joe's","Target","IKEA","HomeGoods"],
 hobbies:["DIY projects","Finding deals","Saving money","Affordable local restaurants","Free weekend activities"],
 habits:["Compares prices before buying.","Looks for free or low-cost weekend plans.","Saves money tips and home project ideas."],
 questions:["How much do I need saved before I buy?","Which monthly costs should I plan for?","Where can I save without giving up quality?"],
 content:["Three affordable places to shop for furniture.","Home projects you can do on a budget.","Free things to do this weekend.","How to prepare financially for your first home.","What expenses should you plan for when moving?"]},
{photo:"persona-outdoor",title:"Persona 3: The Outdoor Enthusiast",age:"30 to 55",market:"Northern Virginia",
 goal:"Find a property that suits their routines and interests.",
 shopping:["REI","Local outdoor shops","Farmers markets","Garden centers"],
 hobbies:["Hiking","Biking","Pickleball","Golf","Gardening","Outdoor dining","Weekend road trips"],
 habits:["Spends weekends outside when possible.","Values yard, trails and open space.","Saves local outdoor guides."],
 questions:["Which homes have room for my outdoor routines?","What should I check about a large yard?","Which trails and courts are nearby?"],
 content:["Three scenic walking trails in Northern Virginia.","My favorite local farmers markets.","Homes with outdoor entertaining spaces.","Local pickleball courts to explore.","What to look for when purchasing a home with a large yard."]}
];

/* ---------- Persona builder ---------- */
const CHIP_GROUPS={
 ages:{label:"Typical observed age ranges",help:"Choose every range you truly see. This is for content planning, not ad targeting.",items:["18-24","25-34","35-44","45-54","55-64","65+","I'm not sure yet"]},
 groceries:{label:"Groceries",help:"Where might they shop for food?",items:["Trader Joe's","Whole Foods","Costco","Wegmans","Aldi","Farmers markets"]},
 clothing:{label:"Clothing",help:"Brands and shops they may enjoy.",items:["Alo Yoga","Lululemon","Nordstrom","Zara","Target","Secondhand shops"]},
 decor:{label:"Home decor",help:"Places they may shop for their home.",items:["West Elm","Pottery Barn","Crate & Barrel","HomeGoods","IKEA","Vintage furniture"]},
 shoppingPrefs:{label:"Shopping preferences",help:"What matters when they buy?",items:["Finding deals","Convenience","Luxury goods","Supporting local businesses","Sustainability","Quality","Secondhand shopping"]},
 fitness:{label:"Fitness and wellness",help:"Ways they may stay active.",items:["Pilates","Yoga","Running","Walking","Strength training","CrossFit","Pickleball","Golf"]},
 hobbies:{label:"Hobbies",help:"Interests that could inspire useful local content.",items:["Gardening","Cooking","Baking","Reading","Home decor","DIY projects","Photography","Travel","Hiking"]},
 dining:{label:"Food and dining",help:"Places and experiences they may enjoy.",items:["Coffee shops","Matcha","Brunch","Fine dining","Local restaurants","Wineries","Farmers markets","Bakeries"]},
 entertainment:{label:"Entertainment",help:"How they may spend free time.",items:["Concerts","Sporting events","Museums","Local festivals","Weekend trips","Podcasts","Community events"]},
 platforms:{label:"Social media platforms",help:"Where might they spend time online?",items:["Instagram","Facebook","TikTok","YouTube","LinkedIn","Pinterest"]}
};
const TEXT_FIELDS={
 audienceType:["Audience type","Example: first-time buyers, sellers, relocating buyers."],
 market:["Geographic market","Example: Fairfax, Vienna and nearby Northern Virginia areas."],
 generation:["Generation, if known","Only add this if you have a real reason to know it."],
 occupation:["Occupation or career interests, if known","Example: health care, education, remote work. Do not guess."],
 goals:["Real estate goals","Example: buy a first home near work and parks."],
 stage:["Homeownership stage","Example: renting now, owns now, sold before."],
 challenges:["Housing needs and challenges","Example: monthly payment, space for a home office."],
 cities:["Cities and counties","Add one per line. Example: Fairfax County, Arlington."],
 liveAreas:["Areas they currently live","Add one per line."],
 workAreas:["Areas they work","Add one per line."],
 exploreAreas:["Areas they are exploring","Add one per line."],
 localActivities:["Typical local activities","Example: farmers markets, youth sports, coffee shops."],
 commute:["Commuting needs","Example: drive to Tysons, Metro access, work from home."],
 matters:["What matters most to them?","Example: a calm routine, good value, time with family."],
 workingToward:["What are they working toward?","Example: a first home, more space, a simpler home."],
 problems:["What problems are they trying to solve?","Example: rent keeps rising, home feels too small."],
 concerns:["What concerns do they have about real estate?","Example: bidding wars, repairs, timing."],
 resources:["What resources could make their lives easier?","Example: a buyer guide, cost checklist, local map."],
 followReason:["What would give them a reason to follow you?","Example: honest local tips and homes explained simply."],
 brandsFollow:["What brands and creators might they follow?","Add names or topics. Do not invent accounts."],
 podcasts:["What podcasts or newsletters might they enjoy?","Add names or topics you know they like."],
 searches:["What questions might they search for online?","Add one question per line."],
 saves:["What types of posts do they save?","Example: checklists, local guides, cost breakdowns."],
 shares:["What types of videos do they share?","Example: local spots, home tours, money tips."],
 usefulContent:["What content could you create that would be useful to them?","Example: Fairfax weekend guides and buyer cost lessons."]
};
const STEPS=[
 {title:"Demographics and Real Estate Needs",help:"Start with who they are and what they need. Skip anything you do not know yet.",
  texts:["audienceType","market","generation","occupation","goals","stage","challenges"],chips:["ages"]},
 {title:"Geographic Location",help:"Add places one per line. You can add more than one in each box.",
  texts:["cities","liveAreas","workAreas","exploreAreas","localActivities","commute"],chips:[]},
 {title:"Shopping Habits",help:"Choose what fits. Add your own in any group. Brands do not prove income or ability to buy.",
  texts:[],chips:["groceries","clothing","decor","shoppingPrefs"]},
 {title:"Hobbies, Lifestyle and Dining",help:"These interests help you plan local and lifestyle content.",
  texts:[],chips:["fitness","hobbies","dining","entertainment"]},
 {title:"Values, Goals and Challenges",help:"Short answers are fine. Use real words you hear from clients.",
  texts:["matters","workingToward","problems","concerns","resources","followReason"],chips:[]},
 {title:"Online Behavior",help:"Think about what they watch, save, share and search for.",
  texts:["brandsFollow","podcasts","searches","saves","shares","usefulContent"],chips:["platforms"]}
];
const EVIDENCE_CATS=[["demographics","Demographics and needs"],["geography","Geographic location"],["shopping","Shopping habits"],["lifestyle","Hobbies and lifestyle"],["values","Values and challenges"],["online","Online behavior"]];
function blankState(){return {step:0,chips:{},custom:{},text:{},evidence:{},generated:null,strategy:null};}
function loadState(){
 let s=store.get("persona_builder_v2",null);
 if(!s||typeof s!=="object"){s=blankState();
  /* Seed from older worksheets without changing or deleting them. */
  const oldA=store.get("ws_audience",{}),oldP=store.get("ws_persona",{});
  if(oldA[0])s.text.market=oldA[0]; if(oldA[1])s.text.audienceType=oldA[1];
  if(oldA[3])s.text.searches=oldA[3]; if(oldA[4])s.text.concerns=oldA[4];
  if(oldP[0]&&!s.text.audienceType)s.text.audienceType=oldP[0];
  if(oldP[1]&&!s.text.market)s.text.market=oldP[1];
  if(oldP[3]&&!s.text.searches)s.text.searches=oldP[3];
  if(oldP[4]&&!s.text.concerns)s.text.concerns=oldP[4];
  if(oldP[5])s.text.goals=oldP[5]; if(oldP[15])s.text.followReason=oldP[15];
 }
 s.chips=s.chips||{};s.custom=s.custom||{};s.text=s.text||{};s.evidence=s.evidence||{};
 if(typeof s.step!=="number")s.step=0;
 return s;
}
let S=loadState();
function save(){store.set("persona_builder_v2",S);}
function selected(group){return [...(S.chips[group]||[]),...(S.custom[group]||[])];}
function allInterests(){return ["groceries","clothing","decor","shoppingPrefs","fitness","hobbies","dining","entertainment"].flatMap(selected);}
function lines(v){return String(v||"").split(/\n|;/).map(x=>x.trim()).filter(Boolean);}
function locations(){return [...lines(S.text.cities),...lines(S.text.exploreAreas),...lines(S.text.liveAreas)];}
function chipGroupHtml(key){
 const g=CHIP_GROUPS[key],sel=S.chips[key]||[],custom=S.custom[key]||[];
 return `<fieldset class="aud-fieldset"><legend>${esc(g.label)}</legend><p class="small muted">${esc(g.help)}</p>
 <div class="aud-chips">${g.items.map(item=>`<button type="button" class="aud-chip ${sel.includes(item)?"on":""}" aria-pressed="${sel.includes(item)}" onclick="Aud.toggleChip('${key}',this.dataset.v)" data-v="${esc(item)}">${sel.includes(item)?"✓ ":""}${esc(item)}</button>`).join("")}
 ${custom.map(item=>`<span class="aud-chip on aud-custom-chip">✓ ${esc(item)}<button type="button" aria-label="Remove ${esc(item)}" onclick="Aud.removeCustom('${key}',this.dataset.v)" data-v="${esc(item)}">×</button></span>`).join("")}</div>
 <div class="aud-add"><input type="text" id="aud-add-${key}" placeholder="Add your own" aria-label="Add your own for ${esc(g.label)}" onkeydown="if(event.key==='Enter'){event.preventDefault();Aud.addCustom('${key}');}">
 <button type="button" class="btn ghost small" onclick="Aud.addCustom('${key}')">Add</button></div></fieldset>`;
}
function textFieldHtml(key){
 const f=TEXT_FIELDS[key];
 return `<label class="aud-text">${esc(f[0])}<textarea rows="2" data-aud-text="${key}" placeholder="${esc(f[1])}" oninput="Aud.setText('${key}',this.value)">${esc(S.text[key]||"")}</textarea><span class="small muted">${esc(f[1])}</span></label>`;
}
function previewHtml(){
 const rows=[
  ["Audience",S.text.audienceType],["Market",S.text.market],["Age ranges",selected("ages").join(", ")],
  ["Goals",S.text.goals],["Places",locations().join(", ")],
  ["Shopping",[...selected("groceries"),...selected("clothing"),...selected("decor")].join(", ")],
  ["Interests",[...selected("fitness"),...selected("hobbies"),...selected("dining"),...selected("entertainment")].join(", ")],
  ["What matters",S.text.matters],["Concerns",S.text.concerns],["Platforms",selected("platforms").join(", ")]]
  .filter(r=>String(r[1]||"").trim());
 return `<h3>Your Audience at a Glance</h3>${rows.length?rows.map(r=>`<p><strong>${esc(r[0])}:</strong> ${esc(r[1])}</p>`).join(""):`<p class="muted">Your answers will appear here as you build.</p>`}
 <p class="small muted">Saved automatically in this browser on this device. Nothing is sent anywhere.</p>`;
}
function builderHtml(){
 const step=Math.min(Math.max(S.step,0),STEPS.length-1),st=STEPS[step];
 return `<div class="aud-progress" aria-label="Builder progress"><div style="width:${((step+1)/STEPS.length)*100}%"></div></div>
 <p class="small muted">Step ${step+1} of ${STEPS.length}. Complete steps in any order. Skip questions you are unsure about.</p>
 <div class="aud-step-tabs">${STEPS.map((x,i)=>`<button type="button" class="chip ${i===step?"on":""}" onclick="Aud.goStep(${i})">${i+1}. ${esc(x.title.split(" and ")[0])}</button>`).join("")}</div>
 <div class="aud-builder-grid"><div>
 <h3>${esc(st.title)}</h3><p class="muted">${esc(st.help)}</p>
 ${step===0?`<div class="aud-callout"><strong>Research check:</strong> NAR's 2026 Profile of Home Buyers and Sellers found the median age of first-time buyers was 40. That is a national median, not a rule for your market. <a href="${NAR_URL}" target="_blank" rel="noopener">Read the NAR source</a>.</div>`:""}
 ${st.texts.map(textFieldHtml).join("")}${st.chips.map(chipGroupHtml).join("")}
 <div class="toolbar no-print">
 <button class="btn ghost small" onclick="Aud.goStep(${step-1})" ${step===0?"disabled":""}>Back</button>
 <button class="btn small" onclick="Aud.goStep(${step+1})" ${step===STEPS.length-1?"disabled":""}>Continue</button>
 <button class="btn ghost small" onclick="Aud.saveNow()">Save</button>
 </div></div>
 <aside class="aud-preview" id="aud-preview" aria-live="polite">${previewHtml()}</aside></div>`;
}

/* ---------- Template generation from actual answers ---------- */
function val(key,fallback){const v=String(S.text[key]||"").trim();return v||fallback;}
function joinOr(items,fallback){return items.length?items.join(", "):fallback;}
function personaText(){
 const interests=allInterests(),locs=locations();
 return ["MY AUDIENCE PERSONA","Samson Properties | Social Media 101","",
 "1. Audience summary",
 `I want to reach ${val("audienceType","[add your audience type]")} in ${val("market","[add your market]")}. ${val("followReason","")}`.trim(),"",
 "2. Demographic and geographic overview",
 `Observed age ranges: ${joinOr(selected("ages"),"Not added yet")}.`,
 `Generation: ${val("generation","Not added")}. Occupation or career interests: ${val("occupation","Not added")}.`,
 `Places: ${joinOr(locs,"Not added yet")}. Work areas: ${joinOr(lines(S.text.workAreas),"Not added")}. Commuting needs: ${val("commute","Not added")}.`,"",
 "3. Real estate goals",
 `Goals: ${val("goals","Not added yet")}. Homeownership stage: ${val("stage","Not added")}.`,"",
 "4. Questions and challenges",
 `Questions: ${val("searches","Not added yet")}. Challenges: ${val("challenges","Not added")}. Concerns: ${val("concerns","Not added")}.`,
 `Problems they want to solve: ${val("problems","Not added")}. Helpful resources: ${val("resources","Not added")}.`,"",
 "5. Favorite brands and shopping habits",
 `Groceries: ${joinOr(selected("groceries"),"Not added")}. Clothing: ${joinOr(selected("clothing"),"Not added")}. Home decor: ${joinOr(selected("decor"),"Not added")}.`,
 `Shopping preferences: ${joinOr(selected("shoppingPrefs"),"Not added")}.`,"",
 "6. Lifestyle and hobbies",
 `Fitness: ${joinOr(selected("fitness"),"Not added")}. Hobbies: ${joinOr(selected("hobbies"),"Not added")}. Dining: ${joinOr(selected("dining"),"Not added")}. Entertainment: ${joinOr(selected("entertainment"),"Not added")}.`,
 `Local activities: ${val("localActivities","Not added")}. What matters most: ${val("matters","Not added")}. Working toward: ${val("workingToward","Not added")}.`,"",
 "7. Online behavior",
 `Platforms: ${joinOr(selected("platforms"),"Not added")}. Brands or creators: ${val("brandsFollow","Not added")}. Podcasts or newsletters: ${val("podcasts","Not added")}.`,
 `Posts they save: ${val("saves","Not added")}. Videos they share: ${val("shares","Not added")}.`,"",
 "8. Recommended content topics",
 `- Answer this question in a Reel: ${lines(S.text.searches)[0]||"Add a real question they search for"}`,
 `- Local guide for ${locs[0]||val("market","your market")} built around ${interests[0]||"an interest you add"}`,
 `- A simple lesson about ${val("goals","their main real estate goal")}`,
 `- A resource post: ${val("resources","add a helpful guide or checklist")}`,
 `- Lifestyle content connected to ${joinOr(interests.slice(0,3),"interests you add")}`,"",
 "Evidence check",
 ...EVIDENCE_CATS.map(c=>`- ${c[1]}: ${S.evidence[c[0]]||"Unknown"}`),"",
 "Responsible marketing reminder: Use this persona to plan useful content. Do not use demographics, brands or lifestyle interests to discriminate, steer clients, limit housing access or create prohibited ad targeting."
 ].join("\n");
}
function strategyText(){
 const interests=allInterests(),locs=locations(),qs=lines(S.text.searches);
 const market=locs[0]||val("market","your market"),aud=val("audienceType","your audience");
 const pick=(arr,i,f)=>arr.length?arr[i%arr.length]:f;
 const eduTemplates=[
  q=>`Answer this real question: ${q}`,
  ()=>`A simple first step toward this goal: ${val("goals","add their main goal")}`,
  ()=>`What to know about ${val("concerns","their biggest concern")} in ${market}`,
  ()=>`A checklist for ${aud} before the next step`,
  ()=>`Costs and choices to compare in ${market}, explained simply`,
  ()=>`A local market update for ${aud}, with one clear takeaway`,
  ()=>`Mistakes to avoid when facing this challenge: ${val("challenges","add a housing challenge")}`,
  ()=>`How this resource can help: ${val("resources","add a helpful resource")}`,
  ()=>`Questions to ask before you decide in ${market}`,
  ()=>`A step-by-step plan for ${aud} this month`];
 const edu=eduTemplates.map((f,i)=>f(pick(qs,i,"Add a question they ask")));
 const lifestyle=Array.from({length:5},(_,i)=>`${pick(interests,i,"Add an interest")} ideas to research and feature in ${market}`);
 const local=Array.from({length:5},(_,i)=>`${pick(locs,i,market)} spotlight: research a local place connected to ${pick(interests,i+2,"their interests")} and feature it with permission`);
 const hooks=[
  `${aud} in ${market}? Start with this.`,
  `Before you decide, check this one thing.`,
  qs[0]?`You asked: ${qs[0]}`:`The question ${aud} ask me most.`,
  `Three things to know about ${market} this week.`,
  `Do not skip this step if you want ${val("goals","your next home")}.`,
  `${pick(interests,0,"Local life")} in ${market}: where I would start.`,
  `A simple checklist for ${aud}. Save this.`,
  `What I would research first in ${pick(locs,1,market)}.`,
  `This concern is normal: ${val("concerns","add a common concern")}.`,
  `Spend a Saturday with me in ${market}.`];
 const series=[
  `${market} Questions: answer one real question each week.`,
  `${pick(interests,0,"Local Favorites")} Finds: research and feature local places they may enjoy.`,
  `Next Step Notes: one clear real estate lesson for ${aud} each week.`];
 return ["MY CONTENT STRATEGY","Samson Properties | Social Media 101","",
 "Ten real estate education ideas",...edu.map((x,i)=>`${i+1}. ${x}`),"",
 "Five lifestyle content ideas",...lifestyle.map((x,i)=>`${i+1}. ${x}`),"",
 "Five local business or community spotlight ideas",...local.map((x,i)=>`${i+1}. ${x}`),
 "Research each place first. Do not invent businesses, prices or recommendations. Get permission before filming people or private spaces.","",
 "Ten sample Reel hooks",...hooks.map((x,i)=>`${i+1}. ${x}`),"",
 "Three recurring content series",...series.map((x,i)=>`${i+1}. ${x}`),"",
 "Example weekly posting plan",
 "Monday: Educational Reel that answers one real question.",
 "Wednesday: Local or lifestyle post connected to their interests.",
 "Friday: Property, market or community post with one clear next step.",
 "Stories during the week: one poll, one question box and one useful link.",
 "Keep the plan realistic. One to three quality posts a week is a strong start."
 ].join("\n");
}
function promptText(){
 return ["Act as a social media strategist for a Samson Properties real estate agent.",
 "Review my audience persona below. Ask me about missing information before you assume it.",
 "Recommend real estate education content, lifestyle content, local spotlights, hooks, recurring series and a realistic monthly posting schedule.",
 "Use only the facts I gave you. Do not stereotype the audience. Do not invent businesses, prices, facts or client traits.",
 "Follow Fair Housing guidance. Do not suggest targeting or excluding people based on protected characteristics.",
 "Write in simple, clear language.","",personaText()].join("\n");
}
function outputHtml(){
 if(!S.generated&&!S.strategy)return `<p class="muted">Generate your persona first. You can then build a content strategy from the same answers.</p>`;
 return `${S.generated?`<h3>Your generated audience persona</h3><div class="gen-out">${esc(S.generated)}</div>`:""}
 ${S.strategy?`<h3>Your generated content strategy</h3><div class="gen-out">${esc(S.strategy)}</div>`:""}`;
}
function brandedHtml(title,text){
 return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
 <style>body{font-family:Montserrat,Arial,sans-serif;color:#17242e;max-width:800px;margin:40px auto;padding:0 24px;line-height:1.65}h1{color:#0872BA}.brand{font-weight:800;letter-spacing:.16em;color:#0872BA}pre{white-space:pre-wrap;font:inherit}</style></head>
 <body><p class="brand">SAMSON PROPERTIES | HQ2U</p><h1>${esc(title)}</h1><pre>${esc(text)}</pre>
 <p>Rachel Vieira<br>Social Media Manager at Samson Properties</p></body></html>`;
}

/* ---------- Actions ---------- */
window.Aud={
 filter(f){audFilter=f;const el=document.getElementById("aud-library");if(el)el.innerHTML=libraryHtml();},
 goStep(i){S.step=Math.min(Math.max(i,0),STEPS.length-1);save();const el=document.getElementById("aud-builder");if(el)el.innerHTML=builderHtml();},
 saveNow(){save();toast("Persona progress saved on this device.");},
 toggleChip(group,item){const a=S.chips[group]||[];S.chips[group]=a.includes(item)?a.filter(x=>x!==item):[...a,item];save();
  const el=document.getElementById("aud-builder");if(el)el.innerHTML=builderHtml();},
 addCustom(group){const input=document.getElementById("aud-add-"+group);if(!input)return;const v=input.value.trim();if(!v)return;
  const a=S.custom[group]||[];if(!a.includes(v)&&!(S.chips[group]||[]).includes(v))S.custom[group]=[...a,v];save();
  const el=document.getElementById("aud-builder");if(el)el.innerHTML=builderHtml();},
 removeCustom(group,item){S.custom[group]=(S.custom[group]||[]).filter(x=>x!==item);save();
  const el=document.getElementById("aud-builder");if(el)el.innerHTML=builderHtml();},
 setText(key,v){S.text[key]=v;save();const p=document.getElementById("aud-preview");if(p)p.innerHTML=previewHtml();},
 setEvidence(key,v){S.evidence[key]=v;save();toast("Evidence label saved.");},
 scrollTo(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});},
 generatePersona(){S.generated=personaText();save();const el=document.getElementById("aud-output");if(el)el.innerHTML=outputHtml();Aud.scrollTo("aud-s7");toast("Audience persona generated from your answers.");},
 buildStrategy(){if(!S.generated)S.generated=personaText();S.strategy=strategyText();save();const el=document.getElementById("aud-output");if(el)el.innerHTML=outputHtml();Aud.scrollTo("aud-s7");toast("Content strategy generated from your answers.");},
 copyPersona(){copyText(S.generated||personaText(),"Persona copied.");},
 copyIdeas(){copyText(S.strategy||strategyText(),"Content ideas copied.");},
 copyPrompt(){copyText(promptText(),"ChatGPT prompt copied.");},
 downloadPersona(){download("my-audience-persona.html",brandedHtml("My Audience Persona",S.generated||personaText()),"text/html");},
 printPersona(){const w=window.open("","_blank");if(!w){toast("Allow pop-ups to print, or download the persona instead.");return;}
  w.document.write(brandedHtml("My Audience Persona",S.generated||personaText()));w.document.close();w.focus();w.print();},
 editAnswers(){Aud.scrollTo("aud-s5");},
 startOver(){if(!confirm("Start over? This clears the persona builder on this device. Your older worksheets stay saved."))return;
  S=blankState();save();const b=document.getElementById("aud-builder");if(b)b.innerHTML=builderHtml();
  const o=document.getElementById("aud-output");if(o)o.innerHTML=outputHtml();
  document.querySelectorAll("[data-aud-evidence]").forEach(el=>{el.value="Unknown";});toast("Persona builder cleared.");}
};

/* ---------- Page ---------- */
const TOC=["Understanding Your Target Audience","The Four Parts of an Audience Persona","Explore Different Real Estate Audiences","Example Audience Personas","Build Your Own Audience Persona","Research and Understand Your Audience","Generate Your Content Strategy","Responsible Marketing"];
function sectionHead(n,title){return `<h2 id="aud-s${n}" class="aud-section-head"><span>${n}</span>${esc(title)}</h2>`;}
register("audience",()=>{
 S=loadState();
 return head()+`
 <nav class="card aud-toc" aria-label="On this page"><h2>On this page</h2>
 <ol>${TOC.map((t,i)=>`<li><button type="button" onclick="Aud.scrollTo('aud-s${i+1}')">${esc(t)}</button></li>`).join("")}</ol></nav>

 ${sectionHead(1,TOC[0])}
 <div class="card aud-intro"><h3>Who are you trying to reach?</h3>
 <p>Understanding your audience helps you decide what to post, which platforms to use and how to connect with people. Think beyond their real estate needs. What do they enjoy? Where do they shop? What questions do they have? What matters to them?</p>
 <p>The more you know about your audience, the easier it becomes to create content they find useful, interesting and worth following.</p>
 <table><tr><th></th><th>Target audience</th><th>Audience persona</th></tr>
 <tr><td><strong>What it is</strong></td><td>The group you want to reach.</td><td>A fuller picture of one typical person in that group.</td></tr>
 <tr><td><strong>Example</strong></td><td>First-time buyers in Fairfax.</td><td>A first-time buyer who likes coffee shops, saving money and weekend events.</td></tr>
 <tr><td><strong>How it helps</strong></td><td>It sets your main topics.</td><td>It gives you local and lifestyle ideas too.</td></tr></table></div>

 ${sectionHead(2,TOC[1])}
 <div class="aud-four-grid">
 ${[["Demographics","Who are they?","Age ranges, generations, occupations, stages of life and general goals.","◉"],
    ["Geographics","Where are they?","Where they live, work, shop and spend their time.","◎"],
    ["Psychographics","What matters to them?","Interests, hobbies, values, goals, lifestyle and motivations.","♥"],
    ["Behaviors","What do they do?","Shopping habits, favorite brands, social media activity and content preferences.","↗"]]
   .map(c=>`<div class="card aud-part"><span class="aud-icon" aria-hidden="true">${c[3]}</span><h3>${c[0]}</h3><p><strong>${c[1]}</strong></p><p>${c[2]}</p></div>`).join("")}
 </div>
 <div class="card"><p>Use research to understand your audience. Do not assume everyone in an age group or life stage likes the same things, shops at the same places or needs the same help.</p></div>

 ${sectionHead(3,TOC[2])}
 <p class="muted">Use these cards for inspiration. They do not assign fixed ages, incomes or traits to any group. Open a card, then test the ideas with real people in your market.</p>
 <div id="aud-library">${libraryHtml()}</div>

 ${sectionHead(4,TOC[3])}
 <p class="muted">These are illustrative examples, not verified audience profiles. Interests and shopping preferences do not determine someone's income, age, financial ability or housing eligibility.</p>
 <div class="aud-persona-grid">${EXAMPLE_PERSONAS.map(personaCard).join("")}</div>

 ${sectionHead(5,TOC[4])}
 <div class="card"><p>Build your persona one step at a time. Your progress saves automatically in this browser. Older audience worksheet answers were used to prefill a few boxes where they fit, and those worksheets were not deleted.</p>
 <div id="aud-builder">${builderHtml()}</div></div>

 ${sectionHead(6,TOC[5])}
 <div class="card"><h3>Check your persona with real information</h3>
 <div class="grid c2">
 <div class="mini-card"><h4>Observed information</h4><p>What you see in insights, comments, polls and real client conversations.</p></div>
 <div class="mini-card"><h4>Research findings</h4><p>What a trusted study or local data source actually measured.</p></div>
 <div class="mini-card"><h4>Assumptions</h4><p>Ideas you believe may be true. Label them and test them before you rely on them.</p></div>
 <div class="mini-card"><h4>Unknown</h4><p>What you do not know yet. Leaving it blank is better than guessing.</p></div></div>
 <ol>
 <li>Review Instagram and Facebook audience insights.</li>
 <li>Look at the age ranges and locations of your current followers.</li>
 <li>Review which topics earn the most saves, shares, comments and profile visits.</li>
 <li>Ask questions through Stories and polls.</li>
 <li>Listen for common client questions and write them down.</li>
 <li>Review past client conversations for needs and concerns.</li>
 <li>Research local housing trends from trusted sources.</li>
 <li>Read reliable homebuyer and seller research, like the <a href="${NAR_URL}" target="_blank" rel="noopener">NAR 2026 Profile</a>.</li>
 <li>Check whether your content attracts the people you intend to reach.</li></ol>
 <h3>Label your evidence</h3>
 <p class="muted">For each part of your persona, choose how sure you are.</p>
 ${EVIDENCE_CATS.map(c=>`<label class="aud-evidence">${esc(c[1])}<select data-aud-evidence="${c[0]}" onchange="Aud.setEvidence('${c[0]}',this.value)">
 ${["Observed","Based on research","A hypothesis to test","Unknown"].map(o=>`<option ${((S.evidence[c[0]]||"Unknown")===o)?"selected":""}>${o}</option>`).join("")}</select></label>`).join("")}
 </div>

 ${sectionHead(7,TOC[6])}
 <div class="card"><p>These tools use a built-in template on this device. They are not live AI, and your answers are never sent anywhere. The ideas come from the answers you entered, so add real questions, places and interests for a stronger result.</p>
 <div class="toolbar no-print">
 <button class="btn" onclick="Aud.generatePersona()">Generate My Audience Persona</button>
 <button class="btn" onclick="Aud.buildStrategy()">Build My Content Strategy</button>
 <button class="btn ghost" onclick="Aud.copyPrompt()">Copy My Audience Persona Prompt</button></div>
 <div id="aud-output">${outputHtml()}</div>
 <h3>Save and export</h3>
 <div class="toolbar no-print">
 <button class="btn small" onclick="Aud.copyPersona()">Copy Persona</button>
 <button class="btn small" onclick="Aud.downloadPersona()">Download Persona</button>

 <button class="btn small" onclick="Aud.copyIdeas()">Copy Content Ideas</button>
 <button class="btn small" onclick="Aud.copyPrompt()">Copy ChatGPT Prompt</button>
 <button class="btn ghost small" onclick="Aud.editAnswers()">Edit Answers</button>
 <button class="btn ghost small" onclick="Aud.startOver()">Start Over</button></div>
 <p class="small muted">Downloads are clean, Samson-branded HTML files you can open and save. Start Over asks first and only clears this builder.</p></div>

 ${sectionHead(8,TOC[7])}
 <div class="card"><p>This persona builder helps you research audiences and plan useful content.</p>
 <p>Demographics, brand preferences and lifestyle interests must not be used to discriminate, limit access to housing opportunities, steer clients or create prohibited advertising criteria.</p>
 <p>Housing ads on Meta run under the Special Ad Category, which limits targeting options, including age-based targeting. Confirm current rules before you run an ad.</p>
 <div class="toolbar">
 <a class="btn small" href="https://www.hud.gov/fairhousing" target="_blank" rel="noopener">HUD Fair Housing</a>
 <a class="btn ghost small" href="https://transparency.meta.com/policies/ad-standards/" target="_blank" rel="noopener">Meta Advertising Standards</a>
 <a class="btn ghost small" href="#compliance">Compliance and Best Practices</a>
 <a class="btn ghost small" href="#ads">Facebook and Instagram Ads</a></div></div>
 ${footer()}`;
});
})();
