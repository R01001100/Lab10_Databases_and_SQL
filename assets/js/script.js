// Exercise 1: schema students, courses, enrollments
let students = [
    { id: 1,  full_name: "Ruselle Laude" },
    { id: 2,  full_name: "Sean Kaylee Manzano" },
    { id: 3,  full_name: "Johnren Traballo" },
    { id: 4,  full_name: "Rodrigo Balayo" },
    { id: 5,  full_name: "John Daniel Dela Cruz" },
    { id: 6,  full_name: "Zainier Manombaga" },
    { id: 7,  full_name: "Earl Jhay Marquez" },
    { id: 8,  full_name: "Chester Pineda" },
    { id: 9,  full_name: "Carl Albert Durian" },
    { id: 10, full_name: "Jesier Cresencio" }
];

let courses = [
    { id: 1, course_code: "BS ECE", description: "Electronics and Communications Engineering" },
    { id: 2, course_code: "BS EE",  description: "Electrical Engineering" },
    { id: 3, course_code: "BS COE", description: "Computer Engineering" },
    { id: 4, course_code: "BS CE",  description: "Civil Engineering" },
    { id: 5, course_code: "BS ME",  description: "Mechanical Engineering" },
    { id: 6, course_code: "BS IT",  description: "Information Technology" },
    { id: 7, course_code: "BS AE",  description: "Aeronautical Engineering" }
];

let enrollments = [];
let nextStudentId = 11;

function resetEnrollmentData() {
    enrollments = [];
    const samplePairs = [
        ["Ruselle Laude","BS EE"],
        ["Sean Kaylee Manzano","BS ECE"],
        ["Johnren Traballo","BS ECE"],
        ["Rodrigo Balayo","BS CE"],
        ["John Daniel Dela Cruz","BS IT"],
        ["Zainier Manombaga","BS CE"],
        ["Earl Jhay Marquez","BS COE"],
        ["Chester Pineda","BS ME"],
        ["Carl Albert Durian","BS CE"],
        ["Jesier Cresencio","BS AE"]
    ];
    for (let [sname, ccode] of samplePairs) {
        let sid = students.find(s => s.full_name === sname)?.id;
        let cid = courses.find(c => c.course_code === ccode)?.id;
        if (sid && cid && !enrollments.some(e => e.student_id === sid && e.course_id === cid))
            enrollments.push({ student_id: sid, course_id: cid });
    }
}

// Function to add a new student automatically
function addOrGetStudent(studentName) {
    let student = students.find(s => s.full_name === studentName);
    if (!student) {
        student = {
            id: nextStudentId++,
            full_name: studentName
        };
        students.push(student);
        return { student, isNew: true };
    }
    return { student, isNew: false };
}

// Exercise 2: attendance table
let attendanceRecords = [];

function seedAttendance() {
    attendanceRecords = [];
    const attData = [
        ["Ruselle Laude",          "2025-01-06", "Present"],
        ["Ruselle Laude",          "2025-01-07", "Present"],
        ["Sean Kaylee Manzano",    "2025-01-06", "Present"],
        ["Johnren Traballo",       "2025-01-06", "Absent"],
        ["Rodrigo Balayo",         "2025-01-06", "Present"],
        ["John Daniel Dela Cruz",  "2025-01-08", "Absent"],
        ["Zainier Manombaga",      "2025-01-08", "Present"],
        ["Earl Jhay Marquez",      "2025-01-07", "Present"],
        ["Chester Pineda",         "2025-01-06", "Present"],
        ["Carl Albert Durian",     "2025-01-07", "Absent"],
        ["Jesier Cresencio",       "2025-01-08", "Present"],
        // Add some February data for month testing
        ["Ruselle Laude",          "2025-02-10", "Present"],
        ["Sean Kaylee Manzano",    "2025-02-10", "Absent"],
        ["Johnren Traballo",       "2025-02-11", "Present"]
    ];
    for (let [name, date, status] of attData) {
        let sid = students.find(s => s.full_name === name)?.id;
        if (sid && !attendanceRecords.some(a => a.student_id === sid && a.date === date))
            attendanceRecords.push({ student_id: sid, date, status });
    }
}

// ==================== EXERCISE 3: PROFILE MANAGEMENT ====================

let pendingUploadedImage = null;
let userProfiles = [];

const profileImageMap = {
    "ruselle.laude": "ruselle.png",
    "sean.manzano": "sean.png",
    "johnren.traballo": "johnren.png",
    "rodrigo.balayo": "rodrigo.png",
    "johndaniel.delacruz": "johndaniel.png",
    "zainier.manombaga": "zainier.png",
    "earljhay.marquez": "earljhay.png",
    "chester.pineda": "chester.png",
    "carlalbert.durian": "carlalbert.png",
    "jesier.cresencio": "jesier.png"
};

function generateInitialAvatar(displayName, size = 120) {
    const initials = displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';
    const colors = ['#6366f1', '#8b5cf6', '#ec489a', '#f43f5e', '#10b981', '#f59e0b', '#3b82f6', '#06b6d4'];
    const bgColor = colors[Math.abs(displayName.length) % colors.length];
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${size * 0.4}px "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, size / 2, size / 2);
    return canvas.toDataURL('image/png');
}

