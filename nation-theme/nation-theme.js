// ==================== NATION MODE THEME ====================
const NationTheme = (() => {
  // Values are left empty here and filled with textContent by UIManager.
  const buildStatusPanelHTML = () => {
    return `
      <div class="nation-content">
        <!-- STATUS Header -->
        <div class="nation-status-header">STATUS</div>
        
        <!-- NAME and LEVEL line -->
        <div class="nation-line">
          <div class="nation-label">NAME:</div>
          <div class="nation-value" id="name"></div>
          <div class="nation-label nation-lv">LV:</div>
          <div class="nation-value" id="level"></div>
        </div>
        
        <!-- CLASS -->
        <div class="nation-line">
          <div class="nation-label">CLASS:</div>
          <div class="nation-value" id="class"></div>
        </div>
        
        <!-- TITLE -->
        <div class="nation-line">
          <div class="nation-label">TITLE:</div>
          <div class="nation-value" id="title"></div>
        </div>
        
        <!-- Separator Bar -->
        <div class="nation-bar"></div>
        
        <!-- HP and MP line -->
        <div class="nation-line">
          <div class="nation-label">HP:</div>
          <div class="nation-value" id="hp"></div>
          <div class="nation-label nation-mp">MP:</div>
          <div class="nation-value" id="mp"></div>
        </div>
        
        <!-- FATIGUE -->
        <div class="nation-line">
          <div class="nation-label">FATIGUE:</div>
          <div class="nation-value" id="fatigue"></div>
        </div>
        
        <!-- Separator Bar -->
        <div class="nation-bar"></div>
        
        <!-- STATS + AP -->
        <div class="nation-stats">
          <div class="nation-stats-row">
            <div class="nation-stat-column">
              <div class="nation-stat-line">
                <span class="nation-label">STRENGTH:</span>
                <span class="nation-value" id="strength-number"></span>
              </div>
            </div>
            <div class="nation-stat-column">
              <div class="nation-stat-line">
                <span class="nation-label">VITALITY:</span>
                <span class="nation-value" id="vitality-number"></span>
              </div>
            </div>
          </div>
          
          <div class="nation-stats-row">
            <div class="nation-stat-column">
              <div class="nation-stat-line">
                <span class="nation-label">AGILITY:</span>
                <span class="nation-value" id="agility-number"></span>
              </div>
            </div>
            <div class="nation-stat-column">
              <div class="nation-stat-line">
                <span class="nation-label">INTELLIGENCE:</span>
                <span class="nation-value" id="intelligence-number"></span>
              </div>
            </div>
          </div>
          
          <div class="nation-stats-row">
            <div class="nation-stat-column">
              <div class="nation-stat-line">
                <span class="nation-label">SENSE:</span>
                <span class="nation-value" id="sense-number"></span>
              </div>
            </div>
            <div class="nation-stat-column">
              <div class="nation-stat-line nation-ap-line">
                <span class="nation-label">AP:</span>
                <span class="nation-value nation-ap-value" id="ap" onclick="window.handlePointsClick()" style="cursor: pointer;"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const buildQuestPanelHTML = () => {
    return `
      <div class="nation-quest-content">
        <!-- QUEST Header (aligned left) -->
        <div class="nation-quest-header">QUÊTE</div>
        
        <!-- Objectives Title -->
        <div class="nation-objectives-title">OBJECTIFS</div>
        
        <!-- Separator Bar -->
        <div class="nation-quest-bar"></div>
        
        <!-- Quests (no boxes), rendered by QuestView -->
        <div class="nation-quests-list"></div>
        
        <!-- Separator Bar -->
        <div class="nation-quest-bar"></div>
        
        <!-- Warning -->
        <div class="nation-quest-warning">
          <span class="nation-warning-title">ATTENTION !</span>
          <span class="nation-warning-text">SI LE PROGRAMME N'EST PAS RESPECTÉ, VOUS RECEVREZ UNE SANCTION</span>
        </div>
      </div>
    `;
  };

  const applyStatusPanelStyling = () => {
    const container = document.querySelector("#container2");
    if (container) {
      container.classList.add("nation-mode");
      container.classList.remove("panel", "violet-mode");
    }
  };

  const applyQuestPanelStyling = () => {
    const questPanel = document.querySelector(".quest-panel");
    if (questPanel) {
      questPanel.classList.add("nation-mode");
      questPanel.classList.remove("violet-mode");
    }
  };

  const applyHeaderStyling = () => {
    const header = document.querySelector(".header");
    if (header) {
      header.classList.add("nation-header");
    }

    const settingsBtn = document.querySelector(".settings-btn");
    if (settingsBtn) {
      settingsBtn.classList.add("nation-settings");
    }
  };

  const updateStatusPanel = () => {
    const container = document.querySelector("#container2");
    if (container) {
      container.innerHTML = buildStatusPanelHTML();
    }
  };

  const updateQuestPanel = () => {
    const questPanel = document.querySelector(".quest-panel");
    if (questPanel) {
      const missionsGrid = questPanel.querySelector(".missions-grid");
      if (missionsGrid) {
        missionsGrid.innerHTML = buildQuestPanelHTML();
        QuestView.renderItems(missionsGrid.querySelector(".nation-quests-list"), {
          itemClass: "nation-quest-item",
          nameClass: "nation-quest-name",
          buttonClass: "nation-quest-btn",
        });
      }
    }
  };

  const apply = () => {
    applyStatusPanelStyling();
    applyQuestPanelStyling();
    applyHeaderStyling();
    updateStatusPanel();
    updateQuestPanel();
  };

  return {
    apply,
  };
})();
