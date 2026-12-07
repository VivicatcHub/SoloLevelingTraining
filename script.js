const StateManager = (() => {
  const DEFAULTS = {
    Name: "SUNG JIN-WOO",
    Job: "NONE",
    Title: "NONE",
    Class: "AUCUN",
    Hp: 100,
    Mp: 10,
    Strength: 16,
    Vitality: 10,
    Agility: 10,
    Intelligence: 10,
    Sense: 10,
    Ap: 0,
    Level: 1,
  };

  const STATS = ["Strength", "Vitality", "Agility", "Intelligence", "Sense"];
  const QUESTS = ["Pompes", "Abdos", "Squats", "Course"];

  const AP_PER_LEVEL = 3;
  const NAME_MAX_LENGTH = 24;

  const MAX_HP = (level) => 100 + (level - 1) * 475;
  const MAX_MP = (level) => 10 + (level - 1) * 330;

  const get = (key, defaultValue = DEFAULTS[key]) => {
    const value = localStorage.getItem(key);
    return value !== null ? value : defaultValue;
  };

  const getInt = (key) => parseInt(get(key), 10) || 0;

  const set = (key, value) => {
    localStorage.setItem(key, value);
  };

  const getState = () => ({
    name: get("Name"),
    job: get("Job"),
    title: get("Title"),
    class: get("Class"),
    hp: getInt("Hp"),
    mp: getInt("Mp"),
    maxHp: MAX_HP(getInt("Level")),
    maxMp: MAX_MP(getInt("Level")),
    level: getInt("Level"),
    ap: getInt("Ap"),
    stats: STATS.reduce((acc, stat) => {
      acc[stat] = getInt(stat);
      return acc;
    }, {}),
  });

  const initializeDefaults = () => {
    const oldStatNames = {
      Force: "Strength",
      Agilité: "Agility",
      Endurance: "Vitality",
      Perception: "Sense",
    };
    Object.entries(oldStatNames).forEach(([oldName, newName]) => {
      const oldValue = localStorage.getItem(oldName);
      if (oldValue && !localStorage.getItem(newName)) {
        localStorage.setItem(newName, oldValue);
        localStorage.removeItem(oldName);
      }
    });

    // "Rank" was stored by older versions but never displayed.
    localStorage.removeItem("Rank");

    Object.entries(DEFAULTS).forEach(([key, value]) => {
      if (!localStorage.getItem(key)) set(key, value);
    });
  };

  return {
    get,
    getInt,
    set,
    getState,
    initializeDefaults,
    STATS,
    QUESTS,
    AP_PER_LEVEL,
    NAME_MAX_LENGTH,
    MAX_HP,
    MAX_MP,
  };
})();

const QuestManager = (() => {
  const today = () => new Date().toLocaleDateString();

  const getLastClickDate = (quest) =>
    localStorage.getItem(`LastClickDate${quest}`);

  const isCompleted = (quest) => getLastClickDate(quest) === today();

  const complete = (quest) => {
    const previous = getLastClickDate(quest);
    if (previous) {
      localStorage.setItem(`PreLastClickDate${quest}`, previous);
    } else {
      localStorage.removeItem(`PreLastClickDate${quest}`);
    }
    localStorage.setItem(`LastClickDate${quest}`, today());
  };

  const getCompletedCount = () => StateManager.QUESTS.filter(isCompleted).length;

  const areAllCompleted = () =>
    getCompletedCount() === StateManager.QUESTS.length;

  // The daily reward can only be claimed once per day, even after a REBOOT.
  const isRewardClaimedToday = () =>
    localStorage.getItem("LastRewardDate") === today();

  const claimReward = () => localStorage.setItem("LastRewardDate", today());

  const reset = () => {
    StateManager.QUESTS.forEach((quest) => {
      if (!isCompleted(quest)) return;
      const prevDate = localStorage.getItem(`PreLastClickDate${quest}`);
      if (prevDate) {
        localStorage.setItem(`LastClickDate${quest}`, prevDate);
      } else {
        localStorage.removeItem(`LastClickDate${quest}`);
      }
    });
  };

  return {
    isCompleted,
    complete,
    getCompletedCount,
    areAllCompleted,
    isRewardClaimedToday,
    claimReward,
    reset,
  };
})();

