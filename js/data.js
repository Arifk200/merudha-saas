/* Merudha — shared content. Every page renders from this file. */
(function () {
  const ICONS = {
    trail: '<rect x="4" y="4.5" width="4.5" height="15" rx="1"/><rect x="10" y="4.5" width="4.5" height="9" rx="1"/><rect x="16" y="4.5" width="4" height="12" rx="1"/>',
    slate: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.6 12h6M9.6 15.5h6"/>',
    victa: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 9.5h17M7 14.5h5"/>',
    echo: '<path d="M5 5.5h14v10h-8l-4 3.5v-3.5H5z"/>',
    summit: '<path d="M3 19l6.5-11 3.5 6 2-3 6 8z"/>',
    relay: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7.5l8 6 8-6"/>',
    ledge: '<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
    ai: '<circle cx="12" cy="12" r="2.2"/><circle cx="5.5" cy="6" r="1.5"/><circle cx="18.5" cy="6" r="1.5"/><circle cx="12" cy="19" r="1.5"/><path d="M6.7 7l4 3.5M17.3 7l-4 3.5M12 14.2v3.3"/>'
  };

  const FAMILIES = [
    { id: 'work', label: 'Work & Docs', items: ['trail', 'slate'] },
    { id: 'comm', label: 'Communication', items: ['echo', 'summit', 'relay'] },
    { id: 'biz', label: 'Clients & Finance', items: ['victa', 'ledge'] }
  ];

  const PRODUCTS = {
    trail: {
      id: 'trail', name: 'Trail', family: 'work', color: '#3F62AE',
      short: 'Task boards, sprints & delivery velocity',
      line: 'Boards, sprints and a velocity chart that tells the truth.',
      replaces: 'Task boards and sprint trackers',
      caps: ['Kanban, list & timeline views', 'Sprint planning with capacity', 'Velocity & cycle time'],
      h1: 'Know what’s shipping this week, and what’s stuck.',
      lead: 'Trail keeps delivery work in one place and keeps it attached to the specs, chats and client updates around it. Plan a sprint in the morning, see the real burndown by lunch.',
      useCases: [
        { who: 'Engineering manager', t: 'Running a two-week sprint', d: 'Plan from a groomed backlog, set capacity per person, and watch the burndown without exporting anything into a spreadsheet.' },
        { who: 'Support engineer', t: 'Working a bug queue', d: 'Bugs reported in a Relay shared inbox become Trail issues with the original email attached. The reporter hears back when it closes.' },
        { who: 'Project lead', t: 'Keeping a client project honest', d: 'Mark milestones as client-visible and they show up in the Victa portal on their own. Internal tasks stay internal.' }
      ],
      capabilities: [
        { t: 'Boards that fit your process', d: 'Kanban, list and timeline views over the same issues. Rename columns, set WIP limits, hide what you don’t use.' },
        { t: 'Sprints with real capacity', d: 'Enter days off and part-time hours once. Trail warns you when a sprint is overcommitted, before it starts.' },
        { t: 'Velocity without the theatre', d: 'Cycle time, throughput and carry-over by sprint. Plain charts, no composite “health score”.' },
        { t: 'Custom workflows', d: 'Different statuses for design, bugs and client work, with simple rules for who can move what.' },
        { t: 'Dependencies & blockers', d: 'Mark an issue as blocked by another and Trail tells the owner when it clears.' },
        { t: 'Time tracking that bills', d: 'Log time on an issue and it’s ready as an invoice line in Ledge. No retyping at month end.' }
      ],
      connects: [
        { to: 'slate', d: 'Link an issue to the spec it came from. When the spec changes, linked issues are flagged for review.' },
        { to: 'victa', d: 'Client-visible milestones publish to the portal automatically. Clients see progress, never your backlog.' },
        { to: 'ledge', d: 'Tracked time and fixed-fee milestones flow into draft invoices.' },
        { to: 'echo', d: 'Every project has a channel and every card has a thread. Turn a message into an issue in one click.' }
      ]
    },
    slate: {
      id: 'slate', name: 'Slate', family: 'work', color: '#2E6A56',
      short: 'Company wikis, SOPs & linked specs',
      line: 'Write it down once. Keep it findable and keep it current.',
      replaces: 'Wikis, shared docs and SOP folders',
      caps: ['Pages with owners & review dates', 'Specs linked to live tasks', 'Approvals & version history'],
      h1: 'Write it down once. Keep it findable, and keep it current.',
      lead: 'Slate is where handbooks, SOPs and specs live. Every page has an owner and a review date, and specs can show the live status of the work they describe.',
      useCases: [
        { who: 'Support lead', t: 'SOPs people actually follow', d: 'Step-by-step procedures with checklists, an owner, and a nudge when they’re due for review. Link the SOP from the ticket it applies to.' },
        { who: 'Product manager', t: 'Specs that stay connected', d: 'Embed Trail issues inside the spec. Status updates inline, so the spec is never a snapshot of last month.' },
        { who: 'People operations', t: 'A handbook that gets read', d: 'Publish policies with an acknowledgement list, and see who hasn’t read the latest version.' }
      ],
      capabilities: [
        { t: 'Structured pages & templates', d: 'Start from an SOP, RFC, meeting-notes or runbook template. Your own templates are one click away.' },
        { t: 'Owners and review dates', d: 'Every page has a person responsible. Stale pages surface in a weekly digest, not in an incident.' },
        { t: 'Linked specs', d: 'Embed live Trail issues, Ledge totals or Victa milestones. The doc updates when the work does.' },
        { t: 'Approvals & version history', d: 'Request a review, track who signed off, restore any previous version.' },
        { t: 'Permissions per space', d: 'Open to everyone, limited to a team, or shared with one client. Inherited by default, overridable when needed.' },
        { t: 'Search across the suite', d: 'Find a clause in an SOP, a thread in Echo or an invoice from the same search box.' }
      ],
      connects: [
        { to: 'trail', d: 'Specs embed live issues; issues link back to their spec.' },
        { to: 'summit', d: 'Meeting notes and decisions land in Slate as pages, with action items already assigned.' },
        { to: 'echo', d: 'Pin a page to a channel, or turn a long thread into a page when the discussion settles.' },
        { to: 'victa', d: 'Publish selected pages to a client portal as documentation, kept separate from internal notes.' }
      ]
    },
    victa: {
      id: 'victa', name: 'Victa', family: 'biz', color: '#B25B3A',
      short: 'Branded client portal for live tasks',
      line: 'A portal your clients will actually open.',
      replaces: 'Status-update emails and shared spreadsheets',
      caps: ['Your logo, colours & domain', 'Live milestones from Trail', 'Approvals with an audit trail'],
      h1: 'Give clients a window into the work, not another thing to chase.',
      lead: 'Victa is a branded portal where clients see live progress, approve deliverables and leave comments. It reads from your real project, so nobody writes a Friday status email again.',
      useCases: [
        { who: 'Agency account lead', t: 'Replacing the weekly status email', d: 'Clients open the portal and see what shipped, what’s next and what’s waiting on them. You stop copying updates out of three tools.' },
        { who: 'Consultant', t: 'Getting approvals in writing', d: 'Share a deliverable, the client clicks Approve, and Victa keeps the timestamp and version. Easy to point to later.' },
        { who: 'Customer success manager', t: 'Onboarding a new customer', d: 'A checklist the customer can tick too, with files, training dates and the people they should know.' }
      ],
      capabilities: [
        { t: 'Branded to your business', d: 'Logo, colours, custom domain and a welcome message. It looks like yours because it is.' },
        { t: 'Live tasks, selectively shared', d: 'Choose which Trail milestones and tasks are visible. Everything else stays private by default.' },
        { t: 'Approvals', d: 'Request sign-off on a file or a decision. See who approved, when and which version.' },
        { t: 'Files & documentation', d: 'A shared library per client with Slate pages you choose to publish.' },
        { t: 'Comments that reach the team', d: 'Client comments arrive in the project channel in Echo, with the portal item attached.' },
        { t: 'No seats for clients', d: 'Invite as many client contacts as you like. They’re not counted against your plan.' }
      ],
      connects: [
        { to: 'trail', d: 'The portal reads milestones from your Trail project. Nothing to copy, nothing to forget.' },
        { to: 'ledge', d: 'Clients see invoices next to the work they pay for, and can pay from the portal.' },
        { to: 'echo', d: 'Client comments land in the project channel so replies come from the right person.' },
        { to: 'relay', d: 'Draft a status email from the current portal state in two clicks.' }
      ]
    },
    echo: {
      id: 'echo', name: 'Echo', family: 'comm', color: '#2B7A82',
      short: 'Project-linked real-time team chat',
      line: 'Chat that knows which project it belongs to.',
      replaces: 'Standalone team chat',
      caps: ['Channels tied to projects', 'Threads on every task', 'Message → task or page'],
      h1: 'Team chat that knows which project it belongs to.',
      lead: 'Echo channels are attached to real work. Open a project and its conversation is right there, along with the tasks, pages and files people are talking about.',
      useCases: [
        { who: 'Delivery team', t: 'One channel per project', d: 'Channels are created with the project and archived with it. Decisions stay next to the work that came from them.' },
        { who: 'Designer', t: 'Feedback on a specific deliverable', d: 'Comment on a task, not in a void. The thread follows the card wherever it moves.' },
        { who: 'Team lead', t: 'Catching up after a week off', d: 'Open the project, see a day-by-day digest of threads that touched your work. Unread counts per project, not per everything.' }
      ],
      capabilities: [
        { t: 'Project channels', d: 'Created automatically when a Trail project or Victa client starts. Members follow the project roster.' },
        { t: 'Threads on tasks and pages', d: 'Discuss a Trail card or Slate page in context. Messages show up in both places.' },
        { t: 'Messages become work', d: 'Turn any message into a task, or a long discussion into a Slate page, without copy and paste.' },
        { t: 'Huddles', d: 'Start a quick audio call from any channel. Escalate to a Summit meeting when it needs more people.' },
        { t: 'Guests & client channels', d: 'Add a client or contractor to one channel without exposing the rest of the workspace.' },
        { t: 'Calm notification rules', d: 'Quiet hours, per-project muting and a daily digest, built in from the start.' }
      ],
      connects: [
        { to: 'trail', d: 'Cards have threads. Threads can create cards.' },
        { to: 'summit', d: 'Start a huddle in a channel and it becomes a Summit meeting with the same people and context.' },
        { to: 'relay', d: 'Forward a client email into a channel. Replies go back out from Relay, not from your personal inbox.' },
        { to: 'slate', d: 'Pin SOPs and specs to channels so people stop asking where they are.' }
      ]
    },
    summit: {
      id: 'summit', name: 'Summit', family: 'comm', color: '#A87B22',
      short: 'HD video & audio meetings',
      line: 'Meetings that leave something behind.',
      replaces: 'Video call tools and meeting notes apps',
      caps: ['HD video, audio & screen share', 'Agenda, notes & recordings', 'Action items → Trail'],
      h1: 'Meetings that leave something behind.',
      lead: 'Summit handles the call itself: clear video and audio, screen sharing, recordings. Then it hands you what actually matters: notes, decisions and action items already assigned in Trail.',
      useCases: [
        { who: 'Product team', t: 'Weekly planning', d: 'Open the agenda from Slate, review live Trail issues on screen, and leave with updated priorities rather than a to-do to “update the board later”.' },
        { who: 'Sales & success', t: 'Client calls with context', d: 'Join from a Victa project and see the latest status beside the video. Guests join with a link, no account needed.' },
        { who: 'Leadership', t: 'All-hands that people can catch up on', d: 'Record and transcribe, then share a summary page for the people who couldn’t join.' }
      ],
      capabilities: [
        { t: 'HD video & clear audio', d: 'Adaptive quality, background noise reduction and reliable audio-only fallback on weak connections.' },
        { t: 'Screen & window sharing', d: 'Share a window, a tab or a Merudha page, with the cursor visible to everyone.' },
        { t: 'Agendas from Slate', d: 'Pull the agenda from a template or last week’s notes. Items get ticked as you go.' },
        { t: 'Recording & transcripts', d: 'Searchable, time-stamped and stored with the project. Access follows project permissions.' },
        { t: 'Action items', d: 'Capture an action in the call and it’s created as a draft Trail issue assigned to the right person.' },
        { t: 'Guests & waiting room', d: 'Share a link, admit people on arrival, and keep the call locked once it begins.' }
      ],
      connects: [
        { to: 'trail', d: 'Action items become draft issues, assigned and linked to the meeting.' },
        { to: 'slate', d: 'Agendas come from Slate; notes and decisions go back as a page.' },
        { to: 'echo', d: 'Start from a huddle in a channel. Chat stays visible during the call.' },
        { to: 'victa', d: 'Join a client call from the project and share the live portal view.' }
      ]
    },
    relay: {
      id: 'relay', name: 'Relay', family: 'comm', color: '#86506E',
      short: 'Business email & shared inbox',
      line: 'Business email the whole team can work in.',
      replaces: 'Shared mailboxes and CC-everyone threads',
      caps: ['Shared inboxes with assignment', 'Internal notes beside the thread', 'Your domain, your templates'],
      h1: 'Business email the whole team can work in.',
      lead: 'Relay gives every address on your domain a proper home: personal mail, plus shared inboxes like support@ and billing@ where each conversation has an owner, a status and a place to talk privately.',
      useCases: [
        { who: 'Support team', t: 'Running support@ without stepping on each other', d: 'Assign a conversation, see who’s typing, and leave internal notes that the customer never sees.' },
        { who: 'Finance', t: 'A billing@ inbox with a paper trail', d: 'Payment questions link to the invoice in Ledge. Replies are logged on the invoice automatically.' },
        { who: 'Account manager', t: 'Turning a client email into a plan', d: 'Forward to the project channel in Echo, create the task in Trail, reply from the same thread when it’s done.' }
      ],
      capabilities: [
        { t: 'Shared inboxes', d: 'support@, hello@, billing@. Each with its own members, rules and signature.' },
        { t: 'Assign & collaborate', d: 'Assign, set status and mention teammates in internal notes without leaving the thread.' },
        { t: 'Your domain', d: 'Mail from your own domain, with sensible defaults for SPF, DKIM and DMARC and a setup checker.' },
        { t: 'Templates & snippets', d: 'Shared reply templates with merge fields. Edit once, everyone gets the update.' },
        { t: 'Reminders & response goals', d: 'Set a first-response goal per inbox and see anything about to miss it.' },
        { t: 'Linked to the work', d: 'Attach a conversation to a Trail project or Ledge invoice. It shows up there, too.' }
      ],
      connects: [
        { to: 'echo', d: 'Forward or discuss any conversation in a project channel. Replies still send from Relay.' },
        { to: 'trail', d: 'Create an issue from an email with the thread attached and the customer kept in the loop.' },
        { to: 'ledge', d: 'Invoice emails send from Relay and replies are filed against the invoice.' },
        { to: 'victa', d: 'Draft a client update from the current portal status instead of starting from blank.' }
      ]
    },
    ledge: {
      id: 'ledge', name: 'Ledge', family: 'biz', color: '#4A5266',
      short: 'Invoicing, billing & finance',
      line: 'Invoicing that has already seen the project.',
      replaces: 'Invoicing and expense tools',
      caps: ['Invoices from tracked time', 'Recurring & milestone billing', 'Aging & cash-flow reports'],
      h1: 'Invoicing that has already seen the project.',
      lead: 'Ledge builds invoices from the work your team logged in Trail, sends them from Relay and lets clients pay from Victa. Finance gets clean numbers; nobody retypes hours at month end.',
      useCases: [
        { who: 'Agency owner', t: 'Billing a retainer', d: 'Set a monthly amount, add overage from tracked time, and send. Ledge reminds clients politely, on a schedule you choose.' },
        { who: 'Freelance studio', t: 'Milestone invoicing', d: 'Mark a Trail milestone done and the matching invoice is drafted for your review, with the milestone linked.' },
        { who: 'Finance manager', t: 'Chasing what’s overdue', d: 'An aging view by client, with the open project work beside each balance so you know who to call first.' }
      ],
      capabilities: [
        { t: 'Invoices from real work', d: 'Pull tracked time, expenses and milestones into a draft. Adjust anything before you send.' },
        { t: 'Recurring billing', d: 'Retainers, subscriptions and instalment plans, with proration handled for you.' },
        { t: 'Payments', d: 'Card and bank transfer links on every invoice, reconciled automatically when they’re paid.' },
        { t: 'Multi-currency & tax', d: 'Bill in the client’s currency with the right tax lines, and see everything in your base currency.' },
        { t: 'Aging & cash-flow reports', d: 'Outstanding, overdue and expected receipts, exportable for your accountant.' },
        { t: 'One bill for Merudha', d: 'The suite’s own subscription lives here too: one invoice, one payment method, every product.' }
      ],
      connects: [
        { to: 'trail', d: 'Tracked time and milestones become invoice lines.' },
        { to: 'victa', d: 'Clients see invoices beside the work and can pay from the portal.' },
        { to: 'relay', d: 'Invoices go out through Relay. Replies are filed on the invoice.' },
        { to: 'slate', d: 'Embed live totals in a budget page that never goes stale.' }
      ]
    }
  };

  const ORDER = ['trail', 'slate', 'victa', 'echo', 'summit', 'relay', 'ledge'];

  const WORKFLOWS = [
    {
      id: 'request', label: 'Client request to paid invoice', blurb: 'An agency project from the first email to the final payment.',
      steps: [
        { p: 'relay', t: 'The client emails support@', d: 'A change request for the pricing page lands in the shared inbox. Dana picks it up and it’s assigned within a minute.', note: 'Thread stays attached to everything below' },
        { p: 'echo', t: 'The team talks it through', d: 'Dana forwards it to the project channel. Design and engineering ask questions in a thread, not in four DMs.', note: 'Original email visible in the thread' },
        { p: 'slate', t: 'It gets scoped on a page', d: 'The decision is written up as a short spec with acceptance criteria. Review requested, approved by Tom.', note: 'Spec linked to the thread' },
        { p: 'trail', t: 'Work is planned and tracked', d: 'Three issues are created from the spec and land in Sprint 14. Time is logged as people work.', note: 'Issues link back to the spec' },
        { p: 'victa', t: 'The client sees progress live', d: 'The milestone is marked client-visible. The client watches it move and approves the final design in the portal.', note: 'Approval timestamp kept' },
        { p: 'ledge', t: 'The invoice drafts itself', d: 'Approved milestone plus logged hours produce a draft invoice. One review, one click to send. Replies file themselves.', note: 'Sent from Relay, payable in Victa' }
      ]
    },
    {
      id: 'kickoff', label: 'Kickoff call to shipped release', blurb: 'A product team turning a conversation into software.',
      steps: [
        { p: 'summit', t: 'Planning call runs from an agenda', d: 'The agenda is pulled from last week’s Slate notes. Live Trail issues are shared on screen as the team reprioritises.', note: 'Recording and transcript saved to the project' },
        { p: 'ai', t: 'Migoi drafts the follow-up', d: 'It proposes six tasks and a summary page. Nothing is created until Priya reviews the draft and accepts what’s right.', note: 'You approve; it doesn’t act alone' },
        { p: 'slate', t: 'Decisions are recorded', d: 'The summary lands as a page with decisions, open questions and owners, linked to the meeting.', note: 'Searchable across the suite' },
        { p: 'trail', t: 'Tasks go into the sprint', d: 'Accepted tasks appear in Sprint 15 with owners and estimates. Blocked items are flagged.', note: 'Capacity checked automatically' },
        { p: 'echo', t: 'The release channel stays current', d: 'Merge and QA updates post to the project channel. Questions are answered on the card, where the next person will look.', note: 'Threads follow the card' },
        { p: 'victa', t: 'Stakeholders follow along', d: 'A read-only portal shows the release milestone and notes for leadership and early customers.', note: 'No status meeting needed' }
      ]
    },
    {
      id: 'retainer', label: 'Month-end retainer billing', blurb: 'Finance closing the month without chasing anyone for hours.',
      steps: [
        { p: 'trail', t: 'Time has been logged all month', d: 'Team members log hours on the issues they work. Overage beyond the retainer is flagged as it happens.', note: 'No month-end timesheet scramble' },
        { p: 'ledge', t: 'Ledge drafts the invoices', d: 'On the 28th, a draft for each retainer client appears: base fee plus overage, with the work itemised.', note: 'Finance reviews before sending' },
        { p: 'relay', t: 'Invoices go out from billing@', d: 'Each is sent from the shared billing inbox with the right template. Replies are filed against the invoice.', note: 'Questions get an owner' },
        { p: 'victa', t: 'Clients pay from the portal', d: 'The invoice sits next to the month’s delivered work. Card or bank transfer, reconciled automatically.', note: 'Fewer “what is this for?” emails' },
        { p: 'echo', t: 'The team hears about it', d: 'A payment posts to the finance channel. Overdue ones surface in a Monday digest instead of someone’s memory.', note: 'Quiet by default' }
      ]
    }
  ];

  const AI_EXAMPLES = [
    {
      id: 'meeting', tab: 'Meetings', from: 'summit',
      prompt: 'Turn Tuesday’s roadmap call into tasks and a summary.',
      lead: 'Read the Summit transcript and the Slate roadmap page. Here’s what I’d create, nothing is saved until you accept.',
      lines: [
        { p: 'trail', t: '6 draft tasks in Sprint 15', s: 'Two have no owner yet' },
        { p: 'slate', t: 'Summary page: “Roadmap sync, 3 Dec”', s: 'Decisions, risks, open questions' },
        { p: 'echo', t: 'Post recap in #roadmap', s: 'Waiting for your OK' }
      ],
      sources: ['Summit · Roadmap sync (47 min)', 'Slate · Q1 roadmap'],
      foot: 'Flagged: “Migrate billing webhooks” was discussed but nobody agreed to own it.'
    },
    {
      id: 'email', tab: 'Email', from: 'relay',
      prompt: 'Draft a reply to Harbor & Pine using the latest project status.',
      lead: 'I’ve drafted a reply from the current Victa portal. It hasn’t been sent.',
      draft: 'Hi Marcus, quick update: homepage copy is approved and design is 70% through review. We’re waiting on your sign-off for the product photography (the request is in your portal). If it’s approved by Thursday, we’re still on track for the 21st.',
      sources: ['Victa · Harbor & Pine relaunch', 'Trail · Milestone 3'],
      foot: 'Tone matched to your previous replies in this thread.'
    },
    {
      id: 'invoices', tab: 'Invoices', from: 'ledge',
      prompt: 'Which overdue invoices still have open work in Trail?',
      lead: 'Three overdue invoices have unfinished work attached. Ordered by amount.',
      table: [
        ['INV-1042', 'Fernhill Studio', '$8,400.00', '19 days', '4 open'],
        ['INV-1037', 'Oakline Dental', '$3,150.00', '12 days', '2 open'],
        ['INV-1051', 'Brightwater Co.', '$1,980.00', '6 days', '1 open']
      ],
      sources: ['Ledge · Aging report', 'Trail · 3 projects'],
      foot: 'I can draft reminders from billing@. You choose which ones to send.'
    },
    {
      id: 'docs', tab: 'Docs', from: 'slate',
      prompt: 'What changed in the refund SOP since March, and who needs to re-read it?',
      lead: 'Two substantive changes since 4 March:',
      lines: [
        { p: 'slate', t: 'Refunds over $500 now need finance approval', s: 'Changed 12 Jun by Priya N.' },
        { p: 'slate', t: 'Digital goods: 14-day window, was 30', s: 'Changed 2 Sep by Tom A.' }
      ],
      sources: ['Slate · Refund SOP (v7 → v11)'],
      foot: '9 people in Support haven’t acknowledged v11. Want me to remind them in Echo?'
    },
    {
      id: 'tasks', tab: 'Tasks', from: 'trail',
      prompt: 'What’s at risk in Sprint 14?',
      lead: 'Two items look risky. Both are measured from real activity, not guesses.',
      lines: [
        { p: 'trail', t: 'TRL-231 Checkout redesign, no movement in 4 days', s: 'Blocked by TRL-219 (in review)' },
        { p: 'trail', t: 'Capacity: Sam is at 126% this sprint', s: 'Two days off added on the 11th' }
      ],
      sources: ['Trail · Sprint 14', 'Echo · #checkout thread'],
      foot: 'Suggested: move TRL-244 to Sprint 15. I haven’t changed anything.'
    }
  ];

  const TEAMS = [
    {
      id: 'eng', label: 'Product & Engineering',
      head: 'Specs, sprints and release chatter, connected.',
      text: 'Engineering teams use Merudha to keep the reasoning next to the work: the spec, the ticket, the thread where it was argued out, and the meeting where it was decided.',
      tools: [
        ['trail', 'Sprints, bug queues and release tracking'],
        ['slate', 'RFCs, specs and runbooks with live issue status'],
        ['echo', 'A channel per project, threads on every card'],
        ['summit', 'Planning and retros with action items captured'],
        ['relay', 'support@ routes bugs straight into the backlog']
      ],
      week: ['Monday: plan the sprint with capacity already counted', 'Midweek: specs change, linked issues are flagged', 'Friday: retro notes become next sprint’s first draft']
    },
    {
      id: 'agency', label: 'Agencies & Client Services',
      head: 'One thread of truth from enquiry to invoice.',
      text: 'Agencies live between clients and delivery. Merudha lets clients see real progress while the team stays focused, then turns the work done into the invoice.',
      tools: [
        ['victa', 'Branded client portals with live milestones and approvals'],
        ['trail', 'Delivery boards and time tracking per project'],
        ['relay', 'Shared inboxes for hello@ and per-client addresses'],
        ['ledge', 'Retainers, milestones and aging by client'],
        ['echo', 'Client-facing channels with guest access']
      ],
      week: ['Monday: clients open the portal instead of asking for an update', 'Midweek: approvals arrive with a timestamp', 'Month end: invoices draft themselves from logged time']
    },
    {
      id: 'ops', label: 'Operations & Finance',
      head: 'Procedures, payments and requests in one place.',
      text: 'Ops teams keep the business running on procedures and money. Merudha puts SOPs next to the requests they govern, and invoices next to the work they pay for.',
      tools: [
        ['ledge', 'Invoicing, recurring billing, expenses and aging'],
        ['slate', 'SOPs with owners, review dates and acknowledgements'],
        ['relay', 'billing@ and procurement@ with assignment and SLAs'],
        ['trail', 'Internal requests as a board with clear owners'],
        ['summit', 'Monthly close and vendor calls with notes saved']
      ],
      week: ['Monday: overdue digest shows who to chase first', 'Midweek: an SOP review lands before it’s stale', 'Month end: one subscription invoice for the whole suite']
    },
    {
      id: 'lead', label: 'Leadership',
      head: 'See the whole business without asking for a report.',
      text: 'Leaders need the picture, not the plumbing. Merudha rolls up delivery, cash and communication so a question gets an answer, not a meeting.',
      tools: [
        ['trail', 'Portfolio view of delivery across teams'],
        ['ledge', 'Cash position, outstanding invoices and forecasts'],
        ['slate', 'Strategy, OKRs and decisions, searchable by anyone allowed'],
        ['summit', 'All-hands with recordings and written summaries'],
        ['ai', 'Ask across everything you can access, with sources']
      ],
      week: ['Monday: a one-page view of what moved and what stalled', 'Midweek: ask “which projects are at risk?” and get sources', 'Friday: the all-hands summary is already written']
    }
  ];

  const QUOTES = [
    { q: 'We used to write the Friday status email by copying from three places. Now clients open the portal and we just… don’t. That’s eight hours a month back.', n: 'Anika Rao', r: 'Operations lead, Fernhill Studio', p: 'victa' },
    { q: 'The first time I saw an invoice draft itself from logged hours I assumed it was wrong. It was right. It’s been right every month since.', n: 'Tom Adeyemi', r: 'Finance manager, Oakline Group', p: 'ledge' },
    { q: 'Linking specs to live tickets sounds minor. It changed how we write specs: they stay alive, because they’re visibly attached to the work.', n: 'Lucía Fernández', r: 'Head of product, Brightwater', p: 'slate' }
  ];

  const PRICING = {
    tiers: [
      { id: 'free', name: 'Starter', m: 0, a: 0, unit: 'for up to 5 people', blurb: 'Try the whole suite with a small team.', feats: ['All 7 products, with generous limits', '5 GB storage per workspace', '1 client portal in Victa', 'Migoi: 30 requests a month', 'Community support'], cta: 'Start free' },
      { id: 'team', name: 'Team', m: 14, a: 12, unit: 'per person / month', blurb: 'For teams running real projects every day.', feats: ['Everything in Starter, without limits', '100 GB storage per person', 'Unlimited client portals and guests', 'Custom domain for Relay & Victa', 'Migoi included, fair-use', 'Email support, next business day'], cta: 'Start 14-day trial', featured: true },
      { id: 'biz', name: 'Business', m: 26, a: 22, unit: 'per person / month', blurb: 'For companies that need control and reporting.', feats: ['Everything in Team', 'Single sign-on and SCIM provisioning', 'Audit log and data retention rules', 'Advanced permissions & approvals', 'Portfolio reporting across projects', 'Priority support with a named contact'], cta: 'Talk to us' },
      { id: 'ent', name: 'Enterprise', custom: true, unit: 'annual agreement', blurb: 'For larger organisations with specific requirements.', feats: ['Everything in Business', 'Regional data hosting', 'Custom contracts and security review', 'Dedicated onboarding and migration help', 'Uptime commitment in writing'], cta: 'Contact sales' }
    ],
    single: { trail: [5, 4], slate: [5, 4], victa: [8, 7], echo: [4, 3], summit: [6, 5], relay: [6, 5], ledge: [9, 8] }
  };

  window.MERUDHA = { ICONS, FAMILIES, PRODUCTS, ORDER, WORKFLOWS, AI_EXAMPLES, TEAMS, QUOTES, PRICING };
})();
