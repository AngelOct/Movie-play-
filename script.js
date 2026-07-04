const STORAGE_KEY = "bbp_mobile_test_20_people_v1";
const LONG_PRESS_MS = 420;

const lockedOrder = [
  "reliablePattern",
  "breakIt",
  "topic",
  "argument",
  "formatBlend",
  "productDelivery",
  "ifExists",
  "oddPattern",
  "episodeFocus",
  "summary"
];

const baseChipBank = {
  reliableThing: {
    categories: [
      {
        id: "people",
        label: "People / Groups",
        chips: ["aunties", "students", "customers", "friends", "parents", "teachers", "situationships", "influencers", "church people", "sneaky links"]
      },
      {
        id: "situations",
        label: "Situations",
        chips: ["family dinner", "getting lashes done", "skipping class", "a breakup", "getting exposed", "being late", "school announcements", "a job interview", "a date", "church service"]
      },
      {
        id: "objects",
        label: "Objects / Things",
        chips: ["remote", "phone", "wig", "lashes", "receipt", "prom ticket", "school app", "deodorant", "mic", "door"]
      }
    ]
  },
  expectations: {
    remote: ["controls the TV", "changes the channel", "only works when someone points it at a screen"],
    phone: ["lets people communicate", "keeps messages private", "shows what the owner chooses to show"],
    wig: ["stays on your head", "protects the style", "helps the look stay together"],
    lashes: ["make you look better", "stay on your face", "do not affect how you walk"],
    aunties: ["notice disrespect", "ask personal questions", "keep the family image together"],
    students: ["try not to get caught", "follow school rules when adults are watching", "hide proof before trouble starts"],
    customers: ["expect service", "want fast help", "think paying means control"],
    "family dinner": ["means everyone eats together", "turns into questions about your life", "has rules nobody writes down"],
    "getting lashes done": ["makes you look better", "takes too long but feels worth it", "is supposed to fix the face, not create a crisis"],
    "skipping class": ["gets you called to the office", "gets hidden before parents find out", "usually needs an excuse"],
    default: ["does its normal job", "creates the expected result", "keeps the situation normal", "follows the rule everyone expects"]
  },
  weirdChanges: {
    remote: ["controls people", "changes emotions", "pauses whoever is lying", "switches people into different roles"],
    phone: ["exposes what you were about to text", "prints receipts before you lie", "sends proof to the wrong person", "announces your private location"],
    wig: ["leaves when you lie", "rejects bad decisions", "tightens when you get exposed", "files a complaint against your scalp"],
    lashes: ["need flight clearance", "block your vision like airplane wings", "charge landing fees", "refuse to blink without permission"],
    aunties: ["smell disrespect", "can hear attitude before you speak", "summon evidence from your childhood", "turn small lies into family court"],
    students: ["must prove innocence on live announcements", "get rated like customers", "receive public proof receipts", "are assigned excuses by an app"],
    "family dinner": ["turns into a courtroom", "serves evidence with the food", "locks people in until someone tells the truth"],
    default: ["does the opposite", "exposes the hidden proof", "becomes official", "punishes the wrong person", "rewards the wrong thing", "starts making decisions by itself"]
  },
  topics: ["control", "respect", "attention", "beauty", "lying", "status", "embarrassment", "power", "responsibility", "family image", "jealousy", "guilt", "image", "proof"],
  argumentStarters: ["People think ___, but ___", "The more ___, the more ___", "___ only works until ___", "Trying to ___ only makes ___"],
  fullArguments: ["Trying to hide proof only creates more proof.", "Control only feels good until you become responsible for everyone.", "Acting unbothered only makes people look more guilty.", "The more you try to protect your image, the more evidence you create."],
  mainFormats: ["interview", "reality show", "court show", "documentary", "vlog", "news report", "podcast", "infomercial"],
  blendFormats: {
    interview: ["paternity reveal", "intervention", "product review", "medical exam"],
    "reality show": ["dating show", "competition", "intervention", "beauty tutorial"],
    "court show": ["paternity reveal", "school exam", "evidence hearing", "competition"],
    documentary: ["intervention", "medical exam", "product review", "court case"],
    vlog: ["court case", "beauty tutorial", "dating show", "product review"],
    "news report": ["beauty tutorial", "court case", "medical exam", "paternity reveal"],
    podcast: ["intervention", "dating show", "court case", "product review"],
    infomercial: ["medical exam", "beauty tutorial", "competition", "product review"],
    default: ["paternity reveal", "beauty tutorial", "medical exam", "product review", "intervention", "court case", "dating show", "competition"]
  },
  nouns: ["sneaky links", "disrespect", "common sense", "attention", "lies", "beauty", "control", "guilt", "jealousy", "proof", "embarrassment"],
  deliveries: ["Uber", "detector", "test", "vending machine", "subscription", "appointment", "hotline", "app", "drone", "delivery service", "court case", "school exam"],
  ifExistsDefaults: ["situationships", "secret pickup spots", "ratings", "canceled trips", "location getting exposed", "bad reviews", "fake five-star sneaky link", "drivers knowing too much", "pickup receipts", "ETA screenshots"],
  uses: {
    ratings: ["someone getting exposed by a bad review", "proof that someone used the app", "people competing for higher ratings", "fake five-star sneaky link"],
    "pickup receipts": ["receipts appear on a public screen", "someone tries to delete the receipt", "the receipt becomes evidence", "the wrong person receives the receipt"],
    "location getting exposed": ["the pickup spot appears on announcements", "the location is sent to family", "everyone follows the moving dot", "the character lies while the map updates"],
    default: ["create visible proof", "force a character to choose", "make the problem public", "turn into a consequence", "become an object in the Environment"]
  },
  oddWho: ["people in situationships", "low-rated sneaky links", "the app", "Maya", "drivers", "customers", "aunties", "students", "the product", "the whole hallway"],
  oddActions: ["ordering sneaky links like rides", "getting canceled before pickup", "printing receipts", "exposing locations", "rating each other", "trying to hide evidence", "denying proof", "creating new proof"],
  oddResults: ["someone’s location exposes the relationship", "one person fakes their rating", "the proof becomes public", "the argument wins", "everybody gets exposed", "the wrong person is punished"],
  focusTypes: ["popular teen girl", "strict auntie", "lying boyfriend", "fake unbothered friend", "nosy teacher", "beauty-obsessed student", "status-chasing customer", "church girl with secrets"],
  focusContexts: ["she acts like she does not care", "they are trying to protect their image", "they already have proof hidden", "everyone thinks they are innocent", "they are under pressure to look perfect", "they have been lying for attention"],
  focusSituations: ["the product sends proof to the wrong person", "the app rates them publicly", "the detector goes off at the worst time", "the receipt appears on a public screen", "their excuse turns into evidence"],
  focusConsequences: ["her 2 AM pickup receipt appears on the school morning announcements", "the whole room sees the proof", "the product refuses to work until they confess", "the final reveal punishes the person who started it", "the evidence exposes everybody, not just them"]
};

const sectionDefs = [
  {
    id: "reliablePattern",
    badge: "01",
    title: "Reliable Pattern",
    purpose: "Establish what is normally true before the absurd change happens.",
    promptLine: "What usually happens?",
    slotKeys: ["thing", "expectation"],
    complete: data => Boolean(data.reliablePattern?.thing && data.reliablePattern?.expectation)
  },
  {
    id: "breakIt",
    badge: "02",
    title: "Break It",
    purpose: "Create the unusual/base logic. This is the broken version of the Reliable Pattern.",
    promptLine: "What suddenly changes?",
    slotKeys: ["thing", "weirdChange"],
    complete: data => Boolean(data.breakIt?.thing && data.breakIt?.weirdChange)
  },
  {
    id: "topic",
    badge: "03",
    title: "Topic",
    purpose: "Name the broad issue underneath the premise. This is not the argument yet.",
    promptLine: "What is this about?",
    slotKeys: ["topic"],
    complete: data => Boolean(data.topic?.topic)
  },
  {
    id: "argument",
    badge: "04",
    title: "Argument",
    purpose: "The clear, specific, debatable point the ending proves.",
    promptLine: "What’s the argument?",
    slotKeys: ["argument"],
    complete: data => Boolean(data.argument?.argument)
  },
  {
    id: "formatBlend",
    badge: "05",
    title: "Format Blend",
    purpose: "Decide the viewing container. Main Format is camera language; Blend Format is beat structure.",
    promptLine: "How is it filmed?",
    slotKeys: ["mainFormat", "blendFormat"],
    complete: data => Boolean(data.formatBlend?.mainFormat && data.formatBlend?.blendFormat)
  },
  {
    id: "productDelivery",
    badge: "06",
    title: "Product / Delivery",
    purpose: "Give the weird change a product, system, app, service, machine, rule, or procedure.",
    promptLine: "What delivers the weird change?",
    slotKeys: ["noun", "delivery", "productName"],
    complete: data => Boolean(data.productDelivery?.noun && data.productDelivery?.delivery)
  },
  {
    id: "ifExists",
    badge: "07",
    title: "If This Exists, Then…",
    purpose: "Generate story material from the product/system: people, situations, problems, places, rules, and consequences.",
    promptLine: "If this exists, then...",
    slotKeys: ["ideas"],
    complete: data => Array.isArray(data.ifExists?.ideas) && data.ifExists.ideas.length > 0
  },
  {
    id: "oddPattern",
    badge: "08",
    title: "Odd Pattern",
    purpose: "Create the repeatable story engine: what keeps happening again and again until the result hits.",
    promptLine: "What keeps happening?",
    slotKeys: ["who", "action", "result"],
    complete: data => Boolean(data.oddPattern?.who && data.oddPattern?.action && data.oddPattern?.result)
  },
  {
    id: "episodeFocus",
    badge: "09",
    title: "Episode Focus",
    purpose: "Zoom the broad concept into one specific episode before moving into Environment and Writing.",
    promptLine: "Episode Focus",
    slotKeys: ["type", "context", "situation", "consequence"],
    complete: data => Boolean(data.episodeFocus?.type && data.episodeFocus?.context && data.episodeFocus?.situation && data.episodeFocus?.consequence)
  },
  {
    id: "summary",
    badge: "10",
    title: "Concept Summary",
    purpose: "Collect all Concept answers into one readable, editable summary. This is not a new question page.",
    summary: true,
    complete: data => sectionDefs.slice(0, 9).some(section => section.complete(data))
  }
];

const defaults = {
  projects: [
    makeProject("Prom App Hearing"),
    makeProject("Lash Airlines"),
    makeProject("Sneaky Link Uber")
  ],
  selectedProjectId: null,
  savedChips: {}
};

defaults.projects[0].concept = {
  reliablePattern: { thing: "students", thingCategory: "People / Groups", expectation: "try not to get caught" },
  breakIt: { thing: "students", weirdChange: "must prove innocence on live announcements" },
  topic: { topic: "proof" },
  argument: { argument: "The more you try to protect your image, the more evidence you create." },
  formatBlend: { mainFormat: "interview", blendFormat: "paternity reveal" },
  productDelivery: { noun: "proof", delivery: "app", productName: "Prom Access App" },
  ifExists: { ideas: ["pickup receipts", "location getting exposed"], focusedUses: { "pickup receipts": ["the receipt becomes evidence"] } },
  oddPattern: { who: "students", action: "denying proof", result: "the proof becomes public", revealStep: 2 },
  episodeFocus: {
    type: "popular teen girl",
    context: "she acts like she does not care",
    situation: "the product sends proof to the wrong person",
    consequence: "her 2 AM pickup receipt appears on the school morning announcements"
  }
};

defaults.projects[1].concept = {
  reliablePattern: { thing: "getting lashes done", thingCategory: "Situations", expectation: "makes you look better" },
  breakIt: { thing: "getting lashes done", weirdChange: "requires airline-level navigation and landing clearance" },
  topic: { topic: "beauty" },
  argument: { argument: "If a look makes life harder, people will still defend it like it is a medical need." },
  formatBlend: { mainFormat: "vlog", blendFormat: "airline safety video" },
  productDelivery: { noun: "beauty", delivery: "airline", productName: "Lash Airlines" },
  ifExists: { ideas: ["gate announcements", "crash landings", "delayed blinking"], focusedUses: {} },
  oddPattern: { who: "lashes", action: "changing the flight path", result: "the lashes land before she does", revealStep: 2 }
};

defaults.projects[2].concept = {
  reliablePattern: { thing: "sneaky links", thingCategory: "People / Groups", expectation: "stay secret" },
  breakIt: { thing: "sneaky links", weirdChange: "start working like rideshare trips with receipts" },
  topic: { topic: "embarrassment" },
  formatBlend: { mainFormat: "reality show", blendFormat: "dating show" },
  productDelivery: { noun: "sneaky links", delivery: "Uber", productName: "Sneaky Link Uber" },
  ifExists: { ideas: ["ratings", "pickup receipts"], focusedUses: { ratings: ["fake five-star sneaky link"] } },
  oddPattern: { who: "people in situationships", action: "ordering sneaky links like rides", result: "someone’s location exposes the relationship", revealStep: 2 }
};

defaults.selectedProjectId = defaults.projects[0].id;

let state = loadState();
let currentScreen = "hub";
let activeProjectId = state.selectedProjectId || state.projects[0]?.id || null;
let focusedProjectIndex = Math.max(0, state.projects.findIndex(p => p.id === activeProjectId));
let activeSectionIndex = 0;
let activeSlotIndex = 0;
let heldProjectId = null;
let holdTimer = null;
let holdFired = false;
let dragStart = null;
let promptContext = null;
let activeCategoryId = null;
let focusedChipIndex = 0;
let isAnimatingSection = false;
let currentEnvType = "person";
let selectedEnvItemId = null;
let editingEnvItemId = null;
let pendingEnvPoint = { x: 50, y: 50 };
let gridHoldTimer = null;
let gridHoldFired = false;
let envDrag = null;
let snapEnabled = true;

