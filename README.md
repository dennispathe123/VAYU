# VAYU
# V.A.Y.U. - Personal Web Operating System

**V.A.Y.U.** is a custom, browser-based personal operating system built from scratch using HTML5, CSS3, and JavaScript. Designed as a functional personal portfolio, it simulates a desktop environment complete with window management, draggable UI elements, a live top-bar clock, and interactive native-style applications.

---

## 🚀 Features

- **Custom Aesthetic & Theme:** Styled with a sleek dark-mode palette, accented with purple and orange tones, and tailored beige card layouts.
- **Top Bar & Live Clock:** Features a translucent blurred top bar (`backdrop-filter`) with real-time dynamic clock tracking powered by JavaScript.
- **Window Management System (`z-index` layering):** Multi-window support allowing users to open, close, drag, and bring windows to the foreground dynamically.
- **Interactive Apps:**
  - **Welcome / System Info:** Introduction screen displaying bio details, profile aesthetics, and quick links (GitHub, CodeChef).
  - **V.A.Y.U. Logs (Notes App):** Dynamic app with a sidebar populated programmatically from JavaScript objects, supporting custom markdown-style content.
  - **Projects Showcase:** App detailing technical stacks, development architectures, and projects.

---

## 🛠️ Tech Stack

- **Markup:** HTML5
- **Styling:** CSS3 (Flexbox, Inline & Modular Class Styling, Backdrop Filters)
- **Logic:** Vanilla JavaScript (DOM Manipulation, Arrays, Event Listeners, Intervals)

---

## 📂 Project Structure

```text
├── index.html      # Main HTML structure and UI markup
├── style.css       # Global styles, window classes, and layout rules
└── script.js       # Core OS logic (clock, dragging, window stacking, app arrays)