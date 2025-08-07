// ===== THEME TOGGLE =====
const toggleBtn = document.getElementById('themeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  toggleBtn.textContent = '☀️';
}

// ===== LOCAL STORAGE HANDLERS =====
function loadFromStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ===== FORM VALIDATION =====
function showError(element, message) {
  const error = document.createElement('div');
  error.className = 'error-message';
  error.textContent = message;
  element.parentNode.insertBefore(error, element.nextSibling);
  setTimeout(() => error.remove(), 3000);
}

function showSuccess(form, message) {
  const success = document.createElement('div');
  success.className = 'success-message';
  success.textContent = message;
  form.appendChild(success);
  setTimeout(() => success.remove(), 3000);
}

// ===== KIND ACT SUBMISSION =====
const kindForm = document.getElementById('kindForm');
const kindList = document.getElementById('kindList');

function renderActs() {
  kindList.innerHTML = '';
  const acts = loadFromStorage('kindActs');
  acts.forEach((act, i) => {
    const date = new Date(act.date).toLocaleDateString();
    const div = document.createElement('div');
    div.className = 'card3d';
    div.innerHTML = `
      <strong>${act.name}</strong> 
      <small>${date}</small>
      <p>${act.message}</p>
      <button class="delete" onclick="deleteAct(${i})">×</button>`;
    kindList.appendChild(div);
  });
}

function deleteAct(index) {
  let acts = loadFromStorage('kindActs');
  acts.splice(index, 1);
  saveToStorage('kindActs', acts);
  renderActs();
}

kindForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = kindForm.name.value.trim();
  const message = kindForm.message.value.trim();
  
  // Clear previous errors
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  
  if (!name) {
    showError(kindForm.name, 'Please enter your name');
    return;
  }
  if (!message) {
    showError(kindForm.message, 'Please describe your act of kindness');
    return;
  }
  
  const acts = loadFromStorage('kindActs');
  acts.push({ name, message, date: new Date().toISOString() });
  saveToStorage('kindActs', acts);
  kindForm.reset();
  renderActs();
  showSuccess(kindForm, 'Thank you for sharing your kindness!');
});
renderActs();

// ===== HELP SECTION =====
const helpForm = document.getElementById('helpForm');
const helpList = document.getElementById('helpList');

function renderHelp() {
  helpList.innerHTML = '';
  const entries = loadFromStorage('helpEntries');
  entries.forEach((entry, i) => {
    const date = new Date(entry.date).toLocaleDateString();
    const div = document.createElement('div');
    div.className = 'card3d';
    div.innerHTML = `
      <strong>${entry.type}</strong> from <b>${entry.name}</b>
      <small>${date}</small>
      <p>${entry.detail}</p>
      <button class="delete" onclick="deleteHelp(${i})">×</button>`;
    helpList.appendChild(div);
  });
}

function deleteHelp(index) {
  let entries = loadFromStorage('helpEntries');
  entries.splice(index, 1);
  saveToStorage('helpEntries', entries);
  renderHelp();
}

helpForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = helpForm.hname.value.trim();
  const detail = helpForm.detail.value.trim();
  const type = helpForm.type.value;
  
  // Clear previous errors
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  
  if (!name) {
    showError(helpForm.hname, 'Please enter your name');
    return;
  }
  if (!detail) {
    showError(helpForm.detail, 'Please describe your request or offer');
    return;
  }
  
  const entries = loadFromStorage('helpEntries');
  entries.push({ name, detail, type, date: new Date().toISOString() });
  saveToStorage('helpEntries', entries);
  helpForm.reset();
  renderHelp();
  showSuccess(helpForm, 'Your help request/offer has been submitted!');
});
renderHelp();

// ===== GRATITUDE WALL =====
const thanksForm = document.getElementById('thanksForm');
const thanksList = document.getElementById('thanksList');

function renderThanks() {
  thanksList.innerHTML = '';
  const notes = loadFromStorage('thanksNotes');
  notes.forEach((note, i) => {
    const date = new Date(note.date).toLocaleDateString();
    const div = document.createElement('div');
    div.className = 'card3d';
    div.innerHTML = `
      <strong>${note.name}</strong>
      <small>${date}</small>
      <p>${note.message}</p>
      <button class="delete" onclick="deleteThanks(${i})">×</button>`;
    thanksList.appendChild(div);
  });
}

function deleteThanks(index) {
  let notes = loadFromStorage('thanksNotes');
  notes.splice(index, 1);
  saveToStorage('thanksNotes', notes);
  renderThanks();
}

thanksForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = thanksForm.tname.value.trim();
  const message = thanksForm.message.value.trim();
  
  // Clear previous errors
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  
  if (!name) {
    showError(thanksForm.tname, 'Please enter your name');
    return;
  }
  if (!message) {
    showError(thanksForm.message, 'Please write your thank you message');
    return;
  }
  
  const notes = loadFromStorage('thanksNotes');
  notes.push({ name, message, date: new Date().toISOString() });
  saveToStorage('thanksNotes', notes);
  thanksForm.reset();
  renderThanks();
  showSuccess(thanksForm, 'Your thank you message has been posted!');
});
renderThanks();

// ===== NGO SEARCH =====
const searchNGO = document.getElementById('searchNGO');
const ngoList = document.getElementById('ngoList');
const originalNGOs = Array.from(ngoList.children);

searchNGO.addEventListener('input', () => {
  const searchTerm = searchNGO.value.toLowerCase();
  ngoList.innerHTML = '';
  
  originalNGOs.forEach(ngo => {
    if (ngo.textContent.toLowerCase().includes(searchTerm)) {
      ngoList.appendChild(ngo.cloneNode(true));
    }
  });
});

// ===== ENHANCED STARRY BACKGROUND =====
const canvas = document.getElementById('stars');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let stars = [];
  
  function initStars() {
    const starCount = Math.floor(window.innerWidth * window.innerHeight / 1000);
    stars = [];
    
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.2,
        dy: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.5 + 0.5
      });
    }
  }
  
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      ctx.beginPath();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = document.body.classList.contains('dark') ? '#ffffff' : '#333333';
      ctx.arc(s.x, s.y, s.r, 0, 2 * Math.PI);
      ctx.fill();
      
      // Update position
      s.x += s.dx;
      s.y += s.dy;
      
      // Bounce off edges
      if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
      if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
      
      // Twinkle effect
      if (Math.random() > 0.95) {
        s.alpha = Math.random() * 0.5 + 0.5;
      }
    });
    requestAnimationFrame(drawStars);
  }
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }
  
  // Initialize
  resizeCanvas();
  drawStars();
  
  // Event listeners
  window.addEventListener('resize', resizeCanvas);
  
  // Update stars when theme changes
  toggleBtn.addEventListener('click', () => {
    drawStars();
  });
}