# 🗡️ Solo Leveling Training

Application RPG inspirée par **Solo Leveling** pour tracker vos entraînements quotidiens. Complétez vos missions, gagnez des niveaux et débloquez 3 thèmes visuels différents.

---

## 🚀 Démarrage Rapide

```bash
python3 -m http.server 8000
# Puis : http://localhost:8000
```

Ou ouvrez directement `index.html` dans votre navigateur.

---

## 🎮 Comment Jouer

### Objectif Quotidien

Chaque jour, vous avez **4 missions à accomplir** :

| Mission       | Objectif             |
| ------------- | -------------------- |
| 💪 **POMPES** | Faire 100 pompes     |
| 🫂 **ABDOS**  | Faire 100 abdominaux |
| 🦵 **SQUATS** | Faire 100 squats     |
| 🏃 **COURSE** | Courir 10 minutes    |

### Récompenses

Complétez toutes les missions pour gagner :

- ⬆️ **+1 Niveau**
- ⭐ **+3 Points** à distribuer entre 5 stats : Force, Agilité, Vitalité, Intelligence, Sens

### Thèmes Visuels par Niveau

| Niveau      | Thème     | Couleur   |
| ----------- | --------- | --------- |
| **1-119**   | Classique | 🔵 Bleu   |
| **120-999** | Violet    | 🟣 Violet |
| **1000+**   | Nation    | 🟡 Or     |

À chaque palier, l'interface se transforme pour refléter votre progression !

---

## 🎨 Aperçu Visuel

### Mode Bleu (Niveau 1-119)

**Quest Panel (Inspiration vs Réalisation)**

<div style="display: flex; gap: 10px; margin: 10px 0;">
  <img src="assets/quest_example.jpg" style="max-height: 250px; object-fit: contain;" />
  <img src="assets/quest_screen.png" style="max-height: 250px; object-fit: contain;" />
</div>

**Status Panel (Inspiration vs Réalisation)**

<div style="display: flex; gap: 10px; margin: 10px 0;">
  <img src="assets/status_example.jpeg" style="max-height: 250px; object-fit: contain;" />
  <img src="assets/status_screen.png" style="max-height: 250px; object-fit: contain;" />
</div>

### Mode Violet (Niveau 120-999)

**Violet (Réalisation)**

<div style="display: flex; gap: 10px; margin: 10px 0;">
  <img src="assets/purple_screen.png" style="max-height: 250px; object-fit: contain;" />
</div>

### Mode Or / Nation (Niveau 1000+)

**Gold (Inspiration vs Réalisation)**

<div style="display: flex; gap: 10px; margin: 10px 0;">
  <img src="assets/gold_example.jpg" style="max-height: 250px; object-fit: contain;" />
  <img src="assets/gold_screen.png" style="max-height: 250px; object-fit: contain;" />
</div>

---

## 💾 Sauvegarde Automatique

Les données sont sauvegardées localement dans le navigateur (localStorage).
