#!/usr/bin/env python3
"""Generates the product pages (src/pages/<slug>.html) and the home-page ecosystem grid.
Run `python3 gen_products.py && python3 build.py`."""
from pathlib import Path
ROOT = Path(__file__).parent
IMG = "{{root}}assets/img/"
def av(n, cls="av"): return f'<img class="{cls}" src="{IMG}p-{n}.jpg" alt="" width="40" height="40" loading="lazy">'

# ---------------------------------------------------------------- mini visuals (home cards) ---
MINI = {
"trail": f'''<div class="mv mv--trail"><div><b>To do</b><i><em>Set up billing</em>{av("dan")}</i><i><em>Pricing page copy</em>{av("maya")}</i><i><em>Launch checklist</em>{av("lena")}</i></div><div><b>In progress</b><i class="hi"><em>Design onboarding flow</em>{av("lena")}</i><i><em>Customer interviews</em>{av("inez")}</i><i><em>QA the mobile build</em>{av("dan")}</i></div><div><b>Done</b><i class="d"><em>Write launch brief</em>{av("maya")}</i><i class="d"><em>Brand assets handoff</em>{av("lena")}</i></div></div>''',
"echo": f'''<div class="mv mv--echo"><p>{av("dan")}<span>Can we ship Friday?</span></p><p class="me"><span>Yes. Turning this into a task.</span></p><p>{av("lena")}<span>Done. Assigned to me ✓</span></p></div>''',
"slate": '''<div class="mv mv--slate"><b></b><i></i><i class="s"></i><i></i><u><em></em>Write launch brief</u><u class="d"><em></em>Review with design</u></div>''',
"summit": f'''<div class="mv mv--summit"><span>{av("maya","fa")}</span><span>{av("dan","fa")}</span><span>{av("inez","fa")}</span><span>{av("lena","fa")}</span></div>''',
"vista": '''<div class="mv mv--vista"><small>Client view</small><b>Website refresh</b><div class="bar"><i style="width:68%"></i></div><u class="d">Design approved</u><u>Build review</u></div>''',
"relay": f'''<div class="mv mv--relay"><p>{av("inez")}<span><b>Re: Launch plan</b>See the notes below…</span></p><p>{av("dan")}<span><b>Billing question</b>Can you confirm the…</span></p><p>{av("lena")}<span><b>Design review</b>Files attached.</span></p></div>''',
"ledge": '''<div class="mv mv--ledge"><small>Invoice INV-0042</small><p><span>Design sprint</span><b>$4,800</b></p><p><span>Build review</span><b>$2,400</b></p><p class="t"><span>Total</span><b>$7,200</b></p></div>''',
"migoi": '''<div class="mv mv--migoi"><p class="q">What’s at risk this week?</p><p class="a"><svg class="ico"><use href="#i-spark"/></svg>Two tasks may slip before launch. QA the mobile build is the closest.</p></div>''',
}

# ------------------------------------------------------------------------------ demos ---
def app_side(items, title="Studio North"):
    return f'<aside class="app__side"><div class="app__ws"><img src="{{{{root}}}}assets/mark.svg" alt="" width="20" height="16">{title}</div>{items}</aside>'

DEMO = {}
DEMO["echo"] = f'''<div class="app app--echo" data-demo="echo">
{app_side('<p class="app__h">Channels</p><button class="is-on"># spring-launch</button><button># design</button><button># engineering</button><p class="app__h">Direct messages</p><button>'+av("lena")+' Lena</button><button>'+av("dan")+' Dan</button><button>'+av("inez")+' Inés</button>')}
<section class="app__main"><header class="app__top"><b># spring-launch</b><span>4 members · linked to Trail</span></header>
<div class="chat" data-log aria-live="polite">
<div class="msg">{av("dan")}<div><p><b>Dan</b><time>9:41</time></p><p>The billing screen needs more room. Can we cut onboarding to three steps?</p><button class="msg__act" data-task="Reduce onboarding to three steps">Create task in Trail</button></div></div>
<div class="msg">{av("lena")}<div><p><b>Lena</b><time>9:44</time></p><p>Yes, merging steps two and three. I’ll have a prototype tomorrow.</p><button class="msg__act" data-task="Prototype merged onboarding">Create task in Trail</button></div></div>
<div class="msg">{av("maya")}<div><p><b>Maya</b><time>9:50</time></p><p>Perfect. Let’s keep the launch date at Apr 30.</p></div></div>
</div>
<form class="compose" data-send autocomplete="off"><input name="m" placeholder="Message #spring-launch" aria-label="Message"><button aria-label="Send"><svg class="ico"><use href="#i-send"/></svg></button></form></section></div>'''