function loadDemoProfiles() {
    const demoData = [
        { username: "ruselle.laude", display_name: "Ruselle Laude", image_file: "ruselle.png" },
        { username: "sean.manzano", display_name: "Sean Kaylee Manzano", image_file: "sean.png" },
        { username: "johnren.traballo", display_name: "Johnren Traballo", image_file: "johnren.png" },
        { username: "rodrigo.balayo", display_name: "Rodrigo Balayo", image_file: "rodrigo.png" },
        { username: "johndaniel.delacruz", display_name: "John Daniel Dela Cruz", image_file: "johndaniel.png" },
        { username: "zainier.manombaga", display_name: "Zainier Manombaga", image_file: "zainier.png" },
        { username: "earljhay.marquez", display_name: "Earl Jhay Marquez", image_file: "earljhay.png" },
        { username: "chester.pineda", display_name: "Chester Pineda", image_file: "chester.png" },
        { username: "carlalbert.durian", display_name: "Carl Albert Durian", image_file: "carlalbert.png" },
        { username: "jesier.cresencio", display_name: "Jesier Cresencio", image_file: "jesier.png" }
    ];
    
    return demoData.map((item, index) => ({
        id: index + 1,
        username: item.username,
        display_name: item.display_name,
        image_path: `assets/images/${item.image_file}`,
        image_base64: null,
        isDefault: true
    }));
}

function loadSavedProfiles() {
    const saved = localStorage.getItem('userProfiles');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch(e) {
            console.log('Error loading saved profiles');
        }
    }
    return [];
}

function saveProfilesToLocalStorage() {
    const userCreated = userProfiles.filter(p => !p.isDefault);
    localStorage.setItem('userProfiles', JSON.stringify(userCreated));
}

function initializeProfiles() {
    const demoProfiles = loadDemoProfiles();
    const savedProfiles = loadSavedProfiles();
    userProfiles = [...demoProfiles];
    
    savedProfiles.forEach(saved => {
        if (!userProfiles.find(p => p.username === saved.username)) {
            userProfiles.push(saved);
        }
    });
}

// ---------- Helper functions ----------
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
}

function getStudentIdByName(name) { return students.find(s => s.full_name === name)?.id ?? null; }
function getCourseIdByCode(code)  { return courses.find(c => c.course_code === code)?.id ?? null; }

function updateDatalists() {
    const names = students.map(s => s.full_name);
    ["studentList1","studentList2","attStudentList","attStudentList2"].forEach(id => {
        const dl = document.getElementById(id);
        if (dl) dl.innerHTML = names.map(n => `<option value="${n}">`).join('');
    });
    
    const usernames = userProfiles.map(p => p.username);
    const profileUserList = document.getElementById("profileUserList");
    if (profileUserList) profileUserList.innerHTML = usernames.map(u => `<option value="${u}">`).join('');
    
    const profileUserList2 = document.getElementById("profileUserList2");
    if (profileUserList2) profileUserList2.innerHTML = usernames.map(u => `<option value="${u}">`).join('');
}

// ---------- Exercise 1: Enrollment ----------
function renderEnrollmentTable() {
    const tbody = document.querySelector("#enrollmentTable tbody");
    if (!tbody) return;
    const rows = enrollments.map(e => {
        const sname = students.find(s => s.id === e.student_id)?.full_name || "?";
        const ccode  = courses.find(c => c.id === e.course_id)?.course_code  || "?";
        return `<tr><td style="padding:8px;">${escapeHtml(sname)}</td><td style="padding:8px;">${escapeHtml(ccode)}</td><td style="padding:8px;"><span class="badge">✅ enrolled</span></td></tr>`;
    });
    tbody.innerHTML = rows.length ? rows.join('') : "<tr><td colspan='3' style='text-align:center; padding:20px;'>No enrollments yet. Add some!</td></tr>";
}

function enrollStudent(studentName, courseCode) {
    if (!studentName) return "❌ Student name is required.";
    
    const { student, isNew } = addOrGetStudent(studentName);
    const sid = student.id;
    const cid = getCourseIdByCode(courseCode);
    
    if (!cid) return "❌ Course not found.";
    if (enrollments.some(e => e.student_id === sid && e.course_id === cid))
        return `⚠️ ${studentName} already enrolled in ${courseCode}.`;
    
    enrollments.push({ student_id: sid, course_id: cid });
    renderEnrollmentTable();
    updateDatalists();
    
    const newStudentMsg = isNew ? ` (new student created)` : '';
    return `✅ Enrolled ${studentName} → ${courseCode}${newStudentMsg}`;
}

