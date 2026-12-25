/**
 * BS Academy - Demo Web Application
 * Vanilla JS, Single-File Architecture with LocalStorage Persistence
 */

const STORAGE_KEY = 'bsBoltDemoV1';

// Default Seed Data
const defaultState = {
  currentRole: null, // 'teacher' | 'student' | 'parent' | null
  currentTab: 'today', // Role-specific tab key
  liveModalOpen: false,
  toastMessage: null,
  
  // Entities
  students: [
    { id: 's1', name: 'Demo Student 1', roll: '101', class: '10-A' },
    { id: 's2', name: 'Demo Student 2', roll: '102', class: '10-A' },
    { id: 's3', name: 'Demo Student 3', roll: '103', class: '10-A' },
    { id: 's4', name: 'Demo Student 4', roll: '104', class: '10-A' },
    { id: 's5', name: 'Demo Student 5', roll: '105', class: '10-A' },
    { id: 's6', name: 'Demo Student 6', roll: '106', class: '10-A' }
  ],
  
  classesToday: [
    { id: 'c1', subject: 'Maths', time: '09:00 AM - 10:00 AM', status: 'LIVE', teacher: 'Demo Teacher' },
    { id: 'c2', subject: 'Physics', time: '11:00 AM - 12:00 PM', status: 'SCHEDULED', teacher: 'Demo Teacher' },
    { id: 'c3', subject: 'Chemistry', time: '01:00 PM - 02:00 PM', status: 'ENDED', recordingUrl: 'demo_recording_chem.mp4', teacher: 'Demo Teacher' }
  ],
  
  timetable: {
    'Monday': ['Maths', 'Physics', 'Chemistry', 'English', 'Computer'],
    'Tuesday': ['Physics', 'Maths', 'Biology', 'History', 'Sports'],
    'Wednesday': ['Chemistry', 'Maths', 'English', 'Geography', 'Physics'],
    'Thursday': ['Maths', 'Physics', 'Computer', 'Chemistry', 'Hindi'],
    'Friday': ['Biology', 'Chemistry', 'Maths', 'Physics', 'Art'],
    'Saturday': ['Sports', 'Maths', 'Library', 'Activity', 'Music']
  },
  
  syllabus: [
    { id: 'sy1', subject: 'Maths', chapter: 'Chapter 1: Real Numbers', done: true },
    { id: 'sy2', subject: 'Maths', chapter: 'Chapter 2: Polynomials', done: true },
    { id: 'sy3', subject: 'Maths', chapter: 'Chapter 3: Linear Equations', done: false },
    { id: 'sy4', subject: 'Physics', chapter: 'Chapter 1: Light Reflection', done: true },
    { id: 'sy5', subject: 'Physics', chapter: 'Chapter 2: Human Eye', done: false },
    { id: 'sy6', subject: 'Chemistry', chapter: 'Chapter 1: Chemical Reactions', done: true }
  ],
  
  assignments: [
    { id: 'a1', subject: 'Maths', title: 'Polynomials Problem Set', dueDate: '2023-11-20', submitted: false },
    { id: 'a2', subject: 'Physics', title: 'Light Ray Diagrams', dueDate: '2023-11-22', submitted: true }
  ],
  
  fees: {
    total: 25000,
    paid: 15000,
    status: 'Due: ₹10,000',
    history: [
      { id: 'f1', date: '2023-04-10', amount: 15000, label: 'Term 1 Tuition Fee - PAID' },
      { id: 'f2', date: '2023-10-10', amount: 10000, label: 'Term 2 Tuition Fee - DUE' }
    ]
  },
  
  notices: [
    { id: 'n1', date: '2023-11-10', title: 'Annual Sports Meet', content: 'Sports meet scheduled for next Friday at school ground.' },
    { id: 'n2', date: '2023-11-12', title: 'Parent-Teacher Meeting', content: 'PTM on Saturday morning between 9 AM to 12 PM.' }
  ],
  
  testMarks: [
    { test: 'Unit Test 1', subject: 'Maths', marks: 18, total: 20 },
    { test: 'Unit Test 1', subject: 'Physics', marks: 15, total: 20 },
    { test: 'Unit Test 1', subject: 'Chemistry', marks: 17, total: 20 },
    { test: 'Mid Term', subject: 'Maths', marks: 42, total: 50 },
    { test: 'Mid Term', subject: 'Physics', marks: 38, total: 50 },
    { test: 'Mid Term', subject: 'Chemistry', marks: 40, total: 50 }
  ],
  
  liveClasses: [
    { id: 'lc1', title: 'Advanced Calculus', subject: 'Maths', status: 'LIVE' },
    { id: 'lc2', title: 'Electromagnetism', subject: 'Physics', status: 'SCHEDULED' },
    { id: 'lc3', title: 'Organic Chemistry Basics', subject: 'Chemistry', status: 'ENDED', recordingUrl: 'recording_chem_101.mp4' }
  ],
  
  attendance: {
    // studentId -> { date -> 'present' | 'absent' }
    's1': { '2023-11-15': 'present', '2023-11-16': 'present' },
    's2': { '2023-11-15': 'present', '2023-11-16': 'absent' }
  },
  
  remarks: [
    { id: 'r1', date: '2023-11-05', author: 'Demo Teacher', text: 'Demo Student shows excellent participation in Maths class.' },
    { id: 'r2', date: '2023-11-12', author: 'Demo Teacher', text: 'Good improvement in science assignments.' }
  ],

  // Live Room specific state
  liveRoom: {
    active: false,
    classId: null,
    className: '',
    messages: [
      { sender: 'Demo Teacher', text: 'Welcome everyone to the live session!' },
      { sender: 'Demo Student', text: 'Hello Sir!' }
    ],
    chatInput: '',
    doubtInput: ''
  }
};