DEMO["slate"] = f'''<div class="app app--slate" data-demo="slate">
{app_side('<p class="app__h">Documents</p><button class="is-on"><svg class="ico"><use href="#i-doc"/></svg>Launch brief</button><button><svg class="ico"><use href="#i-doc"/></svg>Research notes</button><button><svg class="ico"><use href="#i-doc"/></svg>Meeting notes</button><button><svg class="ico"><use href="#i-doc"/></svg>Brand guidelines</button>')}
<section class="app__main"><header class="app__top"><div class="tbar" role="toolbar" aria-label="Formatting"><button data-fmt="bold"><b>B</b></button><button data-fmt="italic"><i>I</i></button><button data-fmt="insertUnorderedList">List</button></div><span class="stack">{av("lena")}{av("maya")}</span></header>
<article class="docbody" contenteditable="true" spellcheck="false" aria-label="Editable document"><h3>Spring launch brief</h3><p>Goal: ship the new onboarding flow by <b>Apr 30</b> with every screen reviewed by design. Click anywhere here and start typing.</p><h4>Checklist</h4>
<label class="ck"><input type="checkbox" checked><span>Map the first-run steps</span></label><label class="ck"><input type="checkbox" checked><span>Wireframes reviewed</span></label><label class="ck"><input type="checkbox"><span>Prototype for testing</span></label></article>
<footer class="docfoot"><button class="pillbtn" data-attach><svg class="ico"><use href="#i-clip"/></svg><span>Attach to a Trail task</span></button></footer></section></div>'''

DEMO["summit"] = f'''<div class="app app--summit" data-demo="summit">
<section class="app__main"><header class="app__top"><b>Spring launch sync</b><span class="rec"><i></i>Live · <time data-clock>00:00</time></span></header>
<div class="tiles"><figure>{av("maya","fa")}<figcaption>Maya</figcaption></figure><figure>{av("dan","fa")}<figcaption>Dan</figcaption></figure><figure>{av("inez","fa")}<figcaption>Inés</figcaption></figure><figure data-me>{av("lena","fa")}<figcaption>You</figcaption><em>Camera off</em></figure></div>
<div class="ctrls"><button data-tgl="mic" aria-pressed="true">Mute</button><button data-tgl="cam" aria-pressed="true">Camera</button><button>Share screen</button><button class="end" data-leave>Leave</button></div></section>
<aside class="app__side app__side--r"><p class="app__h">Notes &amp; actions</p><p class="note">Agreed to merge onboarding steps two and three.</p>
<ul class="acts"><li><span>Prototype merged onboarding · Lena</span><button data-add>Add to Trail</button></li><li><span>QA the mobile build · Dan</span><button data-add>Add to Trail</button></li><li><span>Send status update · Maya</span><button data-add>Add to Trail</button></li></ul></aside></div>'''

DEMO["vista"] = f'''<div class="app app--vista" data-demo="vista"><div class="vbar"><i></i><i></i><i></i><span>client.studionorth.com/website-refresh</span></div>
<div class="vbody"><div class="vmain"><p class="app__h">Client view</p><h3>Website refresh</h3><div class="pbar"><i data-bar style="width:68%"></i></div><p class="pm"><b data-pct>68%</b> complete · next review Apr 18</p>
<ul class="miles"><li class="d"><span></span>Discovery &amp; research<em>Done</em></li><li class="d"><span></span>Homepage design<em>Done</em></li><li data-appr><span></span>Design approval<em>Waiting for you</em><button data-approve>Approve</button></li><li><span></span>Build &amp; review<em>Next</em></li></ul></div>
<div class="vside"><p class="app__h">Feedback</p><div class="fb" data-log><p>{av("maya","fa")}<span><b>Maya · Studio North</b>New homepage is ready for your review.</span></p></div><form class="compose" data-fb autocomplete="off"><input name="m" placeholder="Leave feedback…" aria-label="Feedback"><button aria-label="Send"><svg class="ico"><use href="#i-send"/></svg></button></form></div></div></div>'''

