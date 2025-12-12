/*
  Financial Health Personality Quiz (single-page)

  Replace these links with YOUR real resources.
*/
const FUNNEL_LINKS = {
  hysa: "https://YOUR-HYSA-LINK",
  budgetCalculator: "https://YOUR-BUDGET-CALCULATOR",
};

const STORAGE_KEY = "fh_quiz_state_v1";

const QUESTIONS = [
  {
    id: "hysa",
    title: "Do you have a high-yield savings account (HYSA)?",
    subtitle: "This is one of the fastest wins for many people.",
    options: [
      {
        id: "yes",
        label: "Yes",
        hint: "Nice — you’re earning more interest than a typical bank savings account.",
        score: { overall: 2, savings: 2, planning: 1 },
      },
      {
        id: "no",
        label: "No",
        hint: "That’s okay — it’s a quick upgrade if you’re keeping cash in savings.",
        score: { overall: 0, savings: 0, planning: 0 },
      },
      {
        id: "what",
        label: "What is that??",
        hint: "No worries — I’ll show you how to check your bank and what to do next.",
        score: { overall: 0, savings: 0, planning: 0 },
        flags: { needsBankCheck: true },
      },
    ],
  },
  {
    id: "emergency",
    title: "If you lost your income tomorrow, how long could you cover essentials?",
    subtitle: "Think: housing, food, bills, minimum debt payments.",
    options: [
      { id: "0_1", label: "0–1 month", hint: "You’re not alone — this is the #1 stability lever.", score: { overall: 0, savings: 0 } },
      { id: "1_3", label: "1–3 months", hint: "A strong start — you’re building real cushion.", score: { overall: 1, savings: 1 } },
      { id: "3_6", label: "3–6 months", hint: "Great — this is a classic financial stability zone.", score: { overall: 2, savings: 2 } },
      { id: "6_plus", label: "6+ months", hint: "Excellent — you’ve built resilience.", score: { overall: 2, savings: 2, planning: 1 } },
    ],
  },
  {
    id: "budget",
    title: "Which best describes how you manage your spending?",
    subtitle: "No judgment — just accuracy.",
    options: [
      { id: "track", label: "I use a budget (or plan) every month", hint: "Consistency is a superpower.", score: { overall: 2, planning: 2 } },
      { id: "rough", label: "I have a rough plan in my head", hint: "Common — a little structure can unlock big wins.", score: { overall: 1, planning: 1 } },
      { id: "wing", label: "I mostly wing it", hint: "That can work short-term, but it’s hard to optimize.", score: { overall: 0, planning: 0 } },
      { id: "avoid", label: "I avoid looking", hint: "You’re not alone — we can make this simple and painless.", score: { overall: 0, planning: 0 } },
    ],
  },
  {
    id: "cards",
    title: "What happens with your credit card balance most months?",
    subtitle: "This is about interest + cash flow.",
    options: [
      { id: "pif", label: "Paid in full", hint: "Perfect — you’re using credit as a tool.", score: { overall: 2, debt: 2 } },
      { id: "sometimes", label: "Sometimes I carry a balance", hint: "A few tweaks can prevent interest from snowballing.", score: { overall: 1, debt: 1 } },
      { id: "minimum", label: "I often pay the minimum", hint: "You deserve a plan that stops interest from draining you.", score: { overall: 0, debt: 0 } },
      { id: "nocards", label: "I don’t use credit cards", hint: "Totally fine — we’ll focus on the rest.", score: { overall: 1, debt: 1 } },
    ],
  },
  {
    id: "debt_stress",
    title: "How does your debt feel right now?",
    subtitle: "Debt is math + emotions. Both matter.",
    options: [
      { id: "low", label: "Manageable / not stressful", hint: "Good — you have room to build momentum.", score: { overall: 2, debt: 2 } },
      { id: "medium", label: "Somewhat stressful", hint: "You can reduce stress quickly with a clear payoff strategy.", score: { overall: 1, debt: 1 } },
      { id: "high", label: "Very stressful", hint: "Let’s focus on stability first, then speed.", score: { overall: 0, debt: 0 } },
      { id: "unsure", label: "Not sure", hint: "Totally okay — clarity is step one.", score: { overall: 0, debt: 0 } },
    ],
  },
  {
    id: "retirement",
    title: "Are you investing for retirement?",
    subtitle: "Even small contributions compound.",
    options: [
      { id: "monthly", label: "Yes — monthly contributions", hint: "Excellent — you’re playing the long game.", score: { overall: 2, investing: 2 } },
      { id: "sometimes", label: "Sometimes / not consistent", hint: "A little automation can make this effortless.", score: { overall: 1, investing: 1 } },
      { id: "no", label: "No", hint: "That’s okay — we’ll prioritize the next best step.", score: { overall: 0, investing: 0 } },
      { id: "confused", label: "I’m not sure what to choose", hint: "You’re not alone — we can simplify this.", score: { overall: 0, investing: 0 } },
    ],
  },
  {
    id: "automation",
    title: "How automated is your money?",
    subtitle: "Automation reduces decision fatigue.",
    options: [
      { id: "fully", label: "Bills + saving/investing are automated", hint: "That’s the system most high-performers use.", score: { overall: 2, planning: 2 } },
      { id: "some", label: "Some things are automated", hint: "Great — you’re part way there.", score: { overall: 1, planning: 1 } },
      { id: "none", label: "Not really", hint: "Simple automations can change everything.", score: { overall: 0, planning: 0 } },
    ],
  },
  {
    id: "goals",
    title: "How often do you check in on your financial goals?",
    subtitle: "A quick check-in keeps you on track.",
    options: [
      { id: "monthly", label: "Monthly", hint: "That feedback loop is powerful.", score: { overall: 2, planning: 2 } },
      { id: "quarterly", label: "Quarterly", hint: "Great cadence for most people.", score: { overall: 1, planning: 1 } },
      { id: "rarely", label: "Rarely", hint: "A light monthly check-in helps a lot.", score: { overall: 0, planning: 0 } },
      { id: "never", label: "Never", hint: "Totally okay — we’ll start simple.", score: { overall: 0, planning: 0 } },
    ],
  },
  {
    id: "protection",
    title: "Do you feel protected against ‘life happens’ moments?",
    subtitle: "Think: basic insurance + a plan for surprises.",
    options: [
      { id: "yes", label: "Yes — I’m covered", hint: "Nice — protection keeps progress from getting derailed.", score: { overall: 2, protection: 2 } },
      { id: "some", label: "Somewhat", hint: "A few adjustments can reduce risk a lot.", score: { overall: 1, protection: 1 } },
      { id: "no", label: "Not really", hint: "Let’s get you stable and protected.", score: { overall: 0, protection: 0 } },
      { id: "unsure", label: "I’m not sure", hint: "Clarity here is a big stress reducer.", score: { overall: 0, protection: 0 } },
    ],
  },
];