let state = {};

// Load & Save State
function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      state = JSON.parse(saved);
      // Ensure new properties exist if schema updated
      if (!state.liveRoom) state.liveRoom = JSON.parse(JSON.stringify(defaultState.liveRoom));
    } catch (e) {
      state = JSON.parse(JSON.stringify(defaultState));
    }
  } else {
    state = JSON.parse(JSON.stringify(defaultState));
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(defaultState));
  showToast('Demo data reset to original state.');
  render();
}

// Toast Notification
function showToast(message) {
  state.toastMessage = message;
  render();
  setTimeout(() => {
    if (state.toastMessage === message) {
      state.toastMessage = null;
      render();
    }
  }, 3500);
}

// Escape HTML utility to prevent XSS
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Actions / Event Handlers
window.setRole = function(role) {
  state.currentRole = role;
  if (role === 'teacher') state.currentTab = 'today';
  if (role === 'student') state.currentTab = 'today';
  if (role === 'parent') state.currentTab = 'today';
  saveState();
  render();
};

window.logout = function() {
  state.currentRole = null;
  saveState();
  render();
};

window.switchTab = function(tabKey) {
  state.currentTab = tabKey;
  saveState();
  render();
};

window.resetData = function() {
  resetDemoData();
};

// Teacher Actions
window.markAttendanceTeacher = function(studentId, status) {
  const todayStr = new Date().toISOString().split('T')[0];
  if (!state.attendance[studentId]) state.attendance[studentId] = {};
  state.attendance[studentId][todayStr] = status;
  saveState();
  showToast(`Attendance marked ${status} for student.`);
  render();
};

window.handleAddAssignment = function(event) {
  event.preventDefault();
  const subject = document.getElementById('assignSubject').value;
  const title = document.getElementById('assignTitle').value;
  const dueDate = document.getElementById('assignDueDate').value;
  
  if (!title || !dueDate) {
    showToast('Please fill in all assignment fields.');
    return;
  }
  
  state.assignments.unshift({
    id: 'a_' + Date.now(),
    subject,
    title,
    dueDate,
    submitted: false
  });
  saveState();
  showToast('Assignment successfully added!');
  render();
};

window.handleSendNotice = function(event) {
  event.preventDefault();
  const title = document.getElementById('noticeTitle').value;
  const content = document.getElementById('noticeContent').value;
  
  if (!title || !content) {
    showToast('Please fill in all notice fields.');
    return;
  }
  
  state.notices.unshift({
    id: 'n_' + Date.now(),
    date: new Date().toISOString().split('T')[0],
    title,
    content
  });
  saveState();
  showToast('Notice sent successfully!');
  render();
};

window.handleAddMarks = function(event) {
  event.preventDefault();
  const test = document.getElementById('marksTest').value;
  const subject = document.getElementById('marksSubject').value;
  const marks = parseFloat(document.getElementById('marksObtained').value);
  const total = parseFloat(document.getElementById('marksTotal').value);
  
  if (!test || isNaN(marks) || isNaN(total)) {
    showToast('Please enter valid marks details.');
    return;
  }
  
  state.testMarks.push({ test, subject, marks, total });
  saveState();
  showToast('Marks added to growth chart successfully!');
  render();
};

window.handleScheduleClass = function(event) {
  event.preventDefault();
  const subject = document.getElementById('schSubject').value;
  const title = document.getElementById('schTitle').value;
  const time = document.getElementById('schTime').value;
  
  if (!title || !time) {
    showToast('Please provide class title and time.');
    return;
  }
  
  state.classesToday.push({
    id: 'c_' + Date.now(),
    subject,
    time,
    status: 'SCHEDULED',
    teacher: 'Demo Teacher'
  });
  
  state.liveClasses.push({
    id: 'lc_' + Date.now(),
    title,
    subject,
    status: 'SCHEDULED'
  });
  
  saveState();
  showToast('Class scheduled successfully!');
  render();
};

window.startLiveClass = function(classId) {
  const cls = state.classesToday.find(c => c.id === classId) || state.liveClasses.find(c => c.id === classId);
  state.liveRoom = {
    active: true,
    classId: classId,
    className: cls ? (cls.subject || cls.title) : 'Live Class',
    messages: [{ sender: 'System', text: 'Live session started by Teacher.' }],
    chatInput: '',
    doubtInput: ''
  };
  saveState();
  showToast('Live Class Started!');
  render();
};

window.endLiveClass = function(classId) {
  state.classesToday.forEach(c => {
    if (c.id === classId) {
      c.status = 'ENDED';
      c.recordingUrl = 'recording_' + Date.now() + '.mp4';
    }
  });
  state.liveClasses.forEach(lc => {
    if (lc.id === classId) {
      lc.status = 'ENDED';
      lc.recordingUrl = 'recording_' + Date.now() + '.mp4';
    }
  });
  state.liveRoom.active = false;
  saveState();
  showToast('Live class ended and recording saved.');
  render();
};

window.markFeesPaidTeacher = function() {
  state.fees.paid = state.fees.total;
  state.fees.status = 'Paid in Full';
  state.fees.history.push({
    id: 'f_' + Date.now(),
    date: new Date().toISOString().split('T')[0],
    amount: state.fees.total - state.fees.paid,
    label: 'Balance Cleared by Teacher - PAID'
  });
  saveState();
  showToast('Fees marked as fully paid.');
  render();
};