def mail(i, who, subj, prev, body, on=""):
    return f'<button class="mail{on}" data-mail="{i}">{av(who)}<span><b>{subj}</b>{prev}</span></button>'
DEMO["relay"] = f'''<div class="app app--relay" data-demo="relay">
{app_side('<p class="app__h">Mailboxes</p><button class="is-on"><svg class="ico"><use href="#i-inbox"/></svg>Inbox <em>3</em></button><button><svg class="ico"><use href="#i-send"/></svg>Sent</button><button><svg class="ico"><use href="#i-folder"/></svg>Clients</button>')}
<section class="app__list">{mail(0,"inez","Re: Launch plan","See the notes below…","", " is-on")}{mail(1,"dan","Billing question","Can you confirm the invoice…","")}{mail(2,"lena","Design review","Files attached for Friday.","")}</section>
<section class="app__main reader" data-reader><div data-mail-view>
<h3>Re: Launch plan</h3><p class="from">{av("inez")}<span><b>Inés Romero</b> to you · 9:12</span></p><p>Hi, I’ve added the research notes to the launch plan. Two interviews are still open, so the Apr 14 date is tight.</p><p>Could you confirm who owns the follow-ups?</p></div>
<div class="reader__act"><button class="pillbtn" data-link><svg class="ico"><use href="#i-task"/></svg><span>Link to a Trail task</span></button><button class="pillbtn pillbtn--l" data-reply>Reply</button></div></section></div>'''

DEMO["ledge"] = f'''<div class="app app--ledge" data-demo="ledge">
{app_side('<p class="app__h">Clients</p><button class="is-on">Northwind Studio</button><button>Harbor &amp; Co</button><button>Brightside Labs</button><p class="app__h">Billing</p><button>Invoices</button><button>Quotes</button>')}
<section class="app__main"><header class="app__top"><b>Invoice INV-0042</b><span class="st" data-status>Draft</span></header>
<div class="inv"><p class="inv__to">Northwind Studio · Spring launch</p>
<table><tr><td>Design sprint<small>Milestone complete</small></td><td>$4,800</td></tr><tr><td>Build review<small>Milestone complete</small></td><td>$2,400</td></tr><tr><td>Launch support<small>Hourly · 6 h</small></td><td>$900</td></tr><tr class="tot"><td>Total</td><td>$8,100</td></tr></table>
<div class="inv__act"><button class="btn btn--primary btn--sm" data-send>Send invoice</button><button class="btn btn--line btn--sm" data-paid disabled>Mark as paid</button></div></div></section></div>'''

