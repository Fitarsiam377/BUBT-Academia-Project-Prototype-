// ============================================
// BUBT ACADEMIA - COMPLETE JAVASCRIPT FILE
// ============================================

// Global variables
let currentUserData = null;
let skillFormsCreated = false;
let currentView = 'dashboard'; // 'dashboard', 'notes', 'tutorials', 'skills'

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in (from session)
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUserData = JSON.parse(savedUser);
        showDashboard();
    }

    initializeAllEventListeners();
    initDropdowns();
    setupPasswordFeatures();
    addPasswordValidationDisplay();

    // Initialize display sections
    createDisplaySections();
});

// ============================================
// DISPLAY SECTIONS CREATION
// ============================================

function createDisplaySections() {
    // Create notes display section
    const notesDisplay = document.createElement('div');
    notesDisplay.id = 'notesDisplay';
    notesDisplay.style.cssText = `
        display: none;
        background: rgba(15, 30, 60, 0.9);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-radius: 20px;
        padding: 2.5rem;
        max-width: 1000px;
        margin: 2rem auto;
        border: 1px solid rgba(64, 156, 255, 0.3);
        box-shadow: 0 15px 35px rgba(0, 20, 60, 0.5);
        animation: slideUp 0.5s ease;
        min-height: 500px;
    `;

    notesDisplay.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 id="currentDeptTitle">📚 Academic Notes</h2>
            <button id="backToDashboard" style="background: #7f8c8d; padding: 10px 20px; border-radius: 5px; border: none; color: white; cursor: pointer;">
                ← Back to Dashboard
            </button>
        </div>
        
        <div class="stats-bar" style="background: rgba(20, 40, 80, 0.8); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">📊 Total Notes:</span>
                    <span id="totalNotesCount" style="background: #409cff; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">0</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">👥 Contributors:</span>
                    <span id="totalContributors" style="background: #2ecc71; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">0</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">📅 Last Updated:</span>
                    <span id="lastUpdated" style="background: #9b59b6; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">Just now</span>
                </div>
            </div>
            
            <div style="margin-top: 15px; display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="exam-filter-btn" data-type="all" style="background: #409cff; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    All Types
                </button>
                <button class="exam-filter-btn" data-type="CT" style="background: #e74c3c; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Class Test
                </button>
                <button class="exam-filter-btn" data-type="Mid" style="background: #f39c12; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Mid Term
                </button>
                <button class="exam-filter-btn" data-type="Final" style="background: #2ecc71; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Final Term
                </button>
                <button class="exam-filter-btn" data-type="Quiz" style="background: #9b59b6; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Quiz
                </button>
                <button class="exam-filter-btn" data-type="Assignment" style="background: #34495e; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Assignment
                </button>
            </div>
        </div>
        
        <div id="notesList" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-top: 20px;"></div>
        
        <div id="noNotesMessage" style="text-align: center; padding: 50px; color: #8ab4f8; display: none;">
            <div style="font-size: 3rem; margin-bottom: 20px;">📭</div>
            <h3>No Notes Available</h3>
            <p>Be the first to share notes for this department!</p>
            <button id="shareFirstNote" style="background: #409cff; color: white; border: none; padding: 10px 20px; border-radius: 5px; margin-top: 15px; cursor: pointer;">
                📤 Share First Note
            </button>
        </div>
    `;

    // Create tutorials display section
    const tutorialsDisplay = document.createElement('div');
    tutorialsDisplay.id = 'tutorialsDisplay';
    tutorialsDisplay.style.cssText = notesDisplay.style.cssText;

    tutorialsDisplay.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h2 id="currentTutDeptTitle">🎥 Academic Tutorials</h2>
            <button id="backToDashboard2" style="background: #7f8c8d; padding: 10px 20px; border-radius: 5px; border: none; color: white; cursor: pointer;">
                ← Back to Dashboard
            </button>
        </div>
        
        <div class="stats-bar" style="background: rgba(20, 40, 80, 0.8); padding: 15px; border-radius: 10px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">🎥 Total Tutorials:</span>
                    <span id="totalTutorialsCount" style="background: #409cff; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">0</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">👥 Contributors:</span>
                    <span id="totalTutContributors" style="background: #2ecc71; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">0</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #8ab4f8; font-weight: 600;">📅 Last Updated:</span>
                    <span id="lastTutUpdated" style="background: #9b59b6; color: white; padding: 3px 10px; border-radius: 15px; font-weight: bold;">Just now</span>
                </div>
            </div>
            
            <div style="margin-top: 15px; display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="tut-type-filter-btn" data-type="all" style="background: #409cff; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    All Types
                </button>
                <button class="tut-type-filter-btn" data-type="youtube" style="background: #ff0000; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    YouTube
                </button>
                <button class="tut-type-filter-btn" data-type="website" style="background: #4285f4; padding: 8px 15px; border-radius: 5px; border: none; color: white; cursor: pointer; font-size: 0.9rem;">
                    Websites
                </button>
            </div>
        </div>
        
        <div id="tutorialsList" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-top: 20px;"></div>
        
        <div id="noTutorialsMessage" style="text-align: center; padding: 50px; color: #8ab4f8; display: none;">
            <div style="font-size: 3rem; margin-bottom: 20px;">🎥</div>
            <h3>No Tutorials Available</h3>
            <p>Be the first to share tutorials for this department!</p>
            <button id="shareFirstTutorial" style="background: #409cff; color: white; border: none; padding: 10px 20px; border-radius: 5px; margin-top: 15px; cursor: pointer;">
                📤 Share First Tutorial
            </button>
        </div>
    `;

    // Append to body
    document.body.appendChild(notesDisplay);
    document.body.appendChild(tutorialsDisplay);

    // Add event listeners for display sections
    document.getElementById('backToDashboard').addEventListener('click', () => {
        notesDisplay.style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        currentView = 'dashboard';
        updateDepartmentCounts();
    });

    document.getElementById('backToDashboard2').addEventListener('click', () => {
        tutorialsDisplay.style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        currentView = 'dashboard';
        updateDepartmentCounts();
    });

    document.getElementById('shareFirstNote').addEventListener('click', () => {
        notesDisplay.style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        document.getElementById('dept-notes').value = currentView === 'notes' ? window.currentDept : '';
        document.getElementById('notesFormContainer').style.display = 'block';
    });

    document.getElementById('shareFirstTutorial').addEventListener('click', () => {
        tutorialsDisplay.style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        document.getElementById('dept-tutorials').value = currentView === 'tutorials' ? window.currentDept : '';
        document.getElementById('tutorialsFormContainer').style.display = 'block';
    });

    // Add filter event listeners
    document.querySelectorAll('.exam-filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const examType = this.getAttribute('data-type');
            if (currentView === 'notes' && window.currentDept) {
                showNotesForDepartment(window.currentDept, examType);
            }
        });
    });

    document.querySelectorAll('.tut-type-filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tutType = this.getAttribute('data-type');
            if (currentView === 'tutorials' && window.currentDept) {
                showTutorialsForDepartment(window.currentDept, tutType);
            }
        });
    });
}

// ============================================
// DISPLAY FUNCTIONS
// ============================================

function showNotesForDepartment(dept, examType = 'all') {
    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    let deptNotes = notes.filter(note => note.department === dept);

    // Apply exam type filter
    if (examType !== 'all') {
        deptNotes = deptNotes.filter(note => note.examType === examType);
    }

    // Store current department
    window.currentDept = dept;
    currentView = 'notes';

    // Update title
    document.getElementById('currentDeptTitle').textContent = `📚 Academic Notes - ${dept}`;

    // Update stats
    document.getElementById('totalNotesCount').textContent = deptNotes.length;

    // Count unique contributors
    const contributors = [...new Set(deptNotes.map(note => note.sharedBy))];
    document.getElementById('totalContributors').textContent = contributors.length;

    // Get last updated date
    if (deptNotes.length > 0) {
        const latestNote = deptNotes.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))[0];
        const lastDate = new Date(latestNote.uploadDate);
        document.getElementById('lastUpdated').textContent = lastDate.toLocaleDateString();
    } else {
        document.getElementById('lastUpdated').textContent = 'N/A';
    }

    // Update active filter button
    document.querySelectorAll('.exam-filter-btn').forEach(btn => {
        if (btn.getAttribute('data-type') === examType) {
            btn.style.transform = 'scale(1.05)';
            btn.style.boxShadow = '0 0 10px rgba(64, 156, 255, 0.5)';
        } else {
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = 'none';
        }
    });

    // Display notes
    const notesList = document.getElementById('notesList');
    const noNotesMessage = document.getElementById('noNotesMessage');

    if (deptNotes.length === 0) {
        notesList.innerHTML = '';
        noNotesMessage.style.display = 'block';
    } else {
        noNotesMessage.style.display = 'none';

        let html = '';
        deptNotes.forEach((note, index) => {
            // Get exam type color
            const examColors = {
                'CT': '#e74c3c',
                'Mid': '#f39c12',
                'Final': '#2ecc71',
                'Quiz': '#9b59b6',
                'Assignment': '#34495e',
                'Lab': '#1abc9c'
            };

            const examColor = examColors[note.examType] || '#409cff';

            html += `
            <div class="note-card" style="
                background: rgba(25, 40, 80, 0.6);
                border-radius: 10px;
                padding: 15px;
                border: 1px solid rgba(64, 156, 255, 0.2);
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            ">
                <div style="position: absolute; top: 0; right: 0; padding: 5px 10px; background: ${examColor}; color: white; border-radius: 0 0 0 10px; font-size: 0.8rem;">
                    ${note.examTypeLabel}
                </div>
                
                <h3 style="color: #8ab4f8; margin-bottom: 10px; padding-right: 80px; font-size: 1.1rem;">
                    ${note.title}
                </h3>
                
                <div style="margin-bottom: 10px;">
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 5px;">
                        <span style="color: #409cff; font-size: 0.9rem;">📖</span>
                        <span style="color: #e0e0e0; font-size: 0.9rem;">
                            ${note.courseTitle} (${note.courseCode})
                        </span>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 5px;">
                        <span style="color: #409cff; font-size: 0.9rem;">👨‍🏫</span>
                        <span style="color: #e0e0e0; font-size: 0.9rem;">
                            ${note.facultyName}
                        </span>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 5px;">
                        <span style="color: #409cff; font-size: 0.9rem;">👤</span>
                        <span style="color: #e0e0e0; font-size: 0.9rem;">
                            Shared by: ${note.sharedBy}
                        </span>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 10px;">
                        <span style="color: #409cff; font-size: 0.9rem;">📅</span>
                        <span style="color: #e0e0e0; font-size: 0.8rem;">
                            ${new Date(note.uploadDate).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                
                ${note.description ? `<p style="color: #b0b0b0; font-size: 0.9rem; margin-bottom: 15px; background: rgba(0,0,0,0.2); padding: 8px; border-radius: 5px;">${note.description}</p>` : ''}
                
                <div style="display: flex; gap: 10px;">
                    <a href="${note.link}" target="_blank" style="
                        flex: 1;
                        background: linear-gradient(135deg, #1a5fb4 0%, #409cff 100%);
                        color: white;
                        padding: 8px 15px;
                        border-radius: 5px;
                        text-decoration: none;
                        text-align: center;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px rgba(64, 156, 255, 0.3)';" 
                       onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                        📖 View Notes
                    </a>
                    
                    <button class="copy-link-btn" data-link="${note.link}" style="
                        background: #2ecc71;
                        color: white;
                        border: none;
                        padding: 8px 15px;
                        border-radius: 5px;
                        cursor: pointer;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px rgba(46, 204, 113, 0.3)';" 
                       onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                        📋 Copy Link
                    </button>
                </div>
            </div>`;
        });

        notesList.innerHTML = html;

        // Add copy link functionality
        document.querySelectorAll('.copy-link-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const link = this.getAttribute('data-link');
                navigator.clipboard.writeText(link).then(() => {
                    const originalText = this.innerHTML;
                    this.innerHTML = '✓ Copied!';
                    this.style.background = '#27ae60';

                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.style.background = '#2ecc71';
                    }, 2000);
                });
            });
        });
    }

    // Show notes display and hide dashboard
    document.getElementById('notesDisplay').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('tutorialsDisplay').style.display = 'none';
}

