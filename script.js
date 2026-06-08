// ==========================================================
// 📁 WEBSITE FUNCTIONALITY & NAVIGATION LOGIC FILE
// ==========================================================

const themeIcon = document.getElementById('theme-icon');

// Dark Mode Persistence Check (Default is Light)
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if(themeIcon) themeIcon.innerText = '☀️';
} else {
    if(themeIcon) themeIcon.innerText = '🌙';
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        if(themeIcon) themeIcon.innerText = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        if(themeIcon) themeIcon.innerText = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Global UI Navigation State
const state = {
    typeId: '',
    typeName: '',
    typeSubtitle: '',
    courseName: '',
    semesterName: '',
    subjectName: '',
    category: 'Major',
    totalSemesters: 6
};

// Page Switcher
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0); 
}

function goBack(pageId) {
    showPage(pageId);
    if(pageId === 'home-page') {
        document.body.classList.remove('theme-active-pyq', 'theme-active-notes', 'theme-active-syllabus');
    }
}

function updateDynamicHeaders() {
    document.querySelectorAll('.dynamic-type-title').forEach(el => el.innerText = state.typeName);
    document.querySelectorAll('.dynamic-type-subtitle').forEach(el => el.innerText = state.typeSubtitle);
    document.querySelectorAll('.dynamic-course-title').forEach(el => el.innerText = state.courseName);
    document.querySelectorAll('.dynamic-subject-title').forEach(el => el.innerText = state.subjectName);
}

// App Selection Core Process
function selectType(id, name, subtitle) {
    state.typeId = id;
    state.typeName = name;
    state.typeSubtitle = subtitle;
    
    document.body.classList.remove('theme-active-pyq', 'theme-active-notes', 'theme-active-syllabus');
    
    if(id === 'PYQ') document.body.classList.add('theme-active-pyq');
    else if(id === 'Notes') document.body.classList.add('theme-active-notes');
    else if(id === 'Syllabus') document.body.classList.add('theme-active-syllabus');

    updateDynamicHeaders();
    renderCourses();
    showPage('course-page');
}

function renderCourses() {
    const list = document.getElementById('course-list');
    list.innerHTML = '';
    // Reading coursesData directly from data.js
    coursesData.forEach(course => {
        const btn = document.createElement('button');
        btn.className = 'list-card';
        btn.innerHTML = `${course.name} <br><span>${course.hindi}</span>`;
        btn.onclick = () => {
            state.courseName = course.name;
            state.totalSemesters = course.semesters || 6; 
            updateDynamicHeaders();
            renderSemesters();
            showPage('semester-page');
        };
        list.appendChild(btn);
    });
}

function renderSemesters() {
    const list = document.getElementById('semester-list');
    list.innerHTML = '';
    for (let i = 1; i <= state.totalSemesters; i++) {
        const btn = document.createElement('button');
        btn.className = 'list-card';
        btn.innerHTML = `Semester ${i} <br><span>सेमेस्टर ${i}</span>`;
        btn.onclick = () => {
            state.semesterName = `Semester ${i}`;
            updateDynamicHeaders();
            renderSubjects();
            showPage('subject-page');
        };
        list.appendChild(btn);
    }
}

function renderSubjects() {
    const list = document.getElementById('subject-list');
    list.innerHTML = '';
    
    // Reading subjectsData directly from data.js
    const courseObj = subjectsData[state.courseName] || subjectsData['default'];
    const subs = courseObj[state.semesterName] || courseObj['default'];
    
    subs.forEach(sub => {
        const btn = document.createElement('button');
        btn.className = 'list-card subject-item';
        btn.innerHTML = `${sub.name} <br><span>${sub.hindi}</span>`;
        btn.onclick = () => {
            state.subjectName = sub.name;
            state.category = 'Major';
            updateDynamicHeaders();
            updateTabs();
            renderResources();
            showPage('resource-page');
        };
        list.appendChild(btn);
    });
}

function filterSubjects() {
    const query = document.getElementById('subject-search-bar').value.toLowerCase();
    const items = document.querySelectorAll('.subject-item');
    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(query) ? 'flex' : 'none';
    });
}

function setCategory(cat) {
    state.category = cat;
    updateTabs();
    renderResources();
}

function updateTabs() {
    document.querySelectorAll('.pill-tab').forEach(tab => {
        tab.classList.toggle('active', tab.innerText === state.category);
    });
}

function renderResources() {
    const list = document.getElementById('resource-list');
    list.innerHTML = '';
    
    const dbKey = `${state.courseName}_${state.semesterName}_${state.subjectName}_${state.category}_${state.typeId}`;
    // Fetching combinations from pdfDatabase in data.js
    let pdfs = pdfDatabase[dbKey];

    if (!pdfs) {
        const randomCount = Math.floor(Math.random() * 4) + 1; 
        pdfs = [];
        for (let i = 1; i <= randomCount; i++) {
            pdfs.push({ 
                title: `${state.subjectName} ${state.category} ${state.typeId} Part ${i}`, 
                year: state.typeId === 'PYQ' ? (2026 - i) : '2024',
                url: 'dummy.pdf' 
            });
        }
    }

    if (pdfs.length === 0) {
        list.innerHTML = `<p style="text-align:center; padding: 30px; color:var(--text-muted); font-size: 0.95rem;">No PDFs available in this section yet.</p>`;
        return;
    }

    pdfs.forEach(pdf => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.innerHTML = `
            <div class="res-title">${pdf.title}</div>
            <div class="res-year">${pdf.year}</div>
            <div class="res-action-btns">
                <button class="action-btn view-btn" onclick="viewPDF('${pdf.title}', '${pdf.year}', '${pdf.url}')">👁 View</button>
                <a href="${pdf.url}" download class="action-btn dl-btn" style="text-decoration:none;">📥 Download</a>
            </div>
        `;
        list.appendChild(card);
    });
}

function viewPDF(title, year, fileUrl) {
    document.getElementById('pdf-title').innerText = title;
    document.getElementById('pdf-year').innerText = year;
    document.getElementById('real-pdf-viewer').src = fileUrl;
    
    document.getElementById('viewer-download-btn').onclick = () => {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = '';
        link.click();
    };
    showPage('pdf-viewer-page');
}

// Drawer Menu Elements
const sideMenu = document.getElementById('side-menu');
const menuOverlay = document.getElementById('menu-overlay');

function openMenu() {
    sideMenu.classList.add('show');
    menuOverlay.classList.add('show');
    document.body.style.overflow = 'hidden'; 
}

function closeMenu() {
    sideMenu.classList.remove('show');
    menuOverlay.classList.remove('show');
    document.body.style.overflow = 'auto'; 
}

function menuNavigate(action) {
    closeMenu();
    setTimeout(() => {
        if (action === 'Home') {
            document.body.classList.remove('theme-active-pyq', 'theme-active-notes', 'theme-active-syllabus');
            goBack('home-page');
        }
        else if (action === 'PYQ') selectType('PYQ', 'Previous Year Questions', 'पिछले साल के प्रश्न पत्र');
        else if (action === 'Notes') selectType('Notes', 'Study Notes', 'अध्ययन नोट्स');
        else if (action === 'Syllabus') selectType('Syllabus', 'Course Syllabus', 'पाठ्यक्रम');
        else if (action === 'Contact') window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 250);
}