# --------------------------------------------------------------------------- product data ---
P = [
 dict(slug="echo", name="Echo", icon="chat", tag="Team chat", head="Conversations that stay attached to the work.", lede="Chat with your team in channels and direct messages, and turn any message into a task with an owner and a date. Decisions stop disappearing into the scroll.",
      info="Channels, threads and direct messages, linked to your Trail projects.", chips=["Channels","Threads","Message to task"],
      feats=[("Channels that match your projects","Every Trail project can have its own channel, so talk and tasks live together."),("Message to task, in one click","Turn a decision into a task with an owner and a date without leaving the conversation."),("Direct messages and threads","Keep side conversations tidy and findable, with context from the project beside them.")],
      link="A message in Echo becomes a task in Trail, and task updates appear back in the channel."),
 dict(slug="slate", name="Slate", icon="doc", tag="Work & documents", head="Documents that live next to the work.", lede="Write briefs, notes and plans in a clean editor, and attach them to the tasks and projects they belong to. No more hunting through a separate drive.",
      info="Briefs, notes and plans that stay linked to the projects they belong to.", chips=["Rich editor","Checklists","Attach to tasks"],
      feats=[("A calm, fast editor","Headings, lists and checklists, with nothing between you and the page."),("Attached to the work","Link any document to a Trail task or project so the right context is always one click away."),("Made for teams","See who is in the document and keep feedback in the margins, not in email.")],
      link="Documents link to Trail tasks, and checklist items can become tasks."),
 dict(slug="summit", name="Summit", icon="video", tag="Video meetings", head="Meet without leaving the project.", lede="Start a call from any project, share your screen, and leave with the notes and next steps already captured and ready to assign.",
      info="Video calls that capture notes and action items straight into Trail.", chips=["One-click calls","Screen sharing","Action items"],
      feats=[("Calls from any project","Jump into a meeting from the project page. Everyone who needs to be there is one click away."),("Notes as you go","Capture decisions during the call so the summary writes itself."),("Action items become tasks","Assign follow-ups before the call ends and they land in Trail.")],
      link="Meeting action items are added to Trail with owners and dates."),
 dict(slug="vista", name="Vista", icon="layout", tag="Client workspace", head="A shared space for you and your clients.", lede="Give clients a clear view of progress, a place to review work and a simple way to approve and comment, without opening up your whole workspace.",
      info="A client-facing view of progress, approvals and feedback.", chips=["Client view","Approvals","Feedback"],
      feats=[("Progress they can follow","Clients see milestones and status without asking for an update."),("Approvals in one click","Collect sign-off on designs and deliverables, with a clear record of who approved what."),("Controlled access","Share only what each client should see, nothing more.")],
      link="Vista shows selected Trail projects to clients, and their feedback arrives as comments on the task."),
 dict(slug="relay", name="Relay", icon="mail", tag="Email", head="Email that understands your projects.", lede="A shared inbox that connects every email thread to the project and task it belongs to, so client conversations and delivery stop living apart.",
      info="Shared inboxes where every thread links to a project or task.", chips=["Shared inbox","Link to tasks","Team replies"],
      feats=[("A shared team inbox","Everyone sees the same threads, so nothing waits on one person’s mailbox."),("Link emails to tasks","Attach a thread to a Trail task so the history travels with the work."),("Reply with context","Answer clients with the project status right beside the message.")],
      link="Email threads link to Trail tasks, and status updates can be sent from Trail through Relay."),
 dict(slug="ledge", name="Ledge", icon="wallet", tag="Clients & finance", head="The money side of the work, in one place.", lede="Keep clients, quotes and invoices together and tied to the projects behind them, so billing follows delivery instead of chasing it.",
      info="Clients, quotes and invoices tied to the projects behind them.", chips=["Clients","Quotes","Invoices"],
      feats=[("Clients in one place","Contact details, history and projects together on one client record."),("Invoices from milestones","Complete a milestone in Trail and the invoice is ready to send."),("Clear status","See what is draft, sent and paid at a glance.")],
      link="Completing a milestone in Trail can prepare the matching invoice in Ledge."),
]
MIGOI = dict(slug="migoi", name="Migoi", icon="spark", tag="AI assistant", info="Ask in plain language and get answers from your real work.", chips=["Answers","Drafts","Acts with approval"])


