#!/usr/bin/env python3
"""Generate the 7 downloadable PDFs. Run: python3 make_pdfs.py (needs reportlab)."""
import os, json, re
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                PageBreak, HRFlowable, KeepTogether)

BLUE = HexColor("#0872BA"); INK = HexColor("#17242e"); MUTED = HexColor("#5b6b76")
LIGHT = HexColor("#e3f0f8"); IVORY = HexColor("#f7f3ec")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "downloads")
os.makedirs(OUT, exist_ok=True)

# Pull shared lists from data.js so PDFs stay in sync with the site
raw = open(os.path.join(os.path.dirname(OUT), "data.js")).read()
raw = raw[raw.index("{"):raw.rindex("}")+1]
raw = re.sub(r'([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:', r'\1"\2":', raw)
DATA = json.loads(raw)

S = {
 "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=24, leading=29, textColor=BLUE),
 "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=14, leading=18, textColor=INK, spaceBefore=14, spaceAfter=6),
 "h3": ParagraphStyle("h3", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=BLUE, spaceBefore=10, spaceAfter=4),
 "p": ParagraphStyle("p", fontName="Helvetica", fontSize=10.5, leading=15.5, textColor=INK, spaceAfter=7),
 "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9, leading=12.5, textColor=MUTED, spaceAfter=5),
 "li": ParagraphStyle("li", fontName="Helvetica", fontSize=10.5, leading=15, textColor=INK, leftIndent=16, bulletIndent=4, spaceAfter=4),
}
def P(t, s="p"): return Paragraph(t, S[s])
def bullets(items): return [Paragraph(t, S["li"], bulletText="•") for t in items]
def checks(items): return [Paragraph(t, S["li"], bulletText="☐") for t in items]
def write_lines(n=3):
    return [HRFlowable(width="100%", thickness=0.6, color=HexColor("#c9d6df"), spaceBefore=16, spaceAfter=2) for _ in range(n)]
def link(url, label=None):
    return f'<link href="{url}" color="#0872BA"><u>{label or url}</u></link>'