// ---------- Exercise 2: Attendance ----------
function renderAttendanceTable(filterStudent = null, filterMonth = null) {
    let filtered = [...attendanceRecords];
    
    if (filterStudent) {
        const sid = getStudentIdByName(filterStudent);
        if (sid) filtered = filtered.filter(a => a.student_id === sid);
    }
    if (filterMonth) {
        filtered = filtered.filter(a => a.date.startsWith(filterMonth));
    }

    const tbody = document.querySelector("#attendanceTable tbody");
    if (!tbody) return;
    
    if (filtered.length === 0) {
        tbody.innerHTML = "<tr><td colspan='3' style='text-align:center; padding:20px;'>No attendance records found.</td></tr>";
        return;
    }
    
    const html = filtered.map(rec => {
        const sname = students.find(s => s.id === rec.student_id)?.full_name || "?";
        const statusClass = rec.status === 'Present' ? '#22c55e' : '#ef4444';
        return `<tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:10px;"><strong>${escapeHtml(sname)}</strong></td>
            <td style="padding:10px;">${rec.date}</td>
            <td style="padding:10px;"><span style="background:${statusClass}; color:white; padding:4px 12px; border-radius:20px; font-size:0.75rem;">${rec.status}</span></td>
        </tr>`;
    }).join('');
    tbody.innerHTML = html;
}