ROWS = {
 "echo": [("Channels that match your projects","Give every project its own channel, so the conversation, the files and the tasks live in one place.","lena","Lena · #design","Shared the new onboarding flow. Thoughts before I hand off?"),
          ("Message to task, in one click","Turn a decision into a task with an owner and a date, without leaving the thread.","dan","Task created in Trail","Reduce onboarding to three steps · Dan · Apr 12"),
          ("Direct messages and threads","Keep side conversations tidy and findable, with the project’s context beside them.","maya","Maya · Direct message","Perfect. Let’s keep the launch date at Apr 30.")],
 "slate": [("A calm, fast editor","Headings, lists and checklists with nothing between you and the page.","maya","Launch brief","Goal: ship the new onboarding flow by Apr 30."),
           ("Attached to the work","Link any document to a Trail task or project so the right context is one click away.","inez","Attached to task","Customer interviews · Research notes v3"),
           ("Made for teams","See who is in the document and keep feedback beside the text, not in a separate email thread.","lena","Lena commented","Can we move this paragraph above the checklist?")],
 "summit": [("Calls from any project","Start a meeting from the project page. Everyone who needs to be there is one click away.","dan","Spring launch sync","4 people · Live"),
            ("Notes as you go","Capture decisions during the call, so the summary mostly writes itself.","maya","Notes","Agreed to merge onboarding steps two and three."),
            ("Action items become tasks","Assign follow-ups before the call ends and they land in Trail.","inez","Added to Trail","Customer interviews · Inés · Apr 14")],
 "vista": [("Progress clients can follow","Clients see milestones and status without having to ask for an update.","maya","Client view","Website refresh · 68% complete"),
           ("Approvals in one click","Collect sign-off on designs and deliverables, with a clear record of who approved what.","lena","Approved","Homepage design · approved by the client"),
           ("Controlled access","Share only what each client should see. Nothing more, nothing less.","dan","Access","Northwind Studio · 3 projects shared")],
 "relay": [("A shared team inbox","Everyone sees the same threads, so nothing waits on one person’s mailbox.","inez","Shared inbox","Re: Launch plan · 3 teammates viewing"),
           ("Link emails to tasks","Attach a thread to a Trail task so the history travels with the work.","dan","Linked to Trail","Billing question → Set up billing"),
           ("Reply with context","Answer clients with the project status right beside the message.","lena","Draft reply","Files are attached. Onboarding now has three steps.")],
 "ledge": [("Clients in one place","Contact details, history and projects together on one client record.","maya","Northwind Studio","3 projects · 2 open invoices"),
           ("Invoices from milestones","Complete a milestone in Trail and the matching invoice is ready to send.","dan","Invoice ready","INV-0042 · Design sprint · $4,800"),
           ("Clear status","See what is draft, sent and paid at a glance, without a spreadsheet.","lena","Paid","INV-0041 · Harbor & Co · $2,400")],
 "migoi": [("Answers from your work","Ask about status, owners or deadlines and get a straight answer with the source beside it.","maya","Migoi","Two tasks may slip before launch."),
           ("Drafts and summaries","Turn a project into a short update you can send, in your team’s voice.","dan","Draft ready","Spring launch is 25% complete and on track for Apr 30."),
           ("Acts with your approval","Migoi suggests the next step. Nothing happens until you say so.","inez","Suggestion","Nudge Dan about QA the mobile build?")],
}
STEPS = {
 "echo": ["Open a channel for a project","Talk it through with the team","Turn decisions into tasks"],
 "slate": ["Start a document from a template","Write and review together","Attach it to the work"],
 "summit": ["Start a call from the project","Capture notes as you talk","Send action items to Trail"],
 "vista": ["Choose what a client can see","Share their workspace link","Collect approvals and feedback"],
 "relay": ["Connect a shared inbox","Link threads to tasks","Reply with project context"],
 "ledge": ["Add a client and a project","Complete a milestone in Trail","Send the invoice"],
 "migoi": ["Ask in plain language","Review the answer and its sources","Approve the next step"],
}
FAQ = {
 "echo": [("Does Echo replace my other chat tool?","It’s designed to. Echo keeps conversations next to your projects, so decisions don’t get lost in a separate app.")],
 "slate": [("Can I edit together with my team?","Yes. Slate is designed for shared documents, with comments and visible collaborators.")],
 "summit": [("Do I need to install anything?","Summit is designed to run in the browser, so a link is all your guests need.")],
 "vista": [("Will clients see my internal tasks?","No. You choose exactly what each client can see. Everything else stays private.")],
 "relay": [("Can I keep using my current email address?","That’s the plan. Relay connects to your existing addresses so you don’t have to switch.")],
 "ledge": [("Does Ledge replace my accounting software?","Ledge focuses on clients, quotes and invoices tied to projects. It’s built to sit alongside accounting tools.")],
 "migoi": [("Will Migoi act without asking?","No. Migoi suggests and drafts, and nothing happens until you approve it.")],
}

# ------------------------------------------------------------------------ page template ---
def pico(slug, cls=""):
    return f'<span class="pico{cls}" data-p="{slug}"><svg class="ico"><use href="#p-{slug}"/></svg></span>'
ICON2SLUG = {"chat":"echo","doc":"slate","video":"summit","layout":"vista","mail":"relay","wallet":"ledge","spark":"migoi","trail":"trail"}

def rows(slug):
    out = ""
    for i,(t,d,who,cl,ct) in enumerate(ROWS[slug]):
        out += f'''<article class="prow{" prow--r" if i%2 else ""} reveal"><div class="prow__img"><img src="{IMG}p-{who}.jpg" alt="" width="900" height="1350" loading="lazy"><div class="prow__chip"><small>{cl}</small>{ct}</div></div><div class="prow__txt"><span class="prow__n">0{i+1}</span><h3>{t}</h3><p>{d}</p></div></article>'''
    return out

def steps(slug):
    return "".join(f'<li><span>{i+1}</span><b>{t}</b></li>' for i,t in enumerate(STEPS[slug]))

def faq(slug, name):
    q = FAQ[slug] + [(f"Is {name} available now?", f"{name} is in development. Request early access and we’ll email you as soon as it’s ready for your workspace."), ("Does it work with Trail?", "Yes. Every Merudha product shares the same people, projects and account, so work flows between them.")]
    return "".join(f'<details{" open" if i==0 else ""}><summary>{a}</summary><p>{b}</p></details>' for i,(a,b) in enumerate(q))

