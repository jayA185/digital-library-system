/* ─── INDIAN LITERATURE CATALOG DATABASE ─── */
const categories = [
  { name: 'All', emoji: '📚' },
  { name: 'Fiction', emoji: '📖' },
  { name: 'Mythology & History', emoji: '🏛️' },
  { name: 'Philosophy & Spirituality', emoji: '🧘' },
  { name: 'Business & Self-Help', emoji: '🌱' },
  { name: 'Science & Tech', emoji: '🔬' },
  { name: 'Poetry & Classics', emoji: '✍️' }
];

const books = [
  { 
    id: 1, 
    title: 'The God of Small Things', 
    author: 'Arundhati Roy', 
    genre: 'Fiction', 
    rating: 4.6, 
    available: true, 
    isbn: '978-0-679-45731-2', 
    emoji: '🌺', 
    color: '#0d5c75',
    lang: 'English',
    preview: [
      "May in Ayemenem is a hot, brooding month. The days are long and humid. The river shrinks and black crows gorge on bright mangoes in still, dustgreen trees. Red bananas ripen. Jackfruits burst. Dissolute bluebottles hum vacuously in the fruity air. Then they stun themselves against clear windowpanes and die, fatly in the sun.",
      "The border of the river was overgrown with tall grasses and wild morning glory. It was a place where things were forgotten, but never completely lost. For the children, Rahel and Esthappen, the river was an ancient playground that whispered dark secrets and stored the small treasures of their childhood.",
      "The laws that lay down who should be loved, and how. And how much. Those laws were broken by love that didn't know its boundaries. In the end, they found that they had built a sanctuary inside the silence, while history marched outside their gates with heavy, unforgiving steps."
    ]
  },
  { 
    id: 2, 
    title: 'Wings of Fire', 
    author: 'A.P.J. Abdul Kalam', 
    genre: 'Science & Tech', 
    rating: 4.9, 
    available: true, 
    isbn: '978-8-17-371146-6', 
    emoji: '🚀', 
    color: '#f26f21',
    lang: 'English',
    preview: [
      "I was born into a middle-class Tamil family in the island town of Rameswaram in the erstwhile Madras State. My father, Jainulabdeen, had neither much formal education nor much wealth; despite these disadvantages, he possessed great innate wisdom and a true generosity of spirit.",
      "My mother, Ashiamma, was his ideal helpmate. I do not recall the exact number of people she fed every day, but I am quite certain that far more outsiders ate with us than all the members of our own family put together. We lived in our ancestral house, built in the middle of the nineteenth century.",
      "I have, in my own simple way, tried to emulate my father in my own world of science and technology. I have done my best to understand the essential truths revealed to me by my father, and feel convinced that there exists a divine power that can lift one from confusion, misery, melancholy and failure, and guide one to one's true place."
    ]
  },
  { 
    id: 3, 
    title: 'Gitanjali', 
    author: 'Rabindranath Tagore', 
    genre: 'Poetry & Classics', 
    rating: 4.8, 
    available: true, 
    isbn: '978-1-60-459174-3', 
    emoji: '✍️', 
    color: '#dfb236',
    lang: 'Bengali/English',
    preview: [
      "Thou hast made me endless, such is thy pleasure. This frail vessel thou emptiest again and again, and fillest it ever with fresh life. This little flute of a reed thou hast carried over hills and dales, and hast breathed through it melodies eternally new.",
      "At the immortal touch of thy hands my little heart limits its joy in boundless expression. Thy infinite gifts come to me only on these very small hands of mine. Ages pass, and still thou pourest, and still there is room to fill.",
      "Where the mind is without fear and the head is held high; Where knowledge is free; Where the world has not been broken up into fragments by narrow domestic walls; Into that heaven of freedom, my Father, let my country awake."
    ]
  },
  { 
    id: 4, 
    title: 'The Rozabal Line', 
    author: 'Ashwin Sanghi', 
    genre: 'Fiction', 
    rating: 4.5, 
    available: false, 
    isbn: '978-9-38-162634-4', 
    emoji: '🔍', 
    color: '#c23b22',
    lang: 'English',
    preview: [
      "A cardboard box sat inconspicuously in a warehouse in Srinagar. Inside lay ancient documents that connected secret brotherhoods, medieval conspiracies, and the tomb of Jesus in Kashmir.",
      "Father Vincent stood looking out of the window, deeply troubled. The signs were becoming clearer. The prophecies written in ancient Sanskrit and Hebrew were aligning with terrifying precision. The time of the Great Reckoning was near.",
      "To understand the future, one must untangle the tight knots of historical falsehoods. The Rozabal Tomb was not just a relic of local mythology, it was the key to a truth that could bring kingdoms crumbling down."
    ]
  },
  { 
    id: 5, 
    title: 'Corporate Chanakya', 
    author: 'Radhakrishnan Pillai', 
    genre: 'Business & Self-Help', 
    rating: 4.4, 
    available: true, 
    isbn: '978-8-17-992971-1', 
    emoji: '🌱', 
    color: '#1b7a43',
    lang: 'Hindi/English',
    preview: [
      "Chanakya, also known as Kautilya, wrote the Arthashastra over two thousand years ago. Yet, his principles on leadership, finance, and organizational management remain perfectly applicable to the modern corporate landscape.",
      "A leader is one who has control over their senses. The first lesson of management is self-management. Chanakya emphasizes that a manager who cannot regulate their own habits, finances, and emotions cannot expect to govern a team successfully.",
      "Wealth is the primary cause of organizational stability. In corporate terms, Chanakya recommends creating strong cash reserves, managing ethical profitability, and securing key human resources through mutual respect and fair rewards."
    ]
  },
  { 
    id: 6, 
    title: 'Autobiography of a Yogi', 
    author: 'Paramahansa Yogananda', 
    genre: 'Philosophy & Spirituality', 
    rating: 4.9, 
    available: true, 
    isbn: '978-8-18-953551-3', 
    emoji: '🧘', 
    color: '#5c1a3a',
    lang: 'English',
    preview: [
      "The characteristic features of Indian culture have long been a search for ultimate cosmic truths and the concomitant disciple-guru relationship. My own journey was guided by this ancient thread of spiritual realization.",
      "In the spiritual school of Sri Yukteswar, I learned that the physical body is merely a dense condensation of cosmic energy. Through structured Kriya Yoga meditation, the human mind can break free from the cage of three-dimensional senses.",
      "Miracles are not violations of nature, but the application of higher, subtle laws of cosmic consciousness. When the yogi realizes their oneness with the Divine Creator, the entire universe is recognized as a projection of thoughts."
    ]
  },
  { 
    id: 7, 
    title: 'Train to Pakistan', 
    author: 'Khushwant Singh', 
    genre: 'Fiction', 
    rating: 4.7, 
    available: true, 
    isbn: '978-0-80-213221-5', 
    emoji: '🚂', 
    color: '#6b3a1a',
    lang: 'English',
    preview: [
      "Mano Majra is a tiny village situated on the border of India and Pakistan. For centuries, Hindus, Muslims, and Sikhs had lived here in peaceful companionship, synchronized by the passing of daily passenger trains.",
      "Then, in the summer of 1947, Partition arrived like a swift sword slicing the subcontinent. The peaceful winds of Mano Majra turned heavy with dread as trainloads of refugees and ghosts began arriving from the west.",
      "In times of mass madness, it is the simple, outcaste souls who often rise to show supreme humanity. Jugga, a local thief, made a decision that would stand as a quiet, defiant monument against religious bloodshed."
    ]
  },
  { 
    id: 8, 
    title: 'Midnight\'s Children', 
    author: 'Salman Rushdie', 
    genre: 'Fiction', 
    rating: 4.5, 
    available: false, 
    isbn: '978-0-81-297653-3', 
    emoji: '🕛', 
    color: '#1a3a5c',
    lang: 'English',
    preview: [
      "I was born in the city of Bombay, once upon a time. No, that won't do, there's no getting away from the date: I was born at the stroke of midnight on August 15th, 1947. At the very moment of India's independence.",
      "We were all born at that magical hour, 1,001 children across the newborn nation, each gifted with telepathic bonds and magical talents. But as the years went by, our fates became tangled with the tumultuous history of our country.",
      "Memory has its own special truth. It selects, eliminates, exaggerates, minimizes, glorifies, and vilifies also; but in the end it creates its own reality, a story that is far truer than the sterile archives of dry historical record."
    ]
  },
  { 
    id: 9, 
    title: 'The Discovery of India', 
    author: 'Jawaharlal Nehru', 
    genre: 'Mythology & History', 
    rating: 4.8, 
    available: true, 
    isbn: '978-0-14-303103-1', 
    emoji: '🌍', 
    color: '#0d5c75',
    lang: 'English',
    preview: [
      "Writing from the confines of Ahmadnagar Fort prison, I seek to discover the complex soul of India. What is this country called India? What constitutes her inner strength, and how has she survived countless invasions and empires?",
      "India is like a deep palimpsest on which layer upon layer of thought and reverie has been inscribed, with no succeeding layer completely hiding or erasing what had been written previously.",
      "The unity of India is not something imposed from the outside, but rather a deep feeling that was developed through cultural synthesis, tolerance of diverse paths, and a collective search for harmony amidst vibrant diversity."
    ]
  },
  { 
    id: 10, 
    title: 'Scion of Ikshvaku', 
    author: 'Amish Tripathi', 
    genre: 'Mythology & History', 
    rating: 4.6, 
    available: true, 
    isbn: '978-9-38-515214-6', 
    emoji: '🏹', 
    color: '#f26f21',
    lang: 'English/Hindi',
    preview: [
      "Ram Rajya is not just an idealized fantasy, but a structural code of governance. Ram, the young prince of Ayodhya, was born on a day when his father King Dasharath suffered a crushing, humiliating defeat in battle.",
      "Labeled a bringer of bad luck, Ram grew up in a palace that held him in deep suspicion. But he dedicated himself to the path of absolute law, the Dharma, even when the laws themselves felt rigid and cold.",
      "Laws are not designed for the convenience of the ruler; they are the bedrock that prevents human society from degenerating into the chaotic law of the jungle. Ram stood as the ultimate guardian of this supreme code."
    ]
  },
  { 
    id: 11, 
    title: 'The Monk Who Sold His Ferrari', 
    author: 'Robin Sharma', 
    genre: 'Business & Self-Help', 
    rating: 4.6, 
    available: true, 
    isbn: '978-8-17-992162-3', 
    emoji: '🏎️', 
    color: '#dfb236',
    lang: 'English',
    preview: [
      "Julian Mantle, a high-powered trial lawyer who had it all, suffered a massive heart attack on a crowded courtroom floor. That crisis served as his ultimate wakeup call to re-evaluate his material existence.",
      "Selling all his possessions, including his beloved red Ferrari, Julian traveled deep into the Himalayas of India to seek the ancient wisdom of the Sages of Sivana.",
      "The sages taught him seven simple rules of self-mastery: control your mind, follow your purpose, practice Kaizen, live with discipline, respect your time, selflessly serve others, and embrace the absolute beauty of the present moment."
    ]
  },
  { 
    id: 12, 
    title: 'The Crest of the Peacock', 
    author: 'Dr. George G. Joseph', 
    genre: 'Science & Tech', 
    rating: 4.5, 
    available: true, 
    isbn: '978-0-69-113526-7', 
    emoji: '🦚', 
    color: '#1b7a43',
    lang: 'English',
    preview: [
      "Like the crest of the peacock, like the gem on the hood of the snake, mathematics stands at the absolute apex of all sciences. This was written in the Vedanga Jyotisha thousands of years ago.",
      "The conventional Eurocentric narrative of mathematical history often ignores the monumental contributions of ancient India, including the decimal place-value system, the concept of zero, and the foundational discoveries in trigonometry.",
      "From the astronomical models of Aryabhata to the infinite series approximations of Madhava of Sangamagrama, Indian mathematicians laid the vital foundations of modern calculus and algebra centuries before European rediscovery."
    ]
  }
];