const BANKS = [
  { name: "Ally Bank", verdict: "hysa", note: "Often offers competitive high-yield savings rates." },
  { name: "Marcus by Goldman Sachs", verdict: "hysa", note: "Known for high-yield savings products." },
  { name: "Capital One 360", verdict: "maybe", note: "Some savings products are higher-yield, but not all." },
  { name: "SoFi", verdict: "hysa", note: "Often offers high-yield savings (sometimes with requirements)." },
  { name: "Discover", verdict: "hysa", note: "Often offers competitive online savings rates." },
  { name: "American Express", verdict: "hysa", note: "Often offers a high-yield savings product." },
  { name: "Chase", verdict: "not_hysa", note: "Traditional savings rates are often low." },
  { name: "Bank of America", verdict: "not_hysa", note: "Traditional savings rates are often low." },
  { name: "Wells Fargo", verdict: "not_hysa", note: "Traditional savings rates are often low." },
  { name: "Citi", verdict: "maybe", note: "Some savings products can be higher-yield depending on region/product." },
  { name: "PNC", verdict: "maybe", note: "Some products can be higher-yield (varies)." },
  { name: "TD Bank", verdict: "not_hysa", note: "Traditional savings rates are often low." },
  { name: "US Bank", verdict: "not_hysa", note: "Traditional savings rates are often low." },
  { name: "Navy Federal", verdict: "maybe", note: "Rates can vary by product." },
  { name: "Credit Union (local)", verdict: "maybe", note: "Rates vary widely; worth checking APY." },
  { name: "Other / Not listed", verdict: "maybe", note: "We can still check with one simple rule." },
];

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function safeJsonParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function $(sel) {
  return document.querySelector(sel);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else if (k === "value") node.value = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (v === false || v === null || v === undefined) {
      // skip
    } else node.setAttribute(k, String(v));
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function getQuestionById(id) {
  return QUESTIONS.find((q) => q.id === id);
}

function getOption(questionId, optionId) {
  const q = getQuestionById(questionId);
  return q?.options?.find((o) => o.id === optionId) || null;
}

function computeScores(answers) {
  const totals = { overall: 0, savings: 0, planning: 0, debt: 0, investing: 0, protection: 0 };
  for (const q of QUESTIONS) {
    const picked = answers[q.id];
    if (!picked) continue;
    const opt = getOption(q.id, picked);
    if (!opt?.score) continue;
    for (const [k, v] of Object.entries(opt.score)) totals[k] = (totals[k] || 0) + v;
  }
  return totals;
}

function personalityFromOverall(overall) {
  // Max is ~18 with the current questions.
  if (overall <= 7) {
    return {
      key: "fresh_start",
      name: "The Fresh Start",
      tagline: "You’re building clarity and stability — and that’s powerful.",
      summary:
        "Your biggest advantage right now is choosing simple, high-impact moves. We’ll focus on reducing money stress, creating a clear plan, and getting quick wins that build momentum.",
    };
  }
  if (overall <= 12) {
    return {
      key: "builder",
      name: "The Builder",
      tagline: "You’re doing a lot right — now it’s time to systematize.",
      summary:
        "You’ve got solid instincts. The fastest path forward is turning good intentions into repeatable systems: a simple budget, automation, and a plan for cash reserves.",
    };
  }
  if (overall <= 16) {
    return {
      key: "balancer",
      name: "The Balancer",
      tagline: "Strong foundation — your next wins come from optimization.",
      summary:
        "You’ve built a healthy base. Now we tighten the screws: better cash yield, smarter automation, and a clear priority order so your money consistently goes where you want.",
    };
  }
  return {
    key: "optimizer",
    name: "The Optimizer",
    tagline: "You’re operating like a pro — keep compounding.",
    summary:
      "You’ve got strong habits across saving, planning, and long-term thinking. Your best move is staying consistent, refining the system, and making sure your cash is earning while you sleep.",
  };
}

function topAreas(totals) {
  const entries = Object.entries(totals).filter(([k]) => k !== "overall");
  entries.sort((a, b) => b[1] - a[1]);
  const [best] = entries;
  const [worst] = [...entries].reverse();
  return {
    best: best?.[0] || "planning",
    worst: worst?.[0] || "savings",
  };
}

function areaLabel(area) {
  return {
    savings: "Cash & Savings",
    planning: "Budgeting & Systems",
    debt: "Debt & Cash Flow",
    investing: "Investing",
    protection: "Protection",
  }[area] || "Money habits";
}

function getSteps(state) {
  const steps = [{ key: "intro", type: "intro" }];

  for (const q of QUESTIONS) {
    steps.push({ key: `q:${q.id}`, type: "question", qid: q.id });

    // Insert bank checker only if they said “What is that??” on the HYSA question.
    if (q.id === "hysa" && state.answers.hysa === "what") {
      steps.push({ key: "bank_check", type: "bank_check" });
    }
  }

  steps.push({ key: "results", type: "results" });
  return steps;
}

function initialState() {
  return {
    currentKey: "intro",
    answers: {},
    bank: {
      name: "",
      apy: "",
    },
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const parsed = raw ? safeJsonParse(raw) : null;
  if (!parsed || typeof parsed !== "object") return initialState();

  const s = initialState();
  if (typeof parsed.currentKey === "string") s.currentKey = parsed.currentKey;
  if (parsed.answers && typeof parsed.answers === "object") s.answers = { ...parsed.answers };
  if (parsed.bank && typeof parsed.bank === "object") {
    s.bank = {
      name: typeof parsed.bank.name === "string" ? parsed.bank.name : "",
      apy: typeof parsed.bank.apy === "string" ? parsed.bank.apy : "",
    };
  }

  // Guard: if the saved key no longer exists (branching changed), reset.
  const steps = getSteps(s);
  if (!steps.some((st) => st.key === s.currentKey)) s.currentKey = "intro";

  return s;
}

function saveState(state) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      currentKey: state.currentKey,
      answers: state.answers,
      bank: state.bank,
    })
  );
}