const els = {
  appShell: document.getElementById("appShell"),
  appShell: document.getElementById("appShell"),
  hubScreen: document.getElementById("hubScreen"),
  conceptScreen: document.getElementById("conceptScreen"),
  projectList: document.getElementById("projectList"),
  newBoardBtn: document.getElementById("newBoardBtn"),
  keyboardHelpBtn: document.getElementById("keyboardHelpBtn"),
  projectOptions: document.getElementById("projectOptions"),
  optionsTitle: document.getElementById("optionsTitle"),
  renameInput: document.getElementById("renameInput"),
  saveRenameBtn: document.getElementById("saveRenameBtn"),
  duplicateBtn: document.getElementById("duplicateBtn"),
  deleteBtn: document.getElementById("deleteBtn"),
  backToHubBtn: document.getElementById("backToHubBtn"),
  renameProjectBtn: document.getElementById("renameProjectBtn"),
  conceptProjectTitle: document.getElementById("conceptProjectTitle"),
  progressTrack: document.getElementById("progressTrack"),
  sectionCounter: document.getElementById("sectionCounter"),
  completeCounter: document.getElementById("completeCounter"),
  conceptStage: document.getElementById("conceptStage"),
  prevCard: document.getElementById("prevCard"),
  activeCard: document.getElementById("activeCard"),
  nextCard: document.getElementById("nextCard"),
  edgeUp: document.getElementById("edgeUp"),
  edgeRight: document.getElementById("edgeRight"),
  edgeDown: document.getElementById("edgeDown"),
  prevSectionBtn: document.getElementById("prevSectionBtn"),
  nextSectionBtn: document.getElementById("nextSectionBtn"),
  focusSlotBtn: document.getElementById("focusSlotBtn"),
  slotOverlay: document.getElementById("slotOverlay"),
  slotPrompt: document.getElementById("slotPrompt"),
  slotBackdrop: document.getElementById("slotBackdrop"),
  closeSlotPrompt: document.getElementById("closeSlotPrompt"),
  slotPromptEyebrow: document.getElementById("slotPromptEyebrow"),
  slotPromptTitle: document.getElementById("slotPromptTitle"),
  formulaPreview: document.getElementById("formulaPreview"),
  promptHelp: document.getElementById("promptHelp"),
  categoryRow: document.getElementById("categoryRow"),
  chipCloud: document.getElementById("chipCloud"),
  customRow: document.getElementById("customRow"),
  customInput: document.getElementById("customInput"),
  saveCustomBtn: document.getElementById("saveCustomBtn"),
  promptFoot: document.getElementById("promptFoot"),
  environmentScreen: document.getElementById("environmentScreen"),
  environmentProjectTitle: document.getElementById("environmentProjectTitle"),
  backToConceptBtn: document.getElementById("backToConceptBtn"),
  snapToggleBtn: document.getElementById("snapToggleBtn"),
  environmentStage: document.getElementById("environmentStage"),
  environmentNameCard: document.getElementById("environmentNameCard"),
  environmentNameInput: document.getElementById("environmentNameInput"),
  gridShell: document.getElementById("gridShell"),
  gridWatermark: document.getElementById("gridWatermark"),
  environmentGrid: document.getElementById("environmentGrid"),
  gridHint: document.getElementById("gridHint"),
  quickAddBtn: document.getElementById("quickAddBtn"),
  playEnvironmentBtn: document.getElementById("playEnvironmentBtn"),
  envPromptOverlay: document.getElementById("envPromptOverlay"),
  envPromptBackdrop: document.getElementById("envPromptBackdrop"),
  envPromptEyebrow: document.getElementById("envPromptEyebrow"),
  envPromptTitle: document.getElementById("envPromptTitle"),
  envPromptHelp: document.getElementById("envPromptHelp"),
  envChoiceRow: document.getElementById("envChoiceRow"),
  envItemInput: document.getElementById("envItemInput"),
  saveEnvItemBtn: document.getElementById("saveEnvItemBtn"),
  deleteEnvItemBtn: document.getElementById("deleteEnvItemBtn"),
  closeEnvPromptBtn: document.getElementById("closeEnvPromptBtn"),
  keyOverlay: document.getElementById("keyOverlay"),
  closeKeyOverlay: document.getElementById("closeKeyOverlay")
};

function init() {
  renderHub();
  renderConcept();
  bindEvents();
  saveState();
}

function bindEvents() {
  els.newBoardBtn.addEventListener("click", createAndOpenBoard);
  els.keyboardHelpBtn.addEventListener("click", () => openStageOverlay(els.keyOverlay));
  els.closeKeyOverlay.addEventListener("click", () => closeStageOverlay(els.keyOverlay));
  els.backToHubBtn.addEventListener("click", () => switchScreen("hub"));
  els.backToConceptBtn.addEventListener("click", () => switchScreen("concept"));
  els.snapToggleBtn.addEventListener("click", toggleSnap);
  els.quickAddBtn.addEventListener("click", () => openEnvPrompt("add"));
  els.playEnvironmentBtn.addEventListener("click", playEnvironmentPreview);
  els.environmentNameInput.addEventListener("keydown", handleEnvironmentNameKeydown);
  els.environmentNameInput.addEventListener("blur", saveEnvironmentName);
  els.environmentGrid.addEventListener("pointerdown", startGridPointer);
  els.environmentGrid.addEventListener("pointermove", moveGridPointer);
  els.environmentGrid.addEventListener("pointerup", endGridPointer);
  els.environmentGrid.addEventListener("pointercancel", cancelGridPointer);
  els.envPromptBackdrop.addEventListener("click", closeEnvPrompt);
  els.closeEnvPromptBtn.addEventListener("click", closeEnvPrompt);
  els.saveEnvItemBtn.addEventListener("click", saveEnvItemFromPrompt);
  els.deleteEnvItemBtn.addEventListener("click", deleteEnvItemFromPrompt);
  els.envItemInput.addEventListener("keydown", e => { if (e.key === "Enter") saveEnvItemFromPrompt(); if (e.key === "Escape") closeEnvPrompt(); });
  els.envChoiceRow.addEventListener("click", e => { const btn = e.target.closest(".env-type"); if (btn) setEnvType(btn.dataset.envType); });
  els.renameProjectBtn.addEventListener("click", () => openOptions(activeProjectId));
  els.saveRenameBtn.addEventListener("click", saveRename);
  els.duplicateBtn.addEventListener("click", duplicateFocusedProject);
  els.deleteBtn.addEventListener("click", deleteFocusedProject);
  document.querySelectorAll("[data-close-options]").forEach(el => el.addEventListener("click", closeOptions));

  els.prevSectionBtn.addEventListener("click", () => moveSection(-1));
  els.nextSectionBtn.addEventListener("click", () => moveSection(1));
  els.focusSlotBtn.addEventListener("click", focusOrOpenSlot);

  els.slotBackdrop.addEventListener("click", closeSlotPrompt);
  els.closeSlotPrompt.addEventListener("click", closeSlotPrompt);
  els.saveCustomBtn.addEventListener("click", saveCustomChip);
  els.customInput.addEventListener("keydown", e => {
    if (e.key === "Enter") saveCustomChip();
    if (e.key === "Escape") closeSlotPrompt();
  });

  els.conceptStage.addEventListener("pointerdown", startStageGesture);
  els.conceptStage.addEventListener("pointermove", moveStageGesture);
  els.conceptStage.addEventListener("pointerup", endStageGesture);
  els.conceptStage.addEventListener("pointercancel", cancelStageGesture);

  window.addEventListener("keydown", handleKeyboard);
}

function makeProject(name) {
  return {
    id: `p_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    name,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    concept: {}
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(defaults);
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.projects)) return structuredClone(defaults);
    if (!parsed.savedChips) parsed.savedChips = {};
    return parsed;
  } catch {
    return structuredClone(defaults);
  }
}

function saveState() {
  state.selectedProjectId = activeProjectId;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function activeProject() {
  return state.projects.find(p => p.id === activeProjectId) || state.projects[0];
}

function activeConcept() {
  const project = activeProject();
  if (!project.concept) project.concept = {};
  return project.concept;
}

function renderHub() {
  if (!state.projects.length) {
    const newProject = makeProject("Untitled Board 1");
    state.projects.push(newProject);
    activeProjectId = newProject.id;
  }
  focusedProjectIndex = clamp(focusedProjectIndex, 0, state.projects.length - 1);
  if (!state.projects.some(p => p.id === activeProjectId)) activeProjectId = state.projects[focusedProjectIndex]?.id;

  els.projectList.innerHTML = "";
  state.projects
    .slice()
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .forEach((project, index) => {
      const complete = countCompleteSections(project.concept || {});
      const dots = sectionDefs.map((section) => `<span class="dot ${section.complete(project.concept || {}) ? "is-on" : ""}"></span>`).join("");
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-card";
      if (project.id === activeProjectId) card.classList.add("is-focused");
      card.style.animationDelay = `${Math.min(index * 55, 420)}ms`;
      card.dataset.projectId = project.id;
      card.innerHTML = `
        <div class="project-card-content">
          <p class="eyebrow">Board ${String(index + 1).padStart(2, "0")}</p>
          <h2>${escapeHTML(project.name)}</h2>
          <p class="project-meta">Last edited ${timeAgo(project.updatedAt || project.createdAt)}</p>
          <div class="project-foot">
            <div class="progress-dots" aria-hidden="true">${dots}</div>
            <div class="project-status">${complete}/10<br>concept</div>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        if (holdFired) return;
        focusedProjectIndex = state.projects.findIndex(p => p.id === project.id);
        activeProjectId = project.id;
        switchScreen("concept");
      });
      card.addEventListener("focus", () => {
        focusedProjectIndex = state.projects.findIndex(p => p.id === project.id);
        activeProjectId = project.id;
        renderHubFocusOnly();
      });
      card.addEventListener("pointerdown", e => startProjectHold(e, card, project.id));
      card.addEventListener("pointerup", () => endProjectHold(card));
      card.addEventListener("pointercancel", () => endProjectHold(card));
      card.addEventListener("pointerleave", () => endProjectHold(card));
      els.projectList.appendChild(card);
    });
}

function renderHubFocusOnly() {
  els.projectList.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("is-focused", card.dataset.projectId === activeProjectId);
  });
}

function startProjectHold(e, card, projectId) {
  holdFired = false;
  clearTimeout(holdTimer);
  card.classList.add("is-held");
  holdTimer = setTimeout(() => {
    holdFired = true;
    openOptions(projectId);
  }, LONG_PRESS_MS);
}

function endProjectHold(card) {
  clearTimeout(holdTimer);
  setTimeout(() => { holdFired = false; }, 0);
  card.classList.remove("is-held");
}

function openOptions(projectId) {
  const project = state.projects.find(p => p.id === projectId);
  if (!project) return;
  heldProjectId = projectId;
  activeProjectId = projectId;
  focusedProjectIndex = state.projects.findIndex(p => p.id === projectId);
  els.optionsTitle.textContent = project.name;
  els.renameInput.value = project.name;
  els.projectOptions.classList.add("is-open");
  els.projectOptions.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
  setTimeout(() => els.renameInput.focus(), 50);
}

function closeOptions() {
  heldProjectId = null;
  els.projectOptions.classList.remove("is-open");
  els.projectOptions.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  renderHub();
}

function saveRename() {
  const project = state.projects.find(p => p.id === heldProjectId || p.id === activeProjectId);
  if (!project) return;
  const next = els.renameInput.value.trim();
  if (next) {
    project.name = next;
    project.updatedAt = Date.now();
    saveState();
    renderHub();
    renderConcept();
  }
  closeOptions();
}

