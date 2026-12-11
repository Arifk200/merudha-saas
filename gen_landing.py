#!/usr/bin/env python3
"""Bespoke landing pages for each product. Called from gen_products.py."""
from pathlib import Path
import gen_products as G
ROOT = Path(__file__).parent
R = "{{root}}"
IMG = G.IMG
pico = G.pico
def av(n, c="av"): return G.av(n, c)
def arrow(): return '<svg class="ico"><use href="#i-arrow"/></svg>'
def ico(n): return f'<svg class="ico"><use href="#i-{n}"/></svg>'
def pj(n): return next(p for p in G.P if p["slug"] == n)

def front(slug, title, desc):
    return f"title: {title} | Merudha\ndesc: {desc}\nnav: products\ncss: pages product landing\njs: products\nout: {slug}\n---\n"

def btns(name, dark=True):
    first = "btn--white" if dark else "btn--primary"
    second = "btn--ghost-w" if dark else "btn--line"
    return f'<div class="phero__actions"><a class="btn {first} btn--lg" href="#get-started" data-open="notify" data-product="{name}">Request early access {arrow()}</a><a class="btn {second} btn--lg" href="{R}trail/">Explore Trail</a></div>'

def faq_sec(slug, name, soft=False):
    return f'''<section class="section{" section--soft" if soft else ""}"><div class="container pfaq"><div class="reveal"><p class="kicker">Questions</p><h2 class="h2">Good to know.</h2></div><div class="faq reveal" style="margin-top:0">{G.faq(slug, name)}</div></div></section>'''

def more_sec(slug):
    return f'''<section class="section section--soft"><div class="container"><div class="head2 reveal"><div><p class="kicker">The ecosystem</p><h2 class="h2">More from Merudha.</h2></div><p class="lede">Every product shares the same people, projects and account.</p></div><div class="ocs" data-stagger>{G.others(slug)}</div></div></section>'''

def cta(kind, name, line, extra=""):
    b = f'<a class="btn btn--white btn--lg" href="#get-started" data-open="notify" data-product="{name}">Request early access {arrow()}</a><a class="btn btn--ghost-w btn--lg" href="{R}products/">All products</a>'
    if kind == "photo":
        return f'<section class="lp-cta lp-cta--photo"><div class="container lp-cta__in reveal"><div><h2>Bring {name} to your team.</h2><p>{line}</p><div class="cta__actions">{b}</div></div><div class="lp-cta__ph">{av("maya","fa")}{av("dan","fa")}{av("inez","fa")}{av("lena","fa")}</div></div></section>'
    if kind == "dark":
        return f'<section class="lp-cta lp-cta--dark"><div class="container reveal"><span class="lp-cta__ico">{pico(name.lower(),"")}</span><h2>Bring {name} to your team.</h2><p>{line}</p><div class="cta__actions" style="justify-content:center">{b}</div></div></section>'
    return f'<section class="cta"><div class="container reveal"><h2>Bring {name} to your team.</h2><p>{line}</p><div class="cta__actions">{b}</div></div></section>'

LINE = "Start with Trail today and tell us you want {n}. We’ll email you the moment it’s ready for your workspace."