let transactions = [
  { id: 'TXN-0038', book: 'The Discovery of India', member: 'BR-98765', issued: '2026-05-01', due: '2026-05-15', status: 'returned' },
  { id: 'TXN-0039', book: 'Scion of Ikshvaku', member: 'BR-12345', issued: '2026-05-10', due: '2026-05-24', status: 'issued' },
  { id: 'TXN-0040', book: 'The Rozabal Line', member: 'BR-43210', issued: '2026-05-12', due: '2026-05-26', status: 'overdue' },
  { id: 'TXN-0041', book: 'Midnight\'s Children', member: 'BR-11223', issued: '2026-05-18', due: '2026-06-01', status: 'issued' },
  { id: 'TXN-0042', book: 'Wings of Fire', member: 'BR-98765', issued: '2026-05-20', due: '2026-06-03', status: 'issued' }
];

/* ─── GLOBAL APP STATE ─── */
let activeCategory = 'All';
let selectedBook = null;
let txnCounter = 43;

// Simulated User Session State
let userSession = null; 

// E-Reader active variables
let activeReaderBook = null;
let activeReaderPage = 0;
let activeReaderFontSize = 18;

// Returning variable cache
let pendingReturnTxn = null;
let pendingReturnMemId = null;

// Guest Mode Override flag
let guestBypassActive = false;


/* ─── EMAIL/PASSWORD AUTH FUNCTIONS ─── */
let currentRole = 'student';
const demoUsers = {
  'rahul@student.in': { password: 'student123', name: 'Rahul Sharma', role: 'student', memberId: 'BR-12345' },
  'admin@bookriver.in': { password: 'admin123', name: 'Admin Gupta', role: 'admin', memberId: 'BR-00001' }
};
let registeredUsers = {};