function duplicateFocusedProject() {
  const project = state.projects.find(p => p.id === heldProjectId || p.id === activeProjectId);
  if (!project) return;
  const copy = structuredClone(project);
  copy.id = `p_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  copy.name = `${project.name} Copy`;
  copy.createdAt = Date.now();
  copy.updatedAt = Date.now();
  state.projects.unshift(copy);
  activeProjectId = copy.id;
  saveState();
  closeOptions();
}

function deleteFocusedProject() {
  const id = heldProjectId || activeProjectId;
  if (state.projects.length <= 1) return;
  state.projects = state.projects.filter(p => p.id !== id);
  activeProjectId = state.projects[0]?.id || null;
  focusedProjectIndex = 0;
  saveState();
  closeOptions();
}

function createAndOpenBoard() {
  const project = makeProject(`Untitled Board ${state.projects.length + 1}`);
  state.projects.unshift(project);
  activeProjectId = project.id;
  focusedProjectIndex = 0;
  activeSectionIndex = 0;
  activeSlotIndex = 0;
  saveState();
  renderHub();
  els.newBoardBtn.classList.add("pulse");
  setTimeout(() => switchScreen("concept"), 230);
  setTimeout(() => els.newBoardBtn.classList.remove("pulse"), 720);
}

function screenEl(name) {
  if (name === "hub") return els.hubScreen;
  if (name === "concept") return els.conceptScreen;
  if (name === "environment") return els.environmentScreen;
  return els.hubScreen;
}

function switchScreen(screen, mode = "default") {
  if (currentScreen === screen) return;
  if (mode === "concept-to-environment" && currentScreen === "concept" && screen === "environment") {
    transitionConceptToEnvironment();
    return;
  }
  const current = screenEl(currentScreen);
  const next = screenEl(screen);
  current.classList.add("is-leaving");
  setTimeout(() => {
    current.classList.remove("is-active", "is-leaving");
    next.classList.add("is-active");
    currentScreen = screen;
    if (screen === "hub") renderHub();
    if (screen === "concept") renderConcept();
    if (screen === "environment") renderEnvironment();
  }, 180);
}

function transitionConceptToEnvironment() {
  if (currentScreen !== "concept") return switchScreen("environment");
  const current = els.conceptScreen;
  const next = els.environmentScreen;
  renderEnvironment();
  els.appShell.classList.add("transition-to-environment");
  next.classList.add("is-active", "env-entering");
  current.classList.add("is-leaving", "concept-leaving-to-env");
  currentScreen = "environment";
  setTimeout(() => {
    current.classList.remove("is-active", "is-leaving", "concept-leaving-to-env");
    next.classList.remove("env-entering");
    els.appShell.classList.remove("transition-to-environment");
    renderEnvironment();
  }, 620);
}

function renderConcept() {
  const project = activeProject();
  if (!project) return;
  if (!project.concept) project.concept = {};
  ensureConceptDefaults(project.concept);
  els.conceptProjectTitle.textContent = project.name;

  renderProgress(project.concept);
  renderCards(project.concept);
  renderEdges(project.concept);
  saveState();
}

function ensureConceptDefaults(concept) {
  if (!concept.breakIt) concept.breakIt = {};
  if (!concept.breakIt.thing && concept.reliablePattern?.thing) concept.breakIt.thing = concept.reliablePattern.thing;
  if (!concept.ifExists) concept.ifExists = { ideas: [], focusedUses: {} };
  if (!Array.isArray(concept.ifExists.ideas)) concept.ifExists.ideas = [];
  if (!concept.ifExists.focusedUses) concept.ifExists.focusedUses = {};
  if (!concept.oddPattern) concept.oddPattern = { revealStep: 0 };
  if (concept.oddPattern.revealStep === undefined) {
    concept.oddPattern.revealStep = concept.oddPattern.who ? (concept.oddPattern.action ? 2 : 1) : 0;
  }
}

function renderProgress(concept) {
  els.progressTrack.innerHTML = sectionDefs.map((section, index) => {
    const isActive = index === activeSectionIndex;
    const isComplete = section.complete(concept);
    return `<span class="progress-seg ${isActive ? "is-active" : ""} ${isComplete ? "is-complete" : ""}" title="${section.title}"></span>`;
  }).join("");
  els.sectionCounter.textContent = `${activeSectionIndex + 1} / ${sectionDefs.length}`;
  els.completeCounter.textContent = `${countCompleteSections(concept)} complete`;
}

function renderCards(concept) {
  const prev = sectionDefs[activeSectionIndex - 1];
  const active = sectionDefs[activeSectionIndex];
  const next = sectionDefs[activeSectionIndex + 1];
  els.prevCard.innerHTML = prev ? renderSection(prev, concept, true) : "";
  els.activeCard.innerHTML = renderSection(active, concept, false);
  els.nextCard.innerHTML = next ? renderSection(next, concept, true) : "";
  els.activeCard.classList.toggle("is-complete", active.complete(concept));
  bindActiveCardControls();
}

function renderSection(section, concept, peek = false) {
  if (section.summary) return renderSummary(section, concept, peek);
  const complete = section.complete(concept);
  return `
    <div class="card-shell">
      <div class="card-scroll">
        <div class="card-head">
          <div class="card-title">
            <p class="eyebrow">${escapeHTML(section.promptLine)}</p>
            <h2>${escapeHTML(section.title)}</h2>
            <p>${escapeHTML(section.purpose)}</p>
          </div>
          <span class="badge">${section.badge}</span>
        </div>
        ${renderFormula(section, concept, peek)}
      </div>
      ${complete ? `<div class="card-status"><p class="card-complete-note">This section is glowing. Swipe up for the next Concept part.</p></div>` : ""}
    </div>
  `;
}

function renderFormula(section, concept, peek) {
  switch (section.id) {
    case "reliablePattern":
      return formulaWrap(`
        ${slotHTML(section.id, "thing", concept.reliablePattern?.thing, "Thing / Situation", peek)}
        <span class="formula-word">ALWAYS</span>
        ${slotHTML(section.id, "expectation", concept.reliablePattern?.expectation, "Expectation", peek)}
      `);
    case "breakIt": {
      const thing = concept.reliablePattern?.thing || concept.breakIt?.thing;
      return formulaWrap(`
        <span class="formula-word">WHAT IF</span>
        ${slotHTML(section.id, "thing", thing, "Thing / Situation", true, true)}
        <span class="formula-word">SUDDENLY</span>
        ${slotHTML(section.id, "weirdChange", concept.breakIt?.weirdChange, "Weird Change", peek)}
        <span class="formula-word">INSTEAD</span>
      `);
    }
    case "topic":
      return formulaWrap(`${slotHTML(section.id, "topic", concept.topic?.topic, "Topic", peek)}`);
    case "argument":
      return formulaWrap(`${slotHTML(section.id, "argument", concept.argument?.argument, "Argument", peek, false, "wide")}`);
    case "formatBlend":
      return formulaWrap(`
        <span class="formula-word">FILMED LIKE</span>
        ${slotHTML(section.id, "mainFormat", concept.formatBlend?.mainFormat, "Main Format", peek)}
        <span class="formula-word">BUT STRUCTURED LIKE</span>
        ${slotHTML(section.id, "blendFormat", concept.formatBlend?.blendFormat, "Blend Format", peek)}
      `);
    case "productDelivery":
      return renderProductFormula(concept, peek);
    case "ifExists":
      return renderIfExistsFormula(concept, peek);
    case "oddPattern":
      return renderOddPatternFormula(concept, peek);
    case "episodeFocus":
      return formulaWrap(`
        ${slotHTML(section.id, "type", concept.episodeFocus?.type, "Type of Person", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "context", concept.episodeFocus?.context, "Context", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "situation", concept.episodeFocus?.situation, "Specific Situation", peek)}
        <span class="formula-word">+</span>
        ${slotHTML(section.id, "consequence", concept.episodeFocus?.consequence, "Final Consequence", peek)}
      `, "episode-formula");
    default:
      return "";
  }
}

function renderProductFormula(concept, peek) {
  const product = concept.productDelivery || {};
  const preview = product.productName || productNameFrom(product.noun, product.delivery) || "Product Preview";
  const ready = Boolean(product.noun && product.delivery);
  const ghost = !ready;
  return formulaWrap(`
    ${slotHTML("productDelivery", "noun", product.noun, "Noun", peek)}
    <span class="formula-word">+</span>
    ${slotHTML("productDelivery", "delivery", product.delivery, "Odd Form of Delivery", peek)}
    <button class="product-preview ${ghost ? "ghosted" : "ready"}" type="button" data-section-id="productDelivery" data-slot-key="productName" ${peek ? "disabled" : ""}>
      <p>${ready ? "Product Preview" : "Product Preview · fill both slots"}</p>
      <h3>${escapeHTML(preview)}</h3>
    </button>
  `);
}

function renderIfExistsFormula(concept, peek) {
  const ideas = concept.ifExists?.ideas || [];
  return `
    <div class="formula-wrap">
      <div class="formula-line">
        <span class="formula-word">If this exists, then...</span>
      </div>
      <div class="chip-selection">
        ${ideas.length ? ideas.map(idea => {
          const count = (concept.ifExists?.focusedUses?.[idea] || []).length;
          return `<button type="button" class="selected-chip slot-btn is-filled" data-section-id="ifExists" data-slot-key="ideas" data-chip-value="${escapeAttr(idea)}" ${peek ? "disabled" : ""}>${escapeHTML(idea)}${count ? `<span class="count">· ${count} uses</span>` : ""}</button>`;
        }).join("") : `<button type="button" class="slot-btn" data-section-id="ifExists" data-slot-key="ideas" ${peek ? "disabled" : ""}>idea chip</button>`}
        ${!peek ? `<button type="button" class="slot-btn" data-section-id="ifExists" data-slot-key="ideas">+ type new...</button>` : ""}
      </div>
    </div>
  `;
}

function renderOddPatternFormula(concept, peek) {
  const odd = concept.oddPattern || {};
  const revealStep = odd.revealStep || 0;
  const actionVisible = revealStep >= 1 || Boolean(odd.action);
  const resultVisible = revealStep >= 2 || Boolean(odd.result);
  return formulaWrap(`
    ${slotHTML("oddPattern", "who", odd.who, "Who / What", peek)}
    <span class="formula-word ${!actionVisible ? "small" : ""}">KEEPS</span>
    ${slotHTML("oddPattern", "action", odd.action, "Action", peek || !actionVisible, false, actionVisible ? "" : "ghost")}
    <span class="formula-word ${!resultVisible ? "small" : ""}">UNTIL</span>
    ${slotHTML("oddPattern", "result", odd.result, "Result", peek || !resultVisible, false, resultVisible ? "" : "ghost")}
    ${!peek && (!actionVisible || !resultVisible) ? `<p class="reveal-note">The next slot opens automatically after you fill the current one.</p>` : ""}
  `, "odd-formula");
}

function renderSummary(section, concept, peek) {
  const sections = [
    ["Reliable Pattern", summaryReliable(concept)],
    ["Break", summaryBreak(concept)],
    ["Topic", concept.topic?.topic || "Not filled yet."],
    ["Argument", concept.argument?.argument || "Not filled yet."],
    ["Format Blend", summaryFormat(concept)],
    ["Product", summaryProduct(concept)],
    ["If This Exists, Then...", summaryIfExists(concept)],
    ["Odd Pattern", summaryOdd(concept)],
    ["Episode Focus", summaryEpisode(concept)]
  ];
  return `
    <div class="card-shell">
      <div class="card-scroll">
        <div class="card-head">
          <div class="card-title">
            <p class="eyebrow">${escapeHTML(section.promptLine || "Review")}</p>
            <h2>${escapeHTML(section.title)}</h2>
            <p>${escapeHTML(section.purpose)}</p>
          </div>
          <span class="badge">${section.badge}</span>
        </div>
        <div class="summary-box">
          ${sections.map(([title, body], index) => `
            <button type="button" class="summary-section" data-summary-index="${index}" ${peek ? "disabled" : ""}>
              <h3>${escapeHTML(title)}</h3>
              <p>${escapeHTML(body)}</p>
            </button>
          `).join("")}
          <textarea class="summary-edit" id="summaryEdit" placeholder="Optional summary edits stay here without destroying the underlying slot data." ${peek ? "disabled" : ""}>${escapeHTML(concept.summary?.edit || "")}</textarea>
        </div>
      </div>
      <div class="card-status"><p class="card-complete-note">Swipe right-to-left or press → to move toward Environment when you’re ready.</p></div>
    </div>
  `;
}

function formulaWrap(inner, extraClass = "") {
  const cls = ["formula-wrap", extraClass].filter(Boolean).join(" ");
  return `<div class="${cls}"><div class="formula-line">${inner}</div></div>`;
}

function slotHTML(sectionId, slotKey, value, placeholder, disabled = false, locked = false, extra = "") {
  const filled = value !== undefined && value !== null && String(value).trim() !== "";
  const classes = ["slot-btn", filled ? "is-filled" : "", locked ? "is-locked" : "", extra === "ghost" ? "is-ghost" : "", extra === "wide" ? "wide-slot" : ""].filter(Boolean).join(" ");
  return `<button type="button" class="${classes}" data-section-id="${escapeAttr(sectionId)}" data-slot-key="${escapeAttr(slotKey)}" ${disabled ? "disabled" : ""}>${escapeHTML(filled ? value : placeholder)}</button>`;
}

function bindActiveCardControls() {
  const slotButtons = [...els.activeCard.querySelectorAll("[data-slot-key]")];
  activeSlotIndex = clamp(activeSlotIndex, 0, Math.max(slotButtons.length - 1, 0));
  slotButtons.forEach((btn, index) => {
    btn.classList.toggle("is-focused", index === activeSlotIndex);
    btn.addEventListener("pointerdown", e => startSlotHold(e, btn));
    btn.addEventListener("pointerup", () => clearSlotHold());
    btn.addEventListener("pointercancel", () => clearSlotHold());
    btn.addEventListener("pointerleave", () => clearSlotHold());
    btn.addEventListener("click", e => {
      if (holdFired || btn.disabled || btn.classList.contains("is-locked") || btn.classList.contains("is-ghost")) return;
      activeSlotIndex = index;
      if (btn.dataset.sectionId === "ifExists" && btn.dataset.chipValue) {
        toggleIfExistsIdea(btn.dataset.chipValue);
        renderConcept();
        return;
      }
      openSlotPrompt(btn, "quick");
    });
  });
  const summaryEdit = els.activeCard.querySelector("#summaryEdit");
  if (summaryEdit) {
    summaryEdit.addEventListener("input", e => {
      const concept = activeConcept();
      if (!concept.summary) concept.summary = {};
      concept.summary.edit = e.target.value;
      touchProject();
    });
  }
  els.activeCard.querySelectorAll(".summary-section").forEach((sectionBtn, index) => {
    sectionBtn.addEventListener("click", () => {
      activeSectionIndex = index;
      activeSlotIndex = 0;
      animateToRendered("down");
    });
  });
}

function startSlotHold(e, btn) {
  holdFired = false;
  clearTimeout(holdTimer);
  holdTimer = setTimeout(() => {
    holdFired = true;
    openSlotPrompt(btn, "deep");
  }, LONG_PRESS_MS);
}
function clearSlotHold() {
  clearTimeout(holdTimer);
  setTimeout(() => { holdFired = false; }, 0);
}

function openSlotPrompt(btn, mode = "quick") {
  const sectionId = btn.dataset.sectionId;
  const slotKey = btn.dataset.slotKey;
  const chipValue = btn.dataset.chipValue;
  const section = sectionDefs.find(s => s.id === sectionId);
  if (!section) return;
  promptContext = { sectionId, slotKey, mode, chipValue };
  activeCategoryId = null;
  focusedChipIndex = 0;
  const rect = btn.getBoundingClientRect();
  const ox = `${rect.left + rect.width / 2}px`;
  const oy = `${rect.top + rect.height / 2}px`;
  els.slotPrompt.style.setProperty("--origin-x", ox);
  els.slotPrompt.style.setProperty("--origin-y", oy);
  renderSlotPrompt();
  els.slotOverlay.classList.add("is-open");
  els.slotOverlay.setAttribute("aria-hidden", "false");
  els.slotPrompt.classList.toggle("is-deep", mode === "deep");
  els.appShell.classList.add("modal-open");
  setTimeout(() => {
    const first = els.slotPrompt.querySelector(".chip-btn, .category-btn, .custom-input");
    if (first) first.focus();
  }, 60);
}

function renderSlotPrompt() {
  const { sectionId, slotKey, mode, chipValue } = promptContext;
  const concept = activeConcept();
  const meta = promptMeta(sectionId, slotKey, chipValue);
  els.slotPromptEyebrow.textContent = mode === "deep" ? "Helper Prompt" : "Quick Fill";
  els.slotPromptTitle.textContent = meta.title;
  els.formulaPreview.textContent = meta.preview;
  els.promptHelp.textContent = mode === "deep" ? meta.deepHelp : meta.help;
  els.categoryRow.innerHTML = "";
  els.chipCloud.innerHTML = "";
  els.promptFoot.textContent = meta.foot || "Tap a chip to fill it. Hold chips later can become a deeper preview system.";
  els.customInput.placeholder = meta.placeholder || "+ type new...";
  els.customInput.value = "";

  if (meta.categories?.length) {
    if (!activeCategoryId) activeCategoryId = meta.categories[0].id;
    els.categoryRow.innerHTML = meta.categories.map(cat => `<button type="button" class="category-btn ${cat.id === activeCategoryId ? "is-active" : ""}" data-category-id="${escapeAttr(cat.id)}">${escapeHTML(cat.label)}</button>`).join("");
    els.categoryRow.querySelectorAll(".category-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategoryId = btn.dataset.categoryId;
        renderSlotPrompt();
      });
    });
    const activeCat = meta.categories.find(cat => cat.id === activeCategoryId) || meta.categories[0];
    renderChips(activeCat.chips, meta);
  } else {
    renderChips(meta.chips || [], meta);
  }
}

function renderChips(chips, meta) {
  const { sectionId, slotKey, chipValue } = promptContext;
  const saved = state.savedChips?.[`${sectionId}:${slotKey}`] || [];
  const unique = [...new Set([...(chips || []), ...saved])];
  const concept = activeConcept();
  const selected = getSlotValue(sectionId, slotKey);
  let selectedList = Array.isArray(selected) ? selected : [selected];
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) selectedList = concept.ifExists?.focusedUses?.[chipValue] || [];
  els.chipCloud.innerHTML = unique.map((chip, index) => {
    const isSelected = selectedList.includes(chip) || chip === chipValue;
    const isSaved = saved.includes(chip);
    const count = sectionId === "ifExists" ? (concept.ifExists?.focusedUses?.[chip] || []).length : 0;
    return `<button type="button" class="chip-btn ${index === focusedChipIndex ? "is-focused" : ""} ${isSelected ? "is-selected" : ""} ${index < Math.min(4, unique.length) ? "smart" : ""}" data-chip="${escapeAttr(chip)}">${escapeHTML(chip)}${count ? `<span class="chip-count">· ${count} uses</span>` : ""}${isSaved ? `<span class="chip-count"> saved</span>` : ""}</button>`;
  }).join("");
  els.chipCloud.querySelectorAll(".chip-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => chooseChip(btn.dataset.chip));
    btn.addEventListener("pointerdown", () => {
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => previewChip(btn.dataset.chip), LONG_PRESS_MS + 160);
    });
    btn.addEventListener("pointerup", () => clearTimeout(holdTimer));
    btn.addEventListener("pointercancel", () => clearTimeout(holdTimer));
    btn.addEventListener("pointerleave", () => clearTimeout(holdTimer));
    btn.addEventListener("focus", () => { focusedChipIndex = index; });
  });
}

function promptMeta(sectionId, slotKey, chipValue) {
  const concept = activeConcept();
  const productName = concept.productDelivery?.productName || productNameFrom(concept.productDelivery?.noun, concept.productDelivery?.delivery) || "this product";
  const reliableThing = concept.reliablePattern?.thing || "Thing / Situation";
  const expectation = concept.reliablePattern?.expectation || "Expectation";
  const weirdChange = concept.breakIt?.weirdChange || "Weird Change";

  if (sectionId === "reliablePattern" && slotKey === "thing") {
    return {
      title: "Choose Thing / Situation",
      preview: "[ Thing / Situation ] ALWAYS [ Expectation ]",
      help: "Choose what normally exists before the absurd change.",
      deepHelp: "This slot saves both the item and its category. The Expectation slot will use this choice to suggest normal roles, jobs, and expected results.",
      categories: baseChipBank.reliableThing.categories,
      placeholder: "+ type new thing / situation...",
      foot: "Only one category opens at a time. Custom chips save for reuse."
    };
  }
  if (sectionId === "reliablePattern" && slotKey === "expectation") {
    const chips = smartExpectationChips(reliableThing);
    return {
      title: "Choose Expectation",
      preview: `${reliableThing} ALWAYS [ Expectation ]`,
      help: "Describe the normal role, job, or expected result.",
      deepHelp: "This is the reliable pattern viewers already understand. It should feel ordinary before the Break It page twists it.",
      chips,
      placeholder: "+ type new expectation..."
    };
  }
  if (sectionId === "breakIt" && slotKey === "weirdChange") {
    return {
      title: "Choose Weird Change",
      preview: `WHAT IF ${reliableThing} SUDDENLY [ Weird Change ] INSTEAD`,
      help: "Make the normal pattern break in a specific physical or logical way.",
      deepHelp: "Do not use store/product logic yet. This is just the broken version of the Reliable Pattern.",
      chips: smartWeirdChangeChips(reliableThing, expectation),
      placeholder: "+ type new weird change..."
    };
  }
  if (sectionId === "topic") {
    return {
      title: "Choose Topic",
      preview: "What is this about? [ Topic ]",
      help: "Name the broad issue underneath the premise. Not the argument yet.",
      deepHelp: "Topic can be broad: control, proof, status, lying, beauty, embarrassment. The Argument page turns it into a specific point.",
      chips: smartTopicChips(concept),
      placeholder: "+ type new topic..."
    };
  }
  if (sectionId === "argument") {
    return {
      title: "Choose or write Argument",
      preview: "What’s the argument? [ Argument ]",
      help: "Pick a starter or a saved argument. You can edit the text after choosing.",
      deepHelp: "The argument should be clear, specific, and debatable. It should decide what the ending proves.",
      chips: [...baseChipBank.argumentStarters, ...baseChipBank.fullArguments],
      placeholder: "+ type full argument...",
      foot: "Starter chips keep their blanks so you can edit them in the custom line."
    };
  }
  if (sectionId === "formatBlend" && slotKey === "mainFormat") {
    return {
      title: "Choose Main Format",
      preview: "FILMED LIKE [ Main Format ] BUT STRUCTURED LIKE [ Blend Format ]",
      help: "Main Format = camera language / vibe.",
      deepHelp: "This decides how the viewer feels they are watching it: vlog, interview, court show, documentary, news, etc.",
      chips: baseChipBank.mainFormats,
      placeholder: "+ type main format..."
    };
  }
  if (sectionId === "formatBlend" && slotKey === "blendFormat") {
    const main = concept.formatBlend?.mainFormat || "default";
    return {
      title: "Choose Blend Format",
      preview: `FILMED LIKE ${main || "[ Main Format ]"} BUT STRUCTURED LIKE [ Blend Format ]`,
      help: "Blend Format = structure / beat order.",
      deepHelp: "This later generates the Writing Page containers, so pick the format whose order of reveals helps the episode.",
      chips: baseChipBank.blendFormats[main] || baseChipBank.blendFormats.default,
      placeholder: "+ type blend format..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "noun") {
    return {
      title: "Choose Noun",
      preview: "[ Noun ] + [ Odd Form of Delivery ] = Product",
      help: "Noun is not the whole product. It is the thing the system is about.",
      deepHelp: "Examples: sneaky links, disrespect, common sense, lies, guilt, beauty, proof. The delivery slot turns it into a product/system.",
      chips: smartNounChips(concept),
      placeholder: "+ type new noun..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "delivery") {
    return {
      title: "Choose Odd Form of Delivery",
      preview: `${concept.productDelivery?.noun || "[ Noun ]"} + [ Odd Form of Delivery ] = Product`,
      help: "Odd Form of Delivery is not the whole product. It is the official container or delivery method.",
      deepHelp: "Examples: Uber, detector, test, vending machine, subscription, app, hotline, court case, school exam.",
      chips: baseChipBank.deliveries,
      placeholder: "+ type odd delivery..."
    };
  }
  if (sectionId === "productDelivery" && slotKey === "productName") {
    return {
      title: "Rename Product Preview",
      preview: `${concept.productDelivery?.noun || "[ Noun ]"} + ${concept.productDelivery?.delivery || "[ Odd Form of Delivery ]"}`,
      help: "Rename the final display name without changing Noun or Odd Form of Delivery.",
      deepHelp: "Product Name is the clean label used later. The underlying Noun + Delivery stays saved separately.",
      chips: [productNameFrom(concept.productDelivery?.noun, concept.productDelivery?.delivery), `${capitalize(concept.productDelivery?.noun || "")} ${capitalize(concept.productDelivery?.delivery || "")}`].filter(Boolean),
      placeholder: "+ type final product name..."
    };
  }
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) {
    return {
      title: `${chipValue} · possible uses`,
      preview: `If ${productName} exists, then ${chipValue} could create...`,
      help: "Tap uses to save or remove them from this idea.",
      deepHelp: "Focused uses are specific ways this broad story material can turn into a beat, object, problem, proof, or consequence.",
      chips: baseChipBank.uses[chipValue] || baseChipBank.uses.default,
      placeholder: "+ type new possible use...",
      foot: "Saved uses show as a tiny count on the idea chip."
    };
  }
  if (sectionId === "ifExists") {
    return {
      title: "Choose If This Exists ideas",
      preview: `If ${productName} exists, then...`,
      help: "Select broad story material created by this product/system.",
      deepHelp: "Tap chip = select. Tap selected chip again = unselect. Hold an idea chip after saving to open possible uses.",
      chips: smartIfExistsChips(concept),
      placeholder: "+ type new idea...",
      foot: "Selected ideas glow and stick."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "who") {
    return {
      title: "Choose Who / What",
      preview: "[ Who / What ] KEEPS [ Action ] UNTIL [ Result ]",
      help: "Choose what keeps repeating inside the story engine.",
      deepHelp: "This can pull from the product name, noun, If This Exists ideas, or groups/characters.",
      chips: smartOddWhoChips(concept),
      placeholder: "+ type who / what..."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "action") {
    return {
      title: "Choose Action",
      preview: `${concept.oddPattern?.who || "[ Who / What ]"} KEEPS [ Action ] UNTIL [ Result ]`,
      help: "Choose the action that repeats again and again.",
      deepHelp: "Action can come from the product function, Weird Change, If This Exists uses, or visible consequences.",
      chips: smartOddActionChips(concept),
      placeholder: "+ type action..."
    };
  }
  if (sectionId === "oddPattern" && slotKey === "result") {
    return {
      title: "Choose Result",
      preview: `${concept.oddPattern?.who || "[ Who / What ]"} KEEPS ${concept.oddPattern?.action || "[ Action ]"} UNTIL [ Result ]`,
      help: "Choose the result the repeated pattern builds toward.",
      deepHelp: "Result can pull from the argument, Weird Change, If This Exists uses, and product consequences.",
      chips: smartOddResultChips(concept),
      placeholder: "+ type result..."
    };
  }
  if (sectionId === "episodeFocus") {
    const map = {
      type: ["Type of Person", "Character archetype, not character name.", baseChipBank.focusTypes],
      context: ["Context", "What is already true about them before the product causes trouble.", smartFocusContextChips(concept)],
      situation: ["Specific Situation", "The exact product-created story problem.", smartFocusSituationChips(concept)],
      consequence: ["Final Consequence", "Specific visible event, reveal, punishment, reversal, or physical result.", smartFocusConsequenceChips(concept)]
    };
    const [title, help, chips] = map[slotKey];
    return {
      title: `Choose ${title}`,
      preview: "[ Type of Person ] + [ Context ] + [ Specific Situation ] + [ Final Consequence ]",
      help,
      deepHelp: `${title} makes the broad concept usable before Environment and Writing. The stronger this is, the easier the next pages become.`,
      chips,
      placeholder: `+ type ${title.toLowerCase()}...`
    };
  }
  return { title: "Fill Slot", preview: "", help: "Choose or type a value.", chips: [], placeholder: "+ type new..." };
}

function chooseChip(chip) {
  const { sectionId, slotKey, chipValue } = promptContext;
  if (sectionId === "argument" && chip.includes("___")) {
    els.customInput.value = chip;
    els.customInput.focus();
    els.customInput.select();
    return;
  }
  if (sectionId === "ifExists" && slotKey === "ideas" && chipValue) {
    toggleFocusedUse(chipValue, chip);
    renderSlotPrompt();
    renderConcept();
    return;
  }
  if (sectionId === "ifExists" && slotKey === "ideas") {
    toggleIfExistsIdea(chip);
    renderSlotPrompt();
    renderConcept();
    return;
  }
  setSlotValue(sectionId, slotKey, chip);
  const nextSlot = autoNextSlot(sectionId, slotKey);
  pulseCurrentSlot(sectionId, slotKey);
  closeSlotPrompt();
  renderConcept();
  if (nextSlot) openNextSlotAfterRender(sectionId, nextSlot);
}
function autoNextSlot(sectionId, slotKey) {
  if (sectionId === "oddPattern" && slotKey === "who") return "action";
  if (sectionId === "oddPattern" && slotKey === "action") return "result";
  return null;
}

function openNextSlotAfterRender(sectionId, slotKey) {
  setTimeout(() => {
    const btn = els.activeCard.querySelector(`[data-section-id="${cssEscape(sectionId)}"][data-slot-key="${cssEscape(slotKey)}"]`);
    if (!btn || btn.disabled || btn.classList.contains("is-ghost")) return;
    const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
    activeSlotIndex = Math.max(0, slots.indexOf(btn));
    btn.classList.add("is-focused");
    openSlotPrompt(btn, "quick");
  }, 240);
}

function saveCustomChip() {
  if (!promptContext) return;
  const value = els.customInput.value.trim();
  if (!value) return;
  const key = `${promptContext.sectionId}:${promptContext.slotKey}`;
  if (!state.savedChips[key]) state.savedChips[key] = [];
  if (!state.savedChips[key].includes(value)) state.savedChips[key].push(value);
  chooseChip(value);
}

function previewChip(chip) {
  // Lightweight preview behavior for this prototype: turn the held chip into the custom input so the user can refine it.
  els.customInput.value = chip;
  els.customInput.focus();
  els.customInput.select();
}

function closeSlotPrompt() {
  promptContext = null;
  els.slotOverlay.classList.remove("is-open");
  els.slotOverlay.setAttribute("aria-hidden", "true");
  els.slotPrompt.classList.remove("is-deep");
  els.appShell.classList.remove("modal-open");
  activeCategoryId = null;
  focusedChipIndex = 0;
}

function getSlotValue(sectionId, slotKey) {
  const concept = activeConcept();
  switch (sectionId) {
    case "reliablePattern": return concept.reliablePattern?.[slotKey];
    case "breakIt": return slotKey === "thing" ? (concept.reliablePattern?.thing || concept.breakIt?.thing) : concept.breakIt?.[slotKey];
    case "topic": return concept.topic?.topic;
    case "argument": return concept.argument?.argument;
    case "formatBlend": return concept.formatBlend?.[slotKey];
    case "productDelivery": return concept.productDelivery?.[slotKey];
    case "ifExists": return concept.ifExists?.ideas || [];
    case "oddPattern": return concept.oddPattern?.[slotKey];
    case "episodeFocus": return concept.episodeFocus?.[slotKey];
    default: return "";
  }
}

function setSlotValue(sectionId, slotKey, value) {
  const concept = activeConcept();
  if (sectionId === "reliablePattern") {
    concept.reliablePattern ||= {};
    concept.reliablePattern[slotKey] = value;
    if (slotKey === "thing") {
      const category = findReliableCategory(value);
      concept.reliablePattern.thingCategory = category?.label || "Custom";
      concept.breakIt ||= {};
      concept.breakIt.thing = value;
    }
  }
  if (sectionId === "breakIt") {
    concept.breakIt ||= {};
    concept.breakIt.thing = concept.reliablePattern?.thing || concept.breakIt.thing || value;
    if (slotKey !== "thing") concept.breakIt[slotKey] = value;
  }
  if (sectionId === "topic") concept.topic = { topic: value };
  if (sectionId === "argument") concept.argument = { argument: value };
  if (sectionId === "formatBlend") {
    concept.formatBlend ||= {};
    concept.formatBlend[slotKey] = value;
    if (slotKey === "mainFormat" && concept.formatBlend.blendFormat && !(baseChipBank.blendFormats[value] || []).includes(concept.formatBlend.blendFormat)) {
      // Keep the old blend if custom, but let new suggestions change around it.
    }
  }
  if (sectionId === "productDelivery") {
    concept.productDelivery ||= {};
    concept.productDelivery[slotKey] = value;
    if ((slotKey === "noun" || slotKey === "delivery") && concept.productDelivery.noun && concept.productDelivery.delivery && !concept.productDelivery.productName) {
      concept.productDelivery.productName = productNameFrom(concept.productDelivery.noun, concept.productDelivery.delivery);
    }
  }
  if (sectionId === "oddPattern") {
    concept.oddPattern ||= { revealStep: 0 };
    concept.oddPattern[slotKey] = value;
    if (slotKey === "who") concept.oddPattern.revealStep = Math.max(concept.oddPattern.revealStep || 0, 1);
    if (slotKey === "action") concept.oddPattern.revealStep = Math.max(concept.oddPattern.revealStep || 0, 2);
    if (slotKey === "result") concept.oddPattern.revealStep = 2;
  }
  if (sectionId === "episodeFocus") {
    concept.episodeFocus ||= {};
    concept.episodeFocus[slotKey] = value;
  }
  touchProject();
}

function toggleIfExistsIdea(idea) {
  const concept = activeConcept();
  concept.ifExists ||= { ideas: [], focusedUses: {} };
  if (!Array.isArray(concept.ifExists.ideas)) concept.ifExists.ideas = [];
  const idx = concept.ifExists.ideas.indexOf(idea);
  if (idx >= 0) concept.ifExists.ideas.splice(idx, 1);
  else concept.ifExists.ideas.push(idea);
  touchProject();
}

function toggleFocusedUse(idea, use) {
  const concept = activeConcept();
  concept.ifExists ||= { ideas: [], focusedUses: {} };
  concept.ifExists.focusedUses ||= {};
  if (!concept.ifExists.focusedUses[idea]) concept.ifExists.focusedUses[idea] = [];
  const list = concept.ifExists.focusedUses[idea];
  const idx = list.indexOf(use);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(use);
  touchProject();
}

function focusOrOpenSlot() {
  const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
  if (!slots.length) return;
  slots.forEach(btn => btn.classList.remove("is-focused"));
  activeSlotIndex = clamp(activeSlotIndex, 0, slots.length - 1);
  slots[activeSlotIndex].classList.add("is-focused");
  openSlotPrompt(slots[activeSlotIndex], "quick");
}

function pulseCurrentSlot(sectionId, slotKey) {
  setTimeout(() => {
    const btn = els.activeCard.querySelector(`[data-section-id="${cssEscape(sectionId)}"][data-slot-key="${cssEscape(slotKey)}"]`);
    if (!btn) return;
    btn.classList.add("pulse");
    setTimeout(() => btn.classList.remove("pulse"), 650);
  }, 40);
}

function touchProject() {
  const project = activeProject();
  if (project) project.updatedAt = Date.now();
  saveState();
}

function countCompleteSections(concept) {
  return sectionDefs.filter(section => section.complete(concept || {})).length;
}

function renderEdges(concept) {
  const section = sectionDefs[activeSectionIndex];
  const complete = section.complete(concept);
  const hasNext = activeSectionIndex < sectionDefs.length - 1;
  const hasPrev = activeSectionIndex > 0;
  els.edgeUp.classList.toggle("is-on", hasNext && (complete || section.id === "oddPattern"));
  els.edgeDown.classList.toggle("is-on", hasPrev);
  els.edgeRight.classList.toggle("is-on", activeSectionIndex === sectionDefs.length - 1 || countCompleteSections(concept) >= 6);
}

function moveSection(delta) {
  if (isAnimatingSection) return;
  const concept = activeConcept();
  const section = sectionDefs[activeSectionIndex];

  if (delta > 0 && section.id === "oddPattern") {
    concept.oddPattern ||= { revealStep: 0 };
    const step = concept.oddPattern.revealStep || 0;
    if (step < 1 && concept.oddPattern.who) {
      concept.oddPattern.revealStep = 1;
      touchProject();
      animateToRendered("up");
      return;
    }
    if (step < 2 && concept.oddPattern.action) {
      concept.oddPattern.revealStep = 2;
      touchProject();
      animateToRendered("up");
      return;
    }
  }

  const next = clamp(activeSectionIndex + delta, 0, sectionDefs.length - 1);
  if (next === activeSectionIndex) return;
  activeSectionIndex = next;
  activeSlotIndex = 0;
  animateToRendered(delta > 0 ? "up" : "down");
}

function resetStageMotionVars() {
  els.activeCard.style.setProperty("--drag-x", "0px");
  els.activeCard.style.setProperty("--drag-y", "0px");
  els.activeCard.style.setProperty("--tilt-x", "0deg");
  els.conceptStage.style.setProperty("--peek-x", "0px");
  els.conceptStage.style.setProperty("--peek-y", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-x", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-y", "0px");
}

function animateToRendered(direction) {
  isAnimatingSection = true;
  els.conceptStage.classList.remove("animating-up", "animating-down", "animating-right", "settle-up", "settle-down", "settle-right");
  void els.conceptStage.offsetWidth;
  els.conceptStage.classList.add(direction === "up" ? "animating-up" : direction === "right" ? "animating-right" : "animating-down");
  setTimeout(() => {
    els.conceptStage.classList.remove("animating-up", "animating-down", "animating-right");
    resetStageMotionVars();
    renderConcept();
    els.conceptStage.classList.add(direction === "up" ? "settle-up" : direction === "right" ? "settle-right" : "settle-down");
    setTimeout(() => els.conceptStage.classList.remove("settle-up", "settle-down", "settle-right"), 360);
    isAnimatingSection = false;
  }, 430);
}

function trySendToEnvironment() {
  if (isAnimatingSection) return;
  els.appShell.classList.add("preparing-environment-transition");
  animateToRendered("right");
  setTimeout(() => switchScreen("environment", "concept-to-environment"), 300);
  setTimeout(() => els.appShell.classList.remove("preparing-environment-transition"), 760);
}

function startStageGesture(e) {
  if (e.target.closest("button, input, textarea")) return;
  dragStart = { x: e.clientX, y: e.clientY, t: Date.now(), active: true };
  els.conceptStage.setPointerCapture?.(e.pointerId);
}
function moveStageGesture(e) {
  if (!dragStart?.active) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
  const dampX = clamp(dx * 0.26, -64, 72);
  const dampY = clamp(dy * 0.30, -82, 82);
  els.activeCard.style.setProperty("--drag-x", `${dampX}px`);
  els.activeCard.style.setProperty("--drag-y", `${dampY}px`);
  els.activeCard.style.setProperty("--tilt-x", `${clamp(-dy / 26, -4, 4)}deg`);
  els.conceptStage.style.setProperty("--peek-x", `${clamp(dx * 0.10, -22, 22)}px`);
  els.conceptStage.style.setProperty("--peek-y", `${clamp(dy * 0.18, -36, 36)}px`);
  els.conceptStage.style.setProperty("--swipe-glow-x", `${clamp(dx * 0.20, -42, 42)}px`);
  els.conceptStage.style.setProperty("--swipe-glow-y", `${clamp(dy * 0.22, -48, 48)}px`);
}
function endStageGesture(e) {
  if (!dragStart?.active) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  const dt = Date.now() - dragStart.t;
  dragStart = null;
  resetStageMotionVars();
  if (dt > 1100 || (Math.abs(dx) < 42 && Math.abs(dy) < 42)) return;
  if (Math.abs(dx) > Math.abs(dy) && dx < -55) trySendToEnvironment();
  else if (Math.abs(dy) > Math.abs(dx)) dy < 0 ? moveSection(1) : moveSection(-1);
}
function cancelStageGesture() {
  dragStart = null;
  resetStageMotionVars();
}

function handleKeyboard(e) {
  const overlayOpen = els.slotOverlay.classList.contains("is-open") || els.projectOptions.classList.contains("is-open") || els.envPromptOverlay.classList.contains("is-open") || els.keyOverlay.classList.contains("is-open");
  const targetIsInput = e.target.matches("input, textarea");

  if (els.slotOverlay.classList.contains("is-open")) {
    handlePromptKeyboard(e);
    return;
  }
  if (overlayOpen) {
    if (e.key === "Escape") {
      closeSlotPrompt();
      closeOptions();
      closeEnvPrompt();
      closeStageOverlay(els.keyOverlay);
    }
    return;
  }
  if (targetIsInput) return;

  if (e.key === "?" || (e.key.toLowerCase() === "k" && e.metaKey)) {
    openStageOverlay(els.keyOverlay);
    return;
  }

  if (currentScreen === "hub") {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") focusProject(1);
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") focusProject(-1);
    if (e.key === "Enter") switchScreen("concept");
    if (e.key.toLowerCase() === "n") createAndOpenBoard();
    if (e.key.toLowerCase() === "r") openOptions(activeProjectId);
    if (e.key.toLowerCase() === "d") duplicateFocusedProject();
    if (e.key === "Delete" || e.key === "Backspace") openOptions(activeProjectId);
    return;
  }

  if (currentScreen === "concept") {
    if (e.key === "ArrowUp") { e.preventDefault(); moveSection(-1); }
    if (e.key === "ArrowDown") { e.preventDefault(); moveSection(1); }
    if (e.key === "ArrowRight") { e.preventDefault(); trySendToEnvironment(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); moveSection(-1); }
    if (e.key === "Enter") { e.preventDefault(); focusOrOpenSlot(); }
    if (e.key === "Escape") switchScreen("hub");
    if (e.key === "Tab") { e.preventDefault(); cycleSlot(e.shiftKey ? -1 : 1); }
    return;
  }

  if (currentScreen === "environment") {
    handleEnvironmentKeyboard(e);
  }
}

function handlePromptKeyboard(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeSlotPrompt();
    return;
  }
  if (e.key === "Tab") return;
  if (e.target.matches("input")) return;
  const chips = [...els.chipCloud.querySelectorAll(".chip-btn")];
  if (!chips.length) return;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    e.preventDefault();
    focusedChipIndex = clamp(focusedChipIndex + 1, 0, chips.length - 1);
    renderSlotPrompt();
    els.chipCloud.querySelectorAll(".chip-btn")[focusedChipIndex]?.focus();
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    focusedChipIndex = clamp(focusedChipIndex - 1, 0, chips.length - 1);
    renderSlotPrompt();
    els.chipCloud.querySelectorAll(".chip-btn")[focusedChipIndex]?.focus();
  }
  if (e.key === "Enter") {
    e.preventDefault();
    const chip = chips[focusedChipIndex]?.dataset.chip;
    if (chip) chooseChip(chip);
  }
}

function cycleSlot(delta) {
  const slots = [...els.activeCard.querySelectorAll("[data-slot-key]:not(:disabled):not(.is-locked):not(.is-ghost)")];
  if (!slots.length) return;
  activeSlotIndex = (activeSlotIndex + delta + slots.length) % slots.length;
  slots.forEach((btn, index) => btn.classList.toggle("is-focused", index === activeSlotIndex));
  slots[activeSlotIndex].scrollIntoView?.({ block: "nearest", inline: "nearest", behavior: "smooth" });
}

function focusProject(delta) {
  focusedProjectIndex = clamp(focusedProjectIndex + delta, 0, state.projects.length - 1);
  activeProjectId = state.projects[focusedProjectIndex]?.id || activeProjectId;
  saveState();
  renderHub();
  const card = els.projectList.querySelector(`[data-project-id="${cssEscape(activeProjectId)}"]`);
  card?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function openStageOverlay(overlay) {
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
}
function closeStageOverlay(overlay) {
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
}


/* Environment Builder */
function activeEnvironment() {
  const project = activeProject();
  if (!project.environment) {
    project.environment = {
      name: "",
      items: [],
      snap: true
    };
  }
  if (!Array.isArray(project.environment.items)) project.environment.items = [];
  if (project.environment.snap === undefined) project.environment.snap = true;
  snapEnabled = Boolean(project.environment.snap);
  return project.environment;
}

function renderEnvironment() {
  const project = activeProject();
  if (!project) return;
  const env = activeEnvironment();
  els.environmentProjectTitle.textContent = project.name;
  els.environmentNameInput.value = env.name || "";
  els.gridWatermark.textContent = env.name || "Environment";
  els.environmentStage.classList.toggle("has-grid", Boolean(env.name));
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  renderEnvironmentItems();
  saveState();
  if (!env.name) setTimeout(() => els.environmentNameInput.focus(), 220);
}

function saveEnvironmentName() {
  const env = activeEnvironment();
  const next = els.environmentNameInput.value.trim();
  if (!next) return;
  env.name = next;
  touchProject();
  renderEnvironment();
}

function handleEnvironmentNameKeydown(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    saveEnvironmentName();
  }
  if (e.key === "Escape") switchScreen("concept");
}

function renderEnvironmentItems() {
  const env = activeEnvironment();
  const existing = [...els.environmentGrid.querySelectorAll(".env-item")];
  existing.forEach(el => el.remove());
  env.items.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `env-item ${item.type || "object"}`;
    btn.dataset.itemId = item.id;
    btn.dataset.kindIcon = envIcon(item.type);
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.textContent = item.name || item.type;
    btn.classList.toggle("is-selected", item.id === selectedEnvItemId);
    btn.addEventListener("click", e => {
      e.stopPropagation();
      selectedEnvItemId = item.id;
      renderEnvironmentItems();
    });
    btn.addEventListener("dblclick", e => {
      e.stopPropagation();
      openEnvPrompt("edit", item.id);
    });
    btn.addEventListener("pointerdown", e => startEnvItemDrag(e, item.id));
    els.environmentGrid.appendChild(btn);
  });
  els.gridHint.textContent = env.items.length ? "Tap item to select. Drag to move. Double tap to edit. Hold empty grid to add." : "Hold empty grid to add. Drag items to stage them.";
}

function envIcon(type) {
  return { person: "👤", object: "▣", camera: "◉", path: "↝" }[type] || "▣";
}

function handleEnvironmentKeyboard(e) {
  const env = activeEnvironment();
  const targetIsInput = e.target.matches("input, textarea");
  if (targetIsInput) return;
  if (e.key === "Escape") { e.preventDefault(); switchScreen("concept"); return; }
  if (e.key.toLowerCase() === "s") { e.preventDefault(); toggleSnap(); return; }
  if (e.key === "Enter") { e.preventDefault(); selectedEnvItemId ? openEnvPrompt("edit", selectedEnvItemId) : openEnvPrompt("add"); return; }
  if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); deleteSelectedEnvItem(); return; }
  if (e.key === " ") { e.preventDefault(); playEnvironmentPreview(); return; }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    const item = env.items.find(it => it.id === selectedEnvItemId) || env.items[0];
    if (!item) return;
    selectedEnvItemId = item.id;
    const step = e.shiftKey ? 5 : 1;
    if (e.key === "ArrowLeft") item.x = clamp(item.x - step, 4, 96);
    if (e.key === "ArrowRight") item.x = clamp(item.x + step, 4, 96);
    if (e.key === "ArrowUp") item.y = clamp(item.y - step, 4, 96);
    if (e.key === "ArrowDown") item.y = clamp(item.y + step, 4, 96);
    touchProject();
    renderEnvironmentItems();
  }
}

function toggleSnap() {
  const env = activeEnvironment();
  snapEnabled = !snapEnabled;
  env.snap = snapEnabled;
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  touchProject();
}

function startGridPointer(e) {
  if (e.target.closest("button, input, textarea, .env-item")) return;
  pendingEnvPoint = pointFromGridEvent(e);
  clearTimeout(gridHoldTimer);
  gridHoldFired = false;
  gridHoldTimer = setTimeout(() => {
    gridHoldFired = true;
    openEnvPrompt("add");
  }, LONG_PRESS_MS);
}

function moveGridPointer(e) {
  if (!gridHoldTimer) return;
  const p = pointFromGridEvent(e);
  const moved = Math.abs(p.x - pendingEnvPoint.x) + Math.abs(p.y - pendingEnvPoint.y);
  if (moved > 4) {
    clearTimeout(gridHoldTimer);
    gridHoldTimer = null;
  }
}

function endGridPointer(e) {
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  if (!gridHoldFired && e.target === els.environmentGrid) {
    selectedEnvItemId = null;
    renderEnvironmentItems();
  }
  setTimeout(() => gridHoldFired = false, 0);
}

function cancelGridPointer() {
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  gridHoldFired = false;
}

function startEnvItemDrag(e, itemId) {
  e.stopPropagation();
  clearTimeout(gridHoldTimer);
  const env = activeEnvironment();
  const item = env.items.find(it => it.id === itemId);
  if (!item) return;
  selectedEnvItemId = itemId;
  envDrag = { itemId, startX: e.clientX, startY: e.clientY, moved: false };
  const el = e.currentTarget;
  el.setPointerCapture?.(e.pointerId);
  el.classList.add("is-dragging");
  els.environmentGrid.classList.add("is-dragging");
}

function moveEnvItem(e) {
  if (!envDrag) return;
}

function moveGridPointerItem(e) {
  if (!envDrag) return;
}

function endEnvItem(e) {
  if (!envDrag) return;
}

function startGridDragPoint(e) {
  return pointFromGridEvent(e);
}

// shared grid pointer move also updates active item drag
const originalMoveGridPointer = moveGridPointer;
moveGridPointer = function(e) {
  if (envDrag) {
    const env = activeEnvironment();
    const item = env.items.find(it => it.id === envDrag.itemId);
    if (!item) return;
    let point = pointFromGridEvent(e);
    if (snapEnabled && !e.shiftKey) point = snapPoint(point);
    item.x = point.x;
    item.y = point.y;
    envDrag.moved = true;
    renderEnvironmentItems();
    const el = els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`);
    el?.classList.add("is-dragging");
    els.environmentGrid.classList.add("is-dragging");
    return;
  }
  originalMoveGridPointer(e);
};