# ------------------------------------------------------------------------------- ECHO ---
def echo():
    p = pj("echo")
    hero = f'''<section class="lp lp-sky"><div class="lp__blob lp__blob--a"></div><div class="lp__blob lp__blob--b"></div>
<div class="container lp-split">
  <div class="lp-split__txt"><p class="lp-pill">{pico("echo")}Echo · Team chat</p><h1 class="lp-h1">Conversations that stay attached to the work.</h1><p class="lp-lede">Chat in channels and direct messages, and turn any message into a task with an owner and a date. Decisions stop disappearing into the scroll.</p>{btns("Echo", False)}
    <div class="lp-who"><span class="stack">{av("dan","fa")}{av("lena","fa")}{av("maya","fa")}{av("inez","fa")}</span><span>Built for teams that talk a lot</span></div></div>
  <div class="lp-split__ui"><div class="pframe" data-tilt-soft>{G.DEMO["echo"]}</div><p class="pnote pnote--l">Interactive preview. Try “Create task in Trail”.</p></div>
</div></section>'''
    conv = f'''<section class="section lp-navy"><div class="container lp-flow">
  <div class="reveal"><p class="kicker">Message to task</p><h2 class="h2">Say it once. It becomes work.</h2><p class="lede">When a decision happens in chat, one click turns it into a task with an owner and a date, so nothing relies on someone remembering.</p></div>
  <div class="lp-flow__vis reveal"><div class="lp-msg">{av("dan")}<div><b>Dan</b><span>The billing screen needs more room. Can we cut onboarding to three steps?</span></div></div>
  <div class="lp-arrow"><i></i><em>Create task</em></div>
  <div class="lp-task"><small>Trail · Spring launch</small><b>Reduce onboarding to three steps</b><p><span class="pill">In progress</span>{av("lena","fa")}<em>Lena · Apr 12</em></p></div></div>
</div></section>'''
    chans = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">Everywhere your team talks</p><h2 class="h2">Channels, threads and direct messages.</h2></div><p class="lede">Organised around your projects, with the context of the work beside every conversation.</p></div>
<div class="lp-bento" data-stagger>
 <article class="lp-card lp-card--wide"><small># spring-launch</small><h3>A channel for every project</h3><p>Linked to the Trail project, so tasks, files and talk stay together.</p><ul class="lp-chat"><li>{av("lena","fa")}<span><b>Lena</b> Prototype is ready for review.</span></li><li>{av("dan","fa")}<span><b>Dan</b> On it. Looking at billing now.</span></li></ul></article>
 <article class="lp-card"><small>Threads</small><h3>Keep side talks tidy</h3><p>Reply in a thread so the channel stays readable.</p><div class="lp-thread"><i></i><i></i><i class="s"></i></div></article>
 <article class="lp-card lp-card--blue"><small>Direct messages</small><h3>Private, still connected</h3><p>One-to-one chats that can still become tasks.</p><span class="stack">{av("maya","fa")}{av("inez","fa")}</span></article>
</div></div></section>'''
    return front("echo","Echo — Team chat","Echo: channels, threads and direct messages that turn into tasks. Part of the Merudha ecosystem.") + hero + conv + chans + faq_sec("echo","Echo",True) + cta("photo","Echo",LINE.format(n="Echo"))

# ------------------------------------------------------------------------------ SLATE ---
def slate():
    hero = f'''<section class="lp lp-paper"><div class="container lp-center">
  <p class="lp-pill lp-pill--l">{pico("slate")}Slate · Work &amp; documents</p><h1 class="lp-h1">Documents that live next to the work.</h1><p class="lp-lede">Write briefs, notes and plans in a clean editor and attach them to the tasks and projects they belong to. No more hunting through a separate drive.</p>{btns("Slate", False)}
  <div class="lp-stage"><div class="pframe">{G.DEMO["slate"]}</div>
    <div class="fl fl--l1"><img src="{IMG}p-lena.jpg" alt="" width="32" height="32"><span><b>Lena</b> Can we move this above the checklist?</span></div>
    <div class="fl fl--r1"><svg class="ico"><use href="#i-clip"/></svg><span>Attached to <b>Write launch brief</b></span></div>
    <div class="fl fl--r2"><span class="stack">{av("maya","fa")}{av("dan","fa")}</span><span>2 people editing</span></div></div>
  <p class="pnote pnote--l">Interactive preview. Click into the document and type.</p>