// Student Actions
window.submitAssignment = function(assignId) {
  const assign = state.assignments.find(a => a.id === assignId);
  if (assign) {
    assign.submitted = true;
    saveState();
    showToast('Assignment submitted successfully!');
    render();
  }
};

window.joinLiveClass = function(classId) {
  // Auto-mark attendance present for today
  const todayStr = new Date().toISOString().split('T')[0];
  // Assuming Demo Student 's1' is the active student user
  if (!state.attendance['s1']) state.attendance['s1'] = {};
  state.attendance['s1'][todayStr] = 'present';

  const cls = state.classesToday.find(c => c.id === classId) || state.liveClasses.find(c => c.id === classId);
  state.liveRoom = {
    active: true,
    classId: classId,
    className: cls ? (cls.subject || cls.title) : 'Live Session',
    messages: [{ sender: 'System', text: 'You joined the live class. Attendance marked Present.' }],
    chatInput: '',
    doubtInput: ''
  };
  saveState();
  showToast('Joined Live Class! Attendance marked present.');
  render();
};

window.leaveLiveRoom = function() {
  const classId = state.liveRoom.classId;
  if (state.currentRole === 'teacher' && classId) {
    window.endLiveClass(classId);
  } else {
    state.liveRoom.active = false;
    saveState();
    showToast('Left live room.');
    render();
  }
};

window.sendLiveChat = function(event) {
  event.preventDefault();
  const inputEl = document.getElementById('liveChatInput');
  if (!inputEl || !inputEl.value.trim()) return;
  
  state.liveRoom.messages.push({
    sender: state.currentRole === 'teacher' ? 'Demo Teacher' : 'Demo Student',
    text: inputEl.value.trim()
  });
  inputEl.value = '';
  saveState();
  renderLiveRoomChat();
};

window.sendDoubt = function(event) {
  event.preventDefault();
  const doubtEl = document.getElementById('liveDoubtInput');
  if (!doubtEl || !doubtEl.value.trim()) return;

  state.liveRoom.messages.push({
    sender: 'Demo Student (Doubt)',
    text: doubtEl.value.trim()
  });
  doubtEl.value = '';
  saveState();
  showToast('Doubt submitted to teacher.');
  renderLiveRoomChat();
};

window.payFeesOnline = function() {
  state.fees.paid = state.fees.total;
  state.fees.status = 'Paid in Full';
  state.fees.history.push({
    id: 'f_' + Date.now(),
    date: new Date().toISOString().split('T')[0],
    amount: 10000,
    label: 'Online Payment - PAID'
  });
  saveState();
  showToast('Payment successful! Fees fully paid.');
  render();
};

// UI Rendering Engine
function render() {
  loadState();
  const appEl = document.getElementById('app');
  if (!appEl) return;

  let html = '';

  // Toast Notification Overlay
  if (state.toastMessage) {
    html += `
      <div class="fixed top-4 right-4 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-amber-500/30 flex items-center space-x-3 animate-fade-in">
        <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
        <span class="text-sm font-medium">${escapeHtml(state.toastMessage)}</span>
      </div>
    `;
  }

  // Live Room Modal Overlay if Active
  if (state.liveRoom.active) {
    html += renderLiveRoomModal();
  }

  // Screen Routing: Login vs Dashboard
  if (!state.currentRole) {
    html += renderLoginScreen();
  } else {
    html += renderDashboardScreen();
  }

  appEl.innerHTML = html;
}

function renderLoginScreen() {
  return `
    <div class="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-slate-100">
      <div class="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8 text-center relative overflow-hidden">
        
        <!-- DEMO Badge Top Right -->
        <span class="absolute top-4 right-4 bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30 uppercase tracking-wider">
          DEMO
        </span>

        <!-- Logo -->
        <div class="flex justify-center mb-4">
          <img src="logo.png" alt="BS Academy Logo" class="w-[110px] h-[110px] object-contain rounded-2xl shadow-lg border border-slate-700 bg-slate-800 p-2" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'110\' height=\'110\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23f59e0b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M22 10v6M2 10l10-5 10 5-10 5z\'/><path d=\'M6 12v5c3 3 9 3 12 0v-5\'/></svg>'">
        </div>

        <h1 class="text-2xl font-black tracking-tight text-white mb-1">BS Academy Karnal</h1>
        <p class="text-xs text-slate-400 mb-6 font-medium">Sample data only demo portal. Tap your role to enter.</p>

        <!-- Role Cards -->
        <div class="space-y-3 mb-8">
          <button onclick="setRole('teacher')" class="w-full group bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 p-4 rounded-xl flex items-center justify-between transition-all duration-200 shadow-md">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-lg border border-amber-500/20 group-hover:scale-105 transition-transform">T</div>
              <div class="text-left">
                <div class="font-bold text-white text-sm">Teacher Portal</div>
                <div class="text-xs text-slate-400">Demo Teacher (Class 10-A)</div>
              </div>
            </div>
            <span class="text-slate-500 group-hover:text-amber-400 font-bold transition-colors">&rarr;</span>
          </button>

          <button onclick="setRole('student')" class="w-full group bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 p-4 rounded-xl flex items-center justify-between transition-all duration-200 shadow-md">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold text-lg border border-sky-500/20 group-hover:scale-105 transition-transform">S</div>
              <div class="text-left">
                <div class="font-bold text-white text-sm">Student Portal</div>
                <div class="text-xs text-slate-400">Demo Student (Roll 101)</div>
              </div>
            </div>
            <span class="text-slate-500 group-hover:text-sky-400 font-bold transition-colors">&rarr;</span>
          </button>

          <button onclick="setRole('parent')" class="w-full group bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 p-4 rounded-xl flex items-center justify-between transition-all duration-200 shadow-md">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-lg border border-emerald-500/20 group-hover:scale-105 transition-transform">P</div>
              <div class="text-left">
                <div class="font-bold text-white text-sm">Parent Portal</div>
                <div class="text-xs text-slate-400">Demo Parent of Demo Student</div>
              </div>
            </div>
            <span class="text-slate-500 group-hover:text-emerald-400 font-bold transition-colors">&rarr;</span>
          </button>
        </div>

        <!-- Reset Button -->
        <button onclick="resetData()" class="text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors underline underline-offset-4">
          Reset Demo Data
        </button>

      </div>
    </div>
  `;
}