def others(cur):
    cards = "".join(f'<a class="oc spot" href="{{{{root}}}}{x["slug"]}/">{pico(ICON2SLUG[x["icon"]])}<b>{x["name"]}</b><small>{x["tag"]}</small></a>' for x in [{"slug":"trail","name":"Trail","icon":"trail","tag":"Projects & tasks"}]+P+[MIGOI] if x["slug"]!=cur)
    return cards

def page(p):
    feats = "".join(f'<li><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></li>' for i,(t,d) in enumerate(p["feats"]))
    chips = "".join(f'<span class="tag">{c}</span>' for c in p["chips"])
    return f'''title: {p["name"]} — {p["tag"]} | Merudha
desc: {p["name"]}: {p["info"]} Part of the Merudha ecosystem.
nav: products
css: pages product
js: products
out: {p["slug"]}
---
<section class="phero phero--center">
  <div class="container">
    <p class="pill-k">{pico(p["slug"],"")}{p["name"]} · {p["tag"]}</p>
    <h1 class="h1">{p["head"]}</h1>
    <p class="lede">{p["lede"]}</p>
    <div class="phero__actions">
      <a class="btn btn--primary btn--lg" href="#get-started" data-open="notify" data-product="{p["name"]}">Request early access <svg class="ico"><use href="#i-arrow"/></svg></a>
      <a class="btn btn--line btn--lg" href="{{{{root}}}}trail/">Explore Trail</a>
    </div>
  </div>
  <div class="container pstage reveal">
    <div class="pframe">{DEMO[p["slug"]]}</div>
    <p class="pnote">Interactive preview with illustrative data. Click around.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head2 reveal"><div><p class="kicker">What {p["name"]} does</p><h2 class="h2">{p["info"]}</h2></div><div class="tags">{chips}</div></div>
    </div>
  <div class="container prows">{rows(p["slug"])}</div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="head2 reveal"><div><p class="kicker">How it works</p><h2 class="h2">Up and running in three steps.</h2></div><p class="lede">No lengthy setup. {p["name"]} is designed to fit into the way your team already works.</p></div>
    <ol class="psteps" data-stagger>{steps(p["slug"])}</ol>
  </div>
</section>

<section class="section">
  <div class="container wt reveal">
    <div><p class="kicker">Works with Trail</p><h2 class="h2">Built to connect, not to sit alone.</h2><p class="lede">{p["link"]}</p>
      <a class="arrow-link" href="{{{{root}}}}trail/">See how Trail works <svg class="ico"><use href="#i-arrow"/></svg></a></div>
    <div class="wt__flow"><span class="wt__n">{pico(p["slug"])}{p["name"]}</span><i></i><span class="wt__n wt__n--b">{pico("trail")}Trail</span></div>
  </div>
</section>

<section class="section">
  <div class="container pfaq">
    <div class="reveal"><p class="kicker">Questions</p><h2 class="h2">Good to know.</h2></div>
    <div class="faq reveal" style="margin-top:0">{faq(p["slug"], p["name"])}</div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="head2 reveal"><div><p class="kicker">The ecosystem</p><h2 class="h2">More from Merudha.</h2></div><p class="lede">Every product shares the same people, projects and account.</p></div>
    <div class="ocs" data-stagger>{others(p["slug"])}</div>
  </div>
</section>

<section class="cta"><div class="container reveal"><h2>Bring {p["name"]} to your team.</h2><p>Start with Trail today, and tell us you want {p["name"]}. We’ll let you know the moment it’s ready for your workspace.</p>
<div class="cta__actions"><a class="btn btn--white btn--lg" href="#get-started" data-open="notify" data-product="{p["name"]}">Request early access <svg class="ico"><use href="#i-arrow"/></svg></a><a class="btn btn--ghost-w btn--lg" href="{{{{root}}}}products/">All products</a></div></div></section>
'''