def header_footer(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(BLUE); canvas.rect(0, LETTER[1]-0.55*inch, LETTER[0], 0.55*inch, stroke=0, fill=1)
    canvas.setFillColor(white); canvas.setFont("Helvetica-Bold", 10)
    canvas.drawString(0.75*inch, LETTER[1]-0.36*inch, "SAMSON PROPERTIES  |  HQ2U")
    canvas.setFont("Helvetica", 9)
    canvas.drawRightString(LETTER[0]-0.75*inch, LETTER[1]-0.36*inch, "Social Media 101")
    canvas.setFillColor(MUTED); canvas.setFont("Helvetica", 8.5)
    canvas.drawString(0.75*inch, 0.55*inch, "Created by Rachel Vieira, Social Media Manager, Samson Properties. 2027")
    canvas.drawRightString(LETTER[0]-0.75*inch, 0.55*inch, f"Page {doc.page}")
    canvas.restoreState()

def build(filename, title, subtitle, story):
    doc = SimpleDocTemplate(os.path.join(OUT, filename), pagesize=LETTER,
        leftMargin=0.75*inch, rightMargin=0.75*inch, topMargin=0.95*inch, bottomMargin=0.8*inch,
        title=title, author="Rachel Vieira, Samson Properties")
    doc.build([P(title, "h1"), P(subtitle, "small"), Spacer(1, 6)] + story,
              onFirstPage=header_footer, onLaterPages=header_footer)
    print("built", filename)

# PDF 01
journal = ["Where did you grow up?","Where do you currently live?","What geographic markets do you serve?",
"What did you do before real estate?","Why did you become a real estate agent?",
"How many years of real estate experience do you have?","What professional achievements are you proud of?",
"What languages do you speak?","What are your real estate specialties?","Who is your ideal client?",
"What are your hobbies and personal interests?","What do people frequently ask you for advice about?",
"What makes your professional background distinctive?","What do you want to be known for?",
"What resources can you offer potential clients?","What topics could you confidently talk about on camera?",
"What experiences have shaped who you are today?"]
story = [P("Discover what makes you different", "h2"),
 P("Every agent has a unique combination of professional experience, personality, interests, geographic expertise and life experiences. Those differentiators should inform your personal brand and content strategy. Specific beats generic."),
 P("Personal branding journal", "h2")]
for q in journal:
    story += [P(q, "h3")] + write_lines(2)
story += [PageBreak(), P("Target audience worksheet", "h2"),
 P("Knowing who you serve helps you create relevant content. All marketing and advertising must comply with Fair Housing requirements.")]
for q in ["Geographic market","Buyer or seller focus","Real estate specialties","Common client questions",
          "Client challenges","Relevant educational topics","Business objectives","Content opportunities"]:
    story += [P(q, "h3")] + write_lines(2)
story += [P("Instagram profile audit", "h2")] + checks([
 "My profile picture is current and authentically represents how I look in person.",
 "My profile picture does not look artificially AI-generated.",
 "My display name includes relevant searchable information.",
 "My bio communicates specific differentiators.",
 "My brokerage affiliation is clearly displayed.",
 "My bio includes a relevant call to action.",
 "My link in bio works.",
 "My Instagram and Facebook professional accounts are connected.",
 "My Highlights are organized and current.",
 "I have pinned an introductory post.",
 "My contact information is accurate.",
 "Two-factor authentication is enabled."])
story += [P("Instagram bio AI prompt", "h2"),
 P("Act as my personal branding strategist. Interview me one question at a time to uncover what makes me distinctive as a real estate agent. Ask about my geographic market, years of experience, measurable achievements, professional background, languages, specialties, personal interests, ideal clients and available client resources."),
 P("Identify my strongest differentiators and write five distinct Instagram bios within the 150-character bio limit. Include Samson Properties and a specific call to action. Recommend a searchable display name separately."),
 P("Do not invent achievements or use generic phrases such as local expertise, personalized guidance, passionate about real estate, dream home or start your journey. Prioritize specific facts, personality and business objectives."),
 P("Quick Instagram bio prompt", "h2"),
 P(DATA["quickBioPrompt"].replace("\n", "<br/>")),
 P("Introductory post framework", "h2")] + bullets([
 "Slide 1: Get to know me.","Slide 2: Where I am from and where I am based.",
 "Slide 3: My background before real estate.","Slide 4: Why I became a real estate agent.",
 "Slide 5: My experience and specialties.","Slide 6: A little about my life outside real estate.",
 "Slide 7: My favorite local places or personal interests.","Slide 8: How to connect with me."]) + [
 P("Highlight recommendations", "h2"),
 P("Recommended: Meet Me, Buy With Me, List With Me, Client Love, Local Life, Personal Interests. Add Travel, Family, Fitness, Faith, Fashion, Pets, Food, Hobbies or Giving Back where they fit your life. Use Story link stickers to send visitors to inquiry forms, home searches, valuations, booking pages and resources. Keep Highlights current and get permission before sharing client content."),
 P("Bio inspiration: " + link("https://www.tiktok.com/@waltherjohnson", "Walther Johnson") + " | " +
   link("https://www.instagram.com/chrisperryrealestate/?hl=en", "Chris Perry"))]
build("01-personal-branding.pdf", "Personal Branding & Profile Optimization",
      "Social Media 101 | Samson Properties HQ2U | Worksheet", story)

# PDF 02
story = [P("Your three content pillars", "h2")] + bullets([
 "<b>Personality:</b> build familiarity and connection.",
 "<b>Expertise:</b> build credibility and trust.",
 "<b>Properties:</b> showcase homes and real estate opportunities.",
 "Aim for roughly 80% professional and 20% personal content, as a flexible starting point."]) + [P("68 content ideas, including 18 listing ideas", "h2")]
for i, idea in enumerate(DATA["ideas"], 1):
    t, c = idea[0], idea[1]
    detail = f"<br/><font color='#5b6b76'>{idea[2]}</font>" if len(idea) > 2 else ""
    story.append(P(f"{i}. {t} <font color='#5b6b76'>({c})</font>{detail}", "li"))
story += [PageBreak(), P("Hook library", "h2")]
for t, c in DATA["hooks"]:
    story.append(P(f"{t} <font color='#5b6b76'>({c})</font>", "li"))
story += [P("CTA library", "h2")]
for c, t in DATA["ctas"]:
    story.append(P(f"<b>{c}:</b> {t}", "li"))
story += [P("Searchable captions: SEO and GEO in plain language", "h2"),
 P("<b>SEO</b> is for Google and platform search, like Instagram, TikTok and YouTube search. It helps search engines understand what your content is about so people can find it."),
 P("<b>GEO</b> stands for Generative Engine Optimization. It is for AI chat answers, like ChatGPT, Gemini and Google AI Overviews. It means presenting your information clearly so AI tools can find you, understand what you do, and cite or recommend you when someone asks a question."),
 P("How to do both: answer real questions clearly and directly; say your name, area and specialty the same way everywhere; use specific facts instead of vague claims; use clear headings and FAQ sections on your website or link page; keep profiles accurate and earn real reviews; write short, clear answers AI can quote."),
 P("Naming the places you serve still matters. That is local SEO, a separate point from GEO. Use geographic keywords and real estate terms naturally in captions, spoken words, on-screen text and YouTube titles."),
 P("Caption framework: opening hook, useful context or perspective, relevant geographic and real estate terminology, clear CTA, relevant hashtags where appropriate. Avoid keyword stuffing and repetitive generic captions.")]
story += [P("Publishing checklist", "h2")] + checks([
 "Strong opening hook in the first two seconds.","Clear single message.",
 "Readable captions, errors corrected.","Clear audio.",
 "Relevant geographic terminology included.","Clear CTA.",
 "Accurate information, verified.","Brokerage advertising requirements met.",
 "Fair Housing compliance checked.","Client permissions obtained.",
 "Music and footage licensing appropriate."])
build("02-content-ideas-hooks-ctas.pdf", "Content Ideas, Hooks & CTAs",
      "Social Media 101 | Samson Properties HQ2U | Reference guide", story)

# PDF 03
story = [P("Copy any prompt into ChatGPT or your preferred AI assistant. Replace bracketed placeholders with your details. Verify every fact before publishing, and never let AI invent credentials, listings or statistics.")]
for i, (t, c, body) in enumerate(DATA["prompts"], 1):
    story += [P(f"Prompt {i:02d}: {t} ({c})", "h2")]
    for para in body.split("\n\n"):
        story.append(P(para.replace("\n", "<br/>")))
    if i == 2:
        story += [P("Quick Instagram bio prompt (Personal branding)", "h2"),
                  P(DATA["quickBioPrompt"].replace("\n", "<br/>"))]
build("03-prompt-library.pdf", "ChatGPT Prompt Library",
      "Social Media 101 | Samson Properties HQ2U | 15 copy-ready prompts plus quick bio prompt", story)

# PDF 04
story = [P("Free and paid features differ by tool. Check current pricing on each official site. Links in this PDF are clickable.")]
for tool in DATA["tools"]:
    name, url, desc, note = tool[:4]
    story += [P(name, "h2"), P(desc), P(note, "small")]
    if url and url != "#":
        story.append(P(link(url)))
    if len(tool) > 4:
        extra_label, extra_url = tool[4]
        story.append(P(link(extra_url, extra_label)))
story += [P("Setup basics", "h2")] + bullets([
 "Use a professional Instagram account connected to your Facebook Business Page.",
 "Turn on two-factor authentication everywhere.",
 "Keep one link in bio that you control and update.",
 "Store content ideas, scripts and results in one place, such as Notion.",
 "Download CapCut: " + link("https://www.capcut.com/download-guidance"),
 "Learn to edit CapCut on your desktop: " + link("https://www.youtube.com/watch?v=j5_471mO14c"),
 "Learn to edit CapCut on your phone: " + link("https://www.youtube.com/watch?v=0ec1MLyVz3Q"),
 "Instagram safe zones: text hook near the top, eyes in the middle, captions in the lower third. Keep important text, faces, logos and calls to action away from the top and bottom edges where Instagram places its buttons and caption.",
 "Official help: " + link("https://help.instagram.com/", "Instagram Help Center") + ", " +
 link("https://www.facebook.com/business/help", "Meta Business Help Center") + ", " +
 link("https://www.hud.gov/fairhousing", "HUD Fair Housing")])
build("04-tools-setup-guide.pdf", "Social Media Tools & Setup Guide",
      "Social Media 101 | Samson Properties HQ2U | Official links inside", story)

# PDF 05
story = [P("The social media funnel", "h2")] + bullets([
 "<b>Discovery:</b> Reels, shares, local searches and recommendations.",
 "<b>Trust:</b> educational content, personality and expertise.",
 "<b>Interest:</b> profile visits, Stories, Highlights and engagement.",
 "<b>Conversion:</b> DMs, inquiry forms and appointments.",
 "<b>Relationship:</b> personal follow-up, client relationships and referrals."]) + [P("QR codes do not work on social media", "h2"),
 P("People viewing your post are already on their phone. They cannot scan a QR code on the same screen they are looking at, and they are not going to grab a second phone or screenshot your post to scan it later. Every extra step loses people, so remove as much friction as possible."),
 P("On social media, use only two funnels: <b>tap the link in bio</b>, or <b>comment a keyword to get a DM</b>, for example, Comment BUYER and I will send you the guide.")] + bullets([
 "<b>Do not put QR codes on</b> Facebook, Instagram or TikTok posts, Reels, Stories, carousels or any flyer-style graphic you post to social media.",
 "<b>QR codes are great on</b> printed flyers, postcards, signs, open house sheets, business cards, presentation slides, and YouTube videos people watch on a TV.",
 "<b>The simple test:</b> can the person point their phone camera at it? Viewing on a phone means no, so use tap link in bio or comment to DM. Printed, on a TV, or on a screen across the room means a QR code is perfect."]) + [P("ManyChat comment-to-DM guide", "h2"),
 P("Example: publish a first-time homebuyer Reel with the CTA, Comment BUYER and I will send you my free homebuyer's guide. The keyword triggers an automated DM that delivers the resource. The recipient can optionally submit an inquiry, and you follow up personally with people who consented.")] + bullets([
 "Connect an eligible Instagram or Facebook professional account in ManyChat: " + link("https://manychat.com"),
 "Choose the comment-to-DM trigger and select your post.",
 "Pick one clear keyword, such as BUYER.",
 "Write the DM in your voice and add the resource link.",
 "Test the automation with your own account before promoting it.",
 "Follow platform messaging rules, privacy and consent requirements. Help: " + link("https://help.manychat.com/")]) + [
 P("Lead magnet ideas and keywords", "h2")]
for t, k in DATA["leadMagnets"]:
    story.append(P(f"{t}: comment <b>{k}</b>", "li"))
story += [P("Your link-in-bio page can include", "h2")] + bullets([
 "Professional introduction and contact information.","Schedule a free consultation.",
 "Search available homes and request a home valuation.","Buyer and seller inquiry forms.",
 "Downloadable resources and client testimonials.","YouTube videos and social profiles.",
 "Brokerage affiliation and required disclosures."]) + [P("Build your own with GitHub Pages", "h2"),
 P("Use the website-building prompt in the hub (Section 08), publish through " + link("https://pages.github.com/", "GitHub Pages") +
   ", connect a form service so inquiries reach your email, and test every link and form on your phone before sharing. Never expose private credentials or client information in public repositories.")]
build("05-lead-generation.pdf", "Lead Generation & Automation",
      "Social Media 101 | Samson Properties HQ2U | Funnel, ManyChat and link-in-bio", story)

# PDF 06
weeks = [
 ("Week 1: Establish your digital presence", ["Identify your target audience and geographic market.","Complete your personal branding journal.","Profile picture current and authentic. Avoid artificial-looking AI headshots.","Optimize your Instagram display name and bio.","Connect Instagram and Facebook.","Review and update your link in bio.","Create or organize Highlights."]),
 ("Week 2: Develop your content strategy", ["Establish your three content pillars.","Create and pin your introductory Reel or carousel.","Brainstorm eight professional and two personal video ideas.","Identify two recurring content series.","Create your content calendar.","Identify CTAs and lead generation opportunities."]),
 ("Week 3: Create and publish", ["Batch film your first videos.","Practice editing in CapCut.","Publish two to three pieces of content.","Share Stories throughout the week.","Respond to comments and DMs.","Engage with local businesses and community accounts.","Experiment with hooks and formats."]),
 ("Week 4: Evaluate and improve", ["Review your insights.","Identify your highest-performing content.","Evaluate watch time, shares, saves and profile visits.","Track inquiries and leads.","Identify what your audience wants more of.","Plan next month's calendar."])]
story = []
for title, items in weeks:
    story += [P(title, "h2")] + checks(items)
story += [PageBreak()]
story += [P("Weekly content planner", "h2")]
rows = [[P("<b>Day</b>", "small"), P("<b>Topic</b>", "small"), P("<b>Format</b>", "small"), P("<b>Hook</b>", "small"), P("<b>CTA</b>", "small")]]
for d in ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]:
    rows.append([P(d, "small"), "", "", "", ""])