function switchAuthTab(tab) {
  ['login','signup','forgot'].forEach(t => {
    document.getElementById('authView' + t.charAt(0).toUpperCase() + t.slice(1))?.classList.remove('active');
  });
  const tabEl = document.getElementById('authView' + tab.charAt(0).toUpperCase() + tab.slice(1));
  if (tabEl) tabEl.classList.add('active');
  
  document.getElementById('tabBtnLogin')?.classList.toggle('active', tab === 'login');
  document.getElementById('tabBtnSignup')?.classList.toggle('active', tab === 'signup');
  document.getElementById('authTabSwitcher')?.classList.toggle('hidden-tab', tab === 'forgot');
}

function selectRole(role) {
  currentRole = role;
  document.getElementById('roleBtnStudent')?.classList.toggle('active', role === 'student');
  document.getElementById('roleBtnAdmin')?.classList.toggle('active', role === 'admin');
}

function togglePwd(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
  else { input.type = 'password'; btn.textContent = '👁️'; }
}

function doLogin(e) {
  if (e && e.type === 'click') addRipple(e);
  const email = document.getElementById('loginEmail')?.value.trim();
  const pwd = document.getElementById('loginPassword')?.value;
  const errEl = document.getElementById('loginError');
  
  if (!email || !pwd) {
    errEl.textContent = 'Please enter your email and password.';
    errEl.style.display = 'block'; return;
  }
  
  const allUsers = { ...demoUsers, ...registeredUsers };
  const user = allUsers[email];
  
  if (!user || user.password !== pwd) {
    errEl.textContent = '❌ Invalid credentials. Try demo accounts below.';
    errEl.style.display = 'block'; return;
  }
  
  errEl.style.display = 'none';
  
  userSession = {
    name: user.name,
    email: email,
    role: user.role || currentRole,
    memberId: user.memberId || 'BR-' + Math.floor(10000 + Math.random() * 90000)
  };
  
  localStorage.setItem('riverSession', JSON.stringify(userSession));
  guestBypassActive = false;
  updateSessionUI();
  hideGatekeeper();
  switchTab('browseTab');
  showNotif('success', '🔓', `Namaste, ${user.name}! Welcome to The Book River.`);
}

function doSignup(e) {
  if (e && e.type === 'click') addRipple(e);
  const name = document.getElementById('signupName')?.value.trim();
  const email = document.getElementById('signupEmail')?.value.trim();
  const phone = document.getElementById('signupPhone')?.value.trim();
  const pwd = document.getElementById('signupPassword')?.value;
  const errEl = document.getElementById('signupError');
  const sucEl = document.getElementById('signupSuccess');
  
  if (!name || !email || !pwd) {
    errEl.textContent = '⚠️ Please fill Name, Email, and Password.';
    errEl.style.display = 'block'; sucEl.style.display = 'none'; return;
  }
  if (pwd.length < 6) {
    errEl.textContent = '⚠️ Password must be at least 6 characters.';
    errEl.style.display = 'block'; return;
  }
  if ({ ...demoUsers, ...registeredUsers }[email]) {
    errEl.textContent = '⚠️ This email is already registered.';
    errEl.style.display = 'block'; return;
  }
  
  errEl.style.display = 'none';
  const memberId = 'BR-' + Math.floor(10000 + Math.random() * 90000);
  registeredUsers[email] = { password: pwd, name, role: 'student', memberId };
  
  sucEl.textContent = '✅ Account created! You can now Sign In.';
  sucEl.style.display = 'block';
  
  setTimeout(() => {
    switchAuthTab('login');
    document.getElementById('loginEmail').value = email;
    sucEl.style.display = 'none';
  }, 1800);
}

let forgotOtpCode = '';
function doForgotPassword(e) {
  if (e) addRipple(e);
  const email = document.getElementById('forgotEmail')?.value.trim();
  const errEl = document.getElementById('forgotEmailError');
  const allUsers = { ...demoUsers, ...registeredUsers };
  
  if (!email || !allUsers[email]) {
    errEl.textContent = '⚠️ Email not found in our records.';
    errEl.style.display = 'block'; return;
  }
  errEl.style.display = 'none';
  
  forgotOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
  document.getElementById('forgotEmailDisplay').textContent = email;
  document.getElementById('forgotOtpHint').textContent = `Demo OTP: ${forgotOtpCode}`;
  
  document.getElementById('forgotStep1').classList.remove('active');
  document.getElementById('forgotStep2').classList.add('active');
  showNotif('warning', '🔑', `OTP sent! Demo code: ${forgotOtpCode}`);
}

function doResetPassword(e) {
  if (e) addRipple(e);
  const otp = document.getElementById('forgotOtp')?.value.trim();
  const newPwd = document.getElementById('forgotNewPwd')?.value;
  const email = document.getElementById('forgotEmail')?.value.trim();
  const errEl = document.getElementById('forgotStep2Error');
  const sucEl = document.getElementById('forgotStep2Success');
  
  if (otp !== forgotOtpCode) {
    errEl.textContent = '❌ Invalid OTP code.';
    errEl.style.display = 'block'; return;
  }
  if (!newPwd || newPwd.length < 6) {
    errEl.textContent = '⚠️ New password must be at least 6 characters.';
    errEl.style.display = 'block'; return;
  }
  
  errEl.style.display = 'none';
  if (registeredUsers[email]) registeredUsers[email].password = newPwd;
  
  sucEl.textContent = '✅ Password reset! Signing you in...';
  sucEl.style.display = 'block';
  
  setTimeout(() => {
    switchAuthTab('login');
    document.getElementById('loginEmail').value = email;
    sucEl.style.display = 'none';
  }, 2000);
}
/* ─── INITIALIZATION ─── */
window.addEventListener('DOMContentLoaded', () => {
  // Load saved theme if any
  const savedTheme = localStorage.getItem('riverTheme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeToggleBtn').textContent = savedTheme === 'dark' ? '🌙' : '🌞';

  // Load simulated session from localStorage
  const savedSession = localStorage.getItem('riverSession');
  if (savedSession) {
    userSession = JSON.parse(savedSession);
    updateSessionUI();
    hideGatekeeper();
  } else {
    // If not logged in, show Gatekeeper
    showGatekeeper();
  }

  // Load random Sanskrit quote on Gatekeeper
  loadRandomGatekeeperQuote();

  renderCategories();
  renderBooks(books);
  renderTransactions();
  populateIssueSelect();
  setDefaultDates();
  animateCounters();
  initScrollReveal();
});

function setDefaultDates() {
  const today = new Date();
  const due = new Date(today); due.setDate(due.getDate() + 14);
  const fmt = d => d.toISOString().split('T')[0];
  document.getElementById('issueDue').value = fmt(due);
  document.getElementById('returnDate').value = fmt(today);
  document.getElementById('modalDue').value = fmt(due);
}

