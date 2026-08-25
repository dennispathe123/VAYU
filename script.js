// --- 1. Live Clock Logic ---
function updateTime() {
  var currentTime = new Date().toLocaleString();
  var timeText = document.querySelector("#timeElement");
  if (timeText) {
    timeText.innerHTML = currentTime;
  }
}
setInterval(updateTime, 1000);
updateTime();


// --- 2. Wallpaper Switcher Logic ---
var wallpapers = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe", // Abstract Dark/Orange
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", // Beach / Scenic Vibe
  "https://images.unsplash.com/photo-1518770660439-4636190af475", // Circuit / Tech Vibe
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809"  // Gradient Abstract
];
var currentWpIndex = 0;

document.querySelector("#wallpaperBtn").addEventListener("click", function() {
  currentWpIndex = (currentWpIndex + 1) % wallpapers.length;
  document.querySelector("#osBody").style.backgroundImage = `url('${wallpapers[currentWpIndex]}')`;
});


// --- 3. Window Management & Z-Index Layering ---
var biggestIndex = 1;
var topBar = document.querySelector("#top");

function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
}

function closeWindow(element) {
  element.style.display = "none";
}

function handleWindowTap(element) {
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
}

function initializeWindow(windowId, headerId, closeId) {
  var win = document.querySelector("#" + windowId);
  var closeBtn = document.querySelector("#" + closeId);

  dragElement(win);

  win.addEventListener("mousedown", function() {
    handleWindowTap(win);
  });

  closeBtn.addEventListener("click", function() {
    closeWindow(win);
  });
}

// Initialize all windows
initializeWindow("welcome", "welcomeheader", "welcomeclose");
initializeWindow("notes", "notesheader", "notesclose");
initializeWindow("projects", "projectsheader", "projectsclose");
initializeWindow("terminal", "terminalheader", "terminalclose");
initializeWindow("canvasApp", "canvasAppheader", "canvasAppclose");

// Hook up icon open triggers
document.querySelector("#welcomeopen").addEventListener("click", function() {
  openWindow(document.querySelector("#welcome"));
});

document.querySelector("#notesIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#notes"));
});

document.querySelector("#projectsIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#projects"));
});

document.querySelector("#terminalIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#terminal"));
});

document.querySelector("#canvasIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#canvasApp"));
});


// --- 4. Window Dragging Function ---
function dragElement(element) {
  var initialX = 0, initialY = 0, currentX = 0, currentY = 0;

  if (document.getElementById(element.id + "header")) {
    document.getElementById(element.id + "header").onmousedown = startDragging;
  } else {
    element.onmousedown = startDragging;
  }

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    
    element.style.transform = "none";
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}


// --- 5. Terminal App Command Logic ---
var termInput = document.querySelector("#terminalInput");
var termOutput = document.querySelector("#terminalOutput");

termInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    var cmd = termInput.value.trim().toLowerCase();
    termOutput.innerHTML += `\nguest@vayu:~$ ${termInput.value}\n`;

    if (cmd === "help") {
      termOutput.innerHTML += `Available commands:\n  bio      - Learn about Dennis\n  skills   - List technical stack\n  projects - View V.A.Y.U. modules\n  clear    - Clear terminal screen\n`;
    } else if (cmd === "bio") {
      termOutput.innerHTML += `Dennis: 10th-standard student in Maharashtra, passionate about systems programming and AI.\n`;
    } else if (cmd === "skills") {
      termOutput.innerHTML += `Languages/Tech: Python, HTML/CSS/JavaScript, SQL, C, Arduino, Linux/Hyprland.\n`;
    } else if (cmd === "projects") {
      termOutput.innerHTML += `Active Project: V.A.Y.U. Personal Operating System.\n`;
    } else if (cmd === "clear") {
      termOutput.innerHTML = "";
    } else if (cmd !== "") {
      termOutput.innerHTML += `Command not recognized: '${cmd}'. Type 'help' for options.\n`;
    }

    termInput.value = "";
    termOutput.scrollTop = termOutput.scrollHeight;
  }
});


// --- 6. Drawing Canvas (Sketchpad) Logic ---
var canvas = document.querySelector("#sketchCanvas");
var ctx = canvas.getContext("2d");
var isDrawing = false;