function renderDashboardScreen() {
  const role = state.currentRole;
  const roleTitle = role === 'teacher' ? 'Teacher Portal' : role === 'student' ? 'Student Portal' : 'Parent Portal';
  const userName = role === 'teacher' ? 'Demo Teacher' : role === 'student' ? 'Demo Student' : 'Demo Parent';

  return `
    <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-24">
      
      <!-- Topbar -->
      <header class="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 px-4 py-3 flex items-center justify-between shadow-lg">
        <div class="flex items-center space-x-3">
          <img src="logo.png" alt="Logo" class="w-9 h-9 object-contain rounded-lg bg-slate-800 p-1 border border-slate-700" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'36\' height=\'36\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23f59e0b\' stroke-width=\'2\'><path d=\'M22 10v6M2 10l10-5 10 5-10 5z\'/></svg>'">
          <div>
            <div class="text-xs font-bold text-amber-400 uppercase tracking-wider">BS Academy Karnal</div>
            <div class="text-sm font-black text-white">${escapeHtml(userName)} (${escapeHtml(roleTitle)})</div>
          </div>
        </div>
        
        <div class="flex items-center space-x-3">
          <span class="bg-amber-500/10 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-500/30">
            DEMO
          </span>
          <button onclick="logout()" class="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors">
            Logout
          </button>
        </div>
      </header>

      <!-- Main Content Area -->
      <main class="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6">
        ${renderTabContent()}
      </main>

      <!-- Bottom Navigation Tabs (5 tabs per role) -->
      <nav class="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-40 shadow-2xl">
        <div class="max-w-4xl mx-auto flex justify-around p-2">
          ${renderBottomTabs()}
        </div>
      </nav>

    </div>
  `;
}