function setProgressUI(state) {
  const steps = getSteps(state);
  const idx = steps.findIndex((st) => st.key === state.currentKey);
  const current = idx === -1 ? 0 : idx;
  const max = Math.max(1, steps.length - 1);
  const pct = clamp(Math.round((current / max) * 100), 0, 100);

  const fill = $(".progress__fill");
  const bar = $(".progress");
  if (fill) fill.style.width = `${pct}%`;
  if (bar) bar.setAttribute("aria-valuenow", String(pct));

  const pill = $("#stepPill");
  const step = steps[current];
  if (!pill || !step) return;

  if (step.type === "intro") pill.textContent = "Start";
  else if (step.type === "question") {
    const qIndex = QUESTIONS.findIndex((q) => `q:${q.id}` === step.key);
    pill.textContent = `Question ${qIndex + 1} of ${QUESTIONS.length}`;
  } else if (step.type === "bank_check") pill.textContent = "Quick check";
  else if (step.type === "results") pill.textContent = "Results";
  else pill.textContent = `Step ${current + 1}`;
}

function renderIntro(state) {
  return el("div", {}, [
    el("h1", { class: "h1", text: "What’s your Financial Health Personality?" }),
    el(
      "p",
      {
        class: "p",
        text: "Answer 9 quick questions to get a tailored result + your next best steps (including a high-yield savings recommendation and a budget calculator).",
      },
      []
    ),
    el("div", { class: "callout" }, [
      el("div", { class: "callout__title", text: "How it works" }),
      el("p", { class: "callout__body", text: "Pick the option that feels most true today. Your result will focus on the next highest-impact move for you." }),
      el("div", { class: "kpi" }, [
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Time" }),
          el("div", { class: "kpi__value", text: "2–4 min" }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Questions" }),
          el("div", { class: "kpi__value", text: String(QUESTIONS.length) }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Style" }),
          el("div", { class: "kpi__value", text: "Multiple choice" }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Output" }),
          el("div", { class: "kpi__value", text: "Personalized" }),
        ]),
      ]),
    ]),
  ]);
}

function renderQuestion(state, qid) {
  const q = getQuestionById(qid);
  const picked = state.answers[qid] || null;

  return el("div", {}, [
    el("h1", { class: "h1", text: q.title }),
    el("p", { class: "p", text: q.subtitle }),
    el(
      "div",
      { class: "grid", role: "group", "aria-label": q.title },
      q.options.map((opt) => {
        const pressed = picked === opt.id;
        return el(
          "button",
          {
            class: "option",
            type: "button",
            "aria-pressed": pressed ? "true" : "false",
            onclick: () => {
              state.answers[qid] = opt.id;

              // If they changed HYSA away from "what", clear bank info so flow stays clean.
              if (qid === "hysa" && opt.id !== "what") {
                state.bank = { name: "", apy: "" };
                // If the current screen was the bank check and it disappears, move forward to next question.
                const stepsNow = getSteps(state);
                if (!stepsNow.some((st) => st.key === state.currentKey)) {
                  state.currentKey = `q:emergency`;
                }
              }

              saveState(state);
              render(state);
            },
          },
          [
            el("div", { class: "option__dot", "aria-hidden": "true" }),
            el("div", {}, [
              el("div", { class: "option__label", text: opt.label }),
              el("div", { class: "option__hint", text: opt.hint }),
            ]),
          ]
        );
      })
    ),
  ]);
}

function bankVerdictMeta(verdict) {
  if (verdict === "hysa") return { cls: "badge badge--good", label: "Likely a HYSA", text: "Good news — your bank often offers high-yield savings products." };
  if (verdict === "not_hysa") return { cls: "badge badge--bad", label: "Likely NOT a HYSA", text: "Many traditional savings accounts pay very low interest." };
  return { cls: "badge badge--warn", label: "It depends", text: "Some products are high-yield, some aren’t — we can confirm with APY." };
}

function parseApy(apyStr) {
  // Accept "4.25", "4.25%", "0.5".
  const s = String(apyStr || "").trim().replace("%", "");
  if (!s) return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return n;
}

function renderBankCheck(state) {
  const selected = state.bank.name;
  const bank = BANKS.find((b) => b.name === selected) || null;
  const verdict = bank?.verdict || null;
  const apyNum = parseApy(state.bank.apy);

  // Simple rule-of-thumb overlay:
  // If APY < 1.0%: likely not HYSA; if >= 3%: likely HYSA.
  let apyBasedVerdict = null;
  if (apyNum !== null) {
    if (apyNum < 1) apyBasedVerdict = "not_hysa";
    else if (apyNum >= 3) apyBasedVerdict = "hysa";
    else apyBasedVerdict = "maybe";
  }

  const effectiveVerdict = apyBasedVerdict || verdict || "maybe";
  const meta = bankVerdictMeta(effectiveVerdict);

  return el("div", {}, [
    el("h1", { class: "h1", text: "Quick HYSA check" }),
    el(
      "p",
      {
        class: "p",
        text: "A high-yield savings account (HYSA) is a savings account that pays a much higher interest rate than typical banks. Pick your bank to get a quick read.",
      },
      []
    ),

    el("div", { class: "callout" }, [
      el("div", { class: "callout__title", text: "Choose your bank" }),
      el("div", { class: "formRow" }, [
        el("div", {}, [
          el("label", { class: "label", for: "bankSelect", text: "Bank" }),
          el(
            "select",
            {
              id: "bankSelect",
              class: "select",
              onchange: (e) => {
                state.bank.name = e.target.value;
                saveState(state);
                render(state);
              },
            },
            [
              el("option", { value: "", text: "Select one…" }),
              ...BANKS.map((b) => el("option", { value: b.name, text: b.name })),
            ]
          ),
          el("div", { class: "help", text: "This is a helpful shortcut — exact rates depend on the specific product." }),
        ]),
        el("div", {}, [
          el("label", { class: "label", for: "apyInput", text: "Optional: your savings APY (%)" }),
          el("input", {
            id: "apyInput",
            class: "input",
            inputmode: "decimal",
            placeholder: "Example: 4.25",
            value: state.bank.apy,
            oninput: (e) => {
              state.bank.apy = e.target.value;
              saveState(state);
              render(state);
            },
          }),
          el("div", { class: "help", text: "Rule of thumb: under 1% is usually not high-yield." }),
        ]),
      ]),

      selected
        ? el("div", {}, [
            el("div", { class: meta.cls, text: meta.label }),
            el("p", { class: "p", text: bank?.note || meta.text }),
            el(
              "div",
              { class: "help" },
              "If your APY is low, switching your emergency fund to a HYSA can be an easy win (without changing your budget)."
            ),
          ])
        : el("div", { class: "help", text: "Pick a bank to see your result." }),
    ]),

    el("div", { class: "callout" }, [
      el("div", { class: "callout__title", text: "Want a simple next step?" }),
      el(
        "p",
        {
          class: "callout__body",
          text: "If you don’t have a HYSA (or your APY is low), opening one can help your cash earn more—often with no extra effort.",
        },
        []
      ),
      el("div", { class: "callout__actions" }, [
        el("a", { class: "a a--primary", href: FUNNEL_LINKS.hysa, target: "_blank", rel: "noreferrer", text: "Open a HYSA using my link" }),
      ]),
    ]),
  ]);
}

function renderResults(state) {
  const totals = computeScores(state.answers);
  const personality = personalityFromOverall(totals.overall);
  const areas = topAreas(totals);

  const hasHYSA = state.answers.hysa === "yes";
  const needsHYSA = state.answers.hysa === "no" || state.answers.hysa === "what";

  const nextSteps = [];
  if (needsHYSA) nextSteps.push("Move your emergency fund (or savings buffer) into a HYSA so your cash earns more.");
  if ((state.answers.emergency || "") === "0_1") nextSteps.push("Start with a 1-month emergency fund target, then build to 3 months.");
  if ((state.answers.budget || "") === "wing" || (state.answers.budget || "") === "avoid") nextSteps.push("Use a simple budget once this week to see where your money is actually going.");
  if ((state.answers.cards || "") === "minimum") nextSteps.push("Pick one payoff strategy (avalanche or snowball) and make it automatic.");
  if ((state.answers.retirement || "") === "no" || (state.answers.retirement || "") === "confused") nextSteps.push("If you have access, set a small automatic retirement contribution to start compounding.");
  if (nextSteps.length === 0) nextSteps.push("Keep your system simple: automate, review monthly, and let consistency do the work.");

  const strongest = areaLabel(areas.best);
  const biggestLever = areaLabel(areas.worst);

  return el("div", {}, [
    el("h1", { class: "h1", text: `Your result: ${personality.name}` }),
    el("p", { class: "p", text: personality.tagline }),
    el("div", { class: "callout" }, [
      el("div", { class: "callout__title", text: "What this means" }),
      el("p", { class: "callout__body", text: personality.summary }),
      el("div", { class: "kpi" }, [
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Overall score" }),
          el("div", { class: "kpi__value", text: `${totals.overall} / 18` }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Strongest area" }),
          el("div", { class: "kpi__value", text: strongest }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "Biggest lever" }),
          el("div", { class: "kpi__value", text: biggestLever }),
        ]),
        el("div", { class: "kpi__item" }, [
          el("div", { class: "kpi__label", text: "HYSA status" }),
          el("div", { class: "kpi__value", text: hasHYSA ? "Have one" : "Opportunity" }),
        ]),
      ]),
    ]),

    el("div", { class: "callout" }, [
      el("div", { class: "callout__title", text: "Your next best steps (this week)" }),
      el(
        "ul",
        { class: "p" },
        nextSteps.slice(0, 4).map((t) => el("li", { text: t }))
      ),
    ]),

    el("div", { class: "cards" }, [
      el("div", { class: "callout" }, [
        el("div", { class: "callout__title", text: "High-Yield Savings (HYSA)" }),
        el(
          "p",
          {
            class: "callout__body",
            text:
              needsHYSA
                ? "This is usually the quickest upgrade: your cash can earn more without changing your spending."
                : "Already have one? Great — make sure your rate is still competitive and your emergency fund is parked there.",
          },
          []
        ),
        el("div", { class: "callout__actions" }, [
          el("a", { class: "a a--primary", href: FUNNEL_LINKS.hysa, target: "_blank", rel: "noreferrer", text: "Open/upgrade via my HYSA link" }),
        ]),
      ]),

      el("div", { class: "callout" }, [
        el("div", { class: "callout__title", text: "Budget Calculator" }),
        el(
          "p",
          {
            class: "callout__body",
            text: "Want a clear plan in 10 minutes? Use the calculator to map income → bills → goals → spending, then automate it.",
          },
          []
        ),
        el("div", { class: "callout__actions" }, [
          el("a", { class: "a", href: FUNNEL_LINKS.budgetCalculator, target: "_blank", rel: "noreferrer", text: "Open the budget calculator" }),
        ]),
      ]),
    ]),

    el("p", { class: "fineprint", text: "Tip: Bookmark this page or screenshot your result so you can revisit your action steps." }),
  ]);
}