function showTutorialsForDepartment(dept, tutType = 'all') {
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];
    let deptTutorials = tutorials.filter(tutorial => tutorial.department === dept);

    // Apply type filter
    if (tutType !== 'all') {
        deptTutorials = deptTutorials.filter(tutorial => tutorial.type === tutType);
    }

    // Store current department
    window.currentDept = dept;
    currentView = 'tutorials';

    // Update title
    document.getElementById('currentTutDeptTitle').textContent = `🎥 Academic Tutorials - ${dept}`;

    // Update stats
    document.getElementById('totalTutorialsCount').textContent = deptTutorials.length;

    // Count unique contributors
    const contributors = [...new Set(deptTutorials.map(tut => tut.sharedBy))];
    document.getElementById('totalTutContributors').textContent = contributors.length;

    // Get last updated date
    if (deptTutorials.length > 0) {
        const latestTut = deptTutorials.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))[0];
        const lastDate = new Date(latestTut.uploadDate);
        document.getElementById('lastTutUpdated').textContent = lastDate.toLocaleDateString();
    } else {
        document.getElementById('lastTutUpdated').textContent = 'N/A';
    }

    // Update active filter button
    document.querySelectorAll('.tut-type-filter-btn').forEach(btn => {
        if (btn.getAttribute('data-type') === tutType) {
            btn.style.transform = 'scale(1.05)';
            btn.style.boxShadow = '0 0 10px rgba(64, 156, 255, 0.5)';
        } else {
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = 'none';
        }
    });

    // Display tutorials
    const tutorialsList = document.getElementById('tutorialsList');
    const noTutorialsMessage = document.getElementById('noTutorialsMessage');

    if (deptTutorials.length === 0) {
        tutorialsList.innerHTML = '';
        noTutorialsMessage.style.display = 'block';
    } else {
        noTutorialsMessage.style.display = 'none';

        let html = '';
        deptTutorials.forEach((tutorial, index) => {
            // Get type color and icon
            const typeInfo = {
                'youtube': { color: '#ff0000', icon: '▶️', label: 'YouTube Video' },
                'website': { color: '#4285f4', icon: '🌐', label: 'Website' }
            };

            const info = typeInfo[tutorial.type] || { color: '#409cff', icon: '📚', label: tutorial.type };

            // Get exam type color
            const examColors = {
                'CT': '#e74c3c',
                'Mid': '#f39c12',
                'Final': '#2ecc71',
                'Quiz': '#9b59b6',
                'Assignment': '#34495e',
                'Lab': '#1abc9c',
                'General': '#9b59b6'
            };

            const examColor = examColors[tutorial.examType] || '#409cff';

            html += `
            <div class="tutorial-card" style="
                background: rgba(25, 40, 80, 0.6);
                border-radius: 10px;
                padding: 15px;
                border: 1px solid rgba(64, 156, 255, 0.2);
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            ">
                <div style="position: absolute; top: 0; right: 0; padding: 5px 10px; background: ${info.color}; color: white; border-radius: 0 0 0 10px; font-size: 0.8rem;">
                    ${info.icon} ${info.label}
                </div>
                
                <div style="position: absolute; top: 0; left: 0; padding: 5px 10px; background: ${examColor}; color: white; border-radius: 0 0 10px 0; font-size: 0.8rem;">
                    ${tutorial.examTypeLabel}
                </div>
                
                <h3 style="color: #8ab4f8; margin-bottom: 10px; padding-top: 25px; padding-right: 80px; font-size: 1.1rem;">
                    ${tutorial.title}
                </h3>
                
                <div style="margin-bottom: 10px; padding-top: 10px;">
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 5px;">
                        <span style="color: #409cff; font-size: 0.9rem;">👤</span>
                        <span style="color: #e0e0e0; font-size: 0.9rem;">
                            Shared by: ${tutorial.sharedBy}
                        </span>
                    </div>
                    
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 10px;">
                        <span style="color: #409cff; font-size: 0.9rem;">📅</span>
                        <span style="color: #e0e0e0; font-size: 0.8rem;">
                            ${new Date(tutorial.uploadDate).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                
                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <a href="${tutorial.link}" target="_blank" style="
                        flex: 1;
                        background: ${info.color};
                        color: white;
                        padding: 8px 15px;
                        border-radius: 5px;
                        text-decoration: none;
                        text-align: center;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px ${info.color}80';" 
                       onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                        ${info.icon} Open ${info.label}
                    </a>
                    
                    <button class="copy-link-btn" data-link="${tutorial.link}" style="
                        background: #2ecc71;
                        color: white;
                        border: none;
                        padding: 8px 15px;
                        border-radius: 5px;
                        cursor: pointer;
                        font-weight: 600;
                        transition: all 0.3s ease;
                    " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px rgba(46, 204, 113, 0.3)';" 
                       onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                        📋 Copy Link
                    </button>
                </div>
            </div>`;
        });

        tutorialsList.innerHTML = html;

        // Add copy link functionality
        document.querySelectorAll('.copy-link-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const link = this.getAttribute('data-link');
                navigator.clipboard.writeText(link).then(() => {
                    const originalText = this.innerHTML;
                    this.innerHTML = '✓ Copied!';
                    this.style.background = '#27ae60';

                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.style.background = '#2ecc71';
                    }, 2000);
                });
            });
        });
    }

    // Show tutorials display and hide dashboard
    document.getElementById('tutorialsDisplay').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('notesDisplay').style.display = 'none';
}

// ============================================
// COUNT SYSTEM
// ============================================