const LevelingManager = (() => {
  const CLASS_MILESTONES = [
    { level: 120, class: "NECROMANCIEN" },
    { level: 240, class: "MONARQUE DES OMBRES" },
  ];

  const updateClass = (level) => {
    CLASS_MILESTONES.forEach(({ level: reqLevel, class: className }) => {
      if (level >= reqLevel) StateManager.set("Class", className);
    });
  };

  const levelUp = () => {
    const newLevel = StateManager.getInt("Level") + 1;

    StateManager.set("Level", newLevel);
    StateManager.set("Hp", StateManager.MAX_HP(newLevel));
    StateManager.set("Mp", StateManager.MAX_MP(newLevel));
    StateManager.set(
      "Ap",
      StateManager.getInt("Ap") + StateManager.AP_PER_LEVEL,
    );

    updateClass(newLevel);

    return newLevel;
  };

  const shouldBecomeViolet = () => {
    const level = StateManager.getInt("Level");
    return level >= 120 && level < 1000;
  };

  const shouldBecomeNation = () => StateManager.getInt("Level") >= 1000;

  return {
    levelUp,
    shouldBecomeViolet,
    shouldBecomeNation,
  };
})();

const Utils = (() => {
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const getTimeColor = () => {
    const hours = new Date().getHours();
    if (hours >= 0 && hours < 12) return "white";
    if (hours >= 12 && hours < 16) return "#98ec6f";
    if (hours >= 16 && hours < 20) return "yellow";
    return "red";
  };

  const createElement = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  return {
    formatNumber,
    getTimeColor,
    createElement,
  };
})();

// Shared rendering of the quest list, used by every theme.
const QuestView = (() => {
  const QUEST_INFO = {
    Pompes: { label: "POMPES", goal: 100, unit: "" },
    Abdos: { label: "ABDOS", goal: 100, unit: "" },
    Squats: { label: "SQUATS", goal: 100, unit: "" },
    Course: { label: "COURSE", goal: 10, unit: "min" },
  };

  const getLabel = (quest) => QUEST_INFO[quest].label;

  const getButtonText = (quest, done) => {
    const { goal, unit } = QUEST_INFO[quest];
    return `[${done ? goal : 0}/${goal}${unit}]`;
  };

  const renderItems = (container, { itemClass, nameClass, buttonClass }) => {
    if (!container) return;
    container.replaceChildren(
      ...StateManager.QUESTS.map((quest) => {
        const item = Utils.createElement("div", itemClass);
        item.append(Utils.createElement("span", nameClass, `- ${getLabel(quest)}`));

        const button = Utils.createElement(
          "button",
          buttonClass,
          getButtonText(quest, false),
        );
        button.id = `daily-button-${quest}`;
        button.addEventListener("click", () => window.handleQuestClick(quest));
        item.append(button);

        return item;
      }),
    );
  };

  return {
    getLabel,
    getButtonText,
    renderItems,
  };
})();

// In-game dialogs and notifications (replace the native alert / prompt).
const Dialog = (() => {
  const els = () => ({
    modal: document.getElementById("system-modal"),
    title: document.getElementById("system-modal-title"),
    body: document.getElementById("system-modal-body"),
    footer: document.getElementById("system-modal-footer"),
  });

  const close = () => {
    const { modal } = els();
    if (modal) modal.classList.add("hidden");
  };

  const open = ({ title, body, buttons = [{ label: "OK" }] }) => {
    const { modal, title: titleEl, body: bodyEl, footer } = els();
    if (!modal) return;

    titleEl.textContent = title;
    bodyEl.replaceChildren(...[].concat(body));
    footer.replaceChildren(
      ...buttons.map(({ label, className = "cancel-btn", onClick }) => {
        const button = Utils.createElement("button", `modal-btn ${className}`, label);
        button.addEventListener("click", () => (onClick ? onClick() : close()));
        return button;
      }),
    );

    modal.classList.remove("hidden");
    const focusTarget = bodyEl.querySelector("input") || footer.lastChild;
    if (focusTarget) focusTarget.focus();
  };

  let toastTimer;
  const notify = (message) => {
    const toast = document.getElementById("system-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
  };

  const init = () => {
    const { modal } = els();
    if (!modal) return;
    modal.addEventListener("click", (event) => {
      if (event.target === modal) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
        EventHandlers.handleRebootModalToggle(false);
      }
    });
  };

  return {
    open,
    close,
    notify,
    init,
  };
})();

