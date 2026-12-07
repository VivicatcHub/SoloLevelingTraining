# 🗡️ Solo Leveling Training

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![License](https://img.shields.io/badge/license-attribution-blue)](LICENSE.md)

Application RPG inspirée par **Solo Leveling** pour tracker vos entraînements quotidiens. Complétez vos missions, gagnez des niveaux et débloquez 3 thèmes visuels différents.

---

## 🚀 Démarrage Rapide

**Prérequis :** un navigateur récent. Python 3 est optionnel (serveur local).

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

Complétez les 4 missions pour gagner (une fois par jour) :

- ⬆️ **+1 Niveau**
- ⭐ **+3 Points** à distribuer entre 5 stats : Strength, Vitality, Agility, Intelligence, Sense

Cliquez sur **REMAINING POINTS** pour les distribuer, et sur ⚙️ à côté du nom pour le modifier.

> [!TIP]
> Le bouton ⚙️ en haut à droite (**REBOOT**) décoche les quêtes du jour en cas d'erreur. Le niveau et les points déjà gagnés sont conservés.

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

<table>
  <tr>
    <th>Inspiration</th>
    <th>Réalisation</th>
  </tr>
  <tr>
    <td><img src="assets/quest_example.jpg" height="250px" /></td>
    <td><img src="assets/quest_screen.png" height="250px" /></td>
  </tr>
</table>

**Status Panel**

<table>
  <tr>
    <th>Inspiration</th>
    <th>Réalisation</th>
  </tr>
  <tr>
    <td><img src="assets/status_example.jpeg" height="250px" /></td>
    <td><img src="assets/status_screen.png" height="250px" /></td>
  </tr>
</table>

### Mode Violet (Niveau 120-999)

<table>
  <tr>
    <th>Réalisation</th>
  </tr>
  <tr>
    <td><img src="assets/purple_screen.png" height="250px" /></td>
  </tr>
</table>

### Mode Or / Nation (Niveau 1000+)

<table>
  <tr>
    <th>Inspiration</th>
    <th>Réalisation</th>
  </tr>
  <tr>
    <td><img src="assets/gold_example.jpg" height="250px" /></td>
    <td><img src="assets/gold_screen.png" height="250px" /></td>
  </tr>
</table>

---

## 💾 Sauvegarde Automatique

> [!NOTE]
> La progression est sauvegardée automatiquement dans le navigateur (`localStorage`). Vider les données du site, changer de navigateur ou d'appareil fait repartir de zéro.