/* ─── THEME CONTROLLER ─── */
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('riverTheme', next);
  document.getElementById('themeToggleBtn').textContent = next === 'dark' ? '🌙' : '🌞';
  showNotif('success', next === 'dark' ? '🌙' : '🌞', `${next.charAt(0).toUpperCase() + next.slice(1)} Mode Enabled!`);
}

/* ─── SPA TAB DYNAMIC NAV SWITCHING ─── */
function switchTab(tabId, event) {
  // Prevent default scroll behavior
  if (event) event.preventDefault();

  // Deactivate all nav links
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  
  // Deactivate all tab content blocks
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

  // Mark clicked link active
  const targetLink = document.querySelector(`.nav-link[onclick*="${tabId}"]`);
  if (targetLink) targetLink.classList.add('active');

  // Activate selected content block
  const targetContent = document.getElementById(tabId);
  if (targetContent) {
    targetContent.classList.add('active');
  }

  // Render library card when cardTab opens
  if (tabId === 'cardTab') renderLibraryCard();

  // Smooth scroll to top of dashboard content container instead of body
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── GATEKEEPER RENDERING & BYPASS ─── */
function showGatekeeper() {
  const gate = document.getElementById('gatekeeperScreen');
  if (gate) {
    gate.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function hideGatekeeper() {
  const gate = document.getElementById('gatekeeperScreen');
  if (gate) {
    gate.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

function bypassGatekeeper() {
  guestBypassActive = true;
  hideGatekeeper();
  // Set tab back to browse collection
  switchTab('browseTab');
  showNotif('warning', '🔍', 'Guest Mode active. You can browse, but Sign In is required to borrow treatises.');
}

function loadRandomGatekeeperQuote() {
  const quotes = [
    { text: "विद्या ददाति विनयम्", translation: "Knowledge gives humility; humility leads to merit." },
    { text: "ज्ञानं परमं भूषणम्", translation: "Knowledge is the ultimate ornament of a human soul." },
    { text: "तपसो हि परं ज्ञानं", translation: "Truly, the highest form of penance is the search for truth." },
    { text: "ऋते ज्ञानान्न मुक्तिः", translation: "Without absolute knowledge, spiritual liberation is impossible." }
  ];
  const choice = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById('gateQuoteText').textContent = `“ ${choice.text} ”`;
  document.getElementById('gateQuoteTrans').textContent = choice.translation;
}

/* ─── SIMULATED OTP LOGIN FLOW ─── */
function openLoginModal() {
  document.getElementById('loginModalOverlay').classList.add('open');
  resetAuthSteps();
}

function closeLoginModal() {
  document.getElementById('loginModalOverlay').classList.remove('open');
}

function resetAuthSteps() {
  document.querySelectorAll('.auth-step').forEach(step => step.classList.remove('active'));
  document.getElementById('authStepPhone').classList.add('active');
  document.getElementById('phoneError').style.display = 'none';
  document.getElementById('otpError').style.display = 'none';
  
  // Clear any inputs in authentication modals
  document.querySelectorAll('.auth-step input').forEach(input => input.value = '');
}

// Countdown timer variable
let timerInterval = null;

function sendOTP(e, source) {
  addRipple(e);
  
  let phoneInput = '';
  let phoneErrorEl = null;
  let phoneDisplayEl = null;
  let stepPhoneEl = null;
  let stepOtpEl = null;
  let timerEl = null;
  
  if (source === 'gatekeeper') {
    phoneInput = document.getElementById('gatePhone').value.trim();
    phoneErrorEl = document.getElementById('gatePhoneError');
    phoneDisplayEl = document.getElementById('gateSimPhoneDisplay');
    stepPhoneEl = document.getElementById('gateStepPhone');
    stepOtpEl = document.getElementById('gateStepOTP');
    timerEl = document.getElementById('gateOtpTimer');
  } else {
    phoneInput = document.getElementById('authPhone').value.trim();
    phoneErrorEl = document.getElementById('phoneError');
    phoneDisplayEl = document.getElementById('simPhoneDisplay');
    stepPhoneEl = document.getElementById('authStepPhone');
    stepOtpEl = document.getElementById('authStepOTP');
    timerEl = document.getElementById('otpTimer');
  }
  
  // Validate Indian Phone numbers (10 digits starting with 6-9)
  const phonePattern = /^[6-9]\d{9}$/;
  if (!phonePattern.test(phoneInput)) {
    if (phoneErrorEl) phoneErrorEl.style.display = 'block';
    return;
  }
  
  if (phoneErrorEl) phoneErrorEl.style.display = 'none';
  if (phoneDisplayEl) phoneDisplayEl.textContent = `+91 ${phoneInput.slice(0,5)} ${phoneInput.slice(5)}`;
  
  // Transition steps
  if (stepPhoneEl) stepPhoneEl.classList.remove('active');
  if (stepOtpEl) stepOtpEl.classList.add('active');
  
  // Trigger simulated SMS Notification
  setTimeout(() => {
    showNotif('warning', '🔑', `Simulated SMS OTP Code: 123456 (valid for 5 mins)`);
  }, 1000);
  
  // Resend countdown timer logic
  let timeLeft = 60;
  if (timerEl) timerEl.textContent = timeLeft;
  clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timerEl) timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
    }
  }, 1000);
}

function verifyOTP(e, source) {
  addRipple(e);
  
  let otpInput = '';
  let phoneInput = '';
  let otpErrorEl = null;
  
  if (source === 'gatekeeper') {
    otpInput = document.getElementById('gateOTP').value.trim();
    phoneInput = document.getElementById('gatePhone').value.trim();
    otpErrorEl = document.getElementById('gateOtpError');
  } else {
    otpInput = document.getElementById('authOTP').value.trim();
    phoneInput = document.getElementById('authPhone').value.trim();
    otpErrorEl = document.getElementById('otpError');
  }
  
  if (otpInput !== '123456') {
    if (otpErrorEl) otpErrorEl.style.display = 'block';
    return;
  }
  
  if (otpErrorEl) otpErrorEl.style.display = 'none';
  
  // Generate random Indian name for mockup purposes
  const names = ['Aarav Sharma', 'Vivaan Patel', 'Diya Iyer', 'Ananya Sen', 'Kabir Mukhopadhyay', 'Rohan Deshmukh', 'Sai Krishna', 'Aditi Verma'];
  const name = names[Math.floor(Math.random() * names.length)];
  const mbrId = `BR-${phoneInput.slice(5)}`; // Generates unique Member ID from last 5 digits
  
  userSession = {
    name: name,
    phone: `+91 ${phoneInput.slice(0,5)} ${phoneInput.slice(5)}`,
    memberId: mbrId
  };
  
  localStorage.setItem('riverSession', JSON.stringify(userSession));
  guestBypassActive = false;
  
  updateSessionUI();
  closeLoginModal();
  hideGatekeeper();
  
  // Switch to catalog Tab automatically
  switchTab('browseTab');
  
  showNotif('success', '🔓', `Welcome back, ${name}! Logged in successfully.`);
}

function updateSessionUI() {
  const container = document.getElementById('authNavContainer');
  if (userSession) {
    const initials = userSession.name.split(' ').map(n => n[0]).join('');
    container.innerHTML = `
      <div class="user-profile-badge" onclick="toggleProfileDropdown(event)">
        <div class="user-avatar">${initials}</div>
        <span class="user-name-abbr">${userSession.name.split(' ')[0]}</span>
      </div>
      <div class="profile-dropdown" id="profileDropdown">
        <div class="dropdown-user-info">
          <div class="dropdown-name">${userSession.name}</div>
          <div class="dropdown-phone">${userSession.email || userSession.phone || ''}</div>
          <div class="dropdown-mbr">${userSession.memberId}</div>
        </div>
        <div class="dropdown-item" onclick="switchTab('cardTab'); closeDropdown();">🪪 My Library Card</div>
        <div class="dropdown-item" onclick="switchTab('txnTab'); closeDropdown();">📖 My Borrowed Books</div>
        <div class="dropdown-item" onclick="switchTab('issueTab'); closeDropdown();">📥 Settle Dues</div>
        <div class="dropdown-item dropdown-logout" onclick="logoutSession()">🔑 Log Out</div>
      </div>
    `;
    
    // Auto-fill forms
    document.getElementById('issueMemId').value = userSession.memberId;
    document.getElementById('returnMemId').value = userSession.memberId;
    document.getElementById('modalMemId').value = userSession.memberId;
  } else {
    container.innerHTML = `<button class="nav-login-btn" onclick="openLoginModal()">Sign In</button>`;
    document.getElementById('issueMemId').value = '';
    document.getElementById('returnMemId').value = '';
    document.getElementById('modalMemId').value = '';
  }
}

function logoutSession() {
  userSession = null;
  localStorage.removeItem('riverSession');
  updateSessionUI();
  
  // Reset login form fields
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const loginError = document.getElementById('loginError');
  if (loginEmail) loginEmail.value = '';
  if (loginPassword) loginPassword.value = '';
  if (loginError) loginError.style.display = 'none';
  
  switchAuthTab('login');
  showGatekeeper();
  showNotif('warning', '🔑', 'Logged out successfully. See you soon!');
}

function toggleProfileDropdown(e) {
  e.stopPropagation();
  const el = document.getElementById('profileDropdown');
  if (el) el.classList.toggle('show');
}

function closeDropdown() {
  const el = document.getElementById('profileDropdown');
  if (el) el.classList.remove('show');
}

// Close dropdown on click outside
window.addEventListener('click', () => {
  closeDropdown();
});

/* ─── CATEGORY FILTERS ─── */
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  categories.forEach((cat, i) => {
    const pill = document.createElement('button');
    pill.className = 'category-pill' + (cat.name === activeCategory ? ' active' : '');
    pill.style.animationDelay = (i * 0.04) + 's';
    pill.innerHTML = `<span class="cat-emoji">${cat.emoji}</span>${cat.name}`;
    pill.onclick = () => filterByCategory(cat.name);
    grid.appendChild(pill);
  });
}