// 🔥 NEW: Show attendance dashboard by student (like Query Tools)
function showAttendanceByStudent() {
    const studentName = document.getElementById("filter_student").value.trim();
    const msgDiv = document.getElementById("attMessage");
    
    if (!studentName) {
        msgDiv.innerHTML = `<div class="error">⚠️ Please enter a student name.</div>`;
        return;
    }
    
    const sid = getStudentIdByName(studentName);
    if (!sid) {
        msgDiv.innerHTML = `<div class="error">❌ Student "${escapeHtml(studentName)}" not found.</div>`;
        return;
    }
    
    const studentRecords = attendanceRecords.filter(a => a.student_id === sid);
    
    if (studentRecords.length === 0) {
        msgDiv.innerHTML = `<div class="warning" style="text-align:center; padding:1rem;">
            <i class="fas fa-calendar-alt" style="font-size:2rem; display:block; margin-bottom:0.5rem;"></i>
            <strong>${escapeHtml(studentName)}</strong> has no attendance records yet.
        </div>`;
        return;
    }
    
    const presentCount = studentRecords.filter(r => r.status === 'Present').length;
    const absentCount = studentRecords.filter(r => r.status === 'Absent').length;
    const totalCount = presentCount + absentCount;
    const attendanceRate = (presentCount / totalCount) * 100;
    
    let tableHtml = `
        <div style="background:white; border-radius:20px; padding:1rem; box-shadow:0 2px 8px rgba(0,0,0,0.05); margin-top:0.5rem;">
            <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:2px solid #e2e8f0;">
                <div style="background:linear-gradient(135deg, #6366f1, #8b5cf6); width:50px; height:50px; border-radius:50%; display:flex; align-items:center; justify-content:center;">
                    <i class="fas fa-user-check" style="color:white; font-size:1.5rem;"></i>
                </div>
                <div>
                    <h4 style="margin:0; color:#1e293b;">${escapeHtml(studentName)}</h4>
                    <p style="margin:0; color:#64748b; font-size:0.85rem;">Attendance Records (${totalCount})</p>
                </div>
            </div>
            
            <!-- Summary Stats -->
            <div style="display:flex; gap:1rem; margin-bottom:1.5rem; flex-wrap:wrap;">
                <div style="background:#f0fdf4; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#22c55e;">${presentCount}</div>
                    <div style="font-size:0.75rem; color:#166534;">Present Days</div>
                </div>
                <div style="background:#fef2f2; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#ef4444;">${absentCount}</div>
                    <div style="font-size:0.75rem; color:#991b1b;">Absent Days</div>
                </div>
                <div style="background:#f1f5f9; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#6366f1;">${attendanceRate.toFixed(1)}%</div>
                    <div style="font-size:0.75rem; color:#475569;">Attendance Rate</div>
                </div>
            </div>
            
            <!-- Progress Bar -->
            <div style="margin-bottom:1.5rem;">
                <div style="background:#e2e8f0; border-radius:10px; height:10px; overflow:hidden;">
                    <div style="width:${attendanceRate}%; background:#22c55e; height:100%; border-radius:10px;"></div>
                </div>
            </div>
            
            <!-- Records Table -->
            <table style="width:100%; border-collapse:collapse;">
                <thead>
                    <tr style="background:#f1f5f9;">
                        <th style="padding:12px; text-align:left;">#</th>
                        <th style="padding:12px; text-align:left;">Date</th>
                        <th style="padding:12px; text-align:center;">Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    // Sort by date (newest first)
    const sortedRecords = [...studentRecords].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedRecords.forEach((record, index) => {
        const statusColor = record.status === 'Present' ? '#22c55e' : '#ef4444';
        tableHtml += `
            <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; color:#64748b;">${index + 1}</td>
                <td style="padding:12px;">${record.date}</td>
                <td style="padding:12px; text-align:center;"><span style="background:${statusColor}; color:white; padding:4px 12px; border-radius:20px; font-size:0.75rem;">${record.status}</span></td>
            </tr>
        `;
    });
    
    tableHtml += `
                </tbody>
            </table>
        </div>
    `;
    
    msgDiv.innerHTML = tableHtml;
}

// 🔥 NEW: Show attendance by MONTH (instead of single date)
function showAttendanceByMonth() {
    const monthInput = document.getElementById("filter_month").value;
    const msgDiv = document.getElementById("attMessage");
    
    if (!monthInput) {
        msgDiv.innerHTML = `<div class="error">⚠️ Please select a month.</div>`;
        return;
    }
    
    const filteredRecords = attendanceRecords.filter(a => a.date.startsWith(monthInput));
    
    if (filteredRecords.length === 0) {
        msgDiv.innerHTML = `<div class="warning" style="text-align:center; padding:1rem;">
            <i class="fas fa-calendar-alt" style="font-size:2rem; display:block; margin-bottom:0.5rem;"></i>
            No attendance records found for ${escapeHtml(monthInput)}.
        </div>`;
        return;
    }
    
    // Group by student
    const studentStats = {};
    filteredRecords.forEach(record => {
        const student = students.find(s => s.id === record.student_id);
        if (student) {
            if (!studentStats[student.full_name]) {
                studentStats[student.full_name] = { present: 0, absent: 0, records: [] };
            }
            if (record.status === 'Present') {
                studentStats[student.full_name].present++;
            } else {
                studentStats[student.full_name].absent++;
            }
            studentStats[student.full_name].records.push(record);
        }
    });
    
    const totalPresent = Object.values(studentStats).reduce((sum, s) => sum + s.present, 0);
    const totalAbsent = Object.values(studentStats).reduce((sum, s) => sum + s.absent, 0);
    const totalRecords = totalPresent + totalAbsent;
    
    // Format month name
    const [year, month] = monthInput.split('-');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthName = monthNames[parseInt(month) - 1];
    
    let tableHtml = `
        <div style="background:white; border-radius:20px; padding:1rem; box-shadow:0 2px 8px rgba(0,0,0,0.05); margin-top:0.5rem;">
            <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:2px solid #e2e8f0;">
                <div style="background:linear-gradient(135deg, #6366f1, #8b5cf6); width:50px; height:50px; border-radius:50%; display:flex; align-items:center; justify-content:center;">
                    <i class="fas fa-calendar-month" style="color:white; font-size:1.5rem;"></i>
                </div>
                <div>
                    <h4 style="margin:0; color:#1e293b;">${monthName} ${year}</h4>
                    <p style="margin:0; color:#64748b; font-size:0.85rem;">Attendance Summary</p>
                </div>
            </div>
            
            <!-- Summary Stats -->
            <div style="display:flex; gap:1rem; margin-bottom:1.5rem; flex-wrap:wrap;">
                <div style="background:#f0fdf4; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#22c55e;">${totalPresent}</div>
                    <div style="font-size:0.75rem; color:#166534;">Total Present</div>
                </div>
                <div style="background:#fef2f2; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#ef4444;">${totalAbsent}</div>
                    <div style="font-size:0.75rem; color:#991b1b;">Total Absent</div>
                </div>
                <div style="background:#f1f5f9; border-radius:16px; padding:0.75rem 1.5rem; flex:1; text-align:center;">
                    <div style="font-size:1.8rem; font-weight:700; color:#6366f1;">${Object.keys(studentStats).length}</div>
                    <div style="font-size:0.75rem; color:#475569;">Students</div>
                </div>
            </div>
            
            <!-- Students Table -->
            <table style="width:100%; border-collapse:collapse;">
                <thead>
                    <tr style="background:#f1f5f9;">
                        <th style="padding:12px; text-align:left;">#</th>
                        <th style="padding:12px; text-align:left;">Student Name</th>
                        <th style="padding:12px; text-align:center;">Present</th>
                        <th style="padding:12px; text-align:center;">Absent</th>
                        <th style="padding:12px; text-align:center;">Rate</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    let index = 1;
    for (const [studentName, stats] of Object.entries(studentStats)) {
        const total = stats.present + stats.absent;
        const rate = (stats.present / total) * 100;
        tableHtml += `
            <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:12px; color:#64748b;">${index++}</td>
                <td style="padding:12px;"><strong>${escapeHtml(studentName)}</strong></td>
                <td style="padding:12px; text-align:center;"><span style="color:#22c55e; font-weight:600;">${stats.present}</span></td>
                <td style="padding:12px; text-align:center;"><span style="color:#ef4444; font-weight:600;">${stats.absent}</span></td>
                <td style="padding:12px; text-align:center;">
                    <div style="background:#e2e8f0; border-radius:10px; height:6px; width:100px; margin:0 auto; overflow:hidden;">
                        <div style="width:${rate}%; background:#22c55e; height:100%; border-radius:10px;"></div>
                    </div>
                    <span style="font-size:0.7rem;">${rate.toFixed(0)}%</span>
                </td>
            </tr>
        `;
    }
    
    tableHtml += `
                </tbody>
            </table>
        </div>
    `;
    
    msgDiv.innerHTML = tableHtml;
}