def migoi_page():
    DEMO_SECTION = (ROOT / 'src/partials/migoi_demo.html').read_text()
    return f'''title: Migoi — AI assistant | Merudha
desc: Migoi is the AI assistant for the Merudha ecosystem. Ask in plain language and get answers from your real work.
nav: products
css: pages product migoi
js: products migoi
out: migoi
---
<section class="phero phero--center">
  <div class="container">
    <p class="pill-k">{pico("migoi")}Migoi · AI assistant</p>
    <h1 class="h1">Ask once. Migoi works across Merudha.</h1>
    <p class="lede">An assistant that looks through your projects, answers from your real work, drafts the update you were about to write and suggests the next step, with your approval every time.</p>
    <div class="phero__actions"><a class="btn btn--primary btn--lg" href="{{{{root}}}}#migoi">Try the live demo <svg class="ico"><use href="#i-arrow"/></svg></a><a class="btn btn--line btn--lg" href="#get-started" data-open="notify" data-product="Migoi">Request early access</a></div>
  </div>
</section>
{DEMO_SECTION}
<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">What Migoi does</p><h2 class="h2">Answers, drafts and next steps.</h2></div><p class="lede">Always grounded in your work, and never acting without you.</p></div>
</div><div class="container prows">{rows("migoi")}</div></section>
<section class="section section--soft"><div class="container pfaq"><div class="reveal"><p class="kicker">Questions</p><h2 class="h2">Good to know.</h2></div><div class="faq reveal" style="margin-top:0">{faq("migoi","Migoi")}</div></div></section>
<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">The ecosystem</p><h2 class="h2">Connected to every product.</h2></div><p class="lede">As each Merudha product arrives, Migoi can see it.</p></div><div class="ocs" data-stagger>{others("migoi")}</div></div></section>
<section class="cta"><div class="container reveal"><h2>Meet Migoi.</h2><p>Try the live demo on the home page, or request early access.</p><div class="cta__actions"><a class="btn btn--white btn--lg" href="{{{{root}}}}#migoi">Try the demo <svg class="ico"><use href="#i-arrow"/></svg></a><a class="btn btn--ghost-w btn--lg" href="{{{{root}}}}products/">All products</a></div></div></section>
'''

# --------------------------------------------------------------- home ecosystem section ---
def eco_html():
    def card(slug, name, tag, info, chips, cls=""):
        ch = "".join(f'<span class="tag">{c}</span>' for c in chips)
        return f'''<a class="bc spot {cls}" href="{{{{root}}}}{slug}/"><div class="bc__vis">{MINI[slug]}</div><div class="bc__txt"><div class="bc__head">{pico(slug,"")}<p class="bc__tag">{tag}</p></div><h3>{name}</h3><p>{info}</p><div class="bc__chips">{ch}</div><span class="bc__go">Explore {name} <svg class="ico"><use href="#i-arrow"/></svg></span></div></a>'''
    out = card("trail","Trail","Projects & tasks","Plan the work, assign it and watch progress roll up in real time, over boards, lists, timelines and workload views.",["Board","List","Timeline","Workload"],"bc--trail")
    for p in P: out += card(p["slug"],p["name"],p["tag"],p["info"],p["chips"])
    out += card("migoi","Migoi","AI assistant","Ask in plain language and get answers, drafts and next steps from your real work, across every product.",MIGOI["chips"],"bc--migoi")
    return f'''<!-- eco:start -->
<section class="section section--soft eco" id="ecosystem">
  <div class="container">
    <div class="head2 reveal">
      <div><p class="kicker">The Merudha ecosystem</p><h2 class="h2">Every tool your team needs, already connected.</h2></div>
      <p class="lede">One account, one set of people and projects, shared across every product. Open any of them to see how it works.</p>
    </div>
    <div class="bento" data-stagger>{out}</div>
  </div>
</section>
<!-- eco:end -->'''

if __name__ == "__main__":
    pages = ROOT / "src/pages"
    for p in P: (pages / f'{p["slug"]}.html').write_text(page(p))
    (pages / "migoi.html").write_text(migoi_page())
    for fn in ("products.html",):
        h = (pages / fn).read_text()
        if "<!-- eco:start -->" in h:
            a = h.index("<!-- eco:start -->"); b = h.index("<!-- eco:end -->") + len("<!-- eco:end -->")
        else:
            a = h.index("<!-- Ecosystem picker -->"); b = h.index("<!-- Meet Trail -->")
        (pages / fn).write_text(h[:a] + eco_html() + ("\n\n" if "<!-- eco:start -->" not in h else "") + h[b:])
    print("generated", len(P) + 1, "product pages + eco grid")
    import gen_landing; gen_landing.generate()