function filterByCategory(name) {
  activeCategory = name;
  renderCategories();
  const filtered = name === 'All' ? books : books.filter(b => b.genre === name);
  document.getElementById('booksHeading').textContent = name === 'All' ? 'Featured Indian Literature' : `${name} Collection`;
  renderBooks(filtered);
}

function resetFilter() { filterByCategory('All'); }

/* ─── RENDER BOOKS ─── */
function renderBooks(list) {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;
  grid.innerHTML = '';
  list.forEach((book, i) => {
    const issued = transactions.some(t => t.book === book.title && t.status === 'issued');
    const overdue = transactions.some(t => t.book === book.title && t.status === 'overdue');
    const card = document.createElement('div');
    card.className = 'book-card';
    card.style.animationDelay = (i * 0.05) + 's';
    
    // Star rating generator
    const stars = '★'.repeat(Math.floor(book.rating)) + (book.rating % 1 >= 0.5 ? '½' : '');
    
    let badgeHtml = '', actionBtnHtml = '';
    if (overdue) {
      badgeHtml = '<span class="book-badge badge-unavailable">Overdue</span>';
      actionBtnHtml = `<button class="book-btn return-btn" onclick="quickReturn(event,'${book.title}')">Quick Return</button>`;
    } else if (issued) {
      badgeHtml = '<span class="book-badge badge-issued">Issued</span>';
      actionBtnHtml = `<button class="book-btn return-btn" onclick="quickReturn(event,'${book.title}')">Return</button>`;
    } else if (book.available) {
      badgeHtml = '<span class="book-badge badge-available">Available</span>';
      actionBtnHtml = `<button class="book-btn book-btn-primary" onclick="openModal(${book.id})">Issue</button>`;
    } else {
      badgeHtml = '<span class="book-badge badge-unavailable">Unavailable</span>';
      actionBtnHtml = `<button class="book-btn" disabled>Out of Stock</button>`;
    }

    card.innerHTML = `
      <div class="book-cover" style="background:${book.color}15;" onclick="openReaderModal(${book.id})">
        <div class="book-cover-inner" style="background:${book.color};">
          <div class="book-cover-icon">${book.emoji}</div>
          <div class="book-cover-title">${book.title}</div>
          <div class="book-cover-author">${book.author}</div>
        </div>
        ${badgeHtml}
      </div>
      <div class="book-info">
        <div class="book-title" onclick="openReaderModal(${book.id})">${book.title}</div>
        <div class="book-author">${book.author}</div>
        <div class="book-meta">
          <span class="book-genre">${book.genre}</span>
          <span class="book-rating" title="Rating: ${book.rating}">${stars} ${book.rating}</span>
        </div>
        <div class="book-actions-container">
          <button class="book-btn book-btn-secondary" onclick="openReaderModal(${book.id})">Read Online</button>
          ${actionBtnHtml}
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ─── SEARCH FUNCTIONALITY ─── */
function handleSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  if (!q) { renderBooks(books); return; }
  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(q) ||
    b.author.toLowerCase().includes(q) ||
    b.isbn.includes(q) ||
    b.genre.toLowerCase().includes(q) ||
    b.lang.toLowerCase().includes(q)
  );
  renderBooks(filtered);
  document.getElementById('booksHeading').textContent = `Results for "${q}"`;
}

function doSearch() { handleSearch(); hideSuggestions(); }
function showSuggestions() { document.getElementById('suggestions').classList.add('show'); }
function hideSuggestions() { setTimeout(() => document.getElementById('suggestions').classList.remove('show'), 200); }
function selectSuggestion(text) {
  document.getElementById('searchInput').value = text;
  handleSearch(); hideSuggestions();
}

/* ─── POPULATE CATALOG SELECT ─── */
function populateIssueSelect() {
  const sel = document.getElementById('issueSelect');
  if (!sel) return;
  sel.innerHTML = '<option value="">— Choose a Book —</option>';
  books.filter(b => b.available).forEach(b => {
    const opt = document.createElement('option');
    opt.value = b.title; opt.textContent = `${b.title} — ${b.author}`;
    sel.appendChild(opt);
  });
}

/* ─── DIGITAL ISSUE ENGINE ─── */
function issueBook(e) {
  addRipple(e);
  
  // Guard clause for guest bypass
  if (!userSession && guestBypassActive) {
    showNotif('error', '⚠️', 'Guest Mode active. Please Sign In to issue a treatise.');
    openLoginModal();
    return;
  }

  const mem = document.getElementById('issueMemId').value.trim();
  const book = document.getElementById('issueSelect').value || document.getElementById('issueBook').value.trim();
  const due = document.getElementById('issueDue').value;
  
  if (!mem || !book || !due) { showNotif('error', '⚠️', 'Please fill all required fields.'); return; }
  
  const today = new Date().toISOString().split('T')[0];
  const txn = { id: `TXN-00${txnCounter++}`, book, member: mem, issued: today, due, status: 'issued' };
  
  // Set matched catalog book available = false
  const matchedBook = books.find(b => b.title.toLowerCase() === book.toLowerCase());
  if (matchedBook) {
    matchedBook.available = false;
  }
  
  transactions.unshift(txn);
  renderTransactions();
  renderBooks(books);
  populateIssueSelect();
  showNotif('success', '✅', `"${book}" issued successfully! Ref: ${txn.id}`);
  
  document.getElementById('issueBook').value = '';
  document.getElementById('issueSelect').value = '';
  
  // Redirect to Transactions tab smoothly to view
  setTimeout(() => switchTab('txnTab'), 1000);
}

/* ─── RETURN & UPI INTEGRATION ─── */
function checkFineEstimation() {
  const condition = document.getElementById('returnCondition').value;
  const warningNotice = document.getElementById('fineWarningNotice');
  if (condition === 'damaged') {
    warningNotice.style.display = 'block';
  } else {
    warningNotice.style.display = 'none';
  }
}

function returnBook(e) {
  addRipple(e);
  
  // Guard clause for guest bypass
  if (!userSession && guestBypassActive) {
    showNotif('error', '⚠️', 'Guest Mode active. Please Sign In to return a treatise.');
    openLoginModal();
    return;
  }

  const mem = document.getElementById('returnMemId').value.trim();
  const txnId = document.getElementById('returnTxn').value.trim();
  const cond = document.getElementById('returnCondition').value;
  
  if (!mem || !txnId) { showNotif('error', '⚠️', 'Please enter Member ID and Transaction ID.'); return; }
  
  const txn = transactions.find(t => t.id === txnId && t.member === mem);
  if (!txn) { showNotif('error', '❌', 'Transaction not found for this member.'); return; }
  
  if (cond === 'damaged') {
    // Damaged state calls UPI settlement modal
    pendingReturnTxn = txn;
    pendingReturnMemId = mem;
    openUpiModal();
  } else {
    // Normal return
    txn.status = 'returned';
    const matchedBook = books.find(b => b.title === txn.book);
    if (matchedBook) matchedBook.available = true;
    
    renderTransactions(); 
    renderBooks(books);
    populateIssueSelect();
    showNotif('success', '📥', `Book "${txn.book}" returned successfully in fine condition!`);
    
    document.getElementById('returnMemId').value = userSession ? userSession.memberId : '';
    document.getElementById('returnTxn').value = '';
    
    // Redirect to Log register smoothly to see
    setTimeout(() => switchTab('txnTab'), 1000);
  }
}

function quickReturn(e, title) {
  e.stopPropagation();
  
  // Guard clause for guest bypass
  if (!userSession && guestBypassActive) {
    showNotif('error', '⚠️', 'Guest Mode active. Please Sign In to manage loans.');
    openLoginModal();
    return;
  }

  // Find active transaction
  const txn = transactions.find(t => t.book === title && (t.status === 'issued' || t.status === 'overdue'));
  if (txn) {
    txn.status = 'returned';
    const matchedBook = books.find(b => b.title === title);
    if (matchedBook) matchedBook.available = true;
    
    renderTransactions(); 
    renderBooks(books);
    populateIssueSelect();
    showNotif('success', '📥', `"${title}" returned successfully.`);
  }
}

/* ─── UPI SCAN AND PAYMENT SIMULATION ─── */
function openUpiModal() {
  document.getElementById('upiModalOverlay').classList.add('open');
  document.getElementById('upiFlow').style.display = 'block';
  document.getElementById('upiSuccessScreen').style.display = 'none';
}

function closeUpiModal() {
  document.getElementById('upiModalOverlay').classList.remove('open');
  pendingReturnTxn = null;
  pendingReturnMemId = null;
}

function simulateUpiSuccess() {
  document.getElementById('upiFlow').style.display = 'none';
  document.getElementById('upiSuccessScreen').style.display = 'flex';
  showNotif('success', '💸', 'UPI payment captured successfully!');
}

function finalizeFineReturn() {
  if (pendingReturnTxn) {
    pendingReturnTxn.status = 'returned';
    const matchedBook = books.find(b => b.title === pendingReturnTxn.book);
    if (matchedBook) matchedBook.available = true;
    
    renderTransactions();
    renderBooks(books);
    populateIssueSelect();
    
    showNotif('success', '📥', `"${pendingReturnTxn.book}" returned and penalty settled.`);
  }
  
  closeUpiModal();
  document.getElementById('returnTxn').value = '';
  document.getElementById('returnCondition').value = 'pristine';
  document.getElementById('fineWarningNotice').style.display = 'none';
  
  // Redirect to Transactions tab smoothly to view
  setTimeout(() => switchTab('txnTab'), 500);
}

/* ─── RENDER TABLE LOGS ─── */
function renderTransactions() {
  const tbody = document.getElementById('txnTable');
  if (!tbody) return;
  tbody.innerHTML = '';
  transactions.slice(0, 10).forEach(t => {
    const colors = {
      issued: ['var(--saffron-light)', 'var(--saffron)'],
      returned: ['hsl(var(--accent-light-raw))', 'hsl(var(--accent-raw))'],
      overdue: ['var(--danger-light)', 'var(--danger)']
    };
    const [bg, fg] = colors[t.status] || colors.returned;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><code style="font-weight:700;color:var(--saffron);">${t.id}</code></td>
      <td style="font-weight:700; color:hsl(var(--text-primary-raw));">${t.book}</td>
      <td style="font-weight:600;">${t.member}</td>
      <td>${t.issued}</td>
      <td>${t.due}</td>
      <td><span class="status-chip" style="background:${bg};color:${fg};">${t.status}</span></td>`;
    tbody.appendChild(tr);
  });
}