</div></section>'''
    tpl = [("Project brief","Goal, scope and owners on one page.","doc"),("Meeting notes","Decisions and actions, ready to assign.","users"),("Roadmap","Now, next and later in one view.","bars"),("Retrospective","What worked, what didn’t, what next.","comment"),("Spec","Requirements with a checklist of done.","task"),("Launch checklist","Everything to tick before go-live.","check")]
    cards = "".join(f'<article class="tpl"><div class="tpl__v"><i></i><i class="s"></i><i></i><i class="s"></i></div><div class="tpl__t"><span>{ico(i)}</span><div><b>{t}</b><small>{d}</small></div></div></article>' for t,d,i in tpl)
    tplsec = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">Start faster</p><h2 class="h2">Templates for the way teams work.</h2></div><p class="lede">Begin with a proven structure instead of a blank page, then make it yours.</p></div><div class="tpls" data-stagger>{cards}</div></div></section>'''
    link = f'''<section class="section lp-ink"><div class="container lp-split2">
  <div class="reveal"><p class="kicker">Attached to the work</p><h2 class="h2">Every document knows where it belongs.</h2><p class="lede">Link a document to a Trail task or project and the context travels with it. Open the task, and the brief is one click away.</p>
   <ul class="ticks ticks--w"><li><b>Linked both ways.</b> See the task from the doc, and the doc from the task.</li><li><b>Checklists become tasks.</b> Turn any line into work with an owner.</li><li><b>Comments in the margin.</b> Feedback stays beside the text.</li></ul></div>
  <div class="lp-trailcard reveal"><small>Trail · Spring launch</small><h3>Write launch brief</h3><p><span class="pill">In progress</span>{av("maya","fa")}<em>Maya · Apr 3</em></p><div class="lp-doclink">{ico("doc")}<span><b>Launch brief</b><small>Slate · edited 2 min ago</small></span></div><div class="lp-doclink">{ico("doc")}<span><b>Research notes</b><small>Slate · 3 comments</small></span></div></div>
</div></section>'''
    return front("slate","Slate — Work & documents","Slate: a clean editor for briefs, notes and plans, attached to the work. Part of the Merudha ecosystem.") + hero + tplsec + link + faq_sec("slate","Slate") + cta("dark","Slate",LINE.format(n="Slate"))

# ----------------------------------------------------------------------------- SUMMIT ---
def summit():
    hero = f'''<section class="lp lp-stage-dark lp--dark"><div class="lp-mosaic" aria-hidden="true">{av("maya","fa")}{av("dan","fa")}{av("inez","fa")}{av("lena","fa")}{av("dan","fa")}{av("lena","fa")}</div>
<div class="container lp-center lp-center--l"><p class="lp-pill">{pico("summit")}Summit · Video meetings</p><h1 class="lp-h1 lp-h1--xl">Meet without leaving the project.</h1><p class="lp-lede">Start a call from any project, share your screen, and leave with notes and next steps already captured and ready to assign.</p>{btns("Summit")}
  <div class="lp-stage"><div class="pframe">{G.DEMO["summit"]}</div></div><p class="pnote">Interactive preview. Mute, switch your camera, add action items to Trail.</p></div></section>'''
    ba = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">Every meeting, start to finish</p><h2 class="h2">Before, during and after the call.</h2></div><p class="lede">Summit is built around the whole meeting, not just the minutes when the camera is on.</p></div>
<div class="lp-tl" data-stagger>
 <article><span class="lp-tl__n">Before</span><h3>Open from the project</h3><p>Start or schedule a call from the project page. The agenda is the task list.</p><div class="lp-mini"><b>Spring launch sync</b><small>Today · 10:00 · 4 people</small></div></article>
 <article><span class="lp-tl__n">During</span><h3>Notes write themselves</h3><p>Capture decisions as you go and mark action items without losing the thread.</p><div class="lp-mini"><b>Decision</b><small>Merge onboarding steps two and three.</small></div></article>
 <article><span class="lp-tl__n">After</span><h3>Actions land in Trail</h3><p>Every action item becomes a task with an owner and a date before you hang up.</p><div class="lp-mini"><b>3 tasks added</b><small>Lena, Dan and Maya notified.</small></div></article>
</div></div></section>'''
    sum_ = f'''<section class="section lp-blue"><div class="container lp-split2">
 <div class="reveal"><p class="kicker">A summary you’ll actually read</p><h2 class="h2">Decisions and actions, not a transcript.</h2><p class="lede">Summit highlights what was decided and who owns what, so people who missed the call are caught up in a minute.</p></div>
 <div class="lp-sum reveal"><div class="lp-sum__h">{ico("doc")}<b>Spring launch sync · summary</b></div><p class="lp-sum__l">Decisions</p><p>Merge onboarding steps two and three. Keep the launch date at Apr 30.</p><p class="lp-sum__l">Action items</p><ul><li>{av("lena","fa")}Prototype merged onboarding<em>Apr 12</em></li><li>{av("dan","fa")}QA the mobile build<em>Apr 18</em></li><li>{av("maya","fa")}Send status update<em>Apr 10</em></li></ul></div>
