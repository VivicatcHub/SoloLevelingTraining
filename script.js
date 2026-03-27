const StateManager = (() => {
  const DEFAULTS = {
    Name: "SUNG JIN-WOO",
    Job: "NONE",
    Title: "NONE",
    Class: "AUCUN",
    Rank: "E",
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

  const MAX_HP = (level) => 100 + (level - 1) * 475;
  const MAX_MP = (level) => 10 + (level - 1) * 330;

  const get = (key, defaultValue = DEFAULTS[key]) => {
    const value = localStorage.getItem(key);
    return value !== null ? value : defaultValue;
  };

  const set = (key, value) => {
    localStorage.setItem(key, value);
  };

  const getState = () => ({
    name: get("Name"),
    job: get("Job"),
    title: get("Title"),
    class: get("Class"),
    rank: get("Rank"),
    hp: parseInt(get("Hp")),
    mp: parseInt(get("Mp")),
    maxHp: MAX_HP(parseInt(get("Level"))),
    maxMp: MAX_MP(parseInt(get("Level"))),
    level: parseInt(get("Level")),
    ap: parseInt(get("Ap")),
    stats: STATS.reduce((acc, stat) => {
      acc[stat] = parseInt(get(stat));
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

    Object.entries(DEFAULTS).forEach(([key, value]) => {
      if (!localStorage.getItem(key)) set(key, value);
    });

    STATS.forEach((stat) => {
      if (!localStorage.getItem(stat)) set(stat, DEFAULTS[stat]);
    });
  };

  return {
    get,
    set,
    getState,
    initializeDefaults,
    STATS,
    QUESTS,
    MAX_HP,
    MAX_MP,
  };
})();

const QuestManager = (() => {
  const getLastClickDate = (quest) =>
    localStorage.getItem(`LastClickDate${quest}`);

  const setLastClickDate = (quest, date) =>
    localStorage.setItem(`LastClickDate${quest}`, date);

  const isCompleted = (quest) => {
    const today = new Date().toLocaleDateString();
    return getLastClickDate(quest) === today;
  };

  const complete = (quest) => {
    const today = new Date().toLocaleDateString();
    localStorage.setItem(`PreLastClickDate${quest}`, getLastClickDate(quest));
    setLastClickDate(quest, today);
  };

  const getCompletedCount = () => {
    return StateManager.QUESTS.filter(isCompleted).length;
  };

  const reset = () => {
    StateManager.QUESTS.forEach((quest) => {
      const prevDate = localStorage.getItem(`PreLastClickDate${quest}`);
      if (prevDate) setLastClickDate(quest, prevDate);
    });
  };

  return {
    isCompleted,
    complete,
    getCompletedCount,
    reset,
    getLastClickDate,
  };
})();

const LevelingManager = (() => {
  const RANK_MILESTONES = [
    { level: 15, rank: "D" },
    { level: 30, rank: "C" },
    { level: 60, rank: "B" },
    { level: 120, rank: "NECROMANCIEN", class: "NECROMANCIEN" },
    { level: 183, rank: "A" },
    { level: 240, class: "MONARQUE DES OMBRES" },
    { level: 365, rank: "S" },
    { level: 1000, rank: "Nation" },
  ];

  const updateRankAndClass = (level) => {
    RANK_MILESTONES.forEach(({ level: reqLevel, rank, class: className }) => {
      if (level >= reqLevel) {
        if (rank) StateManager.set("Rank", rank);
        if (className) StateManager.set("Class", className);
      }
    });
  };

  const distributePoints = (points) => {
    for (let i = 0; i < points; i++) {
      const stat =
        StateManager.STATS[
          Math.floor(Math.random() * StateManager.STATS.length)
        ];
      const currentValue = parseInt(StateManager.get(stat));
      StateManager.set(stat, currentValue + 1);
    }
  };

  const levelUp = () => {
    const currentLevel = parseInt(StateManager.get("Level"));
    const newLevel = currentLevel + 1;

    StateManager.set("Level", newLevel);
    const ap = parseInt(StateManager.get("Ap"));
    distributePoints(ap);

    StateManager.set("Hp", 100 + (newLevel - 1) * 475);
    StateManager.set("Mp", 10 + (newLevel - 1) * 330);
    StateManager.set("Ap", 0);

    updateRankAndClass(newLevel);

    return newLevel;
  };

  const shouldBecomeViolet = () => {
    const level = parseInt(StateManager.get("Level"));
    return level >= 120 && level < 1000;
  };

  const shouldBecomeNation = () => parseInt(StateManager.get("Level")) >= 1000;

  return {
    levelUp,
    shouldBecomeViolet,
    shouldBecomeNation,
    updateRankAndClass,
  };
})();

const Utils = (() => {
  const formatNumberWithSpaces = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const getTimeColor = () => {
    const hours = new Date().getHours();
    if (hours >= 0 && hours < 12) return "white";
    if (hours >= 12 && hours < 16) return "#98ec6f";
    if (hours >= 16 && hours < 20) return "yellow";
    return "red";
  };

  return {
    formatNumberWithSpaces,
    getTimeColor,
  };
})();

const UIManager = (() => {
  const selectors = {
    name: "#name",
    job: "#job",
    title: "#title",
    class: "#class",
    rank: "#rank",
    hp: "#hp",
    mp: "#mp",
    hpBar: "#hp-bar",
    mpBar: "#mp-bar",
    level: "#level",
    ap: "#ap",
    fatigue: "#fatigue",
    container2: "#container2",
    dynamicText: "#dynamicText",
  };

  const updateCharacterInfo = (state) => {
    const updates = {
      [selectors.name]: state.name,
      [selectors.job]: state.job,
      [selectors.title]: state.title,
      [selectors.class]: state.class,
      [selectors.rank]: state.rank,
    };

    Object.entries(updates).forEach(([selector, text]) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = text;
    });
  };

  const updateVitalStats = (state) => {
    const hpEl = document.querySelector(selectors.hp);
    if (hpEl) hpEl.textContent = Utils.formatNumberWithSpaces(state.hp);

    const mpEl = document.querySelector(selectors.mp);
    if (mpEl) mpEl.textContent = Utils.formatNumberWithSpaces(state.mp);

    updateProgressBars(state);
  };

  const updateLevelAndAP = (state) => {
    const levelEl = document.querySelector(selectors.level);
    if (levelEl)
      levelEl.textContent = Utils.formatNumberWithSpaces(state.level);

    const apEl = document.querySelector(selectors.ap);
    if (apEl) apEl.textContent = Utils.formatNumberWithSpaces(state.ap);
  };

  const updateProgressBars = (state) => {
    const hpPercent = (state.hp / state.maxHp) * 100;
    const mpPercent = (state.mp / state.maxMp) * 100;

    const hpBar = document.querySelector(selectors.hpBar);
    if (hpBar) {
      hpBar.style.width = Math.max(0, Math.min(100, hpPercent)) + "%";
    }

    const mpBar = document.querySelector(selectors.mpBar);
    if (mpBar) {
      mpBar.style.width = Math.max(0, Math.min(100, mpPercent)) + "%";
    }
  };

  const updateStats = (stats) => {
    const statMapping = {
      Strength: "strength-number",
      Vitality: "vitality-number",
      Agility: "agility-number",
      Intelligence: "intelligence-number",
      Sense: "sense-number",
    };

    StateManager.STATS.forEach((stat) => {
      const selector = statMapping[stat];
      if (selector) {
        const el = document.querySelector(`#${selector}`);
        if (el) el.textContent = Utils.formatNumberWithSpaces(stats[stat]);
      }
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
    button.textContent = quest === "Course" ? "[10/10min]" : "[100/100]";
  };

  const resetQuestButtons = () => {
    StateManager.QUESTS.forEach((quest) => {
      const button = document.querySelector(`#daily-button-${quest}`);
      if (!button) return;
      button.disabled = false;
      button.textContent = quest === "Course" ? "[0/10min]" : "[0/100]";
    });
  };

  const checkQuestButtons = () => {
    StateManager.QUESTS.forEach((quest) => {
      if (QuestManager.isCompleted(quest)) {
        updateQuestButton(quest);
      }
    });
  };

  const updateFatigue = () => {
    const completed = QuestManager.getCompletedCount();
    const fatigueEl = document.querySelector(selectors.fatigue);
    if (fatigueEl) fatigueEl.textContent = 25 * completed;
  };

  const applyTheme = () => {
    if (LevelingManager.shouldBecomeNation()) {
      NationTheme.apply(StateManager.getState());
    } else if (LevelingManager.shouldBecomeViolet()) {
      VioletTheme.apply();
    }
  };

  const updateTimeIndicator = () => {
    const el = document.querySelector(selectors.dynamicText);
    if (el) el.style.color = Utils.getTimeColor();
  };

  const init = () => {
    StateManager.initializeDefaults();
    updateMainStatus();
    checkQuestButtons();
    updateFatigue();
    applyTheme();
    updateTimeIndicator();
  };

  return {
    init,
    updateMainStatus,
    updateFatigue,
    updateQuestButton,
    resetQuestButtons,
    checkQuestButtons,
    updateTimeIndicator,
  };
})();

const EventHandlers = (() => {
  const handleQuestComplete = (quest) => {
    QuestManager.complete(quest);
    alert(`${quest}: terminé pour aujourd'hui`);
    UIManager.updateQuestButton(quest);
    UIManager.updateFatigue();

    if (QuestManager.getCompletedCount() === 4) {
      StateManager.set("Ap", parseInt(StateManager.get("Ap")) + 3);
      UIManager.updateMainStatus();
    }
  };

  const handleLevelUp = () => {
    LevelingManager.levelUp();
    UIManager.updateMainStatus();
    UIManager.updateFatigue();
    UIManager.applyTheme();
  };

  const handlePointsDistribution = () => {
    let ap = parseInt(StateManager.get("Ap")) || 0;

    if (ap <= 0) {
      alert("Vous n'avez pas de points disponibles!");
      return;
    }

    const statToIncrease = prompt(
      "Quelle stat voulez-vous augmenter?\n\nOptions: Strength, Vitality, Agility, Intelligence, Sense",
      "Strength",
    );

    if (!statToIncrease || !StateManager.STATS.includes(statToIncrease)) {
      alert("Stat invalide!");
      return;
    }

    const currentValue = parseInt(StateManager.get(statToIncrease));
    StateManager.set(statToIncrease, currentValue + 1);
    StateManager.set("Ap", ap - 1);
    UIManager.updateMainStatus();
    alert(`${statToIncrease} augmenté de 1! Points restants: ${ap - 1}`);
  };

  const handleRebootModalToggle = (show) => {
    const modal = document.getElementById("reboot-modal");
    if (!modal) return;
    if (show) {
      modal.classList.remove("hidden");
    } else {
      modal.classList.add("hidden");
    }
  };

  const handleReboot = () => {
    QuestManager.reset();
    UIManager.resetQuestButtons();
    UIManager.updateFatigue();
  };

  return {
    handleQuestComplete,
    handleLevelUp,
    handlePointsDistribution,
    handleRebootModalToggle,
    handleReboot,
  };
})();

window.handleQuestClick = (quest) => EventHandlers.handleQuestComplete(quest);
window.handleLevelUp = () => EventHandlers.handleLevelUp();
window.handlePointsClick = () => EventHandlers.handlePointsDistribution();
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