/* ─── DIGITAL ISSUE CONFIRM MODAL ─── */
function openModal(bookId) {
  // Guard clause for guest bypass
  if (!userSession && guestBypassActive) {
    showNotif('error', '⚠️', 'Guest Mode active. Please Sign In to issue a treatise.');
    openLoginModal();
    return;
  }

  if (bookId === 'random') {
    const avail = books.filter(b => b.available);
    selectedBook = avail[Math.floor(Math.random() * avail.length)];
  } else {
    selectedBook = books.find(b => b.id === bookId);
  }
  if (!selectedBook) return;
  document.getElementById('modalTitle').textContent = 'Confirm Digital Issue';
  document.getElementById('modalPreview').innerHTML = `
    <div class="modal-book-cover" style="background:${selectedBook.color};">${selectedBook.emoji}</div>
    <div>
      <div class="modal-book-title">${selectedBook.title}</div>
      <div class="modal-book-author">${selectedBook.author}</div>
      <div class="modal-book-isbn">ISBN: ${selectedBook.isbn}</div>
    </div>`;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }
function closeModalOutside(e) { 
  if (e.target === document.getElementById('modalOverlay')) closeModal();
  if (e.target === document.getElementById('loginModalOverlay')) closeLoginModal();
  if (e.target === document.getElementById('upiModalOverlay')) closeUpiModal();
  if (e.target === document.getElementById('addBookModalOverlay')) closeAddBookModal();
}