const originalEndGridPointer = endGridPointer;
endGridPointer = function(e) {
  if (envDrag) {
    const draggedId = envDrag.itemId;
    envDrag = null;
    els.environmentGrid.classList.remove("is-dragging");
    selectedEnvItemId = draggedId;
    touchProject();
    renderEnvironmentItems();
    return;
  }
  originalEndGridPointer(e);
};

function pointFromGridEvent(e) {
  const rect = els.environmentGrid.getBoundingClientRect();
  return {
    x: clamp(((e.clientX - rect.left) / rect.width) * 100, 4, 96),
    y: clamp(((e.clientY - rect.top) / rect.height) * 100, 6, 94)
  };
}

function snapPoint(point) {
  return {
    x: clamp(Math.round(point.x / 5) * 5, 4, 96),
    y: clamp(Math.round(point.y / 5) * 5, 6, 94)
  };
}

function openEnvPrompt(mode = "add", itemId = null) {
  const env = activeEnvironment();
  editingEnvItemId = itemId;
  const item = itemId ? env.items.find(it => it.id === itemId) : null;
  currentEnvType = item?.type || currentEnvType || "person";
  els.envPromptEyebrow.textContent = mode === "edit" ? "Edit Grid Item" : "Add to Environment";
  els.envPromptTitle.textContent = mode === "edit" ? `Edit ${item?.name || "item"}` : "Add to Environment";
  els.envPromptHelp.textContent = mode === "edit" ? "Rename, change type, or delete this grid item." : "Choose People, Objects, Camera, or Path, then type the name.";
  els.envItemInput.value = item?.name || "";
  els.deleteEnvItemBtn.style.display = mode === "edit" ? "block" : "none";
  setEnvType(currentEnvType);
  els.envPromptOverlay.classList.add("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");
  setTimeout(() => els.envItemInput.focus(), 70);
}