</div></section>'''
    return front("summit","Summit — Video meetings","Summit: video calls that capture notes and action items straight into Trail. Part of the Merudha ecosystem.") + hero + ba + sum_ + faq_sec("summit","Summit") + cta("photo","Summit",LINE.format(n="Summit"))

# ------------------------------------------------------------------------------ VISTA ---
def vista():
    hero = f'''<section class="lp lp--dark lp-vista"><div class="container lp-split">
  <div class="lp-split__txt"><p class="lp-pill">{pico("vista")}Vista · Client workspace</p><h1 class="lp-h1">A shared space for you and your clients.</h1><p class="lp-lede">Give clients a clear view of progress, a place to review work and a simple way to approve and comment, without opening up your whole workspace.</p>{btns("Vista")}</div>
  <div class="lp-split__ui"><div class="pframe lp-persp">{G.DEMO["vista"]}</div><p class="pnote pnote--l">Interactive preview. Approve the design, leave feedback.</p></div></div></section>'''
    cmp_ = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">You stay in control</p><h2 class="h2">What clients see, and what stays private.</h2></div><p class="lede">Share exactly what each client should see. Internal tasks, discussions and costs stay on your side of the line.</p></div>
<div class="lp-cmp" data-stagger>
 <article class="lp-cmp__a"><span class="lp-tag">Client view</span><h3>Website refresh</h3><ul><li class="y"><i></i>Milestones and progress</li><li class="y"><i></i>Files shared for review</li><li class="y"><i></i>Approve and comment</li><li class="y"><i></i>Next review date</li></ul></article>
 <article class="lp-cmp__b"><span class="lp-tag lp-tag--k">{ico("eye")} Internal only</span><h3>Your workspace</h3><ul><li class="n"><i></i>Internal tasks and subtasks</li><li class="n"><i></i>Team discussions</li><li class="n"><i></i>Costs and billing</li><li class="n"><i></i>Other clients’ projects</li></ul></article>
</div></div></section>'''
    jr = [("You","Choose what to share","Pick a project and the milestones a client should see."),("Client","Opens their workspace","They follow progress without asking for updates."),("Client","Reviews and approves","One click to approve, or leave feedback on the work."),("You","Keep moving","Feedback arrives as comments on the task in Trail.")]
    j = "".join(f'<li><span class="lp-j__a">{n}</span><b>{t}</b><p>{d}</p></li>' for n,t,d in jr)
    jsec = f'''<section class="section section--soft"><div class="container"><div class="head2 reveal"><div><p class="kicker">The client journey</p><h2 class="h2">Fewer emails. Faster approvals.</h2></div><p class="lede">From kickoff to sign-off in one shared place.</p></div><ol class="lp-j" data-stagger>{j}</ol></div></section>'''
    return front("vista","Vista — Client workspace","Vista: a client-facing view of progress, approvals and feedback. Part of the Merudha ecosystem.") + hero + cmp_ + jsec + faq_sec("vista","Vista") + cta("blue","Vista",LINE.format(n="Vista"))

# ------------------------------------------------------------------------------ RELAY ---
def relay():
    hero = f'''<section class="lp lp-mist"><div class="container lp-center"><p class="lp-pill lp-pill--l">{pico("relay")}Relay · Email</p><h1 class="lp-h1">Email that understands your projects.</h1><p class="lp-lede">A shared inbox that connects every email thread to the project and task it belongs to, so client conversations and delivery stop living apart.</p>{btns("Relay", False)}</div>
 <div class="container lp-wide"><div class="pframe">{G.DEMO["relay"]}</div><p class="pnote pnote--l">Interactive preview. Open a thread, then link it to a task.</p></div></section>'''
    flow = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">From thread to task</p><h2 class="h2">An email shouldn’t be the end of the story.</h2></div><p class="lede">Link a thread to the work and everyone sees the status without forwarding anything.</p></div>
