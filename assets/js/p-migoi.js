/* Migoi page */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* hero: gentle float, transforms only */
  if (!reduce && typeof gsap !== "undefined" && $("[data-yeti]")) gsap.to("[data-yeti]", { y: -10, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });

  /* autonomy levels */
  const ctl = $("[data-ctl]");
  if (ctl) {
    const L = [
      { t: "Suggest", d: "Migoi points out what could happen next. Nothing is written or sent until you ask.", a: ["No", "No", "No"], x: "“There were 3 decisions in this call. Want me to draft tasks?”", b: ["Not now", "Yes, draft them"] },
      { t: "Draft", d: "Migoi writes the notes, tasks and updates for you. They wait as drafts until a person sends them.", a: ["Yes", "No", "No"], x: "“6 tasks drafted from the Halden call. Review before they go on the board.”", b: ["Edit", "Add to Trail"] },
      { t: "Act after approval", d: "Migoi prepares the action and asks once. One click and it updates the board or sends the message.", a: ["Yes", "After approval", "After approval"], x: "“Ready to send the recap to Sana and create 6 tasks. Go ahead?”", b: ["Change", "Approve"] },
      { t: "Automate", d: "For routine actions you pick, Migoi acts straight away and logs what it did. Client messages still need a person.", a: ["Yes", "Yes", "Needs a person"], x: "“Call notes saved to Slate and 6 tasks added to Trail. Recap waiting for you.”", b: ["Undo", "Open log"] },
    ];
    const bs = $$("[data-l]", ctl);
    const cls = v => (v === "Yes" ? "y" : v === "No" ? "" : "m");
    const set = i => {
      const l = L[i];
      ctl.style.setProperty("--l", i);
      bs.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
      $("[data-lt]", ctl).textContent = l.t; $("[data-ld]", ctl).textContent = l.d; $("[data-lx]", ctl).textContent = l.x;
      ["[data-a1]", "[data-a2]", "[data-a3]"].forEach((s, k) => { const e = $(s, ctl); e.textContent = l.a[k]; e.className = cls(l.a[k]); });
      $("[data-lb]", ctl).innerHTML = `<i>${l.b[0]}</i><i class="y">${l.b[1]}</i>`;
    };
    bs.forEach((b, i) => b.addEventListener("click", () => set(i)));
  }

  /* prompts */
  const ask = $("[data-ask]");
  if (ask) {
    const A = [
      ["Two things. The homepage copy is still with Sana for approval (sent Monday), and the style guide page is 3 days behind. Want me to remind Sana and ask Arjun for a new date?", [["t-vista", "Vista approval"], ["t-trail", "Trail task"]]],
      ["This week for Northwind: 9 tasks done, logo lockups approved, and the style guide is 70% complete. Two items are waiting on their team. I've drafted the update in Slate.", [["t-trail", "Northwind board"], ["t-slate", "Draft update"]]],
      ["Kavya and Ravi have the most room from next Monday, about 12 hours each per week. Arjun is fully booked until the Halden launch.", [["t-trail", "Workload view"]]],
      ["On Thursday's call you promised Oaktree a revised timeline by Friday and a second workshop date. The timeline isn't on the board yet. Shall I add it?", [["t-summit", "Oaktree call notes"], ["t-trail", "Oaktree board"]]],
    ];
    const bs = $$("[data-q]", ask), q = $("[data-aq]", ask), a = $("[data-aa]", ask), s = $("[data-as]", ask), box = $(".m-ans", ask);
    bs.forEach(b => b.addEventListener("click", () => {
      const i = +b.dataset.q;
      bs.forEach(x => x.classList.toggle("on", x === b));
      q.textContent = b.textContent;
      box.classList.add("typing");
      setTimeout(() => {
        a.textContent = A[i][0];
        s.innerHTML = A[i][1].map(([c, t]) => `<i class="${c}">${t}</i>`).join("");
        box.classList.remove("typing");
      }, reduce ? 0 : 450);
    }));
  }
})();