function markAttendance(studentName, date, status) {
    const { student, isNew } = addOrGetStudent(studentName);
    const sid = student.id;
    
    if (!sid) return "Student not found.";
    if (!date.match(/\d{4}-\d{2}-\d{2}/)) return "Invalid date format.";
    if (attendanceRecords.some(a => a.student_id === sid && a.date === date))
        return `⚠️ Attendance for ${studentName} on ${date} already recorded.`;
    attendanceRecords.push({ student_id: sid, date, status });
    renderAttendanceTable();
    renderAttendanceSummary();
    updateDatalists();
    const newStudentMsg = isNew ? ` (new student created)` : '';
    return `📌 Recorded: ${studentName} — ${status} on ${date}${newStudentMsg}`;
}

function renderAttendanceSummary() {
    const summary = {};
    for (const s of students) {
        const pres = attendanceRecords.filter(a => a.student_id === s.id && a.status === 'Present').length;
        const abs = attendanceRecords.filter(a => a.student_id === s.id && a.status === 'Absent').length;
        if (pres + abs > 0) summary[s.full_name] = { present: pres, absent: abs };
    }
    const container = document.getElementById("attSummary");
    if (!container) return;
    if (!Object.keys(summary).length) {
        container.innerHTML = "<i>No attendance data yet.</i>";
    } else {
        const items = Object.entries(summary).map(([name, counts]) =>
            `<div><strong>${escapeHtml(name)}</strong> — Present: ${counts.present} | Absent: ${counts.absent}</div>`
        );
        container.innerHTML = `<div class="grid-2col" style="gap:8px;">${items.join('')}</div>`;
    }
}

// ---------- Exercise 3: Profile Functions (unchanged) ----------
const photoFileInput = document.getElementById('photoFileInput');
if (photoFileInput) {
    photoFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowed.includes(file.type)) {
            showMessage('profileMessage', '❌ Only png, PNG, GIF, WEBP allowed.', true);
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showMessage('profileMessage', '❌ Max size 5MB.', true);
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(ev) {
            pendingUploadedImage = ev.target.result;
            const uploadBoxInner = document.getElementById('uploadBoxInner');
            if (uploadBoxInner) {
                uploadBoxInner.innerHTML = `
                    <img src="${pendingUploadedImage}" class="preview-img" alt="Preview">
                    <div class="upload-label" style="color:#6366f1; font-weight:600;">Photo selected — click to change</div>
                `;
            }
            const photoFilename = document.getElementById('photoFilename');
            if (photoFilename) photoFilename.textContent = '📎 ' + file.name;
        };
        reader.readAsDataURL(file);
    });
}

function showMessage(elId, text, isError = false) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = `<div class="${isError ? 'error' : 'success'}">${text}</div>`;
    setTimeout(() => { 
        if (el.innerHTML.includes(text)) {
            el.innerHTML = '';
        }
    }, 4000);
}

function getProfileImageUrl(profile) {
    if (profile.image_base64) return profile.image_base64;
    if (profile.image_path) return profile.image_path;
    return generateInitialAvatar(profile.display_name, 120);
}

function renderProfileTable() {
    const tbody = document.querySelector("#profileTableBody");
    if (!tbody) return;
    if (userProfiles.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#94a3b8;">No profiles yet — create one above!</td></tr>`;
        return;
    }
    const rows = userProfiles.map(p => {
        const imageUrl = getProfileImageUrl(p);
        const avatarHtml = `<img src="${imageUrl}" style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #6366f1;" alt="avatar" onerror="this.src='${generateInitialAvatar(p.display_name, 42)}'">`;
        return `
        <tr>
            <td style="text-align:center;">${avatarHtml}</td>
            <td>${escapeHtml(p.username)}</td>
            <td>${escapeHtml(p.display_name)}</td>
            <td>
                <button class="edit-profile-btn" data-username="${escapeHtml(p.username)}" style="padding:.3rem .8rem;font-size:.8rem;background:#e0e7ff;border:none;border-radius:8px;cursor:pointer;margin-right:5px;">
                    <i class="fas fa-pen"></i> Edit
                </button>
                <button class="delete-profile-btn" data-username="${escapeHtml(p.username)}" style="padding:.3rem .8rem;font-size:.8rem;background:#fee2e2;color:#dc2626;border:none;border-radius:8px;cursor:pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>`;
    }).join('');
    tbody.innerHTML = rows;
    
    document.querySelectorAll('.edit-profile-btn').forEach(btn => {
        btn.removeEventListener('click', handleEditProfile);
        btn.addEventListener('click', handleEditProfile);
    });
    document.querySelectorAll('.delete-profile-btn').forEach(btn => {
        btn.removeEventListener('click', handleDeleteProfile);
        btn.addEventListener('click', handleDeleteProfile);
    });
}