<div class="lp-3flow" data-stagger>
 <article class="lp-fc"><small>1 · Email arrives</small><div class="lp-mailc">{av("dan")}<span><b>Billing question</b>Can you confirm the invoice amount…</span></div></article>
 <div class="lp-conn"><i></i></div>
 <article class="lp-fc"><small>2 · Linked to a task</small><div class="lp-taskc"><b>Set up billing</b><span class="pill">In progress</span><em>Dan · Apr 22</em></div></article>
 <div class="lp-conn"><i></i></div>
 <article class="lp-fc"><small>3 · Reply with status</small><div class="lp-mailc lp-mailc--b"><span><b>Re: Billing question</b>Billing setup is in progress and due Apr 22.</span></div></article>
</div></div></section>'''
    feats = [("inbox","Shared inbox","Everyone sees the same threads, so nothing waits on one mailbox."),("users","Assign a thread","Give every conversation an owner, like any other task."),("comment","Internal notes","Discuss a message privately without leaving the thread."),("task","Rules and templates","Route common emails and answer them in seconds.")]
    fg = "".join(f'<article class="lp-feat"><span class="lp-feat__i">{ico(i)}</span><h3>{t}</h3><p>{d}</p></article>' for i,t,d in feats)
    fsec = f'''<section class="section section--soft"><div class="container"><div class="head2 reveal"><div><p class="kicker">Built for teams</p><h2 class="h2">A shared inbox with a project brain.</h2></div><p class="lede">The basics you expect, with the context of the work built in.</p></div><div class="lp-feats" data-stagger>{fg}</div></div></section>'''
    return front("relay","Relay — Email","Relay: shared inboxes where every thread links to a project or task. Part of the Merudha ecosystem.") + hero + flow + fsec + faq_sec("relay","Relay") + cta("dark","Relay",LINE.format(n="Relay"))

# ------------------------------------------------------------------------------ LEDGE ---
def ledge():
    hero = f'''<section class="lp lp--dark lp-ledge"><div class="container lp-split lp-split--rev">
  <div class="lp-split__ui"><div class="pframe">{G.DEMO["ledge"]}</div>
    <div class="fl fl--stat"><small>Paid this month</small><b>$12,400</b><div class="lp-bars"><i style="height:40%"></i><i style="height:62%"></i><i style="height:48%"></i><i style="height:80%"></i><i style="height:100%"></i></div></div>
    <p class="pnote pnote--l">Interactive preview. Send the invoice, then mark it paid.</p></div>
  <div class="lp-split__txt"><p class="lp-pill">{pico("ledge")}Ledge · Clients &amp; finance</p><h1 class="lp-h1">The money side of the work, in one place.</h1><p class="lp-lede">Keep clients, quotes and invoices together and tied to the projects behind them, so billing follows delivery instead of chasing it.</p>{btns("Ledge")}</div></div></section>'''
    steps = [("1","Milestone done","Design sprint is marked complete in Trail.","$4,800"),("2","Invoice drafted","Ledge prepares the matching invoice for review.","INV-0042"),("3","Sent to the client","One click sends it, with the project attached.","Sent"),("4","Paid","Status updates the moment payment arrives.","Paid")]
    st = "".join(f'<li><span>{n}</span><b>{t}</b><p>{d}</p><em>{v}</em></li>' for n,t,d,v in steps)
    flow = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">Billing that follows delivery</p><h2 class="h2">From finished work to paid invoice.</h2></div><p class="lede">No more digging through spreadsheets to work out what to bill. If the work is done, the invoice is ready.</p></div><ol class="lp-money" data-stagger>{st}</ol></div></section>'''
    stats = f'''<section class="section lp-blue"><div class="container"><div class="head2 reveal"><div><p class="kicker">See it at a glance</p><h2 class="h2">Know what’s draft, sent and paid.</h2></div><p class="lede">Illustrative figures. Your own dashboard shows what matters to your team.</p></div>
<div class="lp-kpis" data-stagger><article><small>Draft</small><b>$2,400</b><span>1 invoice</span></article><article><small>Sent</small><b>$7,200</b><span>2 invoices</span></article><article><small>Paid</small><b>$12,400</b><span>5 invoices</span></article><article class="lp-kpis__c"><small>Clients</small><span class="stack">{av("maya","fa")}{av("dan","fa")}{av("inez","fa")}{av("lena","fa")}</span><span>4 active</span></article></div></div></section>'''
    return front("ledge","Ledge — Clients & finance","Ledge: clients, quotes and invoices tied to the projects behind them. Part of the Merudha ecosystem.") + hero + flow + stats + faq_sec("ledge","Ledge") + cta("photo","Ledge",LINE.format(n="Ledge"))