function setEnvType(type) {
  currentEnvType = type || "person";
  els.envChoiceRow.querySelectorAll(".env-type").forEach(btn => btn.classList.toggle("is-selected", btn.dataset.envType === currentEnvType));
  const placeholders = {
    person: "Maya, interviewer, mom, host...",
    object: "phone, receipt, school app, mic...",
    camera: "main camera, hallway camera...",
    path: "walk path, fall path, exit path..."
  };
  els.envItemInput.placeholder = placeholders[currentEnvType] || "type name...";
}

function closeEnvPrompt() {
  els.envPromptOverlay.classList.remove("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  editingEnvItemId = null;
}

function saveEnvItemFromPrompt() {
  const env = activeEnvironment();
  const name = els.envItemInput.value.trim() || defaultEnvName(currentEnvType);
  if (editingEnvItemId) {
    const item = env.items.find(it => it.id === editingEnvItemId);
    if (item) {
      item.name = name;
      item.type = currentEnvType;
      selectedEnvItemId = item.id;
    }
  } else {
    let point = pendingEnvPoint || { x: 50, y: 50 };
    if (snapEnabled) point = snapPoint(point);
    const item = {
      id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      type: currentEnvType,
      name,
      x: point.x,
      y: point.y
    };
    env.items.push(item);
    selectedEnvItemId = item.id;
  }
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function defaultEnvName(type) {
  return { person: "New Person", object: "New Object", camera: "Camera", path: "Path" }[type] || "New Item";
}

function deleteEnvItemFromPrompt() {
  if (!editingEnvItemId) return closeEnvPrompt();
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== editingEnvItemId);
  if (selectedEnvItemId === editingEnvItemId) selectedEnvItemId = null;
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function deleteSelectedEnvItem() {
  if (!selectedEnvItemId) return;
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== selectedEnvItemId);
  selectedEnvItemId = null;
  touchProject();
  renderEnvironmentItems();
}

function playEnvironmentPreview() {
  els.gridShell.classList.add("env-play-pulse");
  setTimeout(() => els.gridShell.classList.remove("env-play-pulse"), 820);
}

/* Smart chips */
function smartExpectationChips(thing) {
  return unique([...(baseChipBank.expectations[thing] || baseChipBank.expectations.default), ...baseChipBank.expectations.default]);
}
function smartWeirdChangeChips(thing, expectation) {
  const base = baseChipBank.weirdChanges[thing] || baseChipBank.weirdChanges.default;
  const expectationBased = expectation ? [`stops ${expectation}`, `exposes who expected it to ${expectation}`, `punishes people for expecting it to ${expectation}`] : [];
  return unique([...base, ...expectationBased, ...baseChipBank.weirdChanges.default]);
}
function smartTopicChips(concept) {
  const text = `${concept.reliablePattern?.thing || ""} ${concept.breakIt?.weirdChange || ""}`.toLowerCase();
  const smart = [];
  if (text.includes("proof") || text.includes("receipt") || text.includes("expose")) smart.push("proof", "embarrassment", "lying");
  if (text.includes("beauty") || text.includes("lash") || text.includes("wig")) smart.push("beauty", "image", "status");
  if (text.includes("control") || text.includes("remote")) smart.push("control", "power", "responsibility");
  if (text.includes("aunt") || text.includes("disrespect")) smart.push("respect", "family image", "guilt");
  return unique([...smart, ...baseChipBank.topics]);
}
function smartNounChips(concept) {
  return unique([concept.topic?.topic, concept.reliablePattern?.thing, ...(concept.ifExists?.ideas || []), ...baseChipBank.nouns].filter(Boolean));
}
function smartIfExistsChips(concept) {
  const product = concept.productDelivery || {};
  const noun = product.noun || "";
  const delivery = product.delivery || "";
  const chips = [];
  if (noun.includes("sneaky") || delivery.toLowerCase() === "uber") chips.push(...baseChipBank.ifExistsDefaults);
  if (delivery.toLowerCase().includes("app")) chips.push("notifications", "public screenshots", "wrong recipient", "account settings", "receipts", "location sharing");
  if (delivery.toLowerCase().includes("test")) chips.push("passing scores", "failed results", "retakes", "cheating", "test proctors", "public scoreboards");
  if (delivery.toLowerCase().includes("detector")) chips.push("false alarms", "detector beeping", "evidence lights", "calibration", "people avoiding sensors");
  return unique([...chips, ...baseChipBank.ifExistsDefaults, "rules", "bad reviews", "proof", "fake profiles", "customer service"]);
}
function smartOddWhoChips(concept) {
  return unique([...(concept.ifExists?.ideas || []), concept.productDelivery?.productName, concept.productDelivery?.noun, concept.reliablePattern?.thing, ...baseChipBank.oddWho].filter(Boolean));
}
function smartOddActionChips(concept) {
  const uses = Object.values(concept.ifExists?.focusedUses || {}).flat();
  return unique([concept.breakIt?.weirdChange, ...uses, ...baseChipBank.oddActions].filter(Boolean));
}
function smartOddResultChips(concept) {
  const argument = concept.argument?.argument;
  const argResults = argument ? [`${argument.toLowerCase().replace(/[.!?]$/, "")}`, "the argument becomes visible"] : [];
  return unique([...(concept.ifExists?.ideas || []), concept.breakIt?.weirdChange, ...argResults, ...baseChipBank.oddResults].filter(Boolean));
}
function smartFocusContextChips(concept) {
  return unique([concept.argument?.argument, concept.topic?.topic ? `they are already dealing with ${concept.topic.topic}` : null, ...baseChipBank.focusContexts].filter(Boolean));
}
function smartFocusSituationChips(concept) {
  const product = concept.productDelivery?.productName || "the product";
  return unique([`${product} creates proof at the wrong time`, `${product} exposes the wrong person`, ...(concept.ifExists?.ideas || []).map(idea => `${idea} becomes the problem`), ...baseChipBank.focusSituations]);
}
function smartFocusConsequenceChips(concept) {
  return unique([...(concept.ifExists?.ideas || []).map(idea => `${idea} becomes public`), ...baseChipBank.focusConsequences]);
}

function findReliableCategory(value) {
  return baseChipBank.reliableThing.categories.find(cat => cat.chips.includes(value));
}

/* Summaries */
function summaryReliable(concept) {
  const r = concept.reliablePattern || {};
  if (!r.thing && !r.expectation) return "Not filled yet.";
  return `${r.thing || "[ Thing / Situation ]"} ALWAYS ${r.expectation || "[ Expectation ]"}`;
}
function summaryBreak(concept) {
  const b = concept.breakIt || {};
  const thing = concept.reliablePattern?.thing || b.thing || "[ Thing / Situation ]";
  if (!b.weirdChange) return "Not filled yet.";
  return `WHAT IF ${thing} SUDDENLY ${b.weirdChange} INSTEAD`;
}
function summaryFormat(concept) {
  const f = concept.formatBlend || {};
  if (!f.mainFormat && !f.blendFormat) return "Not filled yet.";
  return `FILMED LIKE ${f.mainFormat || "[ Main Format ]"} BUT STRUCTURED LIKE ${f.blendFormat || "[ Blend Format ]"}`;
}
function summaryProduct(concept) {
  const p = concept.productDelivery || {};
  if (!p.noun && !p.delivery) return "Not filled yet.";
  return `${p.noun || "[ Noun ]"} + ${p.delivery || "[ Odd Form of Delivery ]"} = ${p.productName || productNameFrom(p.noun, p.delivery) || "Product"}`;
}
function summaryIfExists(concept) {
  const ideas = concept.ifExists?.ideas || [];
  if (!ideas.length) return "Not filled yet.";
  return ideas.map(idea => {
    const uses = concept.ifExists?.focusedUses?.[idea] || [];
    return uses.length ? `${idea} (${uses.length} uses)` : idea;
  }).join(", ");
}
function summaryOdd(concept) {
  const o = concept.oddPattern || {};
  if (!o.who && !o.action && !o.result) return "Not filled yet.";
  return `${o.who || "[ Who / What ]"} KEEPS ${o.action || "[ Action ]"} UNTIL ${o.result || "[ Result ]"}`;
}
function summaryEpisode(concept) {
  const e = concept.episodeFocus || {};
  if (!e.type && !e.context && !e.situation && !e.consequence) return "Not filled yet.";
  return `${e.type || "[ Type of Person ]"} + ${e.context || "[ Context ]"} + ${e.situation || "[ Specific Situation ]"} + ${e.consequence || "[ Final Consequence ]"}`;
}

/* Utilities */
function productNameFrom(noun, delivery) {
  if (!noun || !delivery) return "";
  return `${titleCase(noun)} ${titleCase(delivery)}`.replace(/\s+/g, " ").trim();
}
function timeAgo(ts) {
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
function unique(list) { return [...new Set(list.filter(Boolean).map(item => String(item).trim()).filter(Boolean))]; }
function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}
function escapeAttr(value = "") { return escapeHTML(value); }
function titleCase(value = "") {
  return String(value).split(/\s+/).map(word => word ? word[0].toUpperCase() + word.slice(1) : "").join(" ");
}
function capitalize(value = "") {
  const str = String(value).trim();
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}

function cssEscape(value = "") {
  if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(String(value));
  return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}


/* MOBILE TEST 20 PATCH: build from mobile_test_18 base, people system only */
let personPromptMode = "choose";
let personDraft = null;
let activePersonId = null;
let bodyEditorMode = "body";
let bodyHoldTimer = null;
let bodyPreviewSwipe = null;
let lastEnvDragEndedAt = 0;
let startedItemDragMoved = false;

const BODY_PARTS = [
  { id: "head", label: "Head" },
  { id: "brain", label: "Brain" },
  { id: "neck", label: "Neck" },
  { id: "chest", label: "Chest" },
  { id: "torso", label: "Torso" },
  { id: "leftArm", label: "Left Arm" },
  { id: "rightArm", label: "Right Arm" },
  { id: "leftHand", label: "Left Hand" },
  { id: "rightHand", label: "Right Hand" },
  { id: "hips", label: "Hips" },
  { id: "leftLeg", label: "Left Leg" },
  { id: "rightLeg", label: "Right Leg" },
  { id: "leftFoot", label: "Left Foot" },
  { id: "rightFoot", label: "Right Foot" }
];

const SKIN_SWATCHES = [
  { name: "deep brown", value: "#4b2b1f" },
  { name: "brown", value: "#6f422f" },
  { name: "golden brown", value: "#9a6449" },
  { name: "tan", value: "#bd8662" },
  { name: "light", value: "#d6a47d" }
];

function ensurePeoplePromptMount() {
  const modal = els.envPromptOverlay?.querySelector(".env-prompt");
  if (!modal || document.getElementById("peoplePromptMount")) return;
  const mount = document.createElement("div");
  mount.id = "peoplePromptMount";
  mount.className = "people-prompt-mount";
  els.envChoiceRow.insertAdjacentElement("afterend", mount);
}

const originalInitForMobile20 = init;
init = function() {
  ensurePeoplePromptMount();
  renderHub();
  renderConcept();
  bindEvents();
  saveState();
};

function newBlankPersonData() {
  return {
    name: "",
    role: "",
    motion: "still",
    gender: "",
    skinColor: "",
    setupComplete: false,
    selectedParts: [],
    parts: {},
    clothingGroups: [],
    heldObjects: []
  };
}

function ensurePersonData(item) {
  if (!item.person) item.person = newBlankPersonData();
  const p = item.person;
  if (!p.parts) p.parts = {};
  if (!Array.isArray(p.selectedParts)) p.selectedParts = [];
  if (!Array.isArray(p.clothingGroups)) p.clothingGroups = [];
  if (!Array.isArray(p.heldObjects)) p.heldObjects = [];
  BODY_PARTS.forEach(part => {
    if (!p.parts[part.id]) p.parts[part.id] = { state: "", image: "", stencil: "", clothing: [] };
    if (!Array.isArray(p.parts[part.id].clothing)) p.parts[part.id].clothing = [];
  });
  p.setupComplete = Boolean(p.gender && p.skinColor);
  return p;
}

function currentPersonItem() {
  const env = activeEnvironment();
  return env.items.find(item => item.id === activePersonId) || null;
}

function activePersonData() {
  const item = currentPersonItem();
  if (item) return ensurePersonData(item);
  if (!personDraft) personDraft = newBlankPersonData();
  BODY_PARTS.forEach(part => {
    if (!personDraft.parts[part.id]) personDraft.parts[part.id] = { state: "", image: "", stencil: "", clothing: [] };
  });
  return personDraft;
}

function personDisplayName(item) {
  const p = ensurePersonData(item);
  const name = p.name?.trim();
  const role = p.role?.trim();
  if (name && role) return `${name} AS ${role}`;
  if (name) return name;
  if (role) return role;
  return "person";
}

function promptMount() {
  ensurePeoplePromptMount();
  return document.getElementById("peoplePromptMount");
}

function showDefaultEnvControls(show) {
  [els.envChoiceRow, els.envItemInput, els.saveEnvItemBtn, els.deleteEnvItemBtn].forEach(el => {
    if (el) el.classList.toggle("is-hidden-soft", !show);
  });
}

openEnvPrompt = function(mode = "add", itemId = null) {
  const env = activeEnvironment();
  editingEnvItemId = itemId;
  const item = itemId ? env.items.find(it => it.id === itemId) : null;
  const mount = promptMount();
  if (mount) mount.innerHTML = "";

  els.envPromptOverlay.classList.add("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "false");
  els.appShell.classList.add("modal-open");

  if (mode === "person" || item?.type === "person") {
    activePersonId = item?.id || itemId;
    personPromptMode = "person-quick";
    bodyEditorMode = "body";
    showDefaultEnvControls(false);
    renderPersonQuickPrompt();
    return;
  }

  if (mode === "add") {
    activePersonId = null;
    personDraft = newBlankPersonData();
    personPromptMode = "choose";
    showDefaultEnvControls(false);
    renderEnvironmentAddChoice();
    return;
  }

  // Object/camera/path are intentionally not built in this pass.
  showDefaultEnvControls(false);
  els.envPromptEyebrow.textContent = "Later Prompt";
  els.envPromptTitle.textContent = "People system first";
  els.envPromptHelp.textContent = "Objects, cameras, and paths stay parked until the people system feels right.";
  mount.innerHTML = `<button class="option-btn" id="backToEnvChoice" type="button">Back</button>`;
  mount.querySelector("#backToEnvChoice")?.addEventListener("click", renderEnvironmentAddChoice);
};

function renderEnvironmentAddChoice() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "choose";
  editingEnvItemId = null;
  activePersonId = null;
  els.envPromptEyebrow.textContent = "Environment Prompt";
  els.envPromptTitle.textContent = "Add to Environment";
  els.envPromptHelp.textContent = "What are you adding here?";
  showDefaultEnvControls(false);
  mount.innerHTML = `
    <div class="env-choice-grid locked-choice-grid">
      <button class="env-big-choice" id="choosePeoplePrompt" type="button"><span>People</span><small>usable now</small></button>
      <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Objects</span><small>next pass</small></button>
      <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Camera</span><small>next pass</small></button>
      <button class="env-big-choice is-disabled" type="button" aria-disabled="true"><span>Path</span><small>next pass</small></button>
    </div>
  `;
  mount.querySelector("#choosePeoplePrompt")?.addEventListener("click", () => {
    personDraft = newBlankPersonData();
    activePersonId = null;
    renderPersonQuickPrompt();
  });
}

function renderPersonQuickPrompt() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "person-quick";
  const item = currentPersonItem();
  const person = activePersonData();
  els.envPromptEyebrow.textContent = item ? "Person Prompt" : "Add Person";
  els.envPromptTitle.textContent = item ? "Person Preview" : "Person";
  els.envPromptHelp.textContent = "Name can be filled now or later. Swipe up on the body preview to build the body. Swipe down to return to the grid.";
  showDefaultEnvControls(false);
  mount.innerHTML = `
    <div class="person-quick-card">
      ${item ? `<button class="motion-pill" id="openMotionPrompt" type="button">Motion: ${escapeHTML(person.motion || "still")}</button>` : ""}
      <div class="role-sentence" aria-label="Name as role">
        <input id="personNameInput" class="sentence-input" type="text" placeholder="name" value="${escapeAttr(person.name || "")}" />
        <span>AS</span>
        <input id="personRoleInput" class="sentence-input" type="text" placeholder="role" value="${escapeAttr(person.role || "")}" />
      </div>
      <button class="mini-body-preview ${person.gender ? `is-${escapeAttr(person.gender)}` : ""}" id="miniBodyPreview" type="button" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
        ${renderMiniBodyFigure(person)}
        <span class="preview-hint">Swipe up for Body Builder</span>
      </button>
      <div class="option-grid person-actions">
        <button class="option-btn" id="savePersonQuickBtn" type="button">${item ? "Save Person" : "Place Person"}</button>
        <button class="option-btn" id="openBodyBuilderBtn" type="button">Body Builder</button>
        ${item ? `<button class="option-btn danger" id="deletePersonBtn" type="button">Delete</button>` : `<button class="option-btn" id="cancelPersonBtn" type="button">Cancel</button>`}
      </div>
    </div>
  `;
  const nameInput = mount.querySelector("#personNameInput");
  const roleInput = mount.querySelector("#personRoleInput");
  const sync = () => { person.name = nameInput.value.trim(); person.role = roleInput.value.trim(); updatePersonGridLabel(); touchProject(); };
  nameInput.addEventListener("input", sync);
  roleInput.addEventListener("input", sync);
  mount.querySelector("#savePersonQuickBtn")?.addEventListener("click", savePersonQuick);
  mount.querySelector("#openBodyBuilderBtn")?.addEventListener("click", () => openBodyBuilderWithGlow());
  mount.querySelector("#deletePersonBtn")?.addEventListener("click", deleteCurrentPerson);
  mount.querySelector("#cancelPersonBtn")?.addEventListener("click", closeEnvPrompt);
  mount.querySelector("#openMotionPrompt")?.addEventListener("click", renderMotionPrompt);
  bindMiniBodySwipe(mount.querySelector("#miniBodyPreview"));
}

