// ==================== VIOLET MODE THEME ====================
const VioletTheme = (() => {
  const buildQuestPanelHTML = () => {
    return `
      <!-- Top Bar with Corners and Header Controls -->
      <div class="missions-top-bar">
        <span class="header-close">—</span>
        <span class="header-close">X</span>
      </div>

      <!-- Boo Image -->
      <div class="missions-boo">
        <img src="assets/boo.png" alt="Boo" />
      </div>

      <!-- Blue Separator Bar 1 -->
      <div class="blue-bar"></div>

      <!-- Title Section -->
      <div class="missions-title-section">
        <i class="fi fi-rr-exclamation"></i>
        <span>INFORMATIONS SUR LA QUÊTE</span>
      </div>

      <!-- Blue Separator Bar 2 -->
      <div class="blue-bar"></div>

      <!-- Quest Description -->
      <div class="quest-description" style="color: #c084dd;">
        QUÊTE QUOTIDIENNE : ENTRAÎNEMENT POUR DEVENIR UN GRAND GUERRIER
      </div>

      <!-- Objectives Title -->
      <div class="objectives-title">OBJECTIFS</div>

      <!-- Objectives List -->
      <div class="objectives-list">
        <div class="quest-item">
          <span class="quest-name">- POMPES</span>
          <button class="quest-score" id="daily-button-Pompes" onclick="window.handleQuestClick('Pompes')">[0/100]</button>
        </div>
        <div class="quest-item">
          <span class="quest-name">- ABDOS</span>
          <button class="quest-score" id="daily-button-Abdos" onclick="window.handleQuestClick('Abdos')">[0/100]</button>
        </div>
        <div class="quest-item">
          <span class="quest-name">- SQUATS</span>
          <button class="quest-score" id="daily-button-Squats" onclick="window.handleQuestClick('Squats')">[0/100]</button>
        </div>
        <div class="quest-item">
          <span class="quest-name">- COURSE</span>
          <button class="quest-score" id="daily-button-Course" onclick="window.handleQuestClick('Course')">[0/10min]</button>
        </div>
      </div>

      <!-- Warning Section -->
      <div class="warning-section" style="color: #c084dd;">
        <span style="color: #ff3333; font-weight: bold">ATTENTION !</span>
        SI LE PROGRAMME N'EST PAS RESPECTÉ, VOUS RECEVREZ UNE SANCTION
      </div>

      <!-- Time Indicator -->
      <div class="time-indicator-section">
        <i class="fi fi-rr-stopwatch" id="dynamicText"></i>
      </div>

      <!-- Bottom Bar -->
      <div class="missions-bottom-bar">
        <span class="corner-marker">◆</span>
      </div>
    `;
  };

  const restoreQuestPanel = () => {
    const missionsGrid = document.querySelector(".quest-panel .missions-grid");
    if (missionsGrid) {
      missionsGrid.innerHTML = buildQuestPanelHTML();
    }
  };

  const applyStatusPanelStyling = () => {
    const container = document.querySelector("#container2");
    if (container) {
      container.classList.add("violet-mode");
      container.classList.remove("gold-mode", "nation-mode");
    }
  };

  const applyQuestPanelStyling = () => {
    const questPanel = document.querySelector(".quest-panel");
    if (questPanel) {
      questPanel.classList.add("violet-mode");
      questPanel.classList.remove("nation-mode");
    }
  };

  const removeHeaderStyling = () => {
    const header = document.querySelector(".header");
    if (header) {
      header.classList.remove("nation-header");
    }

    const settingsBtn = document.querySelector(".settings-btn");
    if (settingsBtn) {
      settingsBtn.classList.remove("nation-settings");
    }
  };

  const apply = () => {
    applyStatusPanelStyling();
    applyQuestPanelStyling();
    removeHeaderStyling();
    restoreQuestPanel();
    UIManager.checkQuestButtons();
    UIManager.updateTimeIndicator();
  };

  return {
    apply,
  };
})();