function updateDepartmentCounts() {
    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];

    const departments = [
        { value: 'CSE', label: 'CSE - Computer Science & Engineering' },
        { value: 'EEE', label: 'EEE - Electrical & Electronic Engineering' },
        { value: 'BBA', label: 'BBA - Bachelor of Business Administration' },
        { value: 'English', label: 'English - Department of English' },
        { value: 'Law', label: 'Law - Department of Law' },
        { value: 'Economics', label: 'Economics - Department of Economics' }
    ];

    // Update department headers with counts
    departments.forEach(dept => {
        const noteCount = notes.filter(note => note.department === dept.value).length;
        const tutorialCount = tutorials.filter(tutorial => tutorial.department === dept.value).length;

        // Update Academic Notes header
        const notesHeader = document.querySelector('#academic-notes + .dept-header > a');
        if (notesHeader && notesHeader.textContent.includes(dept.label)) {
            notesHeader.innerHTML = `📚 Academic Notes <span class="count-badge">${noteCount}</span>`;
        }

        // Update Academic Tutorials header
        const tutorialsHeader = document.querySelector('#academic-tutorials + .dept-header > a');
        if (tutorialsHeader && tutorialsHeader.textContent.includes(dept.label)) {
            tutorialsHeader.innerHTML = `🎥 Academic Tutorials <span class="count-badge">${tutorialCount}</span>`;
        }

        // Update department select options with counts
        const deptNotesOption = document.querySelector(`#dept-notes option[value="${dept.value}"]`);
        const deptTutorialsOption = document.querySelector(`#dept-tutorials option[value="${dept.value}"]`);

        if (deptNotesOption) {
            deptNotesOption.textContent = `${dept.label} (${noteCount} notes)`;
        }

        if (deptTutorialsOption) {
            deptTutorialsOption.textContent = `${dept.label} (${tutorialCount} tutorials)`;
        }
    });

    // Update user info stats if logged in
    if (currentUserData) {
        const userNotesCount = notes.filter(note => note.uploadedBy === currentUserData.email).length;
        const userTutorialsCount = tutorials.filter(tut => tut.uploadedBy === currentUserData.email).length;

        const userInfo = document.getElementById('userInfo');
        if (userInfo) {
            const statsDiv = userInfo.querySelector('.user-stats') || document.createElement('div');
            statsDiv.className = 'user-stats';
            statsDiv.style.cssText = `
                display: flex;
                gap: 15px;
                margin-top: 10px;
                justify-content: center;
                flex-wrap: wrap;
            `;

            statsDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 5px;">
                    <span style="color: #8ab4f8;">📚</span>
                    <span style="color: #e0e0e0; font-size: 0.9rem;">
                        Your Notes: <strong>${userNotesCount}</strong>
                    </span>
                </div>
                <div style="display: flex; align-items: center; gap: 5px;">
                    <span style="color: #8ab4f8;">🎥</span>
                    <span style="color: #e0e0e0; font-size: 0.9rem;">
                        Your Tutorials: <strong>${userTutorialsCount}</strong>
                    </span>
                </div>
            `;

            if (!userInfo.querySelector('.user-stats')) {
                userInfo.appendChild(statsDiv);
            }
        }
    }
}

// ============================================
// PASSWORD FEATURES SETUP
// ============================================

function setupPasswordFeatures() {
    // Login form password toggle
    const loginPasswordInput = document.getElementById('loginPassword');
    if (loginPasswordInput) {
        addPasswordToggle(loginPasswordInput);
    }

    // Registration form password toggles
    const regPasswordInput = document.getElementById('password');
    const regConfirmPasswordInput = document.getElementById('confirmPassword');

    if (regPasswordInput) addPasswordToggle(regPasswordInput);
    if (regConfirmPasswordInput) addPasswordToggle(regConfirmPasswordInput);
}

// Add password validation display to registration form
function addPasswordValidationDisplay() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    // Create password validation container
    const validationContainer = document.createElement('div');
    validationContainer.id = 'passwordValidation';
    validationContainer.innerHTML = `
        <h5>📋 Password Requirements:</h5>
        <div class="validation-item" id="lengthCheck">
            <span class="validation-icon invalid">✗</span>
            <span class="validation-text">At least 6 characters</span>
        </div>
        <div class="validation-item" id="uppercaseCheck">
            <span class="validation-icon invalid">✗</span>
            <span class="validation-text">One uppercase letter (A-Z)</span>
        </div>
        <div class="validation-item" id="lowercaseCheck">
            <span class="validation-icon invalid">✗</span>
            <span class="validation-text">One lowercase letter (a-z)</span>
        </div>
        <div class="validation-item" id="numberCheck">
            <span class="validation-icon invalid">✗</span>
            <span class="validation-text">One number (0-9)</span>
        </div>
        <div class="validation-item" id="specialCheck">
            <span class="validation-icon invalid">✗</span>
            <span class="validation-text">One special character (!@#$%^&*)</span>
        </div>
        <div class="password-strength-container">
            <div id="passwordStrength"></div>
        </div>
        <div class="strength-text" id="strengthText">Password Strength: Very Weak</div>
    `;

    // Insert after password input
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        const container = passwordInput.closest('.password-container') || passwordInput.parentNode;
        container.parentNode.insertBefore(validationContainer, container.nextSibling);
    }
}

// Add password visibility toggle to input field
function addPasswordToggle(inputElement) {
    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'password-toggle';
    toggleBtn.innerHTML = '👁';
    toggleBtn.title = 'Show/Hide Password';

    // Create container for the input
    const container = document.createElement('div');
    container.className = 'password-container';
    container.style.cssText = `
        position: relative;
        width: 100%;
        margin-bottom: 5px;
    `;

    // Wrap the input
    inputElement.parentNode.insertBefore(container, inputElement);
    container.appendChild(inputElement);
    container.appendChild(toggleBtn);

    // Adjust input padding
    inputElement.style.cssText += `
        padding-right: 35px !important;
        box-sizing: border-box !important;
    `;

    // Toggle functionality
    toggleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();

        const type = inputElement.type === 'password' ? 'text' : 'password';
        inputElement.type = type;

        // Animation effect
        this.style.transform = 'translateY(-50%) scale(1.1)';
        this.innerHTML = type === 'password' ? '👁' : '👁‍🗨️';
        this.style.color = type === 'password' ? '#8ab4f8' : '#409cff';
        this.style.backgroundColor = type === 'password' ? 'transparent' : 'rgba(64, 156, 255, 0.1)';

        setTimeout(() => {
            this.style.transform = 'translateY(-50%) scale(1)';
        }, 200);
    });

    // Prevent button from submitting form
    toggleBtn.addEventListener('mousedown', function(e) {
        e.preventDefault();
    });
}

// ============================================
// PASSWORD VALIDATION FUNCTIONS
// ============================================

function validatePassword(password) {
    const requirements = {
        minLength: password.length >= 6,
        hasUpperCase: /[A-Z]/.test(password),
        hasLowerCase: /[a-z]/.test(password),
        hasNumbers: /\d/.test(password),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    const valid = Object.values(requirements).every(req => req === true);

    return {
        valid: valid,
        requirements: requirements,
        message: valid ? 'Password is strong' : 'Password does not meet all requirements'
    };
}

// Update password validation display in real-time
function updatePasswordValidation(password) {
    const validation = validatePassword(password);
    const requirements = validation.requirements;

    // Update each requirement display
    updateValidationItem('lengthCheck', requirements.minLength, 'At least 6 characters');
    updateValidationItem('uppercaseCheck', requirements.hasUpperCase, 'One uppercase letter (A-Z)');
    updateValidationItem('lowercaseCheck', requirements.hasLowerCase, 'One lowercase letter (a-z)');
    updateValidationItem('numberCheck', requirements.hasNumbers, 'One number (0-9)');
    updateValidationItem('specialCheck', requirements.hasSpecialChar, 'One special character (!@#$%^&*)');

    // Update strength bar and text
    updatePasswordStrength(password);

    // Show/hide validation container
    const validationContainer = document.getElementById('passwordValidation');
    if (validationContainer) {
        validationContainer.style.display = password.length > 0 ? 'block' : 'none';
    }
}

// Update individual validation item
function updateValidationItem(elementId, isValid, text) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const icon = element.querySelector('.validation-icon');
    const textSpan = element.querySelector('.validation-text');

    if (icon && textSpan) {
        if (isValid) {
            icon.className = 'validation-icon valid';
            icon.textContent = '✓';
            textSpan.style.color = '#2ecc71';
            element.classList.add('validation-success');

            // Remove animation class after animation completes
            setTimeout(() => {
                element.classList.remove('validation-success');
            }, 500);
        } else {
            icon.className = 'validation-icon invalid';
            icon.textContent = '✗';
            textSpan.style.color = '#e74c3c';
        }
    }
}

// Update password strength meter
function updatePasswordStrength(password) {
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('strengthText');

    if (!strengthBar || !strengthText) return;

    let strength = 0;
    if (password.length >= 6) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/\d/.test(password)) strength += 20;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 20;

    // Update bar
    strengthBar.style.width = strength + '%';

    // Update color and text based on strength
    if (strength < 30) {
        strengthBar.style.backgroundColor = '#e74c3c';
        strengthText.textContent = 'Password Strength: Very Weak';
        strengthText.style.color = '#e74c3c';
    } else if (strength < 60) {
        strengthBar.style.backgroundColor = '#f39c12';
        strengthText.textContent = 'Password Strength: Weak';
        strengthText.style.color = '#f39c12';
    } else if (strength < 80) {
        strengthBar.style.backgroundColor = '#f1c40f';
        strengthText.textContent = 'Password Strength: Good';
        strengthText.style.color = '#f1c40f';
    } else if (strength < 100) {
        strengthBar.style.backgroundColor = '#2ecc71';
        strengthText.textContent = 'Password Strength: Strong';
        strengthText.style.color = '#2ecc71';
    } else {
        strengthBar.style.backgroundColor = '#27ae60';
        strengthText.textContent = 'Password Strength: Very Strong';
        strengthText.style.color = '#27ae60';
    }
}

// ============================================
// INITIALIZE ALL EVENT LISTENERS
// ============================================

function initializeAllEventListeners() {
    // Login toggle
    const loginToggleBtn = document.getElementById('loginToggleBtn');
    if (loginToggleBtn) {
        loginToggleBtn.addEventListener('click', handleLoginToggle);
    }

    // Register toggle
    const registerToggleBtn = document.getElementById('registerToggleBtn');
    if (registerToggleBtn) {
        registerToggleBtn.addEventListener('click', handleRegisterToggle);
    }

    // Forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const notesForm = document.getElementById('notesForm');
    const youtubeForm = document.getElementById('youtubeForm');
    const websiteForm = document.getElementById('websiteForm');

    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    if (registerForm) registerForm.addEventListener('submit', handleRegisterSubmit);
    if (notesForm) notesForm.addEventListener('submit', handleNotesSubmit);
    if (youtubeForm) youtubeForm.addEventListener('submit', handleYouTubeSubmit);
    if (websiteForm) websiteForm.addEventListener('submit', handleWebsiteSubmit);

    // Department selections
    const deptNotes = document.getElementById('dept-notes');
    const deptTutorials = document.getElementById('dept-tutorials');

    if (deptNotes) deptNotes.addEventListener('change', handleDeptNotesChange);
    if (deptTutorials) deptTutorials.addEventListener('change', handleDeptTutorialsChange);

    // NEW: Department header click listeners
    document.querySelectorAll('.dept-header > a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            // Get department from parent
            const parentSection = this.closest('.department-section');
            if (parentSection) {
                const deptSelect = parentSection.querySelector('select');
                if (deptSelect && deptSelect.value) {
                    if (parentSection.id.includes('notes')) {
                        showNotesForDepartment(deptSelect.value);
                    } else if (parentSection.id.includes('tutorials')) {
                        showTutorialsForDepartment(deptSelect.value);
                    }
                } else {
                    showNotification('Please select a department first', 'error');
                }
            }
        });
    });

    // Real-time password validation
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            updatePasswordValidation(this.value);
        });

        // Show validation on focus
        passwordInput.addEventListener('focus', function() {
            if (this.value.length > 0) {
                const validationContainer = document.getElementById('passwordValidation');
                if (validationContainer) {
                    validationContainer.style.display = 'block';
                }
            }
        });

        // Hide validation on blur if empty
        passwordInput.addEventListener('blur', function() {
            if (this.value.length === 0) {
                const validationContainer = document.getElementById('passwordValidation');
                if (validationContainer) {
                    validationContainer.style.display = 'none';
                }
            }
        });
    }

    // Confirm password match validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            const password = document.getElementById('password').value;
            const confirmPassword = this.value;

            if (confirmPassword.length > 0) {
                if (password === confirmPassword) {
                    this.style.borderColor = '#2ecc71';
                    this.style.boxShadow = '0 0 5px rgba(46, 204, 113, 0.3)';
                } else {
                    this.style.borderColor = '#e74c3c';
                    this.style.boxShadow = '0 0 5px rgba(231, 76, 60, 0.3)';
                }
            } else {
                this.style.borderColor = 'rgba(64, 156, 255, 0.3)';
                this.style.boxShadow = 'none';
            }
        });
    }

    // Add utility buttons
    setTimeout(addUtilityButtons, 100);
}

// ============================================
// LOGIN/REGISTER TOGGLE HANDLERS
// ============================================

function handleLoginToggle() {
    const loginFormContainer = document.getElementById('loginFormContainer');
    const registerSection = document.getElementById('registerSection');

    loginFormContainer.style.display = loginFormContainer.style.display === 'none' ? 'block' : 'none';
    registerSection.style.display = 'none';

    if (loginFormContainer.style.display === 'block') {
        document.querySelector('#main-section h3:nth-of-type(2)').style.display = 'none';
        document.getElementById('registerToggleBtn').style.display = 'none';
    } else {
        document.querySelector('#main-section h3:nth-of-type(2)').style.display = 'block';
        document.getElementById('registerToggleBtn').style.display = 'inline';
    }
}

function handleRegisterToggle() {
    const registerSection = document.getElementById('registerSection');
    const loginFormContainer = document.getElementById('loginFormContainer');

    registerSection.style.display = registerSection.style.display === 'none' ? 'block' : 'none';
    loginFormContainer.style.display = 'none';

    if (registerSection.style.display === 'block') {
        document.querySelector('#main-section h3:nth-of-type(1)').style.display = 'none';
        document.getElementById('loginToggleBtn').style.display = 'none';
    } else {
        document.querySelector('#main-section h3:nth-of-type(1)').style.display = 'block';
        document.getElementById('loginToggleBtn').style.display = 'inline';
    }
}

// ============================================
// FORM SUBMISSION HANDLERS
// ============================================

function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    const users = JSON.parse(localStorage.getItem('bubtUsers')) || [];
    const user = users.find(u => u.email === email);

    if (!user) {
        showNotification('User not found. Please register first.', 'error');
        return;
    }

    if (user.password !== password) {
        showNotification('Incorrect password. Please try again.', 'error');
        return;
    }

    currentUserData = user;
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    showNotification('Login successful! Welcome to BUBT Academia.', 'success');
    showDashboard();
}

function handleRegisterSubmit(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const intake = document.getElementById('intake').value.trim();
    const department = document.getElementById('department').value;

    // Check if all fields are filled
    if (!firstName || !lastName || !email || !password || !confirmPassword || !intake || !department) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('bubtUsers')) || [];
    if (users.some(user => user.email === email)) {
        showNotification('This email is already registered. Please use a different email or login.', 'error');
        return;
    }

    // Password validation
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        showNotification(passwordValidation.message, 'error');
        return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    // Create user object
    const userData = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        intake,
        department,
        registrationDate: new Date().toISOString()
    };

    // Save user to localStorage
    users.push(userData);
    localStorage.setItem('bubtUsers', JSON.stringify(users));

    // Set current user
    currentUserData = userData;
    sessionStorage.setItem('currentUser', JSON.stringify(userData));

    // Hide password validation display
    const validationContainer = document.getElementById('passwordValidation');
    if (validationContainer) {
        validationContainer.style.display = 'none';
    }

    showNotification('Registration successful! Welcome to BUBT Academia.', 'success');
    showDashboard();
}

// ============================================
// DASHBOARD & DATA MANAGEMENT
// ============================================

function showDashboard() {
    document.getElementById('main-section').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('notesDisplay').style.display = 'none';
    document.getElementById('tutorialsDisplay').style.display = 'none';

    // Update welcome message
    if (currentUserData) {
        const welcomeMsg = document.getElementById('welcomeMessage') || createWelcomeElement();
        welcomeMsg.innerHTML =
            `<strong>👋 Welcome, ${currentUserData.firstName} ${currentUserData.lastName}</strong><br>
            <small>🎓 ${currentUserData.department} | 📅 Intake: ${currentUserData.intake}</small>`;
    }

    initDropdowns();
    updateDepartmentCounts();
    setTimeout(createSkillDevelopmentForms, 100);
}

function createWelcomeElement() {
    const welcomeDiv = document.createElement('div');
    welcomeDiv.id = 'userInfo';
    welcomeDiv.style.cssText = `
        text-align: center; 
        margin-bottom: 20px; 
        padding: 15px; 
        background: rgba(64, 156, 255, 0.1); 
        border-radius: 10px;
        border: 1px solid rgba(64, 156, 255, 0.3);
    `;

    const welcomeMsg = document.createElement('p');
    welcomeMsg.id = 'welcomeMessage';

    welcomeDiv.appendChild(welcomeMsg);
    document.querySelector('#dashboard h2').after(welcomeDiv);

    return welcomeMsg;
}

// ============================================
// SKILL DEVELOPMENT FORMS CREATION - FIXED
// ============================================

function createSkillDevelopmentForms() {
    if (skillFormsCreated) return;

    console.log('Creating skill development forms...');

    // Skill categories and their items
    const skillCategories = {
        'skill-dev': {
            title: '💡 Skill Development',
            items: ['Web Development', 'App Development', 'AI / Machine Learning', 'Data Science', 'Data Analyst', 'Others']
        },
        'programming-tech': {
            title: '1️⃣ Programming & Tech Skills',
            items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'HTML', 'CSS', 'React']
        },
        'office-productivity': {
            title: '2️⃣ Office & Productivity Skills',
            items: ['MS Word', 'MS Excel', 'MS PowerPoint', 'Google Workspace', 'PDF Tools']
        },
        'design-multimedia': {
            title: '3️⃣ Design & Multimedia Skills',
            items: ['Graphic Design (Canva, Photoshop, Illustrator)', 'Video Editing (CapCut, Premiere Pro, Filmora)', 'Animation Basics (After Effects, Blender)']
        },
        'soft-skills': {
            title: '4️⃣ Soft Skills / Career Skills',
            items: ['Communication Skills', 'Time Management & Productivity', 'Resume & CV Writing', 'Interview Preparation', 'Public Speaking / Presentation Skills']
        },
        'emerging-skills': {
            title: '5️⃣ Others / Emerging Skills',
            items: ['Git / GitHub', 'Linux Basics / Terminal Commands', 'SEO / Digital Marketing', 'Blogging / Content Writing', 'AI Tools (ChatGPT, MidJourney, etc)']
        }
    };

    // Create forms for each dropdown item
    Object.entries(skillCategories).forEach(([categoryId, category]) => {
        category.items.forEach(item => {
            const formId = `form-${categoryId}-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

            // Find all dropdown items
            const dropdownItems = document.querySelectorAll('.dropdown-content a');

            dropdownItems.forEach(dropdownItem => {
                if (dropdownItem.textContent.trim() === item.trim()) {
                    // Check if form already exists
                    if (document.getElementById(formId + '-container')) {
                        return;
                    }

                    // Create form container
                    const formContainer = document.createElement('div');
                    formContainer.id = formId + '-container';
                    formContainer.className = 'skill-form-container';
                    formContainer.style.cssText = `
                        display: none;
                        margin-top: 15px;
                        padding: 15px;
                        background: rgba(20, 40, 80, 0.95);
                        border-radius: 8px;
                        border: 1px solid rgba(64, 156, 255, 0.3);
                        position: relative;
                        z-index: 1000;
                    `;

                    formContainer.innerHTML = `
                        <h5 style="color: #409cff; margin-bottom: 10px; font-size: 1rem;">
                            <span style="background: rgba(64, 156, 255, 0.1); padding: 3px 8px; border-radius: 4px; margin-right: 5px;">📚</span>
                            Share ${item} Resources
                        </h5>
                        <form id="${formId}" class="skill-form">
                            <input type="hidden" name="skillCategory" value="${category.title}">
                            <input type="hidden" name="skillItem" value="${item}">
                            
                            <div style="display: flex; gap: 10px; margin-bottom: 10px; flex-wrap: wrap;">
                                <div style="flex: 1; min-width: 150px;">
                                    <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Resource Type</div>
                                    <select name="resourceType" required style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;">
                                        <option value="" disabled selected>Select type</option>
                                        <option value="youtube">YouTube Video</option>
                                        <option value="website">Website/Article</option>
                                        <option value="document">PDF/Document</option>
                                        <option value="course">Online Course</option>
                                        <option value="tool">Tool/Software</option>
                                    </select>
                                </div>
                                
                                <div style="flex: 1; min-width: 150px;">
                                    <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Skill Level</div>
                                    <select name="skillLevel" required style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;">
                                        <option value="" disabled selected>Select level</option>
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="expert">Expert</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div style="margin-bottom: 10px;">
                                <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Resource Title</div>
                                <input type="text" name="title" placeholder="Enter resource title" required style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;">
                            </div>
                            
                            <div style="margin-bottom: 10px;">
                                <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Resource Link/URL</div>
                                <input type="text" name="link" placeholder="https://example.com/resource" required style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;">
                            </div>
                            
                            <div style="margin-bottom: 10px;">
                                <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Shared By (Your Name)</div>
                                <input type="text" name="sharedBy" placeholder="Enter your name" required style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;">
                            </div>
                            
                            <div style="margin-bottom: 15px;">
                                <div style="color: #8ab4f8; font-size: 0.9rem; margin-bottom: 5px;">Description (Optional)</div>
                                <textarea name="description" placeholder="Brief description about this resource..." rows="3" style="width: 100%; padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid rgba(64,156,255,0.3); border-radius: 5px; color: white;"></textarea>
                            </div>
                            
                            <div style="display: flex; gap: 10px;">
                                <button type="submit" class="skill-submit-btn" style="flex: 1; background: linear-gradient(135deg, #1a5fb4 0%, #409cff 100%); color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; font-weight: 600;">
                                    <span style="margin-right: 5px;">📤</span> Share Resource
                                </button>
                                <button type="button" class="skill-cancel-btn" style="flex: 1; background: #7f8c8d; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; font-weight: 600;" onclick="this.closest('.skill-form-container').style.display = 'none'">
                                    <span style="margin-right: 5px;">✕</span> Cancel
                                </button>
                            </div>
                        </form>
                    `;

                    // Get the parent li element
                    const parentLi = dropdownItem.closest('li');
                    if (parentLi) {
                        parentLi.appendChild(formContainer);

                        // Remove existing click listeners and add new one
                        const newDropdownItem = dropdownItem.cloneNode(true);
                        dropdownItem.parentNode.replaceChild(newDropdownItem, dropdownItem);

                        // Add click event to the new dropdown item
                        newDropdownItem.addEventListener('click', function(e) {
                            e.preventDefault();
                            e.stopPropagation();

                            // Hide all other skill forms
                            document.querySelectorAll('.skill-form-container').forEach(container => {
                                if (container.id !== formId + '-container') {
                                    container.style.display = 'none';
                                }
                            });

                            // Toggle current form
                            const container = document.getElementById(formId + '-container');
                            if (container) {
                                const isVisible = container.style.display === 'block';
                                container.style.display = isVisible ? 'none' : 'block';
                            }
                        });

                        // Add form submit handler
                        const form = document.getElementById(formId);
                        if (form) {
                            form.addEventListener('submit', function(e) {
                                e.preventDefault();
                                e.stopPropagation();
                                handleSkillResourceSubmit(this, category.title, item);
                            });
                        }
                    }
                }
            });
        });
    });

    skillFormsCreated = true;
    console.log('Skill forms created successfully');
}