ctx.strokeStyle = "#ff7f00";
ctx.lineWidth = 3;
ctx.lineCap = "round";

canvas.addEventListener("mousedown", function(e) {
  isDrawing = true;
  ctx.beginPath();
  var rect = canvas.getBoundingClientRect();
  ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
});

canvas.addEventListener("mousemove", function(e) {
  if (!isDrawing) return;
  var rect = canvas.getBoundingClientRect();
  ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
  ctx.stroke();
});

canvas.addEventListener("mouseup", function() {
  isDrawing = false;
});

canvas.addEventListener("mouseleave", function() {
  isDrawing = false;
});

document.querySelector("#clearCanvasBtn").addEventListener("click", function() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});


// --- 7. Notes App Content Array ---
var content = [
  {
    title: "System Overview",
    date: "08/24/2026",
    content: `
      <h3 style="color: #bf40bf; margin-top: 0;">Welcome to V.A.Y.U. Logs</h3>
      <p contenteditable="true">
        This is your custom application module running inside <strong>V.A.Y.U. OS</strong>. 
        Explore the new Terminal, Sketchpad, and Wallpaper Switcher features!
      </p>
    `
  },
  {
    title: "Coding & Drawing",
    date: "08/24/2026",
    content: `
      <h3 style="color: #ff7f00; margin-top: 0;">Creative Stack & Logic</h3>
      <p contenteditable="true">
        Blending technical structure with creative expression.
      </p>
    `
  }
];

function setNotesContent(index) {
  var displayArea = document.querySelector("#notesContentDisplay");
  displayArea.innerHTML = content[index].content;
}

function addToSideBar(index) {
  var sidebar = document.querySelector("#sidebar");
  var note = content[index];
  var newDiv = document.createElement("div");
  newDiv.className = "sidebar-item";
  newDiv.innerHTML = `
    <p style="margin: 0px; font-weight: bold; color: #f5f5dc; font-size: 13px;">${note.title}</p>
    <p style="font-size: 11px; margin: 2px 0 0 0; color: #888;">${note.date}</p>
  `;
  newDiv.addEventListener("click", function() {
    setNotesContent(index);
  });
  sidebar.appendChild(newDiv);
}
initializeWindow("codeApp", "codeAppheader", "codeAppclose");

document.querySelector("#codeIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#codeApp"));
});
// --- 12. Code Playground Logic ---
var snippets = {
  js: `// V.A.Y.U. OS Core Module\nfunction initializeOS() {\n  console.log("Loading V.A.Y.U. Desktop...");\n  return "System Online ⚡";\n}\ninitializeOS();`,
  py: `# V.A.Y.U. Backend Script\ndef calculate_stardust(hours, intensity):\n    total = hours * intensity\n    return f"Total Stardust Earned: {total}"\n\nprint(calculate_stardust(15, 100))`,
  cpp: `// Competitive Programming Snippet\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "V.A.Y.U. compiled successfully!" << endl;\n    return 0;\n}`
};

var codeEditorArea = document.querySelector("#codeEditorArea");
var snippetSelect = document.querySelector("#snippetSelect");
var runCodeBtn = document.querySelector("#runCodeBtn");
var codeOutputStatus = document.querySelector("#codeOutputStatus");

// Load default snippet
codeEditorArea.value = snippets.js;

snippetSelect.addEventListener("change", function() {
  var selected = snippetSelect.value;
  codeEditorArea.value = snippets[selected] || "";
  codeOutputStatus.innerHTML = "Status: Ready";
  codeOutputStatus.style.color = "#888";
});

runCodeBtn.addEventListener("click", function() {
  codeOutputStatus.innerHTML = "Status: Executing compiled bytecode...";
  codeOutputStatus.style.color = "#00ffcc";
  setTimeout(function() {
    codeOutputStatus.innerHTML = "Status: Execution successful (Exit code 0)";
    codeOutputStatus.style.color = "#00ff00";
  }, 600);
});
initializeWindow("gameApp", "gameAppheader", "gameAppclose");

document.querySelector("#gameIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#gameApp"));
});
// --- 13. Stardust Miner Minigame Logic ---
var stardustCount = 0;
var stardustScoreDisplay = document.querySelector("#stardustScore");
var mineBtn = document.querySelector("#mineBtn");