function handleEditProfile(e) {
    const username = e.currentTarget.getAttribute('data-username');
    const profile = userProfiles.find(p => p.username === username);
    if (profile) {
        document.getElementById('profile_username').value = profile.username;
        document.getElementById('display_name').value = profile.display_name;
        const imageUrl = getProfileImageUrl(profile);
        pendingUploadedImage = imageUrl;
        const uploadBoxInner = document.getElementById('uploadBoxInner');
        if (uploadBoxInner) {
            uploadBoxInner.innerHTML = `<img src="${imageUrl}" class="preview-img" alt="Current photo"><div class="upload-label" style="color:#6366f1; font-weight:600;">Current photo — click to change</div>`;
        }
        showMessage('profileMessage', `✏️ Editing "${username}" — make changes and click Save Profile.`, false);
    }
}

function handleDeleteProfile(e) {
    const username = e.currentTarget.getAttribute('data-username');
    const profile = userProfiles.find(p => p.username === username);
    if (profile && profile.isDefault) {
        showMessage('profileMessage', `❌ Cannot delete default profile "${username}".`, true);
        return;
    }
    if (confirm(`Delete profile for "${username}"? This cannot be undone.`)) {
        userProfiles = userProfiles.filter(p => p.username !== username);
        saveProfilesToLocalStorage();
        renderProfileTable();
        updateDatalists();
        const dashboardPreview = document.getElementById('dashboardPreview');
        if (dashboardPreview) dashboardPreview.innerHTML = '<div class="message error" style="text-align:center;"><i class="fas fa-user-slash"></i> Profile deleted</div>';
        showMessage('profileMessage', `🗑️ Deleted "${username}".`, false);
    }
}

function resetUploadBox() {
    const uploadBoxInner = document.getElementById('uploadBoxInner');
    if (uploadBoxInner) {
        uploadBoxInner.innerHTML = `<div class="upload-icon"><i class="fas fa-cloud-upload-alt"></i></div><div class="upload-label">Click to choose a photo<br><small>.png &middot; .jpeg &middot; .png &middot; .gif &middot; .webp &mdash; max 5 MB</small></div>`;
    }
    const photoFilename = document.getElementById('photoFilename');
    if (photoFilename) photoFilename.textContent = '';
    if (photoFileInput) photoFileInput.value = '';
}

function updateProfile(username, newDisplayName) {
    if (!username) return "❌ Username is required.";
    if (!newDisplayName) return "❌ Display name is required.";
    let profile = userProfiles.find(p => p.username === username);
    if (!profile) {
        const newId = Math.max(...userProfiles.map(p => p.id), 0) + 1;
        const finalImage = pendingUploadedImage || generateInitialAvatar(newDisplayName, 120);
        userProfiles.push({ id: newId, username: username, display_name: newDisplayName, image_base64: finalImage, image_path: null, isDefault: false });
        saveProfilesToLocalStorage();
        renderProfileTable();
        updateDatalists();
        pendingUploadedImage = null;
        resetUploadBox();
        return `✅ New profile created for "${username}"!`;
    }
    profile.display_name = newDisplayName;
    if (pendingUploadedImage && pendingUploadedImage.startsWith('data:image')) {
        profile.image_base64 = pendingUploadedImage;
        profile.image_path = null;
    }
    if (!profile.isDefault) saveProfilesToLocalStorage();
    renderProfileTable();
    updateDatalists();
    pendingUploadedImage = null;
    resetUploadBox();
    return `✅ Profile updated! Display name: ${profile.display_name}`;
}

function viewDashboard(username) {
    const previewDiv = document.getElementById('dashboardPreview');
    if (!username) {
        previewDiv.innerHTML = `<div class="message" style="text-align:center; background:#f8fafc;"><i class="fas fa-search" style="font-size:2rem; color:#94a3b8;"></i><p style="color:#64748b; margin-top:0.5rem;">Enter a username above to view dashboard.</p></div>`;
        return;
    }
    const profile = userProfiles.find(p => p.username === username);
    if (!profile) {
        previewDiv.innerHTML = `<div class="message error" style="text-align:center;"><i class="fas fa-user-slash" style="font-size:2rem;"></i><p><strong>"${escapeHtml(username)}"</strong> not found.</p><small>Create this profile using the form on the left.</small></div>`;
        return;
    }
    const imageUrl = getProfileImageUrl(profile);
    previewDiv.innerHTML = `<div class="dashboard-card"><img src="${imageUrl}" class="dash-avatar" alt="${escapeHtml(profile.display_name)}" onerror="this.onerror=null; this.src='${generateInitialAvatar(profile.display_name, 90)}'"><div class="dash-info"><h4>${escapeHtml(profile.display_name)}</h4><p>@${escapeHtml(profile.username)}</p><span class="dash-badge"><i class="fas fa-check-circle"></i> Active Profile</span></div></div>`;
}

function resetProfilesDefault() {
    if (confirm('Reset ALL profiles? This will delete any user-created profiles and restore defaults.')) {
        initializeProfiles();
        renderProfileTable();
        updateDatalists();
        pendingUploadedImage = null;
        resetUploadBox();
        showMessage('profileMessage', '🔄 Profiles reset to default.', false);
        const dashboardPreview = document.getElementById('dashboardPreview');
        if (dashboardPreview) dashboardPreview.innerHTML = '<div class="message" style="text-align:center;"><i class="fas fa-search"></i> Search for a profile above</div>';
    }
}