function setFooterControls(state) {
  const steps = getSteps(state);
  const idx = steps.findIndex((st) => st.key === state.currentKey);
  const step = steps[idx] || steps[0];

  const backBtn = $("#backBtn");
  const nextBtn = $("#nextBtn");

  const isFirst = idx <= 0;
  const isLast = step.type === "results";

  backBtn.disabled = isFirst;

  // Next button labels + disabled logic
  if (step.type === "intro") {
    nextBtn.textContent = "Start";
    nextBtn.disabled = false;
  } else if (step.type === "question") {
    const qid = step.qid;
    nextBtn.textContent = "Continue";
    nextBtn.disabled = !state.answers[qid];
  } else if (step.type === "bank_check") {
    nextBtn.textContent = "Continue";
    nextBtn.disabled = !state.bank.name;
  } else if (step.type === "results") {
    nextBtn.textContent = "Restart";
    nextBtn.disabled = false;
  } else {
    nextBtn.textContent = "Continue";
    nextBtn.disabled = false;
  }

  backBtn.onclick = () => {
    const stepsNow = getSteps(state);
    const i = stepsNow.findIndex((st) => st.key === state.currentKey);
    if (i <= 0) return;
    state.currentKey = stepsNow[i - 1].key;
    saveState(state);
    render(state);
  };

  nextBtn.onclick = () => {
    const stepsNow = getSteps(state);
    const i = stepsNow.findIndex((st) => st.key === state.currentKey);

    if (step.type === "results") {
      const s = initialState();
      Object.assign(state, s);
      saveState(state);
      render(state);
      return;
    }

    if (i === -1) {
      state.currentKey = "intro";
      saveState(state);
      render(state);
      return;
    }

    if (i >= stepsNow.length - 1) return;
    state.currentKey = stepsNow[i + 1].key;
    saveState(state);
    render(state);
  };
}

