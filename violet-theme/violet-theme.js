// ==================== VIOLET MODE THEME ====================
const VioletTheme = (() => {
  const addBottomBar = () => {
    const missionsGrid = document.querySelector(".quest-panel .missions-grid");
    if (!missionsGrid || missionsGrid.querySelector(".missions-bottom-bar")) {
      return;
    }
    const bottomBar = Utils.createElement("div", "missions-bottom-bar");
    bottomBar.append(Utils.createElement("span", "corner-marker", "◆"));
    missionsGrid.append(bottomBar);
  };

  const apply = () => {
    document
      .querySelectorAll("#container2, .quest-panel")
      .forEach((panel) => panel.classList.add("violet-mode"));
    addBottomBar();
  };

  return {
    apply,
  };
})();