// ============================================
// SKILL RESOURCE SUBMISSION HANDLER
// ============================================

function handleSkillResourceSubmit(form, category, skillItem) {
    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate required fields
    if (!data.resourceType || !data.skillLevel || !data.title || !data.link || !data.sharedBy) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Prepare data for saving
    const skillData = {
        id: Date.now(),
        category: category,
        skillItem: skillItem,
        resourceType: data.resourceType,
        skillLevel: data.skillLevel,
        title: data.title,
        link: data.link,
        sharedBy: data.sharedBy,
        description: data.description || '',
        intake: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString()
    };

    // Generate filename
    const filename = generateSkillFilename(skillData);
    skillData.filename = filename;

    // Save to localStorage
    const skills = JSON.parse(localStorage.getItem('bubtSkills')) || [];
    skills.push(skillData);
    localStorage.setItem('bubtSkills', JSON.stringify(skills));

    // Show success message
    showNotification(`${skillItem} resource shared successfully!`, 'success');

    // Clear form
    form.reset();

    // Hide form container
    const container = form.closest('.skill-form-container');
    if (container) {
        container.style.display = 'none';
    }
}

// Generate filename for skill resources
function generateSkillFilename(data) {
    const timestamp = new Date().getTime();
    const cleanCategory = data.category.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
    const cleanSkill = data.skillItem.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
    const cleanResourceType = data.resourceType.replace(/[^a-zA-Z0-9]/g, '_');
    const cleanTitle = data.title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    const cleanSharedBy = data.sharedBy.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);

    return `${cleanCategory}_${cleanSkill}_${cleanResourceType}_${cleanTitle}_${cleanSharedBy}_${data.intake}_${timestamp}.skill`;
}