function render(state) {
  const view = $("#view");
  if (!view) return;

  // If all questions are answered, auto-advance to results when appropriate.
  const allAnswered = QUESTIONS.every((q) => Boolean(state.answers[q.id]));
  const steps = getSteps(state);
  if (allAnswered && state.currentKey.startsWith("q:") === false && state.currentKey !== "results") {
    // no-op
  }

  // Guard if branching removed current step.
  if (!steps.some((st) => st.key === state.currentKey)) state.currentKey = "intro";

  const step = steps.find((st) => st.key === state.currentKey) || steps[0];

  view.replaceChildren();

  if (step.type === "intro") view.appendChild(renderIntro(state));
  else if (step.type === "question") view.appendChild(renderQuestion(state, step.qid));
  else if (step.type === "bank_check") view.appendChild(renderBankCheck(state));
  else if (step.type === "results") view.appendChild(renderResults(state));
  else view.appendChild(el("div", { class: "p", text: "Unknown step." }));

  setProgressUI(state);
  setFooterControls(state);

  const restartBtn = $("#restartBtn");
  if (restartBtn) {
    restartBtn.onclick = () => {
      const s = initialState();
      Object.assign(state, s);
      saveState(state);
      render(state);
    };
  }

  // If we’re on the last question and it’s answered, keep “Continue” behavior; results will be the next step.
  // If we’re on results but questions aren’t complete (edge case), send them back.
  if (step.type === "results" && !QUESTIONS.every((q) => state.answers[q.id])) {
    state.currentKey = `q:${QUESTIONS.find((q) => !state.answers[q.id])?.id || "hysa"}`;
    saveState(state);
    render(state);
    return;
  }
}

(function boot() {
  const state = loadState();
  render(state);
})();
