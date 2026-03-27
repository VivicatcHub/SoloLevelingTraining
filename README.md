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

**Quest Panel**

| Inspiration                                | Réalisation                              |
| ------------------------------------------ | ---------------------------------------- |
| ![Quest Example](assets/quest_example.jpg) | ![Quest Screen](assets/quest_screen.png) |

**Status Panel**

| Inspiration                                   | Réalisation                                |
| --------------------------------------------- | ------------------------------------------ |
| ![Status Example](assets/status_example.jpeg) | ![Status Screen](assets/status_screen.png) |

### Mode Violet (Niveau 120-999)

| Réalisation                                |
| ------------------------------------------ |
| ![Violet Screen](assets/purple_screen.png) |

### Mode Or / Nation (Niveau 1000+)

| Inspiration                              | Réalisation                            |
| ---------------------------------------- | -------------------------------------- |
| ![Gold Example](assets/gold_example.jpg) | ![Gold Screen](assets/gold_screen.png) |

---

## 💾 Sauvegarde Automatique

Les données sont sauvegardées localement dans le navigateur (localStorage).