function confirmIssue(e) {
  addRipple(e);
  const mem = document.getElementById('modalMemId').value.trim();
  const due = document.getElementById('modalDue').value;
  if (!mem || !due) { showNotif('error', '⚠️', 'Please login or provide a valid Member ID.'); return; }
  
  const today = new Date().toISOString().split('T')[0];
  selectedBook.available = false;
  
  transactions.unshift({ id: `TXN-00${txnCounter++}`, book: selectedBook.title, member: mem, issued: today, due: due, status: 'issued' });
  renderTransactions(); 
  renderBooks(books);
  populateIssueSelect();
  closeModal();
  showNotif('success', '✅', `"${selectedBook.title}" check-out confirmed for ${mem}!`);
  
  // Transition dynamically to logs
  setTimeout(() => switchTab('txnTab'), 1000);
}

/* ─── INTERACTIVE E-READER PANEL ENGINE ─── */
function openReaderModal(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;
  
  activeReaderBook = book;
  activeReaderPage = 0;
  
  document.getElementById('readerBookTitle').textContent = book.title;
  document.getElementById('readerBookAuthor').textContent = `by ${book.author}`;
  
  renderReaderPage();
  document.getElementById('readerModalOverlay').classList.add('open');
}

function closeReaderModal() {
  document.getElementById('readerModalOverlay').classList.remove('open');
  activeReaderBook = null;
}

function renderReaderPage() {
  if (!activeReaderBook) return;
  const contentArea = document.getElementById('readerContentArea');
  const pages = activeReaderBook.preview || ["No preview content available for this treatise."];
  
  contentArea.innerHTML = `<p>${pages[activeReaderPage]}</p>`;
  
  // Update indicator
  document.getElementById('readerPageIndicator').textContent = `Page ${activeReaderPage + 1} of ${pages.length}`;
  
  // Update progress bar
  const progressPercent = ((activeReaderPage + 1) / pages.length) * 100;
  document.getElementById('readerProgressBar').style.width = `${progressPercent}%`;
  
  // Enable / disable buttons
  document.getElementById('readerPrevBtn').disabled = activeReaderPage === 0;
  document.getElementById('readerNextBtn').disabled = activeReaderPage === pages.length - 1;
}

function navigateReaderPage(dir) {
  if (!activeReaderBook) return;
  const pages = activeReaderBook.preview || [];
  
  const nextPage = activeReaderPage + dir;
  if (nextPage >= 0 && nextPage < pages.length) {
    activeReaderPage = nextPage;
    renderReaderPage();
  }
}

function adjustReaderFont(sizeChange) {
  activeReaderFontSize = Math.max(14, Math.min(28, activeReaderFontSize + sizeChange));
  document.getElementById('readerBody').style.fontSize = `${activeReaderFontSize}px`;
}

function changeReaderTheme(theme) {
  const body = document.getElementById('readerBody');
  body.className = 'reader-body-wrap';
  
  if (theme === 'parchment') body.classList.add('reader-theme-parchment');
  if (theme === 'paper') body.classList.add('reader-theme-paper');
  if (theme === 'charcoal') body.classList.add('reader-theme-charcoal');
}

/* ─── DYNAMIC INTEGRATIONS (NOTIFICATIONS & RIPPLES) ─── */
function showNotif(type, icon, text) {
  const el = document.getElementById('notification');
  if (!el) return;
  el.className = 'notification ' + type;
  document.getElementById('notifIcon').textContent = icon;
  document.getElementById('notifText').textContent = text;
  el.classList.add('show');
  
  setTimeout(() => el.classList.remove('show'), 4000);
}

function addRipple(e) {
  const btn = e.currentTarget;
  if (!btn) return;
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
  btn.appendChild(r);
  setTimeout(() => r.remove(), 700);
}

/* ─── COUNTERS ANIMATION ─── */
function animateCounters() {
  ['s1', 's2', 's3', 's4'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 80);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 15);
  });
}

/* ─── SCROLL HELPERS ─── */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ─── ADD TREATISE MODAL CONTROLLER ─── */
function openAddBookModal() {
  // Guard clause for guest bypass
  if (!userSession && guestBypassActive) {
    showNotif('error', '⚠️', 'Guest Mode active. Please Sign In to add a treatise.');
    openLoginModal();
    return;
  }
  document.getElementById('addBookModalOverlay').classList.add('open');
}

function closeAddBookModal() {
  document.getElementById('addBookModalOverlay').classList.remove('open');
  // Reset inputs
  document.getElementById('addTitle').value = '';
  document.getElementById('addAuthor').value = '';
  document.getElementById('addLanguage').value = '';
  document.getElementById('addIsbn').value = '';
  document.getElementById('addPreview1').value = '';
  document.getElementById('addPreview2').value = '';
}