const UIManager = (() => {
  const selectors = {
    name: "#name",
    job: "#job",
    title: "#title",
    class: "#class",
    hp: "#hp",
    mp: "#mp",
    hpBar: "#hp-bar",
    mpBar: "#mp-bar",
    level: "#level",
    ap: "#ap",
    fatigue: "#fatigue",
    dynamicText: "#dynamicText",
  };

  const setText = (selector, text) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  };

  const updateCharacterInfo = (state) => {
    setText(selectors.name, state.name);
    setText(selectors.job, state.job);
    setText(selectors.title, state.title);
    setText(selectors.class, state.class);
  };

  const updateProgressBars = (state) => {
    const hpPercent = (state.hp / state.maxHp) * 100;
    const mpPercent = (state.mp / state.maxMp) * 100;

    const hpBar = document.querySelector(selectors.hpBar);
    if (hpBar) hpBar.style.width = Math.max(0, Math.min(100, hpPercent)) + "%";

    const mpBar = document.querySelector(selectors.mpBar);
    if (mpBar) mpBar.style.width = Math.max(0, Math.min(100, mpPercent)) + "%";
  };

  const updateVitalStats = (state) => {
    setText(selectors.hp, Utils.formatNumber(state.hp));
    setText(selectors.mp, Utils.formatNumber(state.mp));
    updateProgressBars(state);
  };

  const updateLevelAndAP = (state) => {
    setText(selectors.level, Utils.formatNumber(state.level));
    setText(selectors.ap, Utils.formatNumber(state.ap));
  };

  const updateStats = (stats) => {
    StateManager.STATS.forEach((stat) => {
      setText(`#${stat.toLowerCase()}-number`, Utils.formatNumber(stats[stat]));
    });
  };

  const updateMainStatus = () => {
    const state = StateManager.getState();
    updateCharacterInfo(state);
    updateVitalStats(state);
    updateLevelAndAP(state);
    updateStats(state.stats);
  };

  const updateQuestButton = (quest) => {
    const button = document.querySelector(`#daily-button-${quest}`);
    if (!button) return;
    button.disabled = true;
    button.textContent = QuestView.getButtonText(quest, true);
  };

  const resetQuestButtons = () => {
    StateManager.QUESTS.forEach((quest) => {
      const button = document.querySelector(`#daily-button-${quest}`);
      if (!button) return;
      button.disabled = false;
      button.textContent = QuestView.getButtonText(quest, false);
    });
  };

  const checkQuestButtons = () => {
    StateManager.QUESTS.forEach((quest) => {
      if (QuestManager.isCompleted(quest)) updateQuestButton(quest);
    });
  };

  const updateFatigue = () => {
    setText(selectors.fatigue, 25 * QuestManager.getCompletedCount());
  };

  const updateTimeIndicator = () => {
    const el = document.querySelector(selectors.dynamicText);
    if (el) el.style.color = Utils.getTimeColor();
  };

  const refreshAll = () => {
    updateMainStatus();
    checkQuestButtons();
    updateFatigue();
    updateTimeIndicator();
  };

  const applyTheme = () => {
    if (LevelingManager.shouldBecomeNation()) {
      NationTheme.apply();
    } else if (LevelingManager.shouldBecomeViolet()) {
      VioletTheme.apply();
    }
    refreshAll();
  };

  const init = () => {
    StateManager.initializeDefaults();
    QuestView.renderItems(document.querySelector(".objectives-list"), {
      itemClass: "quest-item",
      nameClass: "quest-name",
      buttonClass: "quest-score",
    });
    Dialog.init();
    applyTheme();
  };

  return {
    init,
    applyTheme,
    refreshAll,
    updateMainStatus,
    updateFatigue,
    updateQuestButton,
    resetQuestButtons,
    updateTimeIndicator,
  };
})();