// ---------- Master render ----------
function renderAllExercises() {
    renderEnrollmentTable();
    renderAttendanceTable();
    renderAttendanceSummary();
    renderProfileTable();
    updateDatalists();
}

// ---------- Init ----------
resetEnrollmentData();
seedAttendance();
initializeProfiles();
renderAllExercises();

// ---------- Event Listeners ----------

// Exercise 1
const btnEnroll = document.getElementById("btnEnroll");
if (btnEnroll) {
    btnEnroll.onclick = () => {
        const name = document.getElementById("enr_student_name").value.trim();
        const code = document.getElementById("enr_course_code").value;
        const msg = enrollStudent(name, code);
        const msgDiv = document.getElementById("enrollmentMessage");
        if (msgDiv) msgDiv.innerHTML = `<div class="${msg.includes('⚠️') ? 'warning' : (msg.includes('✅') ? 'success' : 'error')}">${msg}</div>`;
        renderEnrollmentTable();
        updateDatalists();
    };
}

const btnShowCourses = document.getElementById("btnShowCourses");
if (btnShowCourses) {
    btnShowCourses.onclick = () => {
        const sname = document.getElementById("q_student_name").value.trim();
        const sid = getStudentIdByName(sname);
        const msgDiv = document.getElementById("enrollmentMessage");
        if (!sname) { msgDiv.innerHTML = `<div class="error">⚠️ Please enter a student name.</div>`; return; }
        if (!sid) { msgDiv.innerHTML = `<div class="error">❌ Student "${escapeHtml(sname)}" not found.</div>`; return; }
        const studentCourses = enrollments.filter(e => e.student_id === sid).map(e => courses.find(c => c.id === e.course_id)).filter(Boolean);
        if (studentCourses.length === 0) { msgDiv.innerHTML = `<div class="warning" style="text-align:center; padding:1rem;"><i class="fas fa-book-open" style="font-size:2rem; display:block; margin-bottom:0.5rem;"></i><strong>${escapeHtml(sname)}</strong> is not enrolled in any courses yet.</div>`; return; }
        let tableHtml = `<div style="background:white; border-radius:20px; padding:1rem; box-shadow:0 2px 8px rgba(0,0,0,0.05); margin-top:0.5rem;"><div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:2px solid #e2e8f0;"><div style="background:linear-gradient(135deg, #6366f1, #8b5cf6); width:50px; height:50px; border-radius:50%; display:flex; align-items:center; justify-content:center;"><i class="fas fa-user-graduate" style="color:white; font-size:1.5rem;"></i></div><div><h4 style="margin:0; color:#1e293b;">${escapeHtml(sname)}</h4><p style="margin:0; color:#64748b; font-size:0.85rem;">Enrolled Courses (${studentCourses.length})</p></div></div><table style="width:100%; border-collapse:collapse;"><thead><tr style="background:#f1f5f9;"><th style="padding:12px; text-align:left;">Course Code</th><th style="padding:12px; text-align:left;">Course Description</th><th style="padding:12px; text-align:center;">Status</th></tr></thead><tbody>`;
        studentCourses.forEach(course => { tableHtml += `<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:12px;"><strong>${escapeHtml(course.course_code)}</strong></td><td style="padding:12px; color:#475569;">${escapeHtml(course.description)}</td><td style="padding:12px; text-align:center;"><span style="background:#22c55e; color:white; padding:4px 12px; border-radius:20px; font-size:0.75rem;">ENROLLED</span></td></tr>`; });
        tableHtml += `</tbody></table></div>`;
        msgDiv.innerHTML = tableHtml;
    };
}