# ------------------------------------------------------------------------------ MIGOI ---
def migoi():
    demo = (ROOT / "src/partials/migoi_demo.html").read_text()
    hero = f'''<section class="lp lp--dark lp-migoi"><div class="lp__glow"></div><div class="container lp-center"><p class="lp-pill">{pico("migoi")}Migoi · AI assistant</p><h1 class="lp-h1 lp-h1--xl">Ask once. Migoi works across Merudha.</h1><p class="lp-lede">An assistant that looks through your projects, answers from your real work, drafts the update you were about to write and suggests the next step, with your approval every time.</p>{btns("Migoi")}</div></section>'''
    caps = [("Ask","What’s at risk this week?","Two tasks may slip before launch. QA the mobile build is due Apr 18 and has one open comment.","Trail · 8 tasks"),
            ("Summarise","Summarise the Spring launch","Spring launch is 25% complete. Design is in progress with Lena, and QA is the closest risk.","Trail · 8 tasks"),
            ("Draft","Draft a status update for the team","Hi all, quick update: onboarding design is in progress and we’re on track for Apr 30. QA is the one to watch.","Trail · comments"),
            ("Act","Who has capacity?","Inés has the most room this week. Want me to suggest moving Customer interviews to her?","Trail · workload")]
    tabs = "".join(f'<button role="tab" aria-selected="{"true" if i==0 else "false"}" data-c="{i}">{c[0]}</button>' for i,c in enumerate(caps))
    panes = "".join(f'<div class="lp-pane" data-pane="{i}"{"" if i==0 else " hidden"}><div class="lp-q">{c[1]}</div><div class="lp-a"><span class="aiav">{ico("spark")}</span><div><p>{c[2]}</p><small>Sources · {c[3]}</small><div class="lp-ok"><button>Approve</button><button>Not now</button></div></div></div></div>' for i,c in enumerate(caps))
    capsec = f'''<section class="section"><div class="container"><div class="head2 reveal"><div><p class="kicker">What Migoi does</p><h2 class="h2">Four ways Migoi helps.</h2></div><p class="lede">Always grounded in your work, and never acting without you.</p></div>
<div class="lp-caps reveal" data-tabs><div class="lp-caps__t" role="tablist">{tabs}</div><div class="lp-caps__p">{panes}</div></div></div></section>'''
    ground = f'''<section class="section lp-navy"><div class="container lp-split2"><div class="reveal"><p class="kicker">Grounded, not guessing</p><h2 class="h2">Every answer shows its source.</h2><p class="lede">Migoi answers from your projects and tasks, and tells you where each answer came from, so you can check it in a click.</p></div>
<div class="lp-src reveal"><div class="lp-src__a">Two tasks may slip before launch.</div><div class="lp-src__s"><span class="tag tag--live">Trail · 8 tasks</span><span class="tag">Design onboarding flow</span><span class="tag">QA the mobile build</span></div></div></div></section>'''
    return front("migoi","Migoi — AI assistant","Migoi: the AI assistant for the Merudha ecosystem. Ask in plain language and get answers from your real work.") + hero + demo.replace("migoi__head","migoi__head") + capsec + ground + faq_sec("migoi","Migoi", True) + cta("dark","Migoi",LINE.format(n="Migoi"))

def generate():
    pages = ROOT / "src/pages"
    for slug, fn in [("echo",echo),("slate",slate),("summit",summit),("vista",vista),("relay",relay),("ledge",ledge),("migoi",migoi)]:
        out = fn()
        if slug == "migoi": out = out.replace("css: pages product landing\njs: products", "css: pages product landing migoi\njs: products migoi")
        (pages / f"{slug}.html").write_text(out)
    print("landing pages written")