function renderMiniBodyFigure(person) {
  const skin = person.skinColor || "#7b523d";
  const gender = person.gender || "neutral";
  return `
    <div class="mini-body-figure ${gender}" style="--skin-color:${escapeAttr(skin)}">
      <span class="mini-head"></span>
      <span class="mini-chest"></span>
      <span class="mini-torso"></span>
      <span class="mini-hips"></span>
      <span class="mini-arm left"></span>
      <span class="mini-arm right"></span>
      <span class="mini-leg left"></span>
      <span class="mini-leg right"></span>
    </div>
  `;
}

function bindMiniBodySwipe(el) {
  if (!el) return;
  el.addEventListener("pointerdown", e => {
    bodyPreviewSwipe = { x: e.clientX, y: e.clientY, t: Date.now() };
    el.setPointerCapture?.(e.pointerId);
    el.classList.add("is-touching");
  });
  el.addEventListener("pointerup", e => {
    if (!bodyPreviewSwipe) return;
    const dy = e.clientY - bodyPreviewSwipe.y;
    const dx = e.clientX - bodyPreviewSwipe.x;
    el.classList.remove("is-touching");
    bodyPreviewSwipe = null;
    if (Math.abs(dy) > Math.abs(dx) && dy < -35) openBodyBuilderWithGlow();
    if (Math.abs(dy) > Math.abs(dx) && dy > 35) closeEnvPrompt();
  });
  el.addEventListener("pointercancel", () => {
    bodyPreviewSwipe = null;
    el.classList.remove("is-touching");
  });
}