function renderBottomTabs() {
  const role = state.currentRole;
  let tabs = [];

  if (role === 'teacher') {
    tabs = [
      { key: 'today', label: 'Today', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
      { key: 'classes', label: 'Classes', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
      { key: 'students', label: 'Students', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
      { key: 'work', label: 'Work', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
      { key: 'fees', label: 'Fees', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
    ];
  } else if (role === 'student') {
    tabs = [
      { key: 'today', label: 'Today', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
      { key: 'timetable', label: 'Timetable', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
      { key: 'work', label: 'Work', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
      { key: 'results', label: 'Results', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
      { key: 'fees', label: 'Fees', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
    ];
  } else if (role === 'parent') {
    tabs = [
      { key: 'today', label: 'Today', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
      { key: 'growth', label: 'Growth', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
      { key: 'work', label: 'Work', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
      { key: 'fees', label: 'Fees', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { key: 'notices', label: 'Notices', icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9' }
    ];
  }

  return tabs.map(t => {
    const active = state.currentTab === t.key;
    return `
      <button onclick="switchTab('${t.key}')" class="flex flex-col items-center py-1 px-3 rounded-xl transition-all ${active ? 'text-amber-400 bg-amber-500/10' : 'text-slate-400 hover:text-slate-200'}">
        <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="${t.icon}"></path>
        </svg>
        <span class="text-[10px] font-bold tracking-wide">${t.label}</span>
      </button>
    `;
  }).join('');
}

function renderTabContent() {
  const role = state.currentRole;
  const tab = state.currentTab;

  if (role === 'teacher') {
    if (tab === 'today') return renderTeacherToday();
    if (tab === 'classes') return renderTeacherClasses();
    if (tab === 'students') return renderTeacherStudents();
    if (tab === 'work') return renderTeacherWork();
    if (tab === 'fees') return renderTeacherFees();
  } else if (role === 'student') {
    if (tab === 'today') return renderStudentToday();
    if (tab === 'timetable') return renderStudentTimetable();
    if (tab === 'work') return renderStudentWork();
    if (tab === 'results') return renderStudentResults();
    if (tab === 'fees') return renderStudentFees();
  } else if (role === 'parent') {
    if (tab === 'today') return renderParentToday();
    if (tab === 'growth') return renderParentGrowth();
    if (tab === 'work') return renderParentWork();
    if (tab === 'fees') return renderParentFees();
    if (tab === 'notices') return renderParentNotices();
  }
  return `<div class="p-6 text-center text-slate-400">Tab under construction</div>`;
}

// ==================== TEACHER VIEWS ====================

function renderTeacherToday() {
  const liveClass = state.classesToday.find(c => c.status === 'LIVE') || state.classesToday[0];
  
  return `
    <div class="space-y-6">
      <!-- Today Hero Navy Card -->
      <div class="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border border-blue-900/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl"></div>
        <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span class="bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">LIVE NOW</span>
            <h2 class="text-2xl font-black text-white mt-2">${escapeHtml(liveClass.subject)} - Class 10-A</h2>
            <p class="text-xs text-slate-300 mt-1 font-medium">Time: ${escapeHtml(liveClass.time)} | Teacher: Demo Teacher</p>
          </div>
          <button onclick="startLiveClass('${liveClass.id}')" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all flex items-center space-x-2">
            <span class="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
            <span>Join Live Class</span>
          </button>
        </div>
      </div>

      <!-- Quick Actions / Schedule Form Card -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center space-x-2">
          <span>📅 Schedule New Class</span>
        </h3>
        <form onsubmit="handleScheduleClass(event)" class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Subject</label>
            <select id="schSubject" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
              <option value="Maths">Maths</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Topic Title</label>
            <input type="text" id="schTitle" placeholder="e.g. Quadratic Equations" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Time Slot</label>
            <input type="text" id="schTime" placeholder="03:00 PM - 04:00 PM" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div class="md:col-span-3 flex justify-end">
            <button type="submit" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
              Schedule Class
            </button>
          </div>
        </form>
      </div>

      <!-- Classes Today List -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Today's Schedule (Class 10-A)</h3>
        <div class="space-y-3">
          ${state.classesToday.map(c => `
            <div class="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="font-bold text-white">${escapeHtml(c.subject)}</span>
                  <span class="text-xs px-2 py-0.5 rounded font-bold ${c.status === 'LIVE' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : c.status === 'SCHEDULED' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-700 text-slate-300'}">${c.status}</span>
                </div>
                <p class="text-xs text-slate-400 mt-1">${escapeHtml(c.time)}</p>
              </div>
              <div class="flex items-center space-x-2">
                ${c.status === 'LIVE' ? `<button onclick="startLiveClass('${c.id}')" class="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg">Enter Room</button>` : ''}
                ${c.status === 'SCHEDULED' ? `<button onclick="startLiveClass('${c.id}')" class="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Start Live</button>` : ''}
                ${c.status === 'ENDED' ? `<span class="text-xs text-slate-400 italic">Recording Available</span>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderTeacherClasses() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Live Classes & Recordings Manager</h3>
        <div class="space-y-4">
          ${state.liveClasses.map(lc => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="font-bold text-white text-base">${escapeHtml(lc.title)}</span>
                  <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${lc.status === 'LIVE' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : lc.status === 'SCHEDULED' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'}">${lc.status}</span>
                </div>
                <p class="text-xs text-slate-400 mt-1">Subject: ${escapeHtml(lc.subject)} ${lc.recordingUrl ? `| Recording: ${escapeHtml(lc.recordingUrl)}` : ''}</p>
              </div>
              <div class="flex items-center space-x-2">
                ${lc.status === 'LIVE' ? `<button onclick="startLiveClass('${lc.id}')" class="bg-amber-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg">Open Room</button>` : ''}
                ${lc.status === 'SCHEDULED' ? `<button onclick="startLiveClass('${lc.id}')" class="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-4 py-2 rounded-lg">Start Live Now</button>` : ''}
                ${lc.status === 'ENDED' ? `<button onclick="showToast('Playing recording demo: ${escapeHtml(lc.recordingUrl)}')" class="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold px-4 py-2 rounded-lg">Play Recording</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderTeacherStudents() {
  const todayStr = new Date().toISOString().split('T')[0];
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-2">Class 10-A Student Attendance & Management</h3>
        <p class="text-xs text-slate-400 mb-6">Mark attendance for today (${todayStr}) or view student records.</p>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-800 text-xs text-slate-400 font-bold uppercase">
                <th class="py-3 px-4">Roll</th>
                <th class="py-3 px-4">Student Name</th>
                <th class="py-3 px-4">Today's Status</th>
                <th class="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-sm">
              ${state.students.map(s => {
                const attStatus = (state.attendance[s.id] && state.attendance[s.id][todayStr]) || 'Not Marked';
                return `
                  <tr class="hover:bg-slate-800/40 transition-colors">
                    <td class="py-3 px-4 font-mono text-slate-300">${escapeHtml(s.roll)}</td>
                    <td class="py-3 px-4 font-bold text-white">${escapeHtml(s.name)}</td>
                    <td class="py-3 px-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full ${attStatus === 'present' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : attStatus === 'absent' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'}">${attStatus.toUpperCase()}</span>
                    </td>
                    <td class="py-3 px-4 text-right space-x-2">
                      <button onclick="markAttendanceTeacher('${s.id}', 'present')" class="bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded">Present</button>
                      <button onclick="markAttendanceTeacher('${s.id}', 'absent')" class="bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded">Absent</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderTeacherWork() {
  return `
    <div class="space-y-6">
      <!-- Add Assignment Form -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">📝 Add New Assignment</h3>
        <form onsubmit="handleAddAssignment(event)" class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Subject</label>
            <select id="assignSubject" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
              <option value="Maths">Maths</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Assignment Title</label>
            <input type="text" id="assignTitle" placeholder="e.g. Trigonometry Exercise" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Due Date</label>
            <input type="date" id="assignDueDate" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div class="md:col-span-3 flex justify-end">
            <button type="submit" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
              Publish Assignment
            </button>
          </div>
        </form>
      </div>

      <!-- Send Notice Form -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">📢 Send Notice</h3>
        <form onsubmit="handleSendNotice(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Notice Title</label>
            <input type="text" id="noticeTitle" placeholder="e.g. Science Exhibition Next Week" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Notice Content</label>
            <textarea id="noticeContent" rows="3" placeholder="Provide detailed notice description here..." class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"></textarea>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
              Broadcast Notice
            </button>
          </div>
        </form>
      </div>

      <!-- Add Marks Form -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">📊 Add Test Marks (Growth Chart)</h3>
        <form onsubmit="handleAddMarks(event)" class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Test Name</label>
            <input type="text" id="marksTest" placeholder="e.g. Unit Test 2" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Subject</label>
            <select id="marksSubject" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
              <option value="Maths">Maths</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Marks Obtained</label>
            <input type="number" id="marksObtained" placeholder="18" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">Total Marks</label>
            <input type="number" id="marksTotal" placeholder="20" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500">
          </div>
          <div class="md:col-span-4 flex justify-end">
            <button type="submit" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors">
              Save Test Marks
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function renderTeacherFees() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-2">Fees Collection Status (Demo Student)</h3>
        <p class="text-xs text-slate-400 mb-6">Manage and verify fee collections for Demo Student.</p>

        <div class="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <div>
            <div class="text-xs text-slate-400 uppercase tracking-wider font-bold">Total Annual Fees</div>
            <div class="text-2xl font-black text-white mt-1">₹${state.fees.total.toLocaleString()}</div>
            <div class="text-xs text-emerald-400 font-bold mt-1">Paid: ₹${state.fees.paid.toLocaleString()} | Status: ${escapeHtml(state.fees.status)}</div>
          </div>
          <button onclick="markFeesPaidTeacher()" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-xl shadow-lg transition-all">
            Mark Fees Paid in Full
          </button>
        </div>

        <h4 class="text-sm font-bold text-white mb-3">Transaction Ledger</h4>
        <div class="space-y-2">
          ${state.fees.history.map(fh => `
            <div class="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between text-sm">
              <div>
                <span class="font-bold text-white">${escapeHtml(fh.label)}</span>
                <div class="text-xs text-slate-400">Date: ${escapeHtml(fh.date)}</div>
              </div>
              <span class="font-mono font-bold text-amber-400">₹${fh.amount.toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ==================== STUDENT VIEWS ====================

function renderStudentToday() {
  const liveClass = state.classesToday.find(c => c.status === 'LIVE') || state.classesToday[0];

  return `
    <div class="space-y-6">
      <!-- Today Hero Navy Card -->
      <div class="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border border-blue-900/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl"></div>
        <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span class="bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">LIVE CLASS NOW</span>
            <h2 class="text-2xl font-black text-white mt-2">${escapeHtml(liveClass.subject)} - Class 10-A</h2>
            <p class="text-xs text-slate-300 mt-1 font-medium">Join now to auto-mark your attendance present!</p>
          </div>
          <button onclick="joinLiveClass('${liveClass.id}')" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all flex items-center space-x-2">
            <span class="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
            <span>Join Live Class</span>
          </button>
        </div>
      </div>

      <!-- Timetable Preview Today -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Today's Class Schedule</h3>
        <div class="space-y-3">
          ${state.classesToday.map(c => `
            <div class="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="font-bold text-white">${escapeHtml(c.subject)}</span>
                  <span class="text-xs px-2 py-0.5 rounded font-bold ${c.status === 'LIVE' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : c.status === 'SCHEDULED' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-700 text-slate-300'}">${c.status}</span>
                </div>
                <p class="text-xs text-slate-400 mt-1">${escapeHtml(c.time)}</p>
              </div>
              <div>
                ${c.status === 'LIVE' ? `<button onclick="joinLiveClass('${c.id}')" class="bg-amber-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg">Join Live</button>` : ''}
                ${c.status === 'ENDED' ? `<button onclick="showToast('Playing recording: ${escapeHtml(c.recordingUrl)}')" class="bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Watch Recording</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderStudentTimetable() {
  const days = Object.keys(state.timetable);
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Weekly Timetable (Mon - Sat) & Study Materials</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          ${days.map(day => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <h4 class="text-sm font-bold text-amber-400 mb-2 border-b border-slate-700 pb-1">${day}</h4>
              <ul class="space-y-1 text-xs text-slate-300">
                ${state.timetable[day].map((sub, idx) => `
                  <li class="flex items-center justify-between py-1">
                    <span>${idx + 1}. ${escapeHtml(sub)}</span>
                    <span class="text-[10px] text-slate-500 font-mono">45m</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <h4 class="text-md font-bold text-white mb-3">Syllabus Chapters & Progress</h4>
        <div class="space-y-2">
          ${state.syllabus.map(sy => `
            <div class="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3 flex items-center justify-between text-sm">
              <div>
                <span class="text-xs font-bold text-amber-400 mr-2">[${escapeHtml(sy.subject)}]</span>
                <span class="text-white font-medium">${escapeHtml(sy.chapter)}</span>
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full ${sy.done ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}">${sy.done ? 'Completed' : 'Pending'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderStudentWork() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Assignments & Submissions</h3>
        <div class="space-y-4">
          ${state.assignments.map(a => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="text-xs font-bold bg-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded border border-amber-500/30">${escapeHtml(a.subject)}</span>
                  <h4 class="font-bold text-white text-base">${escapeHtml(a.title)}</h4>
                </div>
                <p class="text-xs text-slate-400 mt-1">Due Date: ${escapeHtml(a.dueDate)}</p>
              </div>
              <div>
                ${a.submitted 
                  ? `<span class="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded-lg inline-block">✓ Submitted</span>`
                  : `<button onclick="submitAssignment('${a.id}')" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition-colors">Submit Assignment</button>`
                }
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderStudentResults() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Test Marks Series & Growth Tracking</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-800 text-xs text-slate-400 font-bold uppercase">
                <th class="py-3 px-4">Test Name</th>
                <th class="py-3 px-4">Subject</th>
                <th class="py-3 px-4">Marks Obtained</th>
                <th class="py-3 px-4">Percentage</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-sm">
              ${state.testMarks.map(tm => {
                const pct = Math.round((tm.marks / tm.total) * 100);
                return `
                  <tr class="hover:bg-slate-800/40 transition-colors">
                    <td class="py-3 px-4 font-bold text-white">${escapeHtml(tm.test)}</td>
                    <td class="py-3 px-4 text-slate-300">${escapeHtml(tm.subject)}</td>
                    <td class="py-3 px-4 font-mono text-amber-400 font-bold">${tm.marks} / ${tm.total}</td>
                    <td class="py-3 px-4">
                      <div class="flex items-center space-x-2">
                        <div class="w-24 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                          <div class="bg-amber-500 h-full rounded-full" style="width: ${pct}%"></div>
                        </div>
                        <span class="text-xs font-bold text-slate-300">${pct}%</span>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderStudentFees() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-2">Fee Due & Payment Portal</h3>
        <p class="text-xs text-slate-400 mb-6">Review your fee structure and pay securely online.</p>

        <div class="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <div>
            <div class="text-xs text-slate-400 uppercase tracking-wider font-bold">Total Annual Fees</div>
            <div class="text-2xl font-black text-white mt-1">₹${state.fees.total.toLocaleString()}</div>
            <div class="text-xs text-amber-400 font-bold mt-1">Paid: ₹${state.fees.paid.toLocaleString()} | Status: ${escapeHtml(state.fees.status)}</div>
          </div>
          ${state.fees.paid < state.fees.total 
            ? `<button onclick="payFeesOnline()" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg transition-all">Pay Balance Online (₹10,000)</button>` 
            : `<span class="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-4 py-2 rounded-xl">Fully Paid</span>`
          }
        </div>

        <h4 class="text-sm font-bold text-white mb-3">Payment Receipt History</h4>
        <div class="space-y-2">
          ${state.fees.history.map(fh => `
            <div class="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between text-sm">
              <div>
                <span class="font-bold text-white">${escapeHtml(fh.label)}</span>
                <div class="text-xs text-slate-400">Date: ${escapeHtml(fh.date)}</div>
              </div>
              <span class="font-mono font-bold text-emerald-400">₹${fh.amount.toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ==================== PARENT VIEWS ====================

function renderParentToday() {
  const todayStr = new Date().toISOString().split('T')[0];
  const attStatus = (state.attendance['s1'] && state.attendance['s1'][todayStr]) || 'Present (Auto)';

  return `
    <div class="space-y-6">
      <!-- Child Overview Card -->
      <div class="bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border border-emerald-900/50 rounded-2xl p-6 shadow-xl">
        <div class="flex items-center justify-between mb-4">
          <div>
            <span class="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">Class 10-A</span>
            <h2 class="text-2xl font-black text-white mt-2">Demo Student</h2>
            <p class="text-xs text-slate-300 mt-1">Roll No: 101 | Admission ID: BS-2023-101</p>
          </div>
          <div class="text-right">
            <div class="text-xs text-slate-400 font-bold uppercase">Today Attendance</div>
            <div class="text-sm font-black text-emerald-400 mt-1 uppercase">${attStatus}</div>
          </div>
        </div>
      </div>

      <!-- Remarks & Teacher Notes -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Teacher Remarks & Feedback</h3>
        <div class="space-y-3">
          ${state.remarks.map(r => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs font-bold text-amber-400">${escapeHtml(r.author)}</span>
                <span class="text-[10px] text-slate-400">${escapeHtml(r.date)}</span>
              </div>
              <p class="text-sm text-slate-200">${escapeHtml(r.text)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderParentGrowth() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Child Growth Chart & Test Performance Bars</h3>
        
        <div class="space-y-4 mb-8">
          ${state.testMarks.map(tm => {
            const pct = Math.round((tm.marks / tm.total) * 100);
            return `
              <div>
                <div class="flex justify-between text-xs font-bold text-slate-300 mb-1">
                  <span>${escapeHtml(tm.test)} - ${escapeHtml(tm.subject)}</span>
                  <span class="font-mono text-amber-400">${tm.marks}/${tm.total} (${pct}%)</span>
                </div>
                <div class="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                  <div class="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <h4 class="text-md font-bold text-white mb-3">Syllabus Progress Tracker</h4>
        <div class="space-y-2">
          ${state.syllabus.map(sy => `
            <div class="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3 flex items-center justify-between text-sm">
              <div>
                <span class="text-xs font-bold text-amber-400 mr-2">[${escapeHtml(sy.subject)}]</span>
                <span class="text-white font-medium">${escapeHtml(sy.chapter)}</span>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded ${sy.done ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}">${sy.done ? 'Done' : 'In Progress'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderParentWork() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Assignments & Submission Status</h3>
        <div class="space-y-3">
          ${state.assignments.map(a => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div class="flex items-center space-x-2">
                  <span class="text-xs font-bold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded">${escapeHtml(a.subject)}</span>
                  <h4 class="font-bold text-white text-sm">${escapeHtml(a.title)}</h4>
                </div>
                <p class="text-xs text-slate-400 mt-1">Due: ${escapeHtml(a.dueDate)}</p>
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full ${a.submitted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}">${a.submitted ? 'Submitted' : 'Pending'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderParentFees() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-2">School Fee Due & Payment Ledger</h3>
        <p class="text-xs text-slate-400 mb-6">Review fee status and payment receipts.</p>

        <div class="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <div>
            <div class="text-xs text-slate-400 uppercase tracking-wider font-bold">Total Annual Fees</div>
            <div class="text-2xl font-black text-white mt-1">₹${state.fees.total.toLocaleString()}</div>
            <div class="text-xs text-amber-400 font-bold mt-1">Paid: ₹${state.fees.paid.toLocaleString()} | Status: ${escapeHtml(state.fees.status)}</div>
          </div>
          ${state.fees.paid < state.fees.total 
            ? `<button onclick="payFeesOnline()" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-lg transition-all">Pay Fees Now</button>`
            : `<span class="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-4 py-2 rounded-xl">Fully Paid</span>`
          }
        </div>

        <h4 class="text-sm font-bold text-white mb-3">Receipt Ledger</h4>
        <div class="space-y-2">
          ${state.fees.history.map(fh => `
            <div class="bg-slate-800/50 border border-slate-700/60 rounded-xl p-4 flex items-center justify-between text-sm">
              <div>
                <span class="font-bold text-white">${escapeHtml(fh.label)}</span>
                <div class="text-xs text-slate-400">Date: ${escapeHtml(fh.date)}</div>
              </div>
              <span class="font-mono font-bold text-emerald-400">₹${fh.amount.toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderParentNotices() {
  return `
    <div class="space-y-6">
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 class="text-lg font-bold text-white mb-4">Academy Notices & Announcements</h3>
        <div class="space-y-4">
          ${state.notices.map(n => `
            <div class="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <h4 class="font-bold text-amber-400 text-base">${escapeHtml(n.title)}</h4>
                <span class="text-xs text-slate-400">${escapeHtml(n.date)}</span>
              </div>
              <p class="text-sm text-slate-300">${escapeHtml(n.content)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ==================== LIVE ROOM SHEET MODAL ====================

function renderLiveRoomModal() {
  const isTeacher = state.currentRole === 'teacher';
  return `
    <div class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col">
      <!-- Live Room Header -->
      <div class="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-lg">
        <div class="flex items-center space-x-3">
          <span class="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
          <div>
            <div class="text-xs text-amber-400 font-bold uppercase tracking-wider">LIVE CLASS SESSION</div>
            <h2 class="text-lg font-black text-white">${escapeHtml(state.liveRoom.className)}</h2>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <button onclick="leaveLiveRoom()" class="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-lg transition-colors">
            ${isTeacher ? 'End Class for All' : 'Leave Room'}
          </button>
        </div>
      </div>

      <!-- Live Room Body (Video + Chat) -->
      <div class="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 p-4 md:p-6 overflow-hidden">
        
        <!-- Video Placeholder (2 cols) -->
        <div class="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 relative shadow-2xl overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-900/40 to-blue-950/30"></div>
          <div class="relative z-10 text-center space-y-4">
            <div class="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
              <svg class="w-10 h-10 animate-pulse" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-black text-white">DEMO: Live Video Stream Simulator</h3>
            <p class="text-xs text-slate-400 max-w-md mx-auto">No real video stream is active. Interactive whiteboard and voice simulation active for demonstration purposes.</p>
          </div>
        </div>

        <!-- Chat & Doubts Panel (1 col) -->
        <div class="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden">
          <div class="bg-slate-800/80 px-4 py-3 border-b border-slate-700/80 font-bold text-xs text-slate-300 uppercase tracking-wider">
            Live Class Chat & Doubts
          </div>

          <!-- Messages List -->
          <div id="liveChatMessages" class="flex-1 p-4 space-y-3 overflow-y-auto max-h-[300px] lg:max-h-none text-sm">
            ${state.liveRoom.messages.map(m => `
              <div class="bg-slate-800/70 border border-slate-700/50 rounded-xl p-3">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs font-bold text-amber-400">${escapeHtml(m.sender)}</span>
                </div>
                <p class="text-xs text-slate-200">${escapeHtml(m.text)}</p>
              </div>
            `).join('')}
          </div>

          <!-- Chat Input Form -->
          <div class="p-3 bg-slate-900 border-t border-slate-800 space-y-2">
            <form onsubmit="sendLiveChat(event)" class="flex space-x-2">
              <input type="text" id="liveChatInput" placeholder="Send public message..." class="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500">
              <button type="submit" class="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition-colors">Send</button>
            </form>
            
            ${!isTeacher ? `
              <form onsubmit="sendDoubt(event)" class="flex space-x-2">
                <input type="text" id="liveDoubtInput" placeholder="Ask doubt to teacher..." class="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500">
                <button type="submit" class="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors">Ask Doubt</button>
              </form>
            ` : ''}
          </div>
        </div>

      </div>
    </div>
  `;
}

function renderLiveRoomChat() {
  const container = document.getElementById('liveChatMessages');
  if (!container) {
    render();
    return;
  }
  container.innerHTML = state.liveRoom.messages.map(m => `
    <div class="bg-slate-800/70 border border-slate-700/50 rounded-xl p-3">
      <div class="flex items-center justify-between mb-1">
        <span class="text-xs font-bold text-amber-400">${escapeHtml(m.sender)}</span>
      </div>
      <p class="text-xs text-slate-200">${escapeHtml(m.text)}</p>
    </div>
  `).join('');
  container.scrollTop = container.scrollHeight;
}

// Initial Render on Load
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  render();
});
