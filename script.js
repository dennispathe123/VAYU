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


// --- 2. Window Management & Z-Index Layering ---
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

// Initialize all windows (Welcome, Notes, and Projects)
initializeWindow("welcome", "welcomeheader", "welcomeclose");
initializeWindow("notes", "notesheader", "notesclose");
initializeWindow("projects", "projectsheader", "projectsclose");

// Hook up opening triggers for icons and top bar
document.querySelector("#welcomeopen").addEventListener("click", function() {
  openWindow(document.querySelector("#welcome"));
});

document.querySelector("#notesIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#notes"));
});

document.querySelector("#projectsIcon").addEventListener("click", function() {
  openWindow(document.querySelector("#projects"));
});


// --- 3. Window Dragging Function ---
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


// --- 4. Dynamic Content App Array Logic (Notes App) ---
var content = [
  {
    title: "System Overview",
    date: "08/18/2026",
    content: `
      <h3 style="color: #bf40bf; margin-top: 0;">Welcome to V.A.Y.U. Logs</h3>
      <p contenteditable="true">
        This is your custom application module running inside <strong>V.A.Y.U. OS</strong>. 
        You can log your daily coding architectures, project roadmaps, and drawing concepts right here.
      </p>
      <blockquote style="background-color: #1f1f1f; padding: 12px; border-left: 3px solid #ff7f00; margin: 10px 0;" contenteditable="true">
        <i>"Code is like humor. When you have to explain it, it’s bad."</i>
      </blockquote>
    `
  },
  {
    title: "Coding & Drawing",
    date: "08/18/2026",
    content: `
      <h3 style="color: #ff7f00; margin-top: 0;">Creative Stack & Logic</h3>
      <p contenteditable="true">
        Blending technical structure with creative expression:
      </p>
      <ul contenteditable="true">
        <li><strong>Coding:</strong> Python, HTML, CSS, JavaScript, SQL.</li>
        <li><strong>Drawing:</strong> Visual layout prototyping & UI concept art.</li>
      </ul>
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

for (let i = 0; i < content.length; i++) {
  addToSideBar(i);
}
setNotesContent(0);