// ============================================
// DROPDOWN FUNCTIONS - FIXED VERSION
// ============================================

function initDropdowns() {
    const dropdownBtns = document.querySelectorAll('.dropdown-btn');

    dropdownBtns.forEach(btn => {
        if (!btn.hasAttribute('data-initialized')) {
            btn.setAttribute('data-initialized', 'true');
            btn.addEventListener('click', function(e) {
                e.stopPropagation();

                // Toggle active class on the button
                this.classList.toggle('active');

                // Get the next sibling (dropdown content)
                const dropdownContent = this.nextElementSibling;

                // Toggle display of dropdown content
                if (dropdownContent.style.display === 'block') {
                    dropdownContent.style.display = 'none';
                    // Hide all skill forms when closing dropdown
                    setTimeout(() => {
                        document.querySelectorAll('.skill-form-container').forEach(container => {
                            container.style.display = 'none';
                        });
                    }, 10);
                } else {
                    dropdownContent.style.display = 'block';
                    // Close other dropdowns
                    closeOtherDropdowns(this);
                }
            });
        }
    });

    // Add click events to dropdown links
    document.querySelectorAll('.dropdown-content a').forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default for skill form links
            if (!this.closest('.skill-form-container')) {
                e.stopPropagation();
            }
        });
    });

    // Close dropdowns when clicking outside - FIXED VERSION
    document.addEventListener('click', function(event) {
        // Check if click is on dropdown or its elements
        const clickedOnDropdown = event.target.closest('.dropdown-btn') ||
            event.target.closest('.dropdown-content');

        // Check if click is on skill form
        const clickedOnSkillForm = event.target.closest('.skill-form-container') ||
            event.target.closest('.skill-form') ||
            event.target.closest('.skill-submit-btn') ||
            event.target.closest('.skill-cancel-btn');

        // If click is outside dropdown and not on skill form, close dropdowns
        if (!clickedOnDropdown && !clickedOnSkillForm) {
            const dropdowns = document.querySelectorAll('.dropdown-content');
            dropdowns.forEach(dropdown => {
                dropdown.style.display = 'none';
            });

            // Remove active class from all buttons
            const btns = document.querySelectorAll('.dropdown-btn');
            btns.forEach(btn => {
                btn.classList.remove('active');
            });

            // Hide all skill forms
            document.querySelectorAll('.skill-form-container').forEach(container => {
                container.style.display = 'none';
            });
        }
    });
}

function closeOtherDropdowns(currentBtn) {
    const dropdownBtns = document.querySelectorAll('.dropdown-btn');

    dropdownBtns.forEach(btn => {
        if (btn !== currentBtn) {
            btn.classList.remove('active');
            const dropdownContent = btn.nextElementSibling;
            if (dropdownContent) {
                dropdownContent.style.display = 'none';
            }
        }
    });
}

// ============================================
// NOTES & TUTORIALS HANDLERS
// ============================================

function handleDeptNotesChange() {
    const selectedDept = this.value;
    const notesFormContainer = document.getElementById('notesFormContainer');

    if (selectedDept) {
        notesFormContainer.style.display = 'block';
        // Set the selected department in the form
        const notesForm = document.getElementById('notesForm');
        const deptField = notesForm.querySelector('#notesDept') || document.createElement('input');
        if (!notesForm.querySelector('#notesDept')) {
            deptField.type = 'hidden';
            deptField.id = 'notesDept';
            deptField.value = selectedDept;
            notesForm.appendChild(deptField);
        } else {
            notesForm.querySelector('#notesDept').value = selectedDept;
        }
    } else {
        notesFormContainer.style.display = 'none';
    }
}

function handleDeptTutorialsChange() {
    const selectedDept = this.value;
    const tutorialsFormContainer = document.getElementById('tutorialsFormContainer');

    if (selectedDept) {
        tutorialsFormContainer.style.display = 'block';
        // Set the selected department in the forms
        const youtubeForm = document.getElementById('youtubeForm');
        const websiteForm = document.getElementById('websiteForm');

        // Add hidden department field to YouTube form
        const youtubeDeptField = youtubeForm.querySelector('#youtubeDept') || document.createElement('input');
        if (!youtubeForm.querySelector('#youtubeDept')) {
            youtubeDeptField.type = 'hidden';
            youtubeDeptField.id = 'youtubeDept';
            youtubeDeptField.value = selectedDept;
            youtubeForm.appendChild(youtubeDeptField);
        } else {
            youtubeForm.querySelector('#youtubeDept').value = selectedDept;
        }

        // Add hidden department field to Website form
        const websiteDeptField = websiteForm.querySelector('#websiteDept') || document.createElement('input');
        if (!websiteForm.querySelector('#websiteDept')) {
            websiteDeptField.type = 'hidden';
            websiteDeptField.id = 'websiteDept';
            websiteDeptField.value = selectedDept;
            websiteForm.appendChild(websiteDeptField);
        } else {
            websiteForm.querySelector('#websiteDept').value = selectedDept;
        }
    } else {
        tutorialsFormContainer.style.display = 'none';
    }
}

// ============================================
// NOTES & TUTORIALS SUBMISSION
// ============================================

function handleNotesSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateForm('notesForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const title = document.getElementById('notesTitle').value.trim();
    const facultyName = document.getElementById('facultyName').value.trim();
    const section = document.getElementById('section').value.trim();
    const courseTitle = document.getElementById('courseTitle').value.trim();
    const courseCode = document.getElementById('courseCode').value.trim();
    const examType = document.getElementById('examType').value;
    const sharedByName = document.getElementById('sharedByName').value.trim();
    const link = document.getElementById('notesLink').value.trim();
    const description = document.getElementById('notesDescription').value.trim();
    const department = document.querySelector('#notesForm #notesDept').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const noteData = {
        title: title,
        facultyName: facultyName,
        section: section,
        courseTitle: courseTitle,
        courseCode: courseCode,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedByName,
        link: link,
        description: description,
        department: department,
        intake: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString()
    };

    // Save to localStorage
    const { filename, id } = saveNotesToStorage(noteData);

    showNotification(`Notes submitted successfully!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('examType').selectedIndex = 0;
    document.getElementById('notesFormContainer').style.display = 'none';
    document.getElementById('dept-notes').selectedIndex = 0;

    // Update counts
    updateDepartmentCounts();
}

function handleYouTubeSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateForm('youtubeForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const title = document.getElementById('youtubeTitle').value.trim();
    const link = document.getElementById('youtubeLink').value.trim();
    const examType = document.getElementById('youtubeExamType').value;
    const sharedBy = document.getElementById('youtubeSharedBy').value.trim();
    const department = document.querySelector('#youtubeForm #youtubeDept').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report',
        'General': 'General Tutorial'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const youtubeData = {
        title: title,
        link: link,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedBy,
        department: department,
        intake: currentUserData.intake,
        courseTitle: "YouTube Tutorial",
        section: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString()
    };

    // Save to localStorage
    const { filename, id } = saveTutorialToStorage('youtube', youtubeData);

    showNotification(`YouTube video added successfully!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('youtubeExamType').selectedIndex = 0;

    // Update counts
    updateDepartmentCounts();
}

function handleWebsiteSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateForm('websiteForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const name = document.getElementById('websiteName').value.trim();
    const link = document.getElementById('websiteLink').value.trim();
    const examType = document.getElementById('websiteExamType').value;
    const sharedBy = document.getElementById('websiteSharedBy').value.trim();
    const department = document.querySelector('#websiteForm #websiteDept').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report',
        'General': 'General Learning'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const websiteData = {
        title: name,
        link: link,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedBy,
        department: department,
        intake: currentUserData.intake,
        courseTitle: "Learning Website",
        section: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString()
    };

    // Save to localStorage
    const { filename, id } = saveTutorialToStorage('website', websiteData);

    showNotification(`Website added successfully!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('websiteExamType').selectedIndex = 0;

    // Update counts
    updateDepartmentCounts();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function validateForm(formId) {
    const form = document.getElementById(formId);
    const requiredInputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let allFilled = true;

    requiredInputs.forEach(input => {
        if (input.tagName === 'SELECT') {
            if (!input.value) {
                allFilled = false;
                input.style.borderColor = '#ff6b6b';
            } else {
                input.style.borderColor = '#4ecdc4';
            }
        } else {
            if (!input.value.trim()) {
                allFilled = false;
                input.style.borderColor = '#ff6b6b';
            } else {
                input.style.borderColor = '#4ecdc4';
            }
        }
    });

    return allFilled;
}

function generateFilename(type, data) {
    const timestamp = new Date().getTime();
    const cleanCourseTitle = data.courseTitle.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    const cleanNotesTitle = data.title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    const cleanExamType = data.examType.replace(/[^a-zA-Z0-9]/g, '_');
    const cleanSharedBy = data.sharedBy.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);

    return `${cleanCourseTitle}_${cleanNotesTitle}_${cleanExamType}_${cleanSharedBy}_${data.intake}_${data.section}_${timestamp}.${type}`;
}

function saveNotesToStorage(data) {
    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    const filename = generateFilename('note', data);

    const noteData = {
        id: Date.now(),
        filename: filename,
        ...data,
        uploadDate: new Date().toISOString()
    };

    notes.push(noteData);
    localStorage.setItem('bubtNotes', JSON.stringify(notes));

    return { filename, id: noteData.id };
}

function saveTutorialToStorage(type, data) {
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];
    const filename = generateFilename(type === 'youtube' ? 'yt' : 'web', data);

    const tutorialData = {
        id: Date.now(),
        type: type,
        filename: filename,
        ...data,
        uploadDate: new Date().toISOString()
    };

    tutorials.push(tutorialData);
    localStorage.setItem('bubtTutorials', JSON.stringify(tutorials));

    return { filename, id: tutorialData.id };
}

// ============================================
// NOTIFICATION & UTILITY FUNCTIONS
// ============================================

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        max-width: 400px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;

    // Type-specific colors
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };

    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);

    // Add click to dismiss
    notification.addEventListener('click', () => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

// ============================================
// DATA MANAGEMENT FUNCTIONS
// ============================================

function viewMyUploads() {
    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];
    const skills = JSON.parse(localStorage.getItem('bubtSkills')) || [];

    const userNotes = notes.filter(note => note.uploadedBy === currentUserData.email);
    const userTutorials = tutorials.filter(tutorial => tutorial.uploadedBy === currentUserData.email);
    const userSkills = skills.filter(skill => skill.uploadedBy === currentUserData.email);

    let message = `=== YOUR UPLOADS ===\n\n`;
    message += `📚 Your Notes (${userNotes.length}):\n`;

    if (userNotes.length === 0) {
        message += "No notes uploaded yet.\n";
    } else {
        userNotes.forEach((note, index) => {
            message += `${index + 1}. ${note.title}\n`;
            message += `   📖 Course: ${note.courseTitle}\n`;
            message += `   🎯 Exam: ${note.examTypeLabel}\n`;
            message += `   📁 Filename: ${note.filename}\n`;
            message += `   📅 Date: ${new Date(note.uploadDate).toLocaleDateString()}\n\n`;
        });
    }

    message += `🎥 Your Tutorials (${userTutorials.length}):\n`;

    if (userTutorials.length === 0) {
        message += "No tutorials uploaded yet.\n";
    } else {
        userTutorials.forEach((tutorial, index) => {
            message += `${index + 1}. ${tutorial.title} (${tutorial.type})\n`;
            message += `   🔗 Link: ${tutorial.link}\n`;
            message += `   🎯 Exam: ${tutorial.examTypeLabel}\n`;
            message += `   📁 Filename: ${tutorial.filename}\n`;
            message += `   📅 Date: ${new Date(tutorial.uploadDate).toLocaleDateString()}\n\n`;
        });
    }

    message += `💡 Your Skill Resources (${userSkills.length}):\n`;

    if (userSkills.length === 0) {
        message += "No skill resources uploaded yet.\n";
    } else {
        userSkills.forEach((skill, index) => {
            message += `${index + 1}. ${skill.skillItem}\n`;
            message += `   📝 Category: ${skill.category}\n`;
            message += `   📊 Level: ${skill.skillLevel}\n`;
            message += `   🎯 Type: ${skill.resourceType}\n`;
            message += `   📁 Filename: ${skill.filename}\n`;
            message += `   📅 Date: ${new Date(skill.uploadDate).toLocaleDateString()}\n\n`;
        });
    }

    alert(message);
}

function viewMySkills() {
    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    const skills = JSON.parse(localStorage.getItem('bubtSkills')) || [];
    const userSkills = skills.filter(skill => skill.uploadedBy === currentUserData.email);

    if (userSkills.length === 0) {
        showNotification('No skill resources uploaded yet.', 'info');
        return;
    }

    // Group by category
    const groupedSkills = {};
    userSkills.forEach(skill => {
        if (!groupedSkills[skill.category]) {
            groupedSkills[skill.category] = [];
        }
        groupedSkills[skill.category].push(skill);
    });

    let message = `=== YOUR SKILL RESOURCES ===\n\n`;

    for (const [category, skills] of Object.entries(groupedSkills)) {
        message += `${category} (${skills.length}):\n`;
        skills.forEach((skill, index) => {
            message += `  ${index + 1}. ${skill.skillItem}\n`;
            message += `     📝 Title: ${skill.title}\n`;
            message += `     📊 Level: ${skill.skillLevel}\n`;
            message += `     🎯 Type: ${skill.resourceType}\n`;
            message += `     📁 Filename: ${skill.filename}\n\n`;
        });
    }

    alert(message);
}

function viewAllData() {
    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];
    const skills = JSON.parse(localStorage.getItem('bubtSkills')) || [];
    const users = JSON.parse(localStorage.getItem('bubtUsers')) || [];

    let message = `=== ALL DATA IN SYSTEM ===\n\n`;
    message += `👥 Total Users: ${users.length}\n`;
    message += `📚 Total Notes: ${notes.length}\n`;
    message += `🎥 Total Tutorials: ${tutorials.length}\n`;
    message += `💡 Total Skill Resources: ${skills.length}\n\n`;

    showNotification(message, 'info');
}

function deleteMyUploads() {
    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!confirm('Are you sure you want to delete ALL your uploads? This action cannot be undone.')) {
        return;
    }

    const notes = JSON.parse(localStorage.getItem('bubtNotes')) || [];
    const tutorials = JSON.parse(localStorage.getItem('bubtTutorials')) || [];
    const skills = JSON.parse(localStorage.getItem('bubtSkills')) || [];

    // Filter out current user's uploads
    const remainingNotes = notes.filter(note => note.uploadedBy !== currentUserData.email);
    const remainingTutorials = tutorials.filter(tutorial => tutorial.uploadedBy !== currentUserData.email);
    const remainingSkills = skills.filter(skill => skill.uploadedBy !== currentUserData.email);

    localStorage.setItem('bubtNotes', JSON.stringify(remainingNotes));
    localStorage.setItem('bubtTutorials', JSON.stringify(remainingTutorials));
    localStorage.setItem('bubtSkills', JSON.stringify(remainingSkills));

    showNotification('All your uploads have been deleted successfully!', 'success');
    updateDepartmentCounts();
}

function logout() {
    currentUserData = null;
    sessionStorage.removeItem('currentUser');

    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('main-section').style.display = 'block';

    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();

    showNotification('Logged out successfully!', 'info');
}

// ============================================
// UTILITY BUTTONS
// ============================================

function addUtilityButtons() {
    const dashboard = document.getElementById('dashboard');
    if (!dashboard) return;

    // Check if buttons already exist
    if (document.getElementById('utilityButtons')) return;

    const utilityDiv = document.createElement('div');
    utilityDiv.id = 'utilityButtons';
    utilityDiv.style.cssText = `
        text-align: center; 
        margin-top: 30px; 
        padding: 20px; 
        background: rgba(15, 30, 60, 0.7); 
        border-radius: 10px;
        border: 1px solid rgba(64, 156, 255, 0.2);
    `;

    utilityDiv.innerHTML = `
        <h4 style="color: #8ab4f8; margin-bottom: 15px;">📊 Data Management</h4>
        <button id="viewMyUploadsBtn" class="utility-btn" style="background: #2ecc71;">
            👁️ View My Uploads
        </button>
        <button id="viewAllDataBtn" class="utility-btn" style="background: #3498db; margin-left: 10px;">
            📋 View All Data
        </button>
        <button id="viewMySkillsBtn" class="utility-btn" style="background: #9b59b6; margin-left: 10px;">
            💡 View My Skills
        </button>
        <button id="deleteMyUploadsBtn" class="utility-btn" style="background: #e74c3c; margin-left: 10px;">
            🗑️ Delete My Uploads
        </button>
        <button id="logoutBtn" class="utility-btn" style="background: #f39c12; margin-left: 10px;">
            🚪 Logout
        </button>
        <div id="dataStats" style="margin-top: 15px; color: #8ab4f8; font-size: 0.9rem;"></div>
    `;

    const footerBottom = dashboard.querySelector('.footer-bottom');
    dashboard.insertBefore(utilityDiv, footerBottom);

    // Add button styles
    const style = document.createElement('style');
    style.textContent = `
        .utility-btn {
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            color: white;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 0.9rem;
        }
        .utility-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add event listeners
    document.getElementById('viewMyUploadsBtn').addEventListener('click', viewMyUploads);
    document.getElementById('viewAllDataBtn').addEventListener('click', viewAllData);
    document.getElementById('viewMySkillsBtn').addEventListener('click', viewMySkills);
    document.getElementById('deleteMyUploadsBtn').addEventListener('click', deleteMyUploads);
    document.getElementById('logoutBtn').addEventListener('click', logout);
}

// ============================================
// ANIMATION STYLES
// ============================================

// Add animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.4); }
        70% { box-shadow: 0 0 0 5px rgba(46, 204, 113, 0); }
        100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
    }
    
    .validation-success {
        animation: pulse 0.5s ease;
    }
    
    button:active {
        animation: click 0.2s ease;
    }
    
    @keyframes click {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(animationStyles);

// Add this CSS for skill forms
const skillFormStyles = document.createElement('style');
skillFormStyles.textContent = `
    .skill-form-container {
        animation: fadeIn 0.3s ease;
        position: relative;
        z-index: 1000 !important;
    }
    
    .skill-form-container select,
    .skill-form-container input,
    .skill-form-container textarea {
        background: rgba(255, 255, 255, 0.1) !important;
        border: 1px solid rgba(64, 156, 255, 0.3) !important;
        border-radius: 5px !important;
        color: white !important;
        padding: 8px 12px !important;
        font-size: 0.9rem !important;
        transition: all 0.3s ease !important;
    }
    
    .skill-form-container select:focus,
    .skill-form-container input:focus,
    .skill-form-container textarea:focus {
        border-color: #409cff !important;
        box-shadow: 0 0 0 2px rgba(64, 156, 255, 0.2) !important;
        outline: none !important;
        background: rgba(255, 255, 255, 0.15) !important;
    }
    
    .skill-form-container select option {
        background: #1a1a2e;
        color: white;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(skillFormStyles);

// ============================================
// STYLE ADDITIONS FOR NEW FEATURES
// ============================================

const newStyles = document.createElement('style');
newStyles.textContent = `
    .count-badge {
        display: inline-block;
        background: #409cff;
        color: white;
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 0.8rem;
        margin-left: 5px;
        font-weight: bold;
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .note-card:hover, .tutorial-card:hover {
        transform: translateY(-5px) !important;
        box-shadow: 0 10px 20px rgba(64, 156, 255, 0.2) !important;
    }
    
    .note-card, .tutorial-card {
        transition: all 0.3s ease !important;
    }
    
    .exam-filter-btn.active, .tut-type-filter-btn.active {
        transform: scale(1.05) !important;
        box-shadow: 0 0 10px rgba(64, 156, 255, 0.5) !important;
    }
`;
document.head.appendChild(newStyles);
// ============================================
// COURSE DATA (Without grades)
// ============================================

const coursesData = [
    // CSE Courses
    { code: "CSE 215", title: "Computer Architecture", credits: 3, dept: "CSE", icon: "💻" },
    { code: "CSE 209", title: "Operating Systems", credits: 3, dept: "CSE", icon: "⚙️" },
    { code: "CSE 102", title: "Structured Programming Language Lab", credits: 1.5, dept: "CSE", icon: "💾" },
    { code: "CSE 221", title: "Data Structure", credits: 3, dept: "CSE", icon: "🗂️" },
    { code: "CSE 231", title: "Algorithms", credits: 3, dept: "CSE", icon: "🔢" },
    { code: "CSE 205", title: "Digital Logic Design", credits: 3, dept: "CSE", icon: "🔌" },
    { code: "CSE 207", title: "Database Systems", credits: 3, dept: "CSE", icon: "🗃️" },
    { code: "CSE 210", title: "Operating Systems Lab", credits: 1.5, dept: "CSE", icon: "⚙️" },
    { code: "CSE 222", title: "Data Structure Lab", credits: 1.5, dept: "CSE", icon: "🗂️" },
    { code: "CSE 112", title: "Object Oriented Programming Lab", credits: 1.5, dept: "CSE", icon: "🧬" },
    { code: "CSE 111", title: "Object Oriented Programming", credits: 3, dept: "CSE", icon: "🧬" },
    { code: "CSE 100", title: "Software Development I", credits: 0.75, dept: "CSE", icon: "🛠️" },
    { code: "CSE 206", title: "Digital Logic Design Lab", credits: 1.5, dept: "CSE", icon: "🔌" },
    { code: "CSE 200", title: "Software Development II", credits: 0.75, dept: "CSE", icon: "🛠️" },
    { code: "CSE 208", title: "Database Systems Lab", credits: 1.5, dept: "CSE", icon: "🗃️" },
    { code: "CSE 103", title: "Discrete Mathematics", credits: 3, dept: "CSE", icon: "🔢" },
    { code: "CSE 101", title: "Structured Programming Language", credits: 3, dept: "CSE", icon: "💾" },
    { code: "CSE 232", title: "Algorithms Lab", credits: 1.5, dept: "CSE", icon: "🔢" },

    // EEE Courses
    { code: "EEE 212", title: "Electronic Devices and Circuits Lab", credits: 1.5, dept: "EEE", icon: "🔋" },
    { code: "EEE 102", title: "Electrical Technology Lab", credits: 1.5, dept: "EEE", icon: "⚡" },
    { code: "EEE 211", title: "Electronic Devices and Circuits", credits: 3, dept: "EEE", icon: "🔋" },
    { code: "EEE 101", title: "Electrical Technology", credits: 3, dept: "EEE", icon: "⚡" },

    // MAT Courses
    { code: "MAT 231", title: "Complex Variable and Statistics", credits: 3, dept: "MAT", icon: "📊" },
    { code: "MAT 221", title: "Linear Algebra, Differential Equations and Fourier Analysis", credits: 3, dept: "MAT", icon: "📈" },
    { code: "MAT 111", title: "Coordinate Geometry and Vector Calculus", credits: 3, dept: "MAT", icon: "📐" },
    { code: "MAT 101", title: "Differential and Integral Calculus", credits: 3, dept: "MAT", icon: "∫" },

    // ENG Courses
    { code: "ENG 101", title: "English Language-I", credits: 3, dept: "ENG", icon: "📖" },

    // PHY Courses
    { code: "PHY 101", title: "Physics", credits: 3, dept: "PHY", icon: "🌌" },
    { code: "PHY 102", title: "Physics I Lab", credits: 1.5, dept: "PHY", icon: "🔬" },

    // CHE Courses
    { code: "CHE 101", title: "Chemistry", credits: 3, dept: "CHE", icon: "🧪" },

    // ECO Courses
    { code: "ECO 201", title: "Principles of Economics", credits: 3, dept: "ECO", icon: "💰" },

    // BAN Courses
    { code: "BAN 101", title: "Functional Bengali", credits: 2, dept: "BAN", icon: "✍️" },

    // BHC Courses
    { code: "BHC 101", title: "History of the Emergence of Independent Bangladesh", credits: 2, dept: "BHC", icon: "📜" }
];

// ============================================
// COURSE NOTES FUNCTIONS
// ============================================

// Initialize course notes functionality
function initializeCourseNotesFunctions() {
    const deptCoursesSelect = document.getElementById('dept-courses');
    if (deptCoursesSelect) {
        deptCoursesSelect.addEventListener('change', handleDeptCoursesChange);
    }

    // Back button
    const backToCoursesBtn = document.getElementById('backToCourses');
    if (backToCoursesBtn) {
        backToCoursesBtn.addEventListener('click', handleBackToCourses);
    }

    // Form submission
    const courseNotesForm = document.getElementById('courseNotesForm');
    if (courseNotesForm) {
        courseNotesForm.addEventListener('submit', handleCourseNotesSubmit);
    }
}

// Handle department change for course notes
function handleDeptCoursesChange() {
    const selectedDept = this.value;
    const coursesContainer = document.getElementById('coursesDropdownContainer');
    const coursesGrid = document.getElementById('coursesGrid');

    if (selectedDept) {
        coursesContainer.style.display = 'block';

        // Filter courses by department
        const deptCourses = coursesData.filter(course => course.dept === selectedDept);

        // Clear existing courses
        coursesGrid.innerHTML = '';

        if (deptCourses.length === 0) {
            coursesGrid.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #8ab4f8;">
                    <div style="font-size: 2rem; margin-bottom: 10px;">📭</div>
                    <p>No courses found for this department.</p>
                </div>
            `;
            return;
        }

        // Display courses
        deptCourses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-icon">${course.icon}</div>
                <div class="course-code">${course.code}</div>
                <div class="course-title">${course.title}</div>
                <div class="course-info">
                    <span class="course-credits">${course.credits} Credits</span>
                </div>
            `;

            // Add click event
            courseCard.addEventListener('click', () => {
                selectCourseForNotes(course);
            });

            coursesGrid.appendChild(courseCard);
        });

        // Update count badge
        const courseHeader = document.querySelector('#course-notes + .dept-header > a');
        if (courseHeader) {
            courseHeader.innerHTML = `📓 Course Notes <span class="course-count">${deptCourses.length}</span>`;
        }

    } else {
        coursesContainer.style.display = 'none';
    }
}

// Handle course selection for notes
function selectCourseForNotes(course) {
    // Hide courses grid, show form
    document.getElementById('coursesDropdownContainer').style.display = 'none';
    document.getElementById('courseNotesFormContainer').style.display = 'block';

    // Update form header
    document.getElementById('currentCourseTitle').textContent = `Share Notes for ${course.code}: ${course.title}`;

    // Set hidden values
    document.getElementById('courseDept').value = course.dept;
    document.getElementById('courseCode').value = course.code;
    document.getElementById('courseName').value = course.title;
}

// Handle back to courses for notes
function handleBackToCourses() {
    document.getElementById('courseNotesFormContainer').style.display = 'none';
    document.getElementById('coursesDropdownContainer').style.display = 'block';

    // Reset form
    document.getElementById('courseNotesForm').reset();
    document.getElementById('courseExamType').selectedIndex = 0;
}

// ============================================
// COURSE TUTORIALS FUNCTIONS
// ============================================

// Initialize course tutorials functionality
function initializeCourseTutorialsFunctions() {
    const deptCoursesTutorialsSelect = document.getElementById('dept-courses-tutorials');
    if (deptCoursesTutorialsSelect) {
        deptCoursesTutorialsSelect.addEventListener('change', handleDeptCoursesTutorialsChange);
    }

    // Back button
    const backToCoursesTutorialsBtn = document.getElementById('backToCoursesTutorials');
    if (backToCoursesTutorialsBtn) {
        backToCoursesTutorialsBtn.addEventListener('click', handleBackToCoursesTutorials);
    }

    // Tab switching
    document.querySelectorAll('.course-tutorial-tab').forEach(tab => {
        tab.addEventListener('click', handleCourseTutorialTabClick);
    });

    // Form submissions
    const courseYoutubeTutorialForm = document.getElementById('courseYoutubeTutorialForm');
    const courseWebsiteTutorialForm = document.getElementById('courseWebsiteTutorialForm');

    if (courseYoutubeTutorialForm) {
        courseYoutubeTutorialForm.addEventListener('submit', handleCourseYoutubeTutorialSubmit);
    }
    if (courseWebsiteTutorialForm) {
        courseWebsiteTutorialForm.addEventListener('submit', handleCourseWebsiteTutorialSubmit);
    }
}

// Handle department change for course tutorials
function handleDeptCoursesTutorialsChange() {
    const selectedDept = this.value;
    const coursesContainer = document.getElementById('coursesTutorialsDropdownContainer');
    const coursesGrid = document.getElementById('coursesTutorialsGrid');

    if (selectedDept) {
        coursesContainer.style.display = 'block';

        // Filter courses by department
        const deptCourses = coursesData.filter(course => course.dept === selectedDept);

        // Clear existing courses
        coursesGrid.innerHTML = '';

        if (deptCourses.length === 0) {
            coursesGrid.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #8ab4f8;">
                    <div style="font-size: 2rem; margin-bottom: 10px;">🎥</div>
                    <p>No courses found for this department.</p>
                </div>
            `;
            return;
        }

        // Display courses
        deptCourses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-icon">${course.icon}</div>
                <div class="course-code">${course.code}</div>
                <div class="course-title">${course.title}</div>
                <div class="course-info">
                    <span class="course-credits">${course.credits} Credits</span>
                </div>
            `;

            // Add click event
            courseCard.addEventListener('click', () => {
                selectCourseForTutorials(course);
            });

            coursesGrid.appendChild(courseCard);
        });

        // Update count badge
        const courseHeader = document.querySelector('#course-tutorials + .dept-header > a');
        if (courseHeader) {
            courseHeader.innerHTML = `🎥 Course Tutorials <span class="course-count">${deptCourses.length}</span>`;
        }

    } else {
        coursesContainer.style.display = 'none';
    }
}

// Handle course selection for tutorials
function selectCourseForTutorials(course) {
    // Hide courses grid, show form
    document.getElementById('coursesTutorialsDropdownContainer').style.display = 'none';
    document.getElementById('courseTutorialsFormContainer').style.display = 'block';

    // Update form header
    document.getElementById('currentCourseTutorialTitle').textContent = `Share Tutorials for ${course.code}: ${course.title}`;

    // Set hidden values
    document.getElementById('courseYoutubeTutorialDept').value = course.dept;
    document.getElementById('courseYoutubeTutorialCode').value = course.code;
    document.getElementById('courseYoutubeTutorialName').value = course.title;

    document.getElementById('courseWebsiteTutorialDept').value = course.dept;
    document.getElementById('courseWebsiteTutorialCode').value = course.code;
    document.getElementById('courseWebsiteTutorialName').value = course.title;

    // Reset to YouTube tab
    switchCourseTutorialTab('youtube');
}

// Handle back to courses for tutorials
function handleBackToCoursesTutorials() {
    document.getElementById('courseTutorialsFormContainer').style.display = 'none';
    document.getElementById('coursesTutorialsDropdownContainer').style.display = 'block';

    // Reset forms
    document.getElementById('courseYoutubeTutorialForm').reset();
    document.getElementById('courseWebsiteTutorialForm').reset();

    // Reset tabs
    document.querySelectorAll('.course-tutorial-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-tab') === 'youtube') {
            tab.classList.add('active');
            tab.style.background = '#ff0000';
        } else {
            tab.style.background = 'rgba(20, 40, 80, 0.5)';
        }
    });
}

// Handle course tutorial tab click
function handleCourseTutorialTabClick(e) {
    const tab = e.target.getAttribute('data-tab');

    // Update active tab
    document.querySelectorAll('.course-tutorial-tab').forEach(t => {
        t.classList.remove('active');
        if (t.getAttribute('data-tab') === 'youtube') {
            t.style.background = 'rgba(20, 40, 80, 0.5)';
        } else {
            t.style.background = 'rgba(20, 40, 80, 0.5)';
        }
    });
    e.target.classList.add('active');

    // Set specific colors for active tabs
    if (tab === 'youtube') {
        e.target.style.background = '#ff0000';
    } else if (tab === 'website') {
        e.target.style.background = '#4285f4';
    }

    // Show corresponding form
    switchCourseTutorialTab(tab);
}

function switchCourseTutorialTab(tab) {
    // Hide all forms
    document.getElementById('courseYoutubeTutorialForm').style.display = 'none';
    document.getElementById('courseWebsiteTutorialForm').style.display = 'none';

    // Show selected form
    if (tab === 'youtube') {
        document.getElementById('courseYoutubeTutorialForm').style.display = 'block';
    } else if (tab === 'website') {
        document.getElementById('courseWebsiteTutorialForm').style.display = 'block';
    }
}

// ============================================
// FORM SUBMISSION HANDLERS
// ============================================

// Course Notes Submission
function handleCourseNotesSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateCourseForm('courseNotesForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const title = document.getElementById('courseNotesTitle').value.trim();
    const facultyName = document.getElementById('courseFacultyName').value.trim();
    const section = document.getElementById('courseSection').value.trim();
    const examType = document.getElementById('courseExamType').value;
    const sharedByName = document.getElementById('courseSharedByName').value.trim();
    const link = document.getElementById('courseNotesLink').value.trim();
    const description = document.getElementById('courseNotesDescription').value.trim();
    const department = document.getElementById('courseDept').value;
    const courseCode = document.getElementById('courseCode').value;
    const courseTitle = document.getElementById('courseName').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const noteData = {
        title: title,
        facultyName: facultyName,
        section: section,
        courseTitle: courseTitle,
        courseCode: courseCode,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedByName,
        link: link,
        description: description,
        department: department,
        intake: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString(),
        type: 'course_notes'
    };

    // Save to localStorage
    saveCourseNotesToStorage(noteData);

    showNotification(`Notes submitted for ${courseCode}!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('courseExamType').selectedIndex = 0;
}