function saveNewBook(e) {
  addRipple(e);
  
  const title = document.getElementById('addTitle').value.trim();
  const author = document.getElementById('addAuthor').value.trim();
  const genre = document.getElementById('addGenre').value;
  const lang = document.getElementById('addLanguage').value.trim() || 'English';
  const isbn = document.getElementById('addIsbn').value.trim() || '978-81-MOCK-XX-X';
  const emoji = document.getElementById('addEmoji').value;
  
  // Color radio select
  const colorEl = document.querySelector('input[name="addColor"]:checked');
  const color = colorEl ? colorEl.value : '#f26f21';
  
  const preview1 = document.getElementById('addPreview1').value.trim() || "This is page 1 of the new treatise.";
  const preview2 = document.getElementById('addPreview2').value.trim() || "This is page 2 of the new treatise.";

  if (!title || !author) {
    showNotif('error', '⚠️', 'Please provide at least Title and Author Name.');
    return;
  }

  const newId = books.length + 1;
  const newBook = {
    id: newId,
    title: title,
    author: author,
    genre: genre,
    rating: 5.0, // Brand new book gets a 5.0 rating!
    available: true,
    isbn: isbn,
    emoji: emoji,
    color: color,
    lang: lang,
    preview: [preview1, preview2]
  };

  books.push(newBook);
  
  // Refresh grids and selectors
  renderBooks(books);
  populateIssueSelect();
  
  // Close and notify
  closeAddBookModal();
  showNotif('success', '💾', `"${title}" has been successfully added to the catalog!`);
}


/* ─── DIGITAL LIBRARY CARD ENGINE ─── */
let cardFlipped = false;

function flipLibraryCard() {
  cardFlipped = !cardFlipped;
  const card = document.getElementById('libCard3d');
  if (card) card.classList.toggle('flipped', cardFlipped);
}

function renderLibraryCard() {
  if (!userSession) {
    // Show guest card with placeholder
    document.getElementById('lcName').textContent = 'Guest Reader';
    document.getElementById('lcRole').textContent = 'Browse Only';
    document.getElementById('lcMemberId').textContent = 'Sign In Required';
    document.getElementById('lcEmail').textContent = '—';
    document.getElementById('lcIssued').textContent = '—';
    document.getElementById('lcBarcode').style.opacity = '0.3';
    renderActiveLoansList();
    return;
  }

  const initials = userSession.name.split(' ').map(n => n[0]).join('');
  const today = new Date();
  const nextYear = new Date(today); nextYear.setFullYear(nextYear.getFullYear() + 1);
  const fmt = d => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  document.getElementById('lcAvatar').textContent = initials.slice(0,2);
  document.getElementById('lcName').textContent = userSession.name;
  document.getElementById('lcRole').textContent = userSession.role === 'admin' ? 'Admin Member' : 'Student Member';
  document.getElementById('lcMemberId').textContent = userSession.memberId;
  document.getElementById('lcEmail').textContent = userSession.email || '—';
  document.getElementById('lcIssued').textContent = fmt(today);
  document.getElementById('lcValidity').textContent = `Valid: ${today.getFullYear()}–${nextYear.getFullYear()}`;
  document.getElementById('lcBarcodeNum').textContent = userSession.memberId;

  // Draw barcode SVG
  drawBarcode(userSession.memberId);

  // Draw QR code (simple pixel art style)
  drawQRCode(userSession.memberId);

  // Stats
  const userTxns = transactions.filter(t => t.member === userSession.memberId);
  document.getElementById('lcBooksIssued').textContent = userTxns.filter(t => t.status === 'issued').length;
  document.getElementById('lcBooksReturned').textContent = userTxns.filter(t => t.status === 'returned').length;
  document.getElementById('lcBooksOverdue').textContent = userTxns.filter(t => t.status === 'overdue').length;

  renderActiveLoansList();
}

function drawBarcode(text) {
  const svg = document.getElementById('lcBarcodeSvg');
  if (!svg) return;
  svg.innerHTML = '';
  const chars = (text + '0000000000').slice(0, 20);
  let x = 2;
  for (let i = 0; i < chars.length * 3; i++) {
    const code = chars.charCodeAt(Math.floor(i / 3));
    const bit = (code >> (i % 3)) & 1;
    const w = bit ? 2 : 1;
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', x);
    rect.setAttribute('y', 4);
    rect.setAttribute('width', w);
    rect.setAttribute('height', 36);
    rect.setAttribute('fill', 'rgba(255,255,255,0.7)');
    svg.appendChild(rect);
    x += w + 1;
    if (x > 196) break;
  }
}

function drawQRCode(text) {
  const canvas = document.getElementById('lcQrCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 120; const cell = 6; const cols = size / cell;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#1a0a2e';
  // Pseudo-random QR pattern seeded by memberId
  let seed = 0;
  for (let c of text) seed = (seed * 31 + c.charCodeAt(0)) & 0xffffffff;
  function rand() { seed = (seed * 1664525 + 1013904223) & 0xffffffff; return (seed >>> 0) / 0xffffffff; }
  for (let r = 0; r < cols; r++) {
    for (let col = 0; col < cols; col++) {
      if (rand() > 0.55) ctx.fillRect(col * cell, r * cell, cell - 1, cell - 1);
    }
  }
  // Corner squares (QR finder patterns)
  [[0,0],[cols-7,0],[0,cols-7]].forEach(([cx,cy]) => {
    ctx.fillStyle = '#1a0a2e';
    ctx.fillRect(cx*cell, cy*cell, 7*cell, 7*cell);
    ctx.fillStyle = '#fff';
    ctx.fillRect((cx+1)*cell, (cy+1)*cell, 5*cell, 5*cell);
    ctx.fillStyle = '#1a0a2e';
    ctx.fillRect((cx+2)*cell, (cy+2)*cell, 3*cell, 3*cell);
  });
}

function renderActiveLoansList() {
  const el = document.getElementById('cardActiveLoansList');
  if (!el) return;
  
  if (!userSession) {
    el.innerHTML = '<div class="card-loan-empty">📖 Sign in to see your borrowed books</div>';
    return;
  }

  const activeLoans = transactions.filter(t => 
    t.member === userSession.memberId && (t.status === 'issued' || t.status === 'overdue')
  );

  if (activeLoans.length === 0) {
    el.innerHTML = '<div class="card-loan-empty">✅ No active loans. Visit Browse Collection to borrow books!</div>';
    return;
  }

  el.innerHTML = activeLoans.map(t => {
    const book = books.find(b => b.title === t.book);
    const color = t.status === 'overdue' ? 'var(--danger)' : 'var(--success)';
    const statusLabel = t.status === 'overdue' ? '⚠️ Overdue' : '✅ Active';
    return `
      <div class="card-loan-item">
        <div class="card-loan-cover" style="background:${book ? book.color : '#0d5c75'};">
          ${book ? book.emoji : '📚'}
        </div>
        <div>
          <div class="card-loan-title">${t.book}</div>
          <div class="card-loan-author">${book ? book.author : ''}</div>
          <div class="card-loan-due" style="color:${color};">${statusLabel} · Due ${t.due}</div>
        </div>
      </div>`;
  }).join('');
}

function printLibraryCard() {
  if (!userSession) { showNotif('warning', '🔑', 'Please Sign In to print your card.'); return; }
  window.print();
}

function downloadLibraryCard() {
  if (!userSession) { showNotif('warning', '🔑', 'Please Sign In to download your card.'); return; }
  showNotif('success', '⬇️', 'Library card download feature coming soon!');
}

// Note: cardTab rendering is handled inside switchTab directly (see switchTab function above)