mineBtn.addEventListener("click", function() {
  stardustCount += 15; // Each click mines 15 stardust points
  stardustScoreDisplay.innerHTML = stardustCount;
  
  // Quick click animation effect
  mineBtn.style.transform = "scale(0.95)";
  setTimeout(function() {
    mineBtn.style.transform = "scale(1)";
  }, 100);
});

for (let i = 0; i < content.length; i++) {
  addToSideBar(i);
}
setNotesContent(0);
initializeWindow("settingsApp", "settingsAppheader", "settingsAppclose");

document.querySelector("#settingsIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#settingsApp"));
});
// --- 11. Settings App Control Panel Logic ---
var settingsThemeBtn = document.querySelector("#settingsThemeBtn");
var isCyberpunkTheme = false;

if (settingsThemeBtn) {
  settingsThemeBtn.addEventListener("click", function() {
    isCyberpunkTheme = !isCyberpunkTheme;
    if (isCyberpunkTheme) {
      // Cyberpunk Neon Green/Cyan Vibe
      document.documentElement.style.setProperty('--accent-primary', '#00ffcc');
      settingsThemeBtn.style.backgroundColor = "#00ffcc";
      settingsThemeBtn.innerHTML = "Cyberpunk Active";
    } else {
      // Classic V.A.Y.U. Orange/Purple Vibe
      document.documentElement.style.setProperty('--accent-primary', '#ff7f00');
      settingsThemeBtn.style.backgroundColor = "#ff7f00";
      settingsThemeBtn.innerHTML = "Swap Theme";
    }
  });
}

var settingsWpBtn = document.querySelector("#settingsWpBtn");
if (settingsWpBtn) {
  settingsWpBtn.addEventListener("click", function() {
    currentWpIndex = (currentWpIndex + 1) % wallpapers.length;
    document.querySelector("#osBody").style.backgroundImage = `url('${wallpapers[currentWpIndex]}')`;
  });
}
// --- Theme Switcher Engine ---
var isNeonMode = false;
var themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", function() {
    isNeonMode = !isNeonMode;
    if (isNeonMode) {
      document.documentElement.style.setProperty('--accent-primary', '#00ffcc');
      document.documentElement.style.setProperty('--accent-secondary', '#ff00ff');
      themeBtn.innerHTML = "🔥 Classic Mode";
      themeBtn.style.borderColor = "#00ffcc";
    } else {
      document.documentElement.style.setProperty('--accent-primary', '#ff7f00');
      document.documentElement.style.setProperty('--accent-secondary', '#bf40bf');
      themeBtn.innerHTML = "⚡ Neon Mode";
      themeBtn.style.borderColor = "rgba(255,255,255,0.15)";
    }
  });
}
// --- Initialize Video Player Window ---
initializeWindow("videoApp", "videoAppheader", "videoAppclose");

document.querySelector("#videoIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#videoApp"));
});

// --- Video Controls Logic ---
var video = document.querySelector("#osVideo");
var playVidBtn = document.querySelector("#playVidBtn");
var restartVidBtn = document.querySelector("#restartVidBtn");
var videoProgress = document.querySelector("#videoProgress");
var volumeSlider = document.querySelector("#volumeSlider");

playVidBtn.addEventListener("click", function() {
  if (video.paused) {
    video.play();
    playVidBtn.innerHTML = "Pause";
    playVidBtn.style.backgroundColor = "#ff5f56";
  } else {
    video.pause();
    playVidBtn.innerHTML = "Play";
    playVidBtn.style.backgroundColor = "var(--accent-primary)";
  }
});

restartVidBtn.addEventListener("click", function() {
  video.currentTime = 0;
  video.play();
  playVidBtn.innerHTML = "Pause";
  playVidBtn.style.backgroundColor = "#ff5f56";
});

video.addEventListener("timeupdate", function() {
  var value = (video.currentTime / video.duration) * 100;
  videoProgress.value = value || 0;
});

videoProgress.addEventListener("input", function() {
  var time = (videoProgress.value / 100) * video.duration;
  video.currentTime = time;
});

volumeSlider.addEventListener("input", function() {
  video.volume = volumeSlider.value;
});