function savePersonQuick() {
  const person = activePersonData();
  const mount = promptMount();
  const nameInput = mount?.querySelector("#personNameInput");
  const roleInput = mount?.querySelector("#personRoleInput");
  if (nameInput) person.name = nameInput.value.trim();
  if (roleInput) person.role = roleInput.value.trim();
  const env = activeEnvironment();
  let item = currentPersonItem();
  if (!item) {
    let point = pendingEnvPoint || { x: 50, y: 50 };
    if (snapEnabled) point = snapPoint(point);
    item = {
      id: `env_${Date.now()}_${Math.random().toString(16).slice(2)}`,
      type: "person",
      name: person.name || person.role || "Person",
      x: point.x,
      y: point.y,
      person: structuredClone(person)
    };
    env.items.push(item);
    activePersonId = item.id;
    selectedEnvItemId = item.id;
    personDraft = null;
  } else {
    item.name = person.name || person.role || "Person";
  }
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function updatePersonGridLabel() {
  const item = currentPersonItem();
  if (!item) return;
  const p = ensurePersonData(item);
  item.name = p.name || p.role || "Person";
  selectedEnvItemId = item.id;
  renderEnvironmentItems();
}

function deleteCurrentPerson() {
  if (!activePersonId) return closeEnvPrompt();
  const env = activeEnvironment();
  env.items = env.items.filter(item => item.id !== activePersonId);
  selectedEnvItemId = null;
  activePersonId = null;
  touchProject();
  closeEnvPrompt();
  renderEnvironment();
}

function openBodyBuilderWithGlow() {
  const overlay = els.envPromptOverlay.querySelector(".env-prompt");
  overlay?.classList.add("body-expand-glow");
  setTimeout(() => overlay?.classList.remove("body-expand-glow"), 520);
  renderBodyBuilder();
}

function renderBodyBuilder() {
  const mount = promptMount();
  if (!mount) return;
  personPromptMode = "body-builder";
  const person = activePersonData();
  els.envPromptEyebrow.textContent = person.setupComplete ? (bodyEditorMode === "object" ? "Object Mode" : "Body Mode") : "First-Time Setup";
  els.envPromptTitle.textContent = person.setupComplete ? "Body Builder" : "Build the Body";
  els.envPromptHelp.textContent = person.setupComplete
    ? "Tap body parts to multi-select. Hold the editor background to switch Body Mode / Object Mode."
    : "Choose gender and skin color once. After this, the body builder opens directly.";
  showDefaultEnvControls(false);
  if (!person.setupComplete) {
    mount.innerHTML = renderBodySetup(person);
    bindBodySetupControls(mount);
    return;
  }
  mount.innerHTML = `
    <div class="body-builder ${bodyEditorMode === "object" ? "object-mode" : "body-mode"}" id="bodyBuilderPanel">
      <div class="body-builder-topline">
        <button class="ghost-chip" id="backToPersonQuick" type="button">↓ Preview</button>
        <span class="mode-pill">${bodyEditorMode === "object" ? "Object Mode: clothing / held items" : "Body Mode: state / image / stencil"}</span>
      </div>
      <div class="body-editor-grid">
        <div class="body-canvas-wrap">
          <div class="selected-body-group-box" id="selectedBodyGroupBox"></div>
          ${renderBodyFigure(person)}
        </div>
        <div class="part-edit-panel">
          ${bodyEditorMode === "object" ? renderObjectModeControls(person) : renderBodyModeControls(person)}
        </div>
      </div>
    </div>
  `;
  bindBodyBuilderControls(mount, person);
  requestAnimationFrame(updateSelectedBodyGroupBox);
}

function renderBodySetup(person) {
  return `
    <div class="body-setup-card">
      <p class="setup-label">Gender</p>
      <div class="setup-chip-row" id="genderRow">
        <button class="chip-btn setup-chip ${person.gender === "female" ? "is-selected" : ""}" data-gender="female" type="button">Female</button>
        <button class="chip-btn setup-chip ${person.gender === "male" ? "is-selected" : ""}" data-gender="male" type="button">Male</button>
      </div>
      <p class="setup-label">Skin Color</p>
      <div class="skin-row" id="skinRow">
        ${SKIN_SWATCHES.map(s => `<button class="skin-swatch ${person.skinColor === s.value ? "is-selected" : ""}" data-skin="${escapeAttr(s.value)}" type="button" aria-label="${escapeAttr(s.name)}" style="--swatch:${escapeAttr(s.value)}"></button>`).join("")}
      </div>
      <div class="setup-preview-shell">
        <button class="mini-body-preview setup-preview ${person.gender ? `is-${escapeAttr(person.gender)}` : ""}" type="button" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">${renderMiniBodyFigure(person)}</button>
      </div>
      <div class="option-grid">
        <button class="option-btn" id="finishBodySetup" type="button">Build Body</button>
        <button class="option-btn" id="bodySetupBack" type="button">Back</button>
      </div>
    </div>
  `;
}

function bindBodySetupControls(mount) {
  const person = activePersonData();
  mount.querySelectorAll("[data-gender]").forEach(btn => btn.addEventListener("click", () => {
    person.gender = btn.dataset.gender;
    person.setupComplete = Boolean(person.gender && person.skinColor);
    renderBodyBuilder();
  }));
  mount.querySelectorAll("[data-skin]").forEach(btn => btn.addEventListener("click", () => {
    person.skinColor = btn.dataset.skin;
    person.setupComplete = Boolean(person.gender && person.skinColor);
    renderBodyBuilder();
  }));
  mount.querySelector("#finishBodySetup")?.addEventListener("click", () => {
    if (!person.gender || !person.skinColor) {
      els.envPromptHelp.textContent = "Choose both gender and skin color first.";
      return;
    }
    person.setupComplete = true;
    touchProject();
    renderBodyBuilder();
  });
  mount.querySelector("#bodySetupBack")?.addEventListener("click", renderPersonQuickPrompt);
}

function renderBodyFigure(person) {
  const selected = new Set(person.selectedParts || []);
  const gender = person.gender || "neutral";
  const held = new Set((person.heldObjects || []).map(obj => obj.hand || "rightHand"));
  return `
    <div class="body-figure is-${escapeAttr(gender)}" id="bodyFigure" style="--skin-color:${escapeAttr(person.skinColor || "#7b523d")}">
      ${BODY_PARTS.map(part => {
        const data = person.parts?.[part.id] || {};
        const hasEdit = Boolean(data.state || data.image || data.stencil || (data.clothing && data.clothing.length));
        const isHandHolding = held.has(part.id);
        return `<button class="body-part part-${part.id} ${selected.has(part.id) ? "is-selected" : ""} ${hasEdit ? "has-edit" : ""} ${isHandHolding ? "is-holding" : ""}" data-part="${part.id}" type="button"><span>${escapeHTML(part.label)}</span></button>`;
      }).join("")}
    </div>
  `;
}

function renderBodyModeControls(person) {
  const selectedText = selectedPartLabels(person).join(", ") || "none selected";
  return `
    <p class="selection-readout"><strong>Selected:</strong> ${escapeHTML(selectedText)}</p>
    <input class="custom-input" id="partStateInput" type="text" placeholder="state: broken, bruised, tired..." />
    <input class="custom-input" id="partImageInput" type="text" placeholder="image label / visual reference..." />
    <input class="custom-input" id="partStencilInput" type="text" placeholder="stencil: crack, glow, sweat..." />
    <button class="option-btn" id="applyBodyEdit" type="button">Apply State / Image / Stencil</button>
    <div class="part-summary">${renderPartSummary(person, "body")}</div>
  `;
}

function renderObjectModeControls(person) {
  const selectedText = selectedPartLabels(person).join(", ") || "none selected";
  return `
    <p class="selection-readout"><strong>Selected:</strong> ${escapeHTML(selectedText)}</p>
    <input class="custom-input" id="clothingNameInput" type="text" placeholder="clothing: hoodie, dress, boots..." />
    <input class="custom-input" id="clothingImageInput" type="text" placeholder="image label / clothing reference..." />
    <button class="option-btn" id="applyClothingEdit" type="button">Apply Clothing to Selected Parts</button>
    <div class="holding-note">If a character is holding something later, the hand glows. Tap the glowing hand to open what they are holding.</div>
    <div class="part-summary">${renderClothingSummary(person)}</div>
  `;
}

function selectedPartLabels(person) {
  const labels = new Map(BODY_PARTS.map(p => [p.id, p.label]));
  return (person.selectedParts || []).map(id => labels.get(id) || id);
}

function renderPartSummary(person) {
  const rows = BODY_PARTS.map(part => {
    const data = person.parts?.[part.id] || {};
    const bits = [];
    if (data.state) bits.push(`state: ${data.state}`);
    if (data.image) bits.push(`image: ${data.image}`);
    if (data.stencil) bits.push(`stencil: ${data.stencil}`);
    return bits.length ? `<div><strong>${escapeHTML(part.label)}:</strong> ${escapeHTML(bits.join(" | "))}</div>` : "";
  }).join("");
  return rows || `<p>No body-part edits yet.</p>`;
}

function renderClothingSummary(person) {
  if (!person.clothingGroups?.length) return `<p>No clothing groups yet.</p>`;
  return person.clothingGroups.map(group => `<div><strong>${escapeHTML(group.name || "clothing")}</strong> → ${escapeHTML(group.parts.map(id => BODY_PARTS.find(p => p.id === id)?.label || id).join(", "))}${group.image ? ` <span>(${escapeHTML(group.image)})</span>` : ""}</div>`).join("");
}

function bindBodyBuilderControls(mount, person) {
  mount.querySelector("#backToPersonQuick")?.addEventListener("click", renderPersonQuickPrompt);
  mount.querySelectorAll("[data-part]").forEach(btn => btn.addEventListener("click", e => {
    const id = btn.dataset.part;
    if ((id === "leftHand" || id === "rightHand") && (person.heldObjects || []).some(obj => (obj.hand || "rightHand") === id) && !e.shiftKey) {
      renderHoldingPrompt(id);
      return;
    }
    if (!Array.isArray(person.selectedParts)) person.selectedParts = [];
    if (person.selectedParts.includes(id)) person.selectedParts = person.selectedParts.filter(part => part !== id);
    else person.selectedParts.push(id);
    touchProject();
    renderBodyBuilder();
  }));
  mount.querySelector("#applyBodyEdit")?.addEventListener("click", () => applyBodyEdits(mount));
  mount.querySelector("#applyClothingEdit")?.addEventListener("click", () => applyClothingEdits(mount));
  const panel = mount.querySelector("#bodyBuilderPanel");
  panel?.addEventListener("pointerdown", e => {
    if (e.target.closest("button, input, textarea")) return;
    clearTimeout(bodyHoldTimer);
    bodyHoldTimer = setTimeout(() => {
      bodyEditorMode = bodyEditorMode === "body" ? "object" : "body";
      panel.classList.add("mode-switch-glow");
      setTimeout(() => renderBodyBuilder(), 160);
    }, LONG_PRESS_MS);
  });
  panel?.addEventListener("pointerup", () => clearTimeout(bodyHoldTimer));
  panel?.addEventListener("pointercancel", () => clearTimeout(bodyHoldTimer));
  panel?.addEventListener("pointermove", () => clearTimeout(bodyHoldTimer));
}

function applyBodyEdits(mount) {
  const person = activePersonData();
  const selected = person.selectedParts || [];
  if (!selected.length) {
    els.envPromptHelp.textContent = "Select one or more body parts first.";
    return;
  }
  const stateVal = mount.querySelector("#partStateInput")?.value.trim() || "";
  const imageVal = mount.querySelector("#partImageInput")?.value.trim() || "";
  const stencilVal = mount.querySelector("#partStencilInput")?.value.trim() || "";
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [] };
    if (stateVal) person.parts[id].state = stateVal;
    if (imageVal) person.parts[id].image = imageVal;
    if (stencilVal) person.parts[id].stencil = stencilVal;
  });
  touchProject();
  renderBodyBuilder();
}