const btnShowStudents = document.getElementById("btnShowStudents");
if (btnShowStudents) {
    btnShowStudents.onclick = () => {
        const ccode = document.getElementById("q_course_code").value;
        const cid = getCourseIdByCode(ccode);
        const course = courses.find(c => c.course_code === ccode);
        const msgDiv = document.getElementById("enrollmentMessage");
        const enrolledStudents = enrollments.filter(e => e.course_id === cid).map(e => students.find(s => s.id === e.student_id)).filter(Boolean);
        if (enrolledStudents.length === 0) { msgDiv.innerHTML = `<div class="warning" style="text-align:center; padding:1rem;"><i class="fas fa-users-slash" style="font-size:2rem; display:block; margin-bottom:0.5rem;"></i><strong>${escapeHtml(ccode)}</strong> has no enrolled students yet.</div>`; return; }
        let tableHtml = `<div style="background:white; border-radius:20px; padding:1rem; box-shadow:0 2px 8px rgba(0,0,0,0.05); margin-top:0.5rem;"><div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:2px solid #e2e8f0;"><div style="background:linear-gradient(135deg, #6366f1, #8b5cf6); width:50px; height:50px; border-radius:50%; display:flex; align-items:center; justify-content:center;"><i class="fas fa-graduation-cap" style="color:white; font-size:1.5rem;"></i></div><div><h4 style="margin:0; color:#1e293b;">${escapeHtml(ccode)}</h4><p style="margin:0; color:#64748b; font-size:0.85rem;">${escapeHtml(course?.description || '')}</p><p style="margin:4px 0 0 0; color:#6366f1; font-size:0.8rem;"><i class="fas fa-users"></i> Total Enrolled: ${enrolledStudents.length}</p></div></div><table style="width:100%; border-collapse:collapse;"><thead><tr style="background:#f1f5f9;"><th style="padding:12px; text-align:left;">#</th><th style="padding:12px; text-align:left;">Student Name</th><th style="padding:12px; text-align:center;">Status</th></tr></thead><tbody>`;
        enrolledStudents.forEach((student, index) => { tableHtml += `<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:12px; color:#64748b;">${index + 1}</td><td style="padding:12px;"><strong>${escapeHtml(student.full_name)}</strong></td><td style="padding:12px; text-align:center;"><span style="background:#22c55e; color:white; padding:4px 12px; border-radius:20px; font-size:0.75rem;">ENROLLED</span></td></tr>`; });
        tableHtml += `</tbody></table></div>`;
        msgDiv.innerHTML = tableHtml;
    };
}

const btnResetEnrollData = document.getElementById("btnResetEnrollData");
if (btnResetEnrollData) {
    btnResetEnrollData.onclick = () => {
        resetEnrollmentData();
        renderEnrollmentTable();
        const msgDiv = document.getElementById("enrollmentMessage");
        if (msgDiv) msgDiv.innerHTML = "<div class='success'>Enrollment data reset with default entries.</div>";
    };
}

const btnRefreshEnroll = document.getElementById("btnRefreshEnroll");
if (btnRefreshEnroll) btnRefreshEnroll.onclick = () => { renderEnrollmentTable(); };

// Exercise 2 - UPDATED: Use the new dashboard functions
const btnMarkAttendance = document.getElementById("btnMarkAttendance");
if (btnMarkAttendance) {
    btnMarkAttendance.onclick = () => {
        const name = document.getElementById("att_student").value.trim();
        const date = document.getElementById("att_date").value;
        const status = document.getElementById("att_status").value;
        const msg = markAttendance(name, date, status);
        const div = document.getElementById("attMessage");
        if (div) div.innerHTML = `<div class="${msg.includes('⚠️') ? 'warning' : (msg.includes('📌') ? 'success' : 'error')}">${msg}</div>`;
        renderAttendanceTable();
        renderAttendanceSummary();
    };
}

// Filter by Student
const btnFilterByStudent = document.getElementById("btnFilterByStudent");
if (btnFilterByStudent) {
    btnFilterByStudent.onclick = () => {
        showAttendanceByStudent();
    };
}

const btnFilterByDate = document.getElementById("btnFilterByDate");
if (btnFilterByDate) {
    btnFilterByDate.onclick = () => {
        showAttendanceByMonth();
    };
}

const btnRefreshAttendance = document.getElementById("btnRefreshAttendance");
if (btnRefreshAttendance) {
    btnRefreshAttendance.onclick = () => {
        renderAttendanceTable();
        renderAttendanceSummary();
        const msgDiv = document.getElementById("attMessage");
        if (msgDiv) msgDiv.innerHTML = '';
    };
}

// Exercise 3
const btnUpdateProfile = document.getElementById("btnUpdateProfile");
if (btnUpdateProfile) {
    btnUpdateProfile.onclick = () => {
        const uname = document.getElementById("profile_username").value.trim().toLowerCase();
        const disp = document.getElementById("display_name").value.trim();
        const msg = updateProfile(uname, disp);
        const msgDiv = document.getElementById("profileMessage");
        if (msgDiv) msgDiv.innerHTML = `<div class="success">${msg}</div>`;
    };
}

const btnSearchProfile = document.getElementById("btnSearchProfile");
if (btnSearchProfile) {
    btnSearchProfile.onclick = () => {
        const uname = document.getElementById("search_username").value.trim().toLowerCase();
        viewDashboard(uname);
    };
}

const searchUsernameInput = document.getElementById("search_username");
if (searchUsernameInput) {
    searchUsernameInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const uname = searchUsernameInput.value.trim().toLowerCase();
            viewDashboard(uname);
        }
    });
}

const btnResetProfiles = document.getElementById("btnResetProfiles");
if (btnResetProfiles) {
    btnResetProfiles.onclick = () => {
        resetProfilesDefault();
    };
}

window.showTab = function(tabId) {
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active-pane'));
    const target = document.getElementById(tabId);
    if (target) target.classList.add('active-pane');
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    if (tabId === 'tab1') renderEnrollmentTable();
    if (tabId === 'tab2') { renderAttendanceTable(); renderAttendanceSummary(); }
    if (tabId === 'tab3') renderProfileTable();
};

window.renderAllExercises = renderAllExercises;