// Course YouTube Tutorial Submission
function handleCourseYoutubeTutorialSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateCourseForm('courseYoutubeTutorialForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const title = document.getElementById('courseYoutubeTutorialTitle').value.trim();
    const link = document.getElementById('courseYoutubeTutorialLink').value.trim();
    const examType = document.getElementById('courseYoutubeTutorialExamType').value;
    const sharedBy = document.getElementById('courseYoutubeTutorialSharedBy').value.trim();
    const department = document.getElementById('courseYoutubeTutorialDept').value;
    const courseCode = document.getElementById('courseYoutubeTutorialCode').value;
    const courseTitle = document.getElementById('courseYoutubeTutorialName').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report',
        'General': 'General Tutorial'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const youtubeData = {
        title: title,
        link: link,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedBy,
        department: department,
        courseTitle: courseTitle,
        courseCode: courseCode,
        intake: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString(),
        type: 'course_youtube'
    };

    // Save to localStorage
    saveCourseTutorialToStorage('youtube', youtubeData);

    showNotification(`YouTube tutorial added for ${courseCode}!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('courseYoutubeTutorialExamType').selectedIndex = 0;
}

// Course Website Tutorial Submission
function handleCourseWebsiteTutorialSubmit(e) {
    e.preventDefault();

    if (!currentUserData) {
        showNotification('Please login first.', 'error');
        return;
    }

    if (!validateCourseForm('courseWebsiteTutorialForm')) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const name = document.getElementById('courseWebsiteTutorialName').value.trim();
    const link = document.getElementById('courseWebsiteTutorialLink').value.trim();
    const examType = document.getElementById('courseWebsiteTutorialExamType').value;
    const sharedBy = document.getElementById('courseWebsiteTutorialSharedBy').value.trim();
    const department = document.getElementById('courseWebsiteTutorialDept').value;
    const courseCode = document.getElementById('courseWebsiteTutorialCode').value;
    const courseTitle = document.getElementById('courseWebsiteTutorialName').value;

    // Get exam type label
    const examTypeLabels = {
        'CT': 'Class Test',
        'Mid': 'Mid Term',
        'Final': 'Final Term',
        'Quiz': 'Quiz',
        'Assignment': 'Assignment',
        'Lab': 'Lab Report',
        'General': 'General Learning'
    };
    const examTypeLabel = examTypeLabels[examType] || examType;

    // Prepare data for saving
    const websiteData = {
        title: name,
        link: link,
        examType: examType,
        examTypeLabel: examTypeLabel,
        sharedBy: sharedBy,
        department: department,
        courseTitle: courseTitle,
        courseCode: courseCode,
        intake: currentUserData.intake,
        uploadedBy: currentUserData.email,
        uploadDate: new Date().toISOString(),
        type: 'course_website'
    };

    // Save to localStorage
    saveCourseTutorialToStorage('website', websiteData);

    showNotification(`Website resource added for ${courseCode}!`, 'success');

    // Clear form
    e.target.reset();
    document.getElementById('courseWebsiteTutorialExamType').selectedIndex = 0;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function validateCourseForm(formId) {
    const form = document.getElementById(formId);
    const requiredInputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let allFilled = true;

    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#ff6b6b';
        } else {
            input.style.borderColor = '#4ecdc4';
        }
    });

    return allFilled;
}

function saveCourseNotesToStorage(data) {
    const courseNotes = JSON.parse(localStorage.getItem('bubtCourseNotes')) || [];
    const filename = generateCourseFilename('note', data);

    const noteData = {
        id: Date.now(),
        filename: filename,
        ...data,
        uploadDate: new Date().toISOString()
    };

    courseNotes.push(noteData);
    localStorage.setItem('bubtCourseNotes', JSON.stringify(courseNotes));
}

function saveCourseTutorialToStorage(type, data) {
    const courseTutorials = JSON.parse(localStorage.getItem('bubtCourseTutorials')) || [];
    const filename = generateCourseFilename(type, data);

    const tutorialData = {
        id: Date.now(),
        type: type,
        filename: filename,
        ...data,
        uploadDate: new Date().toISOString()
    };

    courseTutorials.push(tutorialData);
    localStorage.setItem('bubtCourseTutorials', JSON.stringify(courseTutorials));
}

function generateCourseFilename(type, data) {
    const timestamp = new Date().getTime();
    const cleanCourse = data.courseCode.replace(/[^a-zA-Z0-9]/g, '_');
    const cleanTitle = data.title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    const cleanSharedBy = data.sharedBy.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);

    return `${cleanCourse}_${cleanTitle}_${type}_${cleanSharedBy}_${timestamp}.course`;
}

// ============================================
// INITIALIZE ALL FUNCTIONALITY
// ============================================

// Add this to your DOMContentLoaded event listener:
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...

    // Initialize course functions
    initializeCourseNotesFunctions();
    initializeCourseTutorialsFunctions();
});