function applyClothingEdits(mount) {
  const person = activePersonData();
  const selected = [...(person.selectedParts || [])];
  if (!selected.length) {
    els.envPromptHelp.textContent = "Select body parts first, then apply clothing.";
    return;
  }
  const name = mount.querySelector("#clothingNameInput")?.value.trim() || "clothing";
  const image = mount.querySelector("#clothingImageInput")?.value.trim() || "";
  const group = { id: `cloth_${Date.now()}_${Math.random().toString(16).slice(2)}`, name, image, parts: selected };
  person.clothingGroups.push(group);
  selected.forEach(id => {
    person.parts[id] ||= { state: "", image: "", stencil: "", clothing: [] };
    person.parts[id].clothing.push(group.id);
  });
  touchProject();
  renderBodyBuilder();
}

function updateSelectedBodyGroupBox() {
  const box = document.getElementById("selectedBodyGroupBox");
  const fig = document.getElementById("bodyFigure");
  if (!box || !fig) return;
  const selected = [...fig.querySelectorAll(".body-part.is-selected")];
  if (!selected.length) {
    box.classList.remove("is-on");
    return;
  }
  const figRect = fig.getBoundingClientRect();
  const rects = selected.map(el => el.getBoundingClientRect());
  const left = Math.min(...rects.map(r => r.left)) - figRect.left;
  const top = Math.min(...rects.map(r => r.top)) - figRect.top;
  const right = Math.max(...rects.map(r => r.right)) - figRect.left;
  const bottom = Math.max(...rects.map(r => r.bottom)) - figRect.top;
  box.style.left = `${left - 8}px`;
  box.style.top = `${top - 8}px`;
  box.style.width = `${right - left + 16}px`;
  box.style.height = `${bottom - top + 16}px`;
  box.classList.add("is-on");
}

function renderMotionPrompt() {
  const mount = promptMount();
  if (!mount) return;
  const person = activePersonData();
  const motions = ["still", "walking", "running", "falling", "reaching", "holding", "turning", "reacting"];
  els.envPromptEyebrow.textContent = "Motion Prompt";
  els.envPromptTitle.textContent = "How are they moving?";
  els.envPromptHelp.textContent = "Motion stays in its own prompt.";
  mount.innerHTML = `
    <div class="motion-grid">
      ${motions.map(m => `<button class="chip-btn motion-choice ${person.motion === m ? "is-selected" : ""}" data-motion="${m}" type="button">${m}</button>`).join("")}
    </div>
    <input class="custom-input" id="customMotionInput" type="text" placeholder="custom motion..." />
    <div class="option-grid">
      <button class="option-btn" id="saveCustomMotion" type="button">Save Motion</button>
      <button class="option-btn" id="backFromMotion" type="button">Back</button>
    </div>
  `;
  mount.querySelectorAll("[data-motion]").forEach(btn => btn.addEventListener("click", () => {
    person.motion = btn.dataset.motion;
    touchProject();
    renderPersonQuickPrompt();
  }));
  mount.querySelector("#saveCustomMotion")?.addEventListener("click", () => {
    const val = mount.querySelector("#customMotionInput")?.value.trim();
    if (val) person.motion = val;
    touchProject();
    renderPersonQuickPrompt();
  });
  mount.querySelector("#backFromMotion")?.addEventListener("click", renderPersonQuickPrompt);
}

function renderHoldingPrompt(handId) {
  const mount = promptMount();
  const person = activePersonData();
  const held = (person.heldObjects || []).filter(obj => (obj.hand || "rightHand") === handId);
  els.envPromptEyebrow.textContent = "Holding Prompt";
  els.envPromptTitle.textContent = `${handId === "leftHand" ? "Left" : "Right"} Hand`;
  els.envPromptHelp.textContent = "Drag held objects onto the body later, or drop them back onto the environment once object transfer is built.";
  mount.innerHTML = `
    <div class="holding-list">
      ${held.length ? held.map(obj => `<button class="held-object-chip" type="button">${escapeHTML(obj.name || "held object")}</button>`).join("") : `<p>No held objects in this hand yet.</p>`}
    </div>
    <button class="option-btn" id="backFromHolding" type="button">Back to Body</button>
  `;
  mount.querySelector("#backFromHolding")?.addEventListener("click", renderBodyBuilder);
}

closeEnvPrompt = function() {
  els.envPromptOverlay.classList.remove("is-open");
  els.envPromptOverlay.setAttribute("aria-hidden", "true");
  els.appShell.classList.remove("modal-open");
  editingEnvItemId = null;
  activePersonId = null;
  personDraft = null;
  bodyEditorMode = "body";
  const mount = promptMount();
  if (mount) mount.innerHTML = "";
  showDefaultEnvControls(false);
};

setEnvType = function(type) {
  currentEnvType = type || "person";
  if (currentEnvType !== "person") {
    currentEnvType = "person";
  }
};

saveEnvItemFromPrompt = function() {
  if (personPromptMode === "person-quick" || personPromptMode === "body-builder") return savePersonQuick();
};

deleteEnvItemFromPrompt = function() {
  if (activePersonId) return deleteCurrentPerson();
  closeEnvPrompt();
};

renderEnvironmentItems = function() {
  const env = activeEnvironment();
  const existing = [...els.environmentGrid.querySelectorAll(".env-item")];
  existing.forEach(el => el.remove());
  env.items.forEach(item => {
    if (item.type === "person") ensurePersonData(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `env-item ${item.type || "object"}`;
    btn.dataset.itemId = item.id;
    btn.dataset.kindIcon = envIcon(item.type);
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.textContent = item.type === "person" ? personDisplayName(item) : (item.name || item.type);
    btn.classList.toggle("is-selected", item.id === selectedEnvItemId);
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (Date.now() - lastEnvDragEndedAt < 220) return;
      selectedEnvItemId = item.id;
      if (item.type === "person") openEnvPrompt("person", item.id);
      else renderEnvironmentItems();
    });
    btn.addEventListener("dblclick", e => { e.stopPropagation(); });
    btn.addEventListener("pointerdown", e => startEnvItemDrag(e, item.id));
    els.environmentGrid.appendChild(btn);
  });
  els.gridHint.textContent = env.items.length ? "Tap person to open preview. Drag to move. Hold empty grid to add." : "Hold empty grid to add a person.";
};

envIcon = function(type) {
  return { person: "◌", object: "▣", camera: "◉", path: "↝" }[type] || "▣";
};

startEnvItemDrag = function(e, itemId) {
  e.stopPropagation();
  clearTimeout(gridHoldTimer);
  const env = activeEnvironment();
  const item = env.items.find(it => it.id === itemId);
  if (!item) return;
  selectedEnvItemId = itemId;
  envDrag = { itemId, startX: e.clientX, startY: e.clientY, moved: false };
  startedItemDragMoved = false;
  const el = e.currentTarget;
  el.setPointerCapture?.(e.pointerId);
  el.classList.add("is-dragging");
  els.environmentGrid.classList.add("is-dragging");
};

moveGridPointer = function(e) {
  if (envDrag) {
    const env = activeEnvironment();
    const item = env.items.find(it => it.id === envDrag.itemId);
    if (!item) return;
    let point = pointFromGridEvent(e);
    if (snapEnabled && !e.shiftKey) point = snapPoint(point);
    item.x = point.x;
    item.y = point.y;
    envDrag.moved = true;
    startedItemDragMoved = true;
    renderEnvironmentItems();
    const el = els.environmentGrid.querySelector(`[data-item-id="${cssEscape(item.id)}"]`);
    el?.classList.add("is-dragging");
    els.environmentGrid.classList.add("is-dragging");
    return;
  }
  if (!gridHoldTimer) return;
  const p = pointFromGridEvent(e);
  const moved = Math.abs(p.x - pendingEnvPoint.x) + Math.abs(p.y - pendingEnvPoint.y);
  if (moved > 4) {
    clearTimeout(gridHoldTimer);
    gridHoldTimer = null;
  }
};

endGridPointer = function(e) {
  if (envDrag) {
    const draggedId = envDrag.itemId;
    const moved = envDrag.moved;
    envDrag = null;
    els.environmentGrid.classList.remove("is-dragging");
    selectedEnvItemId = draggedId;
    touchProject();
    renderEnvironmentItems();
    if (moved) lastEnvDragEndedAt = Date.now();
    return;
  }
  clearTimeout(gridHoldTimer);
  gridHoldTimer = null;
  if (!gridHoldFired && e.target === els.environmentGrid) {
    selectedEnvItemId = null;
    renderEnvironmentItems();
  }
  setTimeout(() => gridHoldFired = false, 0);
};

/* Environment name prompt: keep its own centered moment, never clipped by the header. */
renderEnvironment = function() {
  const project = activeProject();
  if (!project) return;
  const env = activeEnvironment();
  els.environmentProjectTitle.textContent = project.name;
  els.environmentNameInput.value = env.name || "";
  els.gridWatermark.textContent = env.name || "Environment";
  els.environmentStage.classList.toggle("has-grid", Boolean(env.name));
  els.snapToggleBtn.textContent = snapEnabled ? "Snap On" : "Snap Off";
  renderEnvironmentItems();
  saveState();
  if (!env.name) setTimeout(() => els.environmentNameInput.focus(), 220);
};

/* Concept swipe handoff + live behind-card movement. */
function findScrollableConceptArea(target) {
  return target.closest?.(".card-scroll, .summary-box, .formula-wrap.episode-formula, .formula-wrap.odd-formula") || null;
}

startStageGesture = function(e) {
  if (e.target.closest("input, textarea, .concept-header, .concept-dock")) return;
  const scrollArea = findScrollableConceptArea(e.target);
  dragStart = { x: e.clientX, y: e.clientY, t: Date.now(), active: true, scrollArea, handoff: !scrollArea, startedOnButton: Boolean(e.target.closest("button")) };
  els.conceptStage.setPointerCapture?.(e.pointerId);
};

moveStageGesture = function(e) {
  if (!dragStart?.active) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;

  if (dragStart.scrollArea && !dragStart.handoff) {
    const area = dragStart.scrollArea;
    const atTop = area.scrollTop <= 1;
    const atBottom = area.scrollTop + area.clientHeight >= area.scrollHeight - 1;
    const pullingDownAtTop = dy > 24 && atTop;
    const pullingUpAtBottom = dy < -24 && atBottom;
    const horizontalSend = dx < -44 && Math.abs(dx) > Math.abs(dy) * 1.08;
    if (!(pullingDownAtTop || pullingUpAtBottom || horizontalSend)) return;
    dragStart.handoff = true;
    dragStart.x = e.clientX;
    dragStart.y = e.clientY;
    return;
  }

  els.conceptStage.classList.add("is-swiping");
  const dampX = clamp(dx * 0.34, -90, 82);
  const dampY = clamp(dy * 0.42, -118, 118);
  els.activeCard.style.setProperty("--drag-x", `${dampX}px`);
  els.activeCard.style.setProperty("--drag-y", `${dampY}px`);
  els.activeCard.style.setProperty("--tilt-x", `${clamp(-dy / 22, -5, 5)}deg`);
  els.conceptStage.style.setProperty("--peek-x", `${clamp(dx * 0.18, -38, 38)}px`);
  els.conceptStage.style.setProperty("--peek-y", `${clamp(dy * 0.28, -64, 64)}px`);
  els.conceptStage.style.setProperty("--swipe-glow-x", `${clamp(dx * 0.24, -58, 58)}px`);
  els.conceptStage.style.setProperty("--swipe-glow-y", `${clamp(dy * 0.28, -70, 70)}px`);
  movePeekCardsWithFinger(dx, dy);
};

function movePeekCardsWithFinger(dx, dy) {
  const h = Math.max(els.activeCard.getBoundingClientRect().height || 520, 420);
  const up = clamp(-dy / 170, 0, 1);
  const down = clamp(dy / 170, 0, 1);
  const right = clamp(-dx / 170, 0, 1);
  const xSoft = clamp(dx * .12, -28, 28);
  if (up > 0) {
    els.nextCard.style.transform = `translate3d(${xSoft}px, ${h * (.58 - .58 * up)}px, 0) scale(${.91 + .09 * up}) rotateX(${-8 + 8 * up}deg)`;
    els.nextCard.style.opacity = `${.34 + .66 * up}`;
    els.nextCard.style.filter = `blur(${Math.max(0, 9 - 9 * up)}px)`;
    els.prevCard.style.transform = `translate3d(${xSoft}px, ${-h * (.58 + .25 * up)}px, 0) scale(${.91 - .05 * up}) rotateX(${8 + 4 * up}deg)`;
  } else if (down > 0) {
    els.prevCard.style.transform = `translate3d(${xSoft}px, ${-h * (.58 - .58 * down)}px, 0) scale(${.91 + .09 * down}) rotateX(${8 - 8 * down}deg)`;
    els.prevCard.style.opacity = `${.34 + .66 * down}`;
    els.prevCard.style.filter = `blur(${Math.max(0, 9 - 9 * down)}px)`;
    els.nextCard.style.transform = `translate3d(${xSoft}px, ${h * (.58 + .25 * down)}px, 0) scale(${.91 - .05 * down}) rotateX(${-8 - 4 * down}deg)`;
  } else if (right > 0) {
    els.prevCard.style.transform = `translate3d(${-32 * right}px, -58%, 0) scale(${.91 - .04 * right}) rotateX(8deg)`;
    els.nextCard.style.transform = `translate3d(${-32 * right}px, 58%, 0) scale(${.91 - .04 * right}) rotateX(-8deg)`;
  }
}

resetStageMotionVars = function() {
  els.activeCard.style.setProperty("--drag-x", "0px");
  els.activeCard.style.setProperty("--drag-y", "0px");
  els.activeCard.style.setProperty("--tilt-x", "0deg");
  els.conceptStage.style.setProperty("--peek-x", "0px");
  els.conceptStage.style.setProperty("--peek-y", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-x", "0px");
  els.conceptStage.style.setProperty("--swipe-glow-y", "0px");
  els.conceptStage.classList.remove("is-swiping");
  [els.prevCard, els.nextCard].forEach(card => {
    card.style.transform = "";
    card.style.opacity = "";
    card.style.filter = "";
  });
};

endStageGesture = function(e) {
  if (!dragStart?.active) return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  const dt = Date.now() - dragStart.t;
  const didHandoff = dragStart.handoff;
  dragStart = null;
  resetStageMotionVars();
  if (!didHandoff && (dt > 1100 || (Math.abs(dx) < 42 && Math.abs(dy) < 42))) return;
  if (Math.abs(dx) > Math.abs(dy) && dx < -55) trySendToEnvironment();
  else if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 42) dy < 0 ? moveSection(1) : moveSection(-1);
};

cancelStageGesture = function() {
  dragStart = null;
  resetStageMotionVars();
};


init();
