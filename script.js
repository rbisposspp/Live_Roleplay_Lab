(function () {
  "use strict";

  const scenarios = Array.isArray(window.roleplayScenarios) ? window.roleplayScenarios : [];
  const scenarioMap = Object.fromEntries(scenarios.map((scenario) => [scenario.id, scenario]));
  const appRoot = document.getElementById("app");
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") === "teacher" ? "teacher" : "student";
  const windowId = `win-${Math.random().toString(36).slice(2, 10)}`;
  const storageKeys = {
    snapshot: "liveRoleplayLab.state",
    action: "liveRoleplayLab.action",
    prefs: "liveRoleplayLab.prefs"
  };

  const state = {
    mode,
    currentScenarioId: params.get("scenario") && scenarioMap[params.get("scenario")] ? params.get("scenario") : (scenarios[0] ? scenarios[0].id : ""),
    prepTimer: 0,
    prepInitial: 0,
    isRunning: false,
    activeBranchId: "",
    activeTwistId: "",
    activePronunciationId: "",
    isDebriefOpen: false,
    usedBranchIds: [],
    usedTwistIds: [],
    statusMessage: "Ready to launch the role-play.",
    lastActionLabel: "Waiting for the next move.",
    recentScenarioIds: [],
    preferences: {
      highContrast: false
    }
  };

  let timerHandle = null;

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Ignore persistence failures so the live session keeps working.
    }
  }

  function loadPersistedState() {
    const snapshot = safeRead(storageKeys.snapshot, null);
    const prefs = safeRead(storageKeys.prefs, null);

    if (prefs) {
      state.preferences = Object.assign({}, state.preferences, prefs);
    }

    if (!snapshot) {
      resetTimerForScenario();
      return;
    }

    if (snapshot.currentScenarioId && scenarioMap[snapshot.currentScenarioId]) {
      state.currentScenarioId = snapshot.currentScenarioId;
    }
    state.activeBranchId = snapshot.activeBranchId || "";
    state.activeTwistId = snapshot.activeTwistId || "";
    state.activePronunciationId = snapshot.activePronunciationId || "";
    state.isDebriefOpen = Boolean(snapshot.isDebriefOpen);
    state.usedBranchIds = Array.isArray(snapshot.usedBranchIds) ? snapshot.usedBranchIds : [];
    state.usedTwistIds = Array.isArray(snapshot.usedTwistIds) ? snapshot.usedTwistIds : [];
    state.statusMessage = snapshot.statusMessage || state.statusMessage;
    state.lastActionLabel = snapshot.lastActionLabel || state.lastActionLabel;
    state.recentScenarioIds = Array.isArray(snapshot.recentScenarioIds) ? snapshot.recentScenarioIds : [];
    state.prepInitial = Number(snapshot.prepInitial) || 0;
    state.prepTimer = Number(snapshot.prepTimer) || 0;
    state.isRunning = Boolean(snapshot.isRunning);

    if (!state.prepInitial) {
      resetTimerForScenario();
    }
  }

  function getCurrentScenario() {
    return scenarioMap[state.currentScenarioId] || scenarios[0] || null;
  }

  function resetTimerForScenario() {
    const scenario = getCurrentScenario();
    const prepTime = scenario ? scenario.studentBrief.prepTimeSec : 0;
    state.prepInitial = prepTime;
    state.prepTimer = prepTime;
    state.isRunning = false;
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("scenario", state.currentScenarioId);
    if (mode === "teacher") {
      url.searchParams.set("mode", "teacher");
    } else {
      url.searchParams.delete("mode");
    }
    window.history.replaceState({}, "", url.toString());
  }

  function persistSnapshot() {
    safeWrite(storageKeys.snapshot, {
      currentScenarioId: state.currentScenarioId,
      prepTimer: state.prepTimer,
      prepInitial: state.prepInitial,
      isRunning: state.isRunning,
      activeBranchId: state.activeBranchId,
      activeTwistId: state.activeTwistId,
      activePronunciationId: state.activePronunciationId,
      isDebriefOpen: state.isDebriefOpen,
      usedBranchIds: state.usedBranchIds,
      usedTwistIds: state.usedTwistIds,
      statusMessage: state.statusMessage,
      lastActionLabel: state.lastActionLabel,
      recentScenarioIds: state.recentScenarioIds
    });
    safeWrite(storageKeys.prefs, state.preferences);
  }

  function broadcastAction(type, payload) {
    safeWrite(storageKeys.action, {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type,
      payload,
      sourceWindow: windowId,
      time: Date.now()
    });
  }

  function uniqueRecentIds(ids) {
    return ids.filter((item, index) => ids.indexOf(item) === index).slice(0, 6);
  }

  function dispatch(action, shouldBroadcast = true) {
    const scenario = getCurrentScenario();

    switch (action.type) {
      case "SELECT_SCENARIO": {
        if (!scenarioMap[action.payload]) {
          break;
        }
        state.currentScenarioId = action.payload;
        state.activeBranchId = "";
        state.activeTwistId = "";
        state.activePronunciationId = "";
        state.isDebriefOpen = false;
        state.usedBranchIds = [];
        state.usedTwistIds = [];
        state.statusMessage = "New mission loaded. Brief the student and launch the preparation phase.";
        state.lastActionLabel = "Scenario changed.";
        state.recentScenarioIds = uniqueRecentIds([action.payload].concat(state.recentScenarioIds));
        resetTimerForScenario();
        break;
      }
      case "START_TIMER":
        state.isRunning = true;
        state.statusMessage = "Preparation timer is running.";
        state.lastActionLabel = "Prep timer started.";
        break;
      case "PAUSE_TIMER":
        state.isRunning = false;
        state.statusMessage = "Preparation timer paused.";
        state.lastActionLabel = "Prep timer paused.";
        break;
      case "RESET_TIMER":
        resetTimerForScenario();
        state.statusMessage = "Preparation timer reset.";
        state.lastActionLabel = "Prep timer reset.";
        break;
      case "TICK_TIMER":
        if (state.isRunning && state.prepTimer > 0) {
          state.prepTimer -= 1;
          if (state.prepTimer === 0) {
            state.isRunning = false;
            state.statusMessage = "Preparation time is over. Start the live exchange now.";
            state.lastActionLabel = "Prep timer completed.";
          }
        }
        break;
      case "ACTIVATE_BRANCH":
        state.activeBranchId = action.payload;
        state.usedBranchIds = uniqueRecentIds([action.payload].concat(state.usedBranchIds));
        state.statusMessage = "Teacher branch activated.";
        state.lastActionLabel = `Branch: ${findBranchLabel(scenario, action.payload)}`;
        break;
      case "ACTIVATE_TWIST":
        state.activeTwistId = action.payload;
        state.usedTwistIds = uniqueRecentIds([action.payload].concat(state.usedTwistIds));
        state.statusMessage = "Twist revealed. Increase the pressure carefully.";
        state.lastActionLabel = `Twist: ${findTwistTitle(scenario, action.payload)}`;
        break;
      case "ACTIVATE_PRONUNCIATION":
        state.activePronunciationId = action.payload;
        state.statusMessage = "Pronunciation coaching card ready.";
        state.lastActionLabel = `Pronunciation: ${action.payload}`;
        break;
      case "TOGGLE_DEBRIEF":
        state.isDebriefOpen = !state.isDebriefOpen;
        state.statusMessage = state.isDebriefOpen ? "Debrief mode open." : "Debrief mode closed.";
        state.lastActionLabel = state.isDebriefOpen ? "Debrief opened." : "Debrief closed.";
        break;
      case "REMIX_SCENARIO":
        remixScenarioState();
        state.statusMessage = "The scenario pressure has been remixed locally.";
        state.lastActionLabel = "Scenario remix applied.";
        break;
      case "TOGGLE_CONTRAST":
        state.preferences.highContrast = !state.preferences.highContrast;
        state.statusMessage = state.preferences.highContrast ? "High contrast mode on." : "High contrast mode off.";
        state.lastActionLabel = "Visual preference updated.";
        break;
      default:
        break;
    }

    syncUrl();
    persistSnapshot();
    render();

    if (shouldBroadcast) {
      broadcastAction(action.type, action.payload);
    }
  }

  function remixScenarioState() {
    const current = getCurrentScenario();
    if (!current) {
      return;
    }

    if (current.branches.length > 1) {
      const nextBranch = current.branches.find((branch) => branch.id !== state.activeBranchId) || current.branches[0];
      state.activeBranchId = nextBranch.id;
      state.usedBranchIds = uniqueRecentIds([nextBranch.id].concat(state.usedBranchIds));
    }

    if (current.twists.length > 1) {
      const nextTwist = current.twists.find((twist) => twist.title !== findTwistTitle(current, state.activeTwistId)) || current.twists[0];
      state.activeTwistId = nextTwist.title;
      state.usedTwistIds = uniqueRecentIds([nextTwist.title].concat(state.usedTwistIds));
    }

    if (current.pronunciationCards.length > 1) {
      const nextPronunciation = current.pronunciationCards.find((card) => card.term !== state.activePronunciationId) || current.pronunciationCards[0];
      state.activePronunciationId = nextPronunciation.term;
    }
  }

  function findBranchLabel(scenario, branchId) {
    if (!scenario) {
      return "";
    }
    const branch = scenario.branches.find((item) => item.id === branchId);
    return branch ? branch.label : "";
  }

  function findTwistTitle(scenario, twistId) {
    if (!scenario) {
      return "";
    }
    const twist = scenario.twists.find((item) => item.title === twistId);
    return twist ? twist.title : "";
  }

  function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderList(items, formatter) {
    return items.map(formatter).join("");
  }

  function renderMediaBlock(media) {
    const imageMarkup = media.heroImagePath
      ? `<img class="heroImage" src="${escapeHtml(media.heroImagePath)}" alt="Scenario illustration">`
      : `
        <div class="heroPlaceholder" aria-hidden="true">
          <span class="heroPulse"></span>
          <span class="heroPulse heroPulseAlt"></span>
          <span class="heroTag">Mission visual pending</span>
        </div>
      `;

    return `
      <section class="panel heroPanel">
        <div class="panelHeader">
          <p class="eyebrow">Scenario Atmosphere</p>
          <h2>Visual Cue</h2>
        </div>
        ${imageMarkup}
      </section>
    `;
  }

  function renderStudentMode(scenario) {
    return `
      <main class="workspace studentMode">
        <section class="hero topHero">
          <div class="heroCopy">
            <p class="eyebrow">Live Roleplay Lab</p>
            <h1>${escapeHtml(scenario.title)}</h1>
            <p class="heroText">${escapeHtml(scenario.studentBrief.mission)}</p>
            <div class="tagRow">
              <span class="tag">${escapeHtml(scenario.level)}</span>
              <span class="tag">${escapeHtml(scenario.theme)}</span>
              <span class="tag">${escapeHtml(scenario.situationLabel)}</span>
            </div>
          </div>
          <div class="timerCluster" aria-live="polite">
            <span class="timerLabel">Prep timer</span>
            <strong class="timerValue">${formatTime(state.prepTimer)}</strong>
            <div class="timerButtons">
              <button data-action="${state.isRunning ? "pause-timer" : "start-timer"}" class="primaryButton">${state.isRunning ? "Pause" : "Start"}</button>
              <button data-action="reset-timer">Reset</button>
            </div>
          </div>
        </section>

        <section class="controlStrip panel">
          <label class="controlGroup">
            <span class="controlLabel">Scenario</span>
            <select data-action="select-scenario" aria-label="Select role-play scenario">
              ${renderList(scenarios, (item) => `<option value="${escapeHtml(item.id)}" ${item.id === state.currentScenarioId ? "selected" : ""}>${escapeHtml(item.title)}</option>`)}
            </select>
          </label>
          <div class="controlButtons">
            <button class="primaryButton" data-action="open-teacher-window">Open Teacher Console</button>
            <button data-action="remix-scenario">Remix Pressure</button>
            <button data-action="toggle-contrast">${state.preferences.highContrast ? "Standard Contrast" : "High Contrast"}</button>
          </div>
        </section>

        <section class="gridLayout">
          <div class="mainColumn">
            <section class="panel">
              <div class="panelHeader">
                <p class="eyebrow">Student Mission</p>
                <h2>Goal</h2>
              </div>
              <p class="leadGoal">${escapeHtml(scenario.studentBrief.goal)}</p>
              <ul class="briefList">
                ${renderList(scenario.studentBrief.visibleContext, (item) => `<li>${escapeHtml(item)}</li>`)}
              </ul>
            </section>

            <section class="panel">
              <div class="panelHeader">
                <p class="eyebrow">Target Language</p>
                <h2>Use These Moves</h2>
              </div>
              <div class="phraseList">
                ${renderList(scenario.targetPhrases, (item) => `
                  <article class="phraseCard">
                    <strong>${escapeHtml(item.label)}</strong>
                    <p>${escapeHtml(item.useCase)}</p>
                  </article>
                `)}
              </div>
            </section>

            <section class="panel statusPanel">
              <div class="panelHeader">
                <p class="eyebrow">Live Flow</p>
                <h2>Status</h2>
              </div>
              <p class="statusText">${escapeHtml(state.statusMessage)}</p>
              <p class="statusSubtle">${escapeHtml(state.lastActionLabel)}</p>
            </section>

            ${state.isDebriefOpen ? renderDebriefPanel(scenario) : ""}
          </div>

          <aside class="sideColumn">
            ${renderMediaBlock(scenario.media)}
            <section class="panel">
              <div class="panelHeader">
                <p class="eyebrow">Teacher Chat Box</p>
                <h2>Ready Messages</h2>
              </div>
              <div class="chatPromptList">
                ${renderList(scenario.chatPrompts, (item) => `<button class="chatPrompt" data-copy="${escapeHtml(item)}">${escapeHtml(item)}</button>`)}
              </div>
            </section>
            <section class="panel">
              <div class="panelHeader">
                <p class="eyebrow">Recent Missions</p>
                <h2>Quick Return</h2>
              </div>
              <div class="recentScenarioList">
                ${renderRecentScenarioButtons()}
              </div>
            </section>
          </aside>
        </section>
      </main>
    `;
  }

  function renderTeacherMode(scenario) {
    return `
      <main class="workspace teacherMode">
        <section class="hero topHero">
          <div class="heroCopy">
            <p class="eyebrow">Teacher Console</p>
            <h1>${escapeHtml(scenario.title)}</h1>
            <p class="heroText">${escapeHtml(scenario.teacherBrief.setup)}</p>
            <div class="tagRow">
              <span class="tag secureTag">Hidden View</span>
              <span class="tag">${escapeHtml(scenario.theme)}</span>
              <span class="tag">${escapeHtml(scenario.level)}</span>
            </div>
          </div>
          <div class="timerCluster" aria-live="polite">
            <span class="timerLabel">Shared prep timer</span>
            <strong class="timerValue">${formatTime(state.prepTimer)}</strong>
            <div class="timerButtons">
              <button data-action="${state.isRunning ? "pause-timer" : "start-timer"}" class="primaryButton">${state.isRunning ? "Pause" : "Start"}</button>
              <button data-action="reset-timer">Reset</button>
            </div>
          </div>
        </section>

        <section class="controlStrip panel">
          <label class="controlGroup">
            <span class="controlLabel">Scenario</span>
            <select data-action="select-scenario" aria-label="Select role-play scenario">
              ${renderList(scenarios, (item) => `<option value="${escapeHtml(item.id)}" ${item.id === state.currentScenarioId ? "selected" : ""}>${escapeHtml(item.title)}</option>`)}
            </select>
          </label>
          <div class="controlButtons">
            <button data-action="remix-scenario" class="primaryButton">Remix Pressure</button>
            <button data-action="toggle-debrief">${state.isDebriefOpen ? "Close Debrief" : "Open Debrief"}</button>
            <button data-action="toggle-contrast">${state.preferences.highContrast ? "Standard Contrast" : "High Contrast"}</button>
          </div>
        </section>

        <section class="teacherGrid">
          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Hidden Constraint</p>
              <h2>Private Briefing</h2>
            </div>
            <p class="leadGoal">${escapeHtml(scenario.teacherBrief.hiddenConstraint)}</p>
            <ul class="briefList">
              ${renderList(scenario.teacherBrief.negotiationLevers, (item) => `<li>${escapeHtml(item)}</li>`)}
            </ul>
            <div class="successBox">
              <span class="successLabel">Success condition</span>
              <p>${escapeHtml(scenario.teacherBrief.successCondition)}</p>
            </div>
          </section>

          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Branches</p>
              <h2>Teacher Moves</h2>
            </div>
            <div class="actionCardList">
              ${renderList(scenario.branches, (branch) => `
                <article class="actionCard ${state.activeBranchId === branch.id ? "activeAction" : ""} ${state.usedBranchIds.includes(branch.id) ? "usedAction" : ""}">
                  <div>
                    <strong>${escapeHtml(branch.label)}</strong>
                    <p>${escapeHtml(branch.line)}</p>
                  </div>
                  <button data-action="activate-branch" data-value="${escapeHtml(branch.id)}">Use</button>
                </article>
              `)}
            </div>
          </section>

          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Twists</p>
              <h2>Pressure Curve</h2>
            </div>
            <div class="actionCardList">
              ${renderList(scenario.twists, (twist) => `
                <article class="actionCard ${state.activeTwistId === twist.title ? "activeAction" : ""} ${state.usedTwistIds.includes(twist.title) ? "usedAction" : ""}">
                  <div>
                    <strong>${escapeHtml(twist.title)}</strong>
                    <p>${escapeHtml(twist.line)}</p>
                    <small>${escapeHtml(twist.tests)}</small>
                  </div>
                  <button data-action="activate-twist" data-value="${escapeHtml(twist.title)}">Reveal</button>
                </article>
              `)}
            </div>
          </section>

          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Pronunciation</p>
              <h2>Quick Coaching</h2>
            </div>
            <div class="pronunciationList">
              ${renderList(scenario.pronunciationCards, (card) => `
                <article class="pronunciationCard ${state.activePronunciationId === card.term ? "activeAction" : ""}">
                  <div class="pronunciationHead">
                    <strong>${escapeHtml(card.term)}</strong>
                    <button data-action="activate-pronunciation" data-value="${escapeHtml(card.term)}">Coach</button>
                  </div>
                  <p>${escapeHtml(card.issue)}</p>
                  <ul class="microList">
                    <li>${escapeHtml(card.teacherCue)}</li>
                    <li>${escapeHtml(card.whisperCue)}</li>
                    <li>${escapeHtml(card.mouthCue)}</li>
                  </ul>
                </article>
              `)}
            </div>
          </section>

          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Chat Box</p>
              <h2>Paste-Ready Lines</h2>
            </div>
            <div class="chatPromptList">
              ${renderList(scenario.chatPrompts, (item) => `<button class="chatPrompt" data-copy="${escapeHtml(item)}">${escapeHtml(item)}</button>`)}
            </div>
          </section>

          <section class="panel">
            <div class="panelHeader">
              <p class="eyebrow">Media Prompt Bank</p>
              <h2>Image + Audio</h2>
            </div>
            <div class="promptBlock">
              <h3>Image prompt</h3>
              <p>${escapeHtml(scenario.media.heroImagePrompt)}</p>
            </div>
            <div class="promptBlock">
              <h3>Audio definition</h3>
              <p>${escapeHtml(scenario.media.audioDefinitionPrompt)}</p>
            </div>
            <div class="promptBlock">
              <h3>Audio what-am-I</h3>
              <p>${escapeHtml(scenario.media.audioWhatAmIPrompt)}</p>
            </div>
            <div class="promptBlock">
              <h3>Audio CCQ</h3>
              <p>${escapeHtml(scenario.media.audioCcqPrompt)}</p>
            </div>
          </section>

          ${state.isDebriefOpen ? renderDebriefPanel(scenario) : ""}
        </section>
      </main>
    `;
  }

  function renderDebriefPanel(scenario) {
    return `
      <section class="panel debriefPanel">
        <div class="panelHeader">
          <p class="eyebrow">Debrief</p>
          <h2>Close the Loop</h2>
        </div>
        <div class="debriefGrid">
          <div>
            <h3>Reflection questions</h3>
            <ul class="briefList">
              ${renderList(scenario.debrief.reflectionQuestions, (item) => `<li>${escapeHtml(item)}</li>`)}
            </ul>
          </div>
          <div>
            <h3>Language focus</h3>
            <ul class="briefList">
              ${renderList(scenario.debrief.languageFocus, (item) => `<li>${escapeHtml(item)}</li>`)}
            </ul>
          </div>
        </div>
        <div class="successBox">
          <span class="successLabel">Confidence close</span>
          <p>${escapeHtml(scenario.debrief.confidenceClose)}</p>
        </div>
      </section>
    `;
  }

  function renderRecentScenarioButtons() {
    const ids = state.recentScenarioIds.filter((id) => scenarioMap[id]);
    if (!ids.length) {
      return `<p class="emptyState">Recent scenarios will appear here after you switch missions.</p>`;
    }
    return ids
      .map((id) => `<button data-action="select-scenario-button" data-value="${escapeHtml(id)}">${escapeHtml(scenarioMap[id].title)}</button>`)
      .join("");
  }

  function render() {
    const scenario = getCurrentScenario();
    if (!scenario) {
      appRoot.innerHTML = `<main class="workspace"><section class="panel"><h1>No scenarios available</h1></section></main>`;
      return;
    }

    document.body.classList.toggle("teacherBody", mode === "teacher");
    document.body.classList.toggle("studentBody", mode === "student");
    document.body.classList.toggle("highContrast", state.preferences.highContrast);
    appRoot.innerHTML = mode === "teacher" ? renderTeacherMode(scenario) : renderStudentMode(scenario);
  }

  function tickTimer() {
    dispatch({ type: "TICK_TIMER" }, false);
  }

  function ensureTimerLoop() {
    if (timerHandle) {
      window.clearInterval(timerHandle);
    }
    timerHandle = window.setInterval(tickTimer, 1000);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        state.statusMessage = "Text copied to clipboard.";
        state.lastActionLabel = "Clipboard copy completed.";
        persistSnapshot();
        render();
      }).catch(function () {
        fallbackCopy(text);
      });
      return;
    }
    fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const input = document.createElement("textarea");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    state.statusMessage = "Text copied to clipboard.";
    state.lastActionLabel = "Clipboard copy completed.";
    persistSnapshot();
    render();
  }

  function openTeacherWindow() {
    const url = new URL(window.location.href);
    url.searchParams.set("mode", "teacher");
    url.searchParams.set("scenario", state.currentScenarioId);
    window.open(url.toString(), "LiveRoleplayLabTeacher", "width=1280,height=920");
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action], [data-copy]");
    if (!target) {
      return;
    }

    if (target.hasAttribute("data-copy")) {
      copyText(target.getAttribute("data-copy"));
      return;
    }

    const action = target.getAttribute("data-action");
    const value = target.getAttribute("data-value");

    switch (action) {
      case "open-teacher-window":
        openTeacherWindow();
        break;
      case "start-timer":
        dispatch({ type: "START_TIMER" });
        break;
      case "pause-timer":
        dispatch({ type: "PAUSE_TIMER" });
        break;
      case "reset-timer":
        dispatch({ type: "RESET_TIMER" });
        break;
      case "activate-branch":
        dispatch({ type: "ACTIVATE_BRANCH", payload: value });
        break;
      case "activate-twist":
        dispatch({ type: "ACTIVATE_TWIST", payload: value });
        break;
      case "activate-pronunciation":
        dispatch({ type: "ACTIVATE_PRONUNCIATION", payload: value });
        break;
      case "toggle-debrief":
        dispatch({ type: "TOGGLE_DEBRIEF" });
        break;
      case "remix-scenario":
        dispatch({ type: "REMIX_SCENARIO" });
        break;
      case "toggle-contrast":
        dispatch({ type: "TOGGLE_CONTRAST" });
        break;
      case "select-scenario-button":
        dispatch({ type: "SELECT_SCENARIO", payload: value });
        break;
      default:
        break;
    }
  }

  function handleChange(event) {
    const target = event.target;
    if (target.matches('select[data-action="select-scenario"]')) {
      dispatch({ type: "SELECT_SCENARIO", payload: target.value });
    }
  }

  function handleStorage(event) {
    if (event.key !== storageKeys.action || !event.newValue) {
      return;
    }

    let incoming;
    try {
      incoming = JSON.parse(event.newValue);
    } catch (error) {
      return;
    }

    if (!incoming || incoming.sourceWindow === windowId) {
      return;
    }

    dispatch({ type: incoming.type, payload: incoming.payload }, false);
  }

  loadPersistedState();
  syncUrl();
  render();
  ensureTimerLoop();

  document.addEventListener("click", handleClick);
  document.addEventListener("change", handleChange);
  window.addEventListener("storage", handleStorage);
})();