t = Table(rows, colWidths=[1.1*inch, 1.9*inch, 1.1*inch, 1.7*inch, 1.2*inch], rowHeights=[0.32*inch]+[0.55*inch]*7)
t.setStyle(TableStyle([("GRID", (0,0), (-1,-1), 0.6, HexColor("#c9d6df")), ("BACKGROUND", (0,0), (-1,0), LIGHT),
                       ("VALIGN", (0,0), (-1,-1), "MIDDLE")]))
story += [t]
build("06-30-day-action-plan.pdf", "Your 30-Day Social Media Action Plan",
      "Social Media 101 | Samson Properties HQ2U | Checklist and weekly planner", story)

# PDF 07
story = [P("Organic versus paid", "h2"),
 P("Organic content reaches people through feeds, search and shares. Boosting puts money behind an existing post with simplified settings. Meta Ads Manager campaigns give full control of objective, audience, placements, budget and measurement."),
 P("Campaign structure", "h2")] + bullets([
 "<b>Campaign:</b> your objective (awareness, traffic, engagement or leads).",
 "<b>Ad set:</b> audience, budget, placements and schedule.",
 "<b>Ad:</b> creative, copy and CTA."]) + [P("Housing advertising rules", "h2"),
 P("Housing ads are a Special Ad Category with narrower targeting options designed to prevent discrimination. Never target or exclude based on protected characteristics. Confirm current rules before every launch: " +
   link("https://transparency.meta.com/policies/ad-standards/", "Meta Advertising Standards") + " and " +
   link("https://www.facebook.com/business/help", "Meta Business Help Center") + "."),
 P("Example campaign", "h2")] + bullets([
 "Objective: seller inquiries.","Offer: home valuation.","Market: Fairfax, Virginia.",
 "Daily budget $10 for seven days. Total illustrative budget: $70.",
 "No specific number of leads or results is promised."]) + [P("Campaign planning worksheet", "h2")]
for q in ["Campaign objective","Offer","Geographic market","Audience","Creative concept","Hook","CTA",
          "Daily budget","Campaign duration","Lead form","Follow-up process","Success metrics"]:
    story += [P(q, "h3")] + write_lines(1)
story += [P("Best practices", "h2")] + bullets([
 "Strong creative with real people and real places.","A relevant offer and one clear CTA.",
 "Appropriately licensed music.","Accurate, verified information.",
 "A mobile-friendly landing page that works.","Prompt personal follow-up.",
 "Judge results by appointments, not just clicks.","Fair Housing compliance in creative, copy and targeting."]) + [P("Official resources: " + link("https://www.hud.gov/fairhousing", "HUD Fair Housing") + " | " +
   link("https://help.instagram.com/", "Instagram Help Center"))]
build("07-meta-advertising.pdf", "Meta Advertising Starter Guide",
      "Social Media 101 | Samson Properties HQ2U | Beginner guide and worksheet", story)
print("All PDFs built in", OUT)