const EventHandlers = (() => {
  const handleLevelUp = () => {
    const newLevel = LevelingManager.levelUp();
    UIManager.applyTheme();
    Dialog.open({
      title: "LEVEL UP !",
      body: [
        Utils.createElement("p", "", `NIVEAU ${Utils.formatNumber(newLevel)} ATTEINT`),
        Utils.createElement(
          "p",
          "",
          `+${StateManager.AP_PER_LEVEL} POINTS À DISTRIBUER`,
        ),
      ],
      buttons: [
        { label: "PLUS TARD" },
        {
          label: "DISTRIBUER",
          className: "confirm-btn",
          onClick: () => handlePointsDistribution(),
        },
      ],
    });
  };

  const handleQuestComplete = (quest) => {
    if (QuestManager.isCompleted(quest)) return;

    QuestManager.complete(quest);
    UIManager.updateQuestButton(quest);
    UIManager.updateFatigue();

    if (QuestManager.areAllCompleted() && !QuestManager.isRewardClaimedToday()) {
      QuestManager.claimReward();
      handleLevelUp();
    } else {
      Dialog.notify(`${QuestView.getLabel(quest)} : TERMINÉ POUR AUJOURD'HUI`);
    }
  };

  const buildPointsBody = () => {
    const state = StateManager.getState();
    const info = Utils.createElement(
      "p",
      "",
      `POINTS RESTANTS : ${Utils.formatNumber(state.ap)}`,
    );

    const list = Utils.createElement("div", "stat-picker");
    StateManager.STATS.forEach((stat) => {
      const button = Utils.createElement(
        "button",
        "stat-picker-btn",
        `${stat.toUpperCase()} : ${Utils.formatNumber(state.stats[stat])}  +`,
      );
      button.disabled = state.ap <= 0;
      button.addEventListener("click", () => spendPoint(stat));
      list.append(button);
    });

    return [info, list];
  };

  const spendPoint = (stat) => {
    const ap = StateManager.getInt("Ap");
    if (ap <= 0) return;
    StateManager.set(stat, StateManager.getInt(stat) + 1);
    StateManager.set("Ap", ap - 1);
    UIManager.updateMainStatus();
    handlePointsDistribution();
  };

  const handlePointsDistribution = () => {
    if (StateManager.getInt("Ap") <= 0) {
      Dialog.open({
        title: "STATUS",
        body: Utils.createElement("p", "", "AUCUN POINT DISPONIBLE."),
      });
      return;
    }

    Dialog.open({
      title: "DISTRIBUER LES POINTS",
      body: buildPointsBody(),
      buttons: [{ label: "FERMER" }],
    });
  };

  const handleEditName = () => {
    const input = Utils.createElement("input", "modal-input");
    input.type = "text";
    input.maxLength = StateManager.NAME_MAX_LENGTH;
    input.value = StateManager.get("Name");

    const save = () => {
      const name = input.value.trim().toUpperCase();
      if (name) {
        StateManager.set("Name", name);
        UIManager.updateMainStatus();
      }
      Dialog.close();
    };

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") save();
    });

    Dialog.open({
      title: "NOM DU JOUEUR",
      body: input,
      buttons: [
        { label: "ANNULER" },
        { label: "VALIDER", className: "confirm-btn", onClick: save },
      ],
    });
    input.select();
  };

  const handleRebootModalToggle = (show) => {
    const modal = document.getElementById("reboot-modal");
    if (!modal) return;
    modal.classList.toggle("hidden", !show);
  };

  const handleReboot = () => {
    QuestManager.reset();
    UIManager.resetQuestButtons();
    UIManager.updateFatigue();
  };

  return {
    handleQuestComplete,
    handlePointsDistribution,
    handleEditName,
    handleRebootModalToggle,
    handleReboot,
  };
})();

window.handleQuestClick = (quest) => EventHandlers.handleQuestComplete(quest);
window.handlePointsClick = () => EventHandlers.handlePointsDistribution();
window.editName = () => EventHandlers.handleEditName();
window.openRebootModal = () => EventHandlers.handleRebootModalToggle(true);
window.closeRebootModal = () => EventHandlers.handleRebootModalToggle(false);
window.confirmReboot = () => {
  EventHandlers.handleReboot();
  EventHandlers.handleRebootModalToggle(false);
};

document.addEventListener("DOMContentLoaded", () => {
  UIManager.init();
  setInterval(UIManager.updateTimeIndicator, 3600000);
});
