import React, { useState, useEffect, createContext, useContext, useRef } from 'react';

// --- Theme Management ---
const ThemeContext = createContext();
const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const root = window.document.documentElement;
        root.classList.remove(theme === 'light' ? 'dark' : 'light');
        root.classList.add(theme);
        document.body.className = 'bg-gray-100 dark:bg-gray-900 transition-colors duration-500 font-sans';
    }, [theme]);

    const showToast = (message, type = 'success') => { setToast({ show: true, message, type }); setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000); };
    
    return <ThemeContext.Provider value={{ theme, setTheme, showToast }}>
        {children}
        <Toast message={toast.message} show={toast.show} type={toast.type} />
    </ThemeContext.Provider>;
};

// --- Icons ---
const SchoolIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 22v-4a2 2 0 1 0-4 0v4" /><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2" /><path d="M18 5v17" /><path d="m12 14 -4-2" /><path d="M6 5v17" /><path d="M12 5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>;
const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
const FileTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>;
const VideoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;
const MessageSquareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>;
const ClipboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>;
const ZapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2z"/></svg>;
const UtensilsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3z"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

// --- Mock Data & Persistence ---
const INITIAL_CLASSES = [ { id: 'C01', name: 'Class 5A', grade: 5 }, { id: 'C02', name: 'Class 6B', grade: 6 }, { id: 'C03', name: 'Class 7A', grade: 7 }];
const MOCK_STUDENTS = {
    'C01': [ { id: 'S0101', name: 'Aarav Patel', gender: 'Male', parentName: 'Ramesh Patel', parentContact: '9876543210', profilePicUrl: 'https://placehold.co/128x128/E2F3E8/3498db?text=AP', classId: 'C01' }, { id: 'S0102', name: 'Diya Singh', gender: 'Female', parentName: 'Sunita Singh', parentContact: '9876543211', profilePicUrl: 'https://placehold.co/128x128/E8F0FE/3498db?text=DS', classId: 'C01' } ],
    'C02': [ { id: 'S0201', name: 'Rohan Joshi', gender: 'Male', parentName: 'Kiran Joshi', parentContact: '9876543216', profilePicUrl: 'https://placehold.co/128x128/FEEEEE/3498db?text=RJ', classId: 'C02' }, { id: 'S0202', name: 'Saanvi Mehta', gender: 'Female', parentName: 'Heena Mehta', parentContact: '9876543217', profilePicUrl: 'https://placehold.co/128x128/E2F3E8/3498db?text=SM', classId: 'C02' } ],
    'C03': [ { id: 'S0301', name: 'Advik Nair', gender: 'Male', parentName: 'Latha Nair', parentContact: '9876543220', profilePicUrl: 'https://placehold.co/128x128/E8F0FE/3498db?text=AN', classId: 'C03' }, { id: 'S0302', name: 'Priya Sharma', gender: 'Female', parentName: 'Rajesh Sharma', parentContact: '9876543221', profilePicUrl: 'https://placehold.co/128x128/FEEEEE/3498db?text=PS', classId: 'C03' } ]
};

// Saves all application data to localStorage.
const saveData = (data) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('smartAttendanceApp', JSON.stringify(data));
    }
};

// --- Helper Functions ---
const getTodayDateFormatted = () => new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
const getISODate = (date) => date.toISOString().slice(0, 10);

// --- UI Components ---
const Toast = ({ message, show, type = 'success' }) => { const bgColor=type==='success'?'bg-green-500':'bg-red-500';return(<div className={`fixed bottom-5 right-5 ${bgColor} text-white px-6 py-3 rounded-lg shadow-2xl transform transition-all duration-300 ease-out z-50 ${show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>{message}</div>);};
const Modal = ({ children, onClose, size = 'md' }) => { const maxWidth = size === 'lg' ? 'max-w-2xl' : 'max-w-md'; return (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}><div className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl w-full ${maxWidth} p-6`} onClick={e => e.stopPropagation()}>{children}</div></div>); };
const ConfirmModal = ({ onConfirm, onCancel, title, message }) => ( <Modal onClose={onCancel}><div className="text-center"><div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/50 mb-4"><AlertTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400" /></div><h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-gray-100">{title}</h3><div className="mt-2 px-7 py-3"><p className="text-sm text-gray-500 dark:text-gray-400">{message}</p></div><div className="flex justify-center gap-4 mt-4"><button type="button" onClick={onCancel} className="px-6 py-2 bg-gray-200 dark:bg-gray-600 rounded-lg font-semibold">Cancel</button><button type="button" onClick={onConfirm} className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700">Delete</button></div></div></Modal> );

// --- Main App ---
function App() {
    const [page, setPage] = useState('login');
    const [pageKey, setPageKey] = useState(Date.now());
    const [isLoading, setIsLoading] = useState(true);
    const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);
    const [teacher] = useState({ name: 'Admin', profilePicUrl: 'https://placehold.co/128x128/E8F0FE/3498db?text=A' });
    const [student, setStudent] = useState(null);
    const [classes, setClasses] = useState(INITIAL_CLASSES);
    const [attendanceHistory, setAttendanceHistory] = useState({});
    const [schoolEvents, setSchoolEvents] = useState([
        { id: 1, title: 'Parent-Teacher Meeting', date: getISODate(new Date()) },
        { id: 2, title: 'Annual Sports Day', date: getISODate(new Date(new Date().setDate(new Date().getDate() + 5))) }
    ]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [studentToDelete, setStudentToDelete] = useState(null);
    const [liveFeed, setLiveFeed] = useState([]);
    const { theme, setTheme, showToast } = useTheme();
    const todayStr = getISODate(new Date());
    const studentsToday = attendanceHistory[todayStr] || {};

    // Effect to load all app data on mount
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const storedAppJSON = localStorage.getItem('smartAttendanceApp');
        let appData = storedAppJSON ? JSON.parse(storedAppJSON) : { history: {}, classes: INITIAL_CLASSES, events: schoolEvents };
        
        setClasses(appData.classes);
        setSchoolEvents(appData.events || schoolEvents);
        
        const today = getISODate(new Date());
        if (!appData.history[today]) {
            const lastDate = Object.keys(appData.history).sort().pop();
            const studentListSource = lastDate ? appData.history[lastDate] : MOCK_STUDENTS;
            
            appData.history[today] = {};
            appData.classes.forEach(cls => {
                appData.history[today][cls.id] = (studentListSource[cls.id] || []).map(s => ({ ...s, present: false, smsSent: false, mealServed: false }));
            });
        }
        setAttendanceHistory(appData.history);
        setTimeout(() => setIsLoading(false), 500);
    }, []);

    const addToLiveFeed = (message) => {
        setLiveFeed(prevFeed => [{ message, time: new Date() }, ...prevFeed].slice(0, 10));
    };

    const getGreeting = () => { const h = new Date().getHours(); return h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening"; };
    const changePage = (newPage) => { if(page === newPage) return; setSelectedStudent(null); setPage('fading-out'); setTimeout(() => { setPage(newPage); setPageKey(Date.now()); }, 300); };
    
    // Admin login handler
    const handleAdminLogin = () => { setIsLoading(true); setTimeout(() => { setIsLoading(false); changePage('dashboard'); addToLiveFeed("Admin logged in successfully.") }, 500); };
    
    // Student login handler
    const handleStudentLogin = (studentId) => { 
        setIsLoading(true);
        // In a real app, you would fetch student data from a database here
        const foundStudent = Object.values(MOCK_STUDENTS).flat().find(s => s.id === studentId);
        
        if (foundStudent) {
            setStudent(foundStudent);
            setIsStudentLoggedIn(true);
            changePage('studentDashboard');
            addToLiveFeed(`${foundStudent.name} logged in successfully.`);
        } else {
            showToast("Student not found.", "error");
        }
        setIsLoading(false);
    };

    const handleLogout = () => { changePage('login'); setIsStudentLoggedIn(false); setStudent(null); };
    const handleSelectClass = (cls) => { setSelectedClass(cls); changePage('attendance'); };
    const handleViewStudent = (student, cls) => { setSelectedStudent(student); setSelectedClass(cls); changePage('studentProfile'); };
    
    // --- Data Handlers ---
    const updateAppData = (data) => {
        const fullData = {
            history: data.history !== undefined ? data.history : attendanceHistory,
            classes: data.classes !== undefined ? data.classes : classes,
            events: data.events !== undefined ? data.events : schoolEvents,
        };
        saveData(fullData);
        if (data.history !== undefined) setAttendanceHistory(data.history);
        if (data.classes !== undefined) setClasses(data.classes);
        if (data.events !== undefined) setSchoolEvents(data.events);
    };

    const handleAddStudent = (studentData) => {
        const initials = studentData.name.split(' ').map(n=>n[0]).join('');
        const newStudent = { ...studentData, id: `S${selectedClass.id.slice(1)}_${Date.now()}`, profilePicUrl: `https://placehold.co/128x128/E2F3E8/3498db?text=${initials}` };
        const newStudentsToday = { ...studentsToday, [selectedClass.id]: [...(studentsToday[selectedClass.id] || []), { ...newStudent, present: false, smsSent: false, mealServed: false }] };
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
        showToast("Student added successfully!");
        addToLiveFeed(`New student ${studentData.name} added to ${selectedClass.name}.`);
    };
    
    const handleUpdateStudent = (studentId, updatedData, classId) => {
        const targetClassId = classId || selectedClass?.id;
        if (!targetClassId) return; // Prevent crash if both are null
        const newStudentsToday = { ...studentsToday, [targetClassId]: studentsToday[targetClassId].map(s => s.id === studentId ? { ...s, ...updatedData } : s) };
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
        showToast("Student updated!");
    };
    
    const handleDeleteStudent = (studentId, classId) => { setStudentToDelete({ studentId, classId }); };
    const confirmDeleteStudent = () => {
        if (!studentToDelete) return;
        const { studentId, classId } = studentToDelete;
        const studentName = studentsToday[classId].find(s => s.id === studentId)?.name || 'a student';
        const newStudentsToday = { ...studentsToday, [classId]: studentsToday[classId].filter(s => s.id !== studentId) };
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
        showToast("Student deleted.");
        setStudentToDelete(null);
        addToLiveFeed(`${studentName} was removed from the records.`);
    };

    const toggleAttendance = (studentId, classId) => {
        const newStudentsToday = { ...studentsToday, [classId]: studentsToday[classId].map(s => s.id === studentId ? { ...s, present: !s.present, smsSent: false } : s) };
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
    };

    const handleMealConfirmation = (studentId, classId) => {
        const newStudentsToday = { ...studentsToday, [classId]: studentsToday[classId].map(s => s.id === studentId ? { ...s, mealServed: !s.mealServed } : s) };
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
    };
    
    const handleSmsSent = () => {
        const newStudentsToday = { ...studentsToday };
        newStudentsToday[selectedClass.id] = newStudentsToday[selectedClass.id].map(s => !s.present ? { ...s, smsSent: true } : s);
        const newHistory = { ...attendanceHistory, [todayStr]: newStudentsToday };
        updateAppData({ history: newHistory });
        showToast("Absentee notifications sent!");
        addToLiveFeed(`Absentee notifications sent for ${selectedClass.name}.`);
    };

    const handleClassManagement = (newClasses) => {
        updateAppData({ classes: newClasses });
        showToast("Class list updated!");
    };
    
    const [editingStudent, setEditingStudent] = useState(null);
    const handleEditClick = (student) => { setEditingStudent(student); };
    const handleUpdateAndCloseModal = (studentId, updatedData) => { handleUpdateStudent(studentId, updatedData, selectedClass.id); setEditingStudent(null); };
    
    const handleAddEvent = (event) => {
        const newEvents = [...schoolEvents, { ...event, id: Date.now() }];
        updateAppData({ events: newEvents });
        showToast("Event added to calendar!");
        addToLiveFeed(`New event added: ${event.title}`);
    };

    const renderPage = () => {
        const pageProps = { onNavigate: changePage, showToast, addToLiveFeed };
        if (isStudentLoggedIn && student) {
             const studentClass = classes.find(cls => cls.id === student.classId);
             const todayAttendance = studentsToday[student.classId]?.find(s => s.id === student.id);
             return <StudentDashboardPage {...pageProps} student={student} studentClass={studentClass} todayAttendance={todayAttendance} attendanceHistory={attendanceHistory} schoolEvents={schoolEvents} onLogout={handleLogout} liveFeed={liveFeed} handleUpdateStudent={handleUpdateStudent} theme={theme} setTheme={setTheme} />;
        }
        
        switch (page) {
            case 'dashboard': return <DashboardPage {...pageProps} greeting={getGreeting()} teacher={teacher} classes={classes} onSelectClass={handleSelectClass} studentsToday={studentsToday} attendanceHistory={attendanceHistory} liveFeed={liveFeed} schoolEvents={schoolEvents} />;
            case 'attendance': return <AttendancePage {...pageProps} selectedClass={selectedClass} students={studentsToday[selectedClass?.id] || []} onBack={() => changePage('dashboard')} onAddStudent={handleAddStudent} onEditStudent={handleEditClick} onDeleteStudent={(studentId) => handleDeleteStudent(studentId, selectedClass.id)} toggleAttendance={(studentId) => toggleAttendance(studentId, selectedClass.id)} onViewStudent={(student) => handleViewStudent(student, selectedClass)} />;
            case 'studentProfile': return <StudentProfilePage {...pageProps} student={selectedStudent} classInfo={selectedClass} onBack={() => changePage('attendance')} attendanceHistory={attendanceHistory} />;
            case 'midDayMeal': return <MidDayMealPage {...pageProps} studentsToday={studentsToday} classes={classes} onConfirmMeal={handleMealConfirmation} />;
            case 'reports': return <ReportsPage {...pageProps} attendanceHistory={attendanceHistory} classes={classes} />;
            case 'calendar': return <CalendarPage {...pageProps} events={schoolEvents} onAddEvent={handleAddEvent} />;
            case 'broadcast': return <BroadcastPage {...pageProps} />;
            case 'manageClasses': return <ClassManagementPage {...pageProps} classes={classes} onUpdateClasses={handleClassManagement} />;
            default: return <LoginPage onAdminLogin={handleAdminLogin} onStudentLogin={handleStudentLogin} isLoading={isLoading} showToast={showToast} />;
        }
    };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            {page === 'login' || isStudentLoggedIn ? renderPage() : (
                <div className="flex flex-col md:flex-row">
                    <Sidebar currentPage={page} onNavigate={changePage} onLogout={handleLogout} teacher={teacher} />
                    <div className="flex-1">
                         <Header theme={theme} setTheme={setTheme} />
                         <main key={pageKey} className={`p-4 md:p-8 transition-opacity duration-300 ${page === 'fading-out' ? 'opacity-0' : 'opacity-100'}`}>{renderPage()}</main>
                    </div>
                </div>
            )}
            {editingStudent && <EditStudentModal student={editingStudent} onUpdate={handleUpdateAndCloseModal} onClose={() => setEditingStudent(null)} />}
            {studentToDelete && <ConfirmModal title="Delete Student" message="Are you sure you want to delete this student? This action cannot be undone." onConfirm={confirmDeleteStudent} onCancel={() => setStudentToDelete(null)} />}
        </div>
    );
}

// --- Pages & Components ---
const LoginPage = ({ onAdminLogin, onStudentLogin, isLoading, showToast }) => {
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPassword, setAdminPassword] = useState('');
    const [studentId, setStudentId] = useState('');
    const [studentPassword, setStudentPassword] = useState('');

    const handleAdminSubmit = (e) => { e.preventDefault(); onAdminLogin(); };
    const handleStudentSubmit = (e) => {
        e.preventDefault();
        // A simple, hardcoded check for demonstration.
        if (studentId === 'S0101' && studentPassword === 'student123') {
            onStudentLogin('S0101');
        } else {
            showToast('Invalid student ID or password.', 'error');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop')"}}>
            <div className="absolute inset-0 bg-black/60"></div>
            <div className="w-full max-w-md p-8 space-y-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl z-10">
                <div className="text-center">
                    <div className="inline-block p-3 bg-blue-600/20 rounded-full mb-4"><SchoolIcon className="text-blue-600 h-8 w-8"/></div>
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Smart Attendance</h1>
                    <p className="text-gray-500 dark:text-gray-400">Rural School Administration Portal</p>
                </div>
                <form onSubmit={handleAdminSubmit} className="space-y-4">
                    <input type="email" placeholder="Admin Email (e.g., admin@school.com)" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} className="w-full p-3 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none" required />
                    <input type="password" placeholder="Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} className="w-full p-3 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none" required />
                    <button type="submit" disabled={isLoading} className="w-full py-3 text-white bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl disabled:bg-blue-300">
                        {isLoading ? 'Signing In...' : 'Sign In as Admin'}
                    </button>
                </form>
                <div className="flex items-center my-4">
                    <hr className="flex-grow border-gray-400" />
                    <span className="px-2 text-gray-500 text-sm">or</span>
                    <hr className="flex-grow border-gray-400" />
                </div>
                <form onSubmit={handleStudentSubmit} className="space-y-4">
                    <input type="text" placeholder="Student ID (e.g., S0101)" value={studentId} onChange={e => setStudentId(e.target.value)} className="w-full p-3 bg-transparent border-b-2 border-gray-400 focus:border-green-500 outline-none" required />
                    <input type="password" placeholder="Password (e.g., student123)" value={studentPassword} onChange={e => setStudentPassword(e.target.value)} className="w-full p-3 bg-transparent border-b-2 border-gray-400 focus:border-green-500 outline-none" required />
                    <button type="submit" disabled={isLoading} className="w-full py-3 text-white bg-green-600 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl disabled:bg-green-300">
                        {isLoading ? 'Signing In...' : 'Sign In as Student'}
                    </button>
                </form>
                <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-4">Aligned with ASER 2024 recommendations.</p>
            </div>
        </div>
    );
};
const Header = ({ theme, setTheme }) => ( <header className="sticky top-0 z-30 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700/50 flex justify-end items-center"><button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">{theme === 'light' ? <MoonIcon/> : <SunIcon/>}</button></header> );
const Sidebar = ({ currentPage, onNavigate, onLogout, teacher }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <UsersIcon/> },
        { id: 'midDayMeal', label: 'Mid-Day Meal', icon: <UtensilsIcon/> },
        { id: 'reports', label: 'Reports', icon: <FileTextIcon/> },
        { id: 'calendar', label: 'Calendar', icon: <CalendarIcon/> },
        { id: 'broadcast', label: 'Broadcast', icon: <SendIcon/> },
        { id: 'manageClasses', label: 'Manage Classes', icon: <ClipboardIcon/> },
    ];
    return (
        <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen sticky top-0">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2"><SchoolIcon className="text-blue-500"/><span className="font-bold text-xl">Smart Attendance</span></div>
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map(item => (
                    <button key={item.id} onClick={() => onNavigate(item.id)} className={`w-full flex items-center gap-3 p-3 rounded-lg text-left font-semibold transition-colors ${currentPage === item.id ? 'bg-blue-500 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>{item.icon} {item.label}</button>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                    <img src={teacher.profilePicUrl} alt={teacher.name} className="w-10 h-10 rounded-full" />
                    <div><p className="font-semibold">{teacher.name}</p><p className="text-xs text-gray-500">Administrator</p></div>
                </div>
                <button onClick={onLogout} className="w-full flex items-center gap-3 p-3 rounded-lg text-left font-semibold transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"><LogoutIcon/> Logout</button>
            </div>
        </div>
    );
};
const AnimatedStatCard = ({ value, label }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                let start = 0;
                const end = value;
                if (start === end) {
                    setDisplayValue(end);
                    return;
                };
                const duration = 1500;
                const increment = end / (duration / 10);
                
                const timer = setInterval(() => {
                    start += increment;
                    if (start >= end) {
                        setDisplayValue(end);
                        clearInterval(timer);
                    } else {
                        setDisplayValue(Math.ceil(start));
                    }
                }, 10);
            }
        }, { threshold: 0.5 });
        
        if (ref.current) observer.observe(ref.current);
        return () => {
            if(ref.current) observer.unobserve(ref.current);
        };
    }, [value]);

    return (
        <div ref={ref} className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg text-center">
            <p className="text-4xl font-bold text-blue-500">{displayValue}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        </div>
    );
};
const ActivityFeed = ({ feed }) => (<div className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg h-full"><h3 className="font-bold mb-4 text-gray-700 dark:text-gray-300">Live School Activity</h3><div className="space-y-3 h-80 overflow-y-auto pr-2">{feed.length > 0 ? feed.map((item, index) => (<div key={index} className="flex items-start gap-3 text-sm"><div className="p-1.5 bg-blue-100 dark:bg-blue-900/50 rounded-full mt-1"><ZapIcon className="h-4 w-4 text-blue-500"/></div><div><p className="text-gray-800 dark:text-gray-200">{item.message}</p><p className="text-xs text-gray-400">{item.time.toLocaleTimeString('en-IN')}</p></div></div>)) : <p className="text-center text-gray-500 pt-16">No recent activity.</p>}</div></div>);
const ClassAttendanceCard = ({ cls, students, onSelectClass }) => {
    const classStudents = students[cls.id] || [];
    const presentInClass = classStudents.filter(s => s.present).length;
    const totalInClass = classStudents.length;
    const progress = totalInClass > 0 ? (presentInClass / totalInClass) * 100 : 0;
    const isCompleted = progress === 100;

    return (
        <div className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400">{cls.name}</h3>
                    <p className="text-sm font-semibold">{presentInClass} / {totalInClass}</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Grade {cls.grade}</p>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                     <div className={`${isCompleted ? 'bg-green-500' : 'bg-blue-500'} h-2 rounded-full`} style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
                </div>
            </div>
            <button 
                onClick={() => onSelectClass(cls)} 
                className={`w-full mt-4 py-2 text-sm font-semibold rounded-lg transition-colors ${isCompleted ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                {isCompleted ? 'View Attendance' : 'Mark Attendance'}
            </button>
        </div>
    );
};


const DashboardPage = ({ greeting, teacher, classes, onSelectClass, studentsToday, onNavigate, liveFeed, schoolEvents }) => { 
    const allStudents=Object.values(studentsToday).flat();
    const presentCount=allStudents.filter(s=>s.present).length;
    const totalCount=allStudents.length;
    const mealsServed = allStudents.filter(s => s.mealServed).length;
    
    const [time, setTime] = useState(new Date());
    useEffect(() => { const timer = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(timer); }, []);
    
    return( 
    <div className="space-y-8">
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <h1 className="text-3xl font-bold">{greeting}, {teacher.name}!</h1>
                <div className="text-left sm:text-right mt-2 sm:mt-0">
                    <p className="font-bold text-xl">{time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit'})}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{time.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-2">This portal is designed to solve the challenges of manual attendance in rural schools by saving valuable instructional time and improving reporting accuracy for schemes like Mid-Day Meals.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedStatCard value={totalCount} label="Total Students" />
            <AnimatedStatCard value={presentCount} label="Students Present" />
            <AnimatedStatCard value={classes.length} label="Total Classes" />
            <AnimatedStatCard value={2} label="Teachers on Leave" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Today's Attendance Status</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {classes.map(cls => (
                            <ClassAttendanceCard key={cls.id} cls={cls} students={studentsToday} onSelectClass={onSelectClass} />
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg">
                        <h3 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Mid-Day Meal Status</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Total meals to be served today based on attendance.</p>
                        <div className="text-center my-4">
                            <p className="text-4xl font-bold text-green-500">{mealsServed} / {presentCount}</p>
                            <p className="text-sm font-semibold">Meals Confirmed</p>
                        </div>
                        <button onClick={() => onNavigate('midDayMeal')} className="w-full py-2 bg-green-600 text-white font-semibold rounded-lg">Confirm Meals</button>
                    </div>
                     <div className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg">
                         <h3 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Thought of the Day</h3>
                         <p className="text-center text-sm italic text-gray-600 dark:text-gray-400 mt-4">"The best way to predict the future is to create it."</p>
                         <p className="text-right text-xs mt-2">- Abraham Lincoln</p>
                    </div>
                </div>
                <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20">
                     <h2 className="text-xl font-bold mb-4">Upcoming School Events</h2>
                     <div className="space-y-4">
                        {schoolEvents.filter(e => new Date(e.date) >= new Date()).slice(0, 5).map(event => (
                            <div key={event.id} className="flex items-center gap-4 p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                                <CalendarIcon className="h-6 w-6 text-blue-500"/>
                                <div>
                                    <p className="font-semibold">{event.title}</p>
                                    <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            </div>
             <ActivityFeed feed={liveFeed} />
        </div>
    </div>
    );
};
const FaceRecognitionModal = ({ students, onClose, onScanComplete }) => {
    const [scanStatus, setScanStatus] = useState('Initializing...');
    const [recognizedStudents, setRecognizedStudents] = useState([]);
    const [isScanning, setIsScanning] = useState(false);
    const currentStudentRef = useRef(null);

    useEffect(() => {
        let scanInterval;
        if (isScanning) {
            const unScanned = students.filter(s => !recognizedStudents.find(rs => rs.id === s.id));
            if (unScanned.length > 0) {
                scanInterval = setInterval(() => {
                    const studentToRecognize = unScanned[Math.floor(Math.random() * unScanned.length)];
                    currentStudentRef.current = studentToRecognize;
                    setScanStatus(`Recognized: ${studentToRecognize.name}`);
                    setRecognizedStudents(prev => [...prev, studentToRecognize]);
                }, 1500);
            } else {
                setScanStatus('All students scanned.');
                setIsScanning(false);
            }
        } else {
            setScanStatus('Ready to scan.');
        }
        return () => clearInterval(scanInterval);
    }, [isScanning, students, recognizedStudents]);
    
    const handleStart = () => { setRecognizedStudents([]); setIsScanning(true); };
    const handleStop = () => { setIsScanning(false); onScanComplete(recognizedStudents.map(s => s.id)); onClose(); };

    return (
        <Modal onClose={onClose} size="lg">
            <h2 className="text-2xl font-bold mb-4">Live Face Recognition Scan</h2>
            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
                <div className="text-white/50 text-center">
                    <VideoIcon className="mx-auto h-16 w-16"/>
                    <p>Camera Simulation</p>
                </div>
                {isScanning && currentStudentRef.current && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500" key={currentStudentRef.current.id}>
                        <img src={currentStudentRef.current.profilePicUrl} alt="Student" className="w-32 h-32 rounded-full border-4 border-green-400 shadow-lg"/>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-green-400 rounded-md animate-pulse"></div>
                    </div>
                )}
            </div>
            <div className="text-center mt-4">
                <p className="font-semibold text-lg">{scanStatus}</p>
                <p className="text-sm text-gray-500">{recognizedStudents.length} / {students.length} students detected.</p>
            </div>
             <div className="flex justify-center gap-4 pt-4">
                {!isScanning ? (
                    <button onClick={handleStart} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Start Scan</button>
                ) : (
                    <button onClick={() => setIsScanning(false)} className="px-6 py-2 bg-yellow-500 text-white rounded-lg">Pause Scan</button>
                )}
                <button onClick={handleStop} className="px-6 py-2 bg-green-600 text-white rounded-lg">Apply & Close</button>
             </div>
        </Modal>
    );
};
const StudentCard = ({ student, onToggle, onView, onEdit, onDelete }) => (
    <div className="[perspective:1000px]">
        <div className={`relative w-full h-28 rounded-lg shadow-md transition-transform duration-500 [transform-style:preserve-3d] ${student.present ? '[transform:rotateY(180deg)]' : ''}`}>
            {/* Front of card (Absent) */}
            <div className="absolute w-full h-full p-3 bg-white dark:bg-gray-800 rounded-lg flex items-center gap-3 [backface-visibility:hidden]">
                <img src={student.profilePicUrl} alt={student.name} className="w-16 h-16 rounded-full" />
                <div className="flex-1">
                    <p className="font-bold cursor-pointer hover:underline" onClick={() => onView(student)}>{student.name}</p>
                    <p className="text-xs text-gray-500">Status: <span className="font-semibold text-red-500">Absent</span></p>
                    <div className="flex gap-2 mt-2">
                        <button onClick={() => onToggle(student.id)} className="px-2 py-1 text-xs bg-green-500 text-white rounded">Mark Present</button>
                    </div>
                </div>
            </div>
            {/* Back of card (Present) */}
            <div className="absolute w-full h-full p-3 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center gap-3 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                 <img src={student.profilePicUrl} alt={student.name} className="w-16 h-16 rounded-full" />
                <div className="flex-1">
                    <p className="font-bold text-green-800 dark:text-green-200 cursor-pointer hover:underline" onClick={() => onView(student)}>{student.name}</p>
                    <p className="text-xs text-green-700 dark:text-green-300">Status: <span className="font-semibold">Present</span></p>
                    <div className="flex gap-2 mt-2">
                         <button onClick={() => onToggle(student.id)} className="px-2 py-1 text-xs bg-yellow-500 text-white rounded">Mark Absent</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
const AttendancePage = ({ selectedClass, students, onBack, onAddStudent, onEditStudent, onDeleteStudent, toggleAttendance, onBulkAttendance, showToast, onSmsSent, onViewStudent, addToLiveFeed }) => {
    const [filter, setFilter] = useState('all');
    const [showScanModal, setShowScanModal] = useState(false);
    const presentCount = students.filter(s => s.present).length;
    const totalCount = students.length;
    const progress = totalCount > 0 ? (presentCount / totalCount) * 100 : 0;

    const filteredStudents = students.filter(s => {
        if (filter === 'present') return s.present;
        if (filter === 'absent') return !s.present;
        return true;
    });

    const handleScanComplete = (scannedIds) => { const studentIds = new Set(scannedIds); let markedPresentCount = 0; students.forEach(s => { const shouldBePresent = studentIds.has(s.id); if (s.present !== shouldBePresent) { toggleAttendance(s.id); if(shouldBePresent) markedPresentCount++; } }); showToast(`${scannedIds.length} students recognized. Attendance updated.`); addToLiveFeed(`${markedPresentCount} students marked present in ${selectedClass.name} via Face Recognition.`); };

    return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-3xl font-bold">Attendance: {selectedClass.name}</h1>
            <button onClick={() => setShowScanModal(true)} className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-md w-full sm:w-auto"><VideoIcon /> Start Face Recognition Scan</button>
        </div>
        
        <div>
            <p className="text-sm text-gray-600 dark:text-gray-400"> {presentCount} of {totalCount} students present ({progress.toFixed(0)}%)</p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-2">
                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
            </div>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div className="flex flex-wrap gap-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-lg w-full sm:w-auto">
                <button onClick={() => setFilter('all')} className={`flex-1 sm:flex-none px-3 py-1 text-sm font-semibold rounded-md ${filter === 'all' ? 'bg-white dark:bg-gray-800 shadow' : ''}`}>All</button>
                <button onClick={() => setFilter('present')} className={`flex-1 sm:flex-none px-3 py-1 text-sm font-semibold rounded-md ${filter === 'present' ? 'bg-white dark:bg-gray-800 shadow' : ''}`}>Present</button>
                <button onClick={() => setFilter('absent')} className={`flex-1 sm:flex-none px-3 py-1 text-sm font-semibold rounded-md ${filter === 'absent' ? 'bg-white dark:bg-gray-800 shadow' : ''}`}>Absent</button>
            </div>
             <button onClick={() => onAddStudent({name: 'New Student', parentName: '', parentContact: '', gender: 'Male'})} className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors mt-4 sm:mt-0 w-full sm:w-auto"><AddIcon /> Add Student</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map(s => <StudentCard key={s.id} student={s} onToggle={toggleAttendance} onView={onViewStudent} />)}
        </div>
        {showScanModal && <FaceRecognitionModal students={students} onClose={() => setShowScanModal(false)} onScanComplete={handleScanComplete} />}
    </div>
    );
};
const StudentProfilePage = ({ student, classInfo, onBack, attendanceHistory }) => { if (!student) return <div>Loading...</div>; return (<div className="space-y-6"><button onClick={onBack} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 font-semibold rounded-lg">&larr; Back to {classInfo.name}</button><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20 flex flex-col md:flex-row items-center gap-6 text-center md:text-left"><img src={student.profilePicUrl} alt={student.name} className="w-32 h-32 rounded-full border-4 border-blue-500"/><div className="text-center md:text-left"><h1 className="text-3xl font-bold">{student.name}</h1><p className="text-gray-500 dark:text-gray-400">Class: {classInfo.name} | Grade: {classInfo.grade}</p><p className="text-gray-500 dark:text-gray-400">Parent: {student.parentName} ({student.parentContact})</p></div></div><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20"><h2 className="text-xl font-bold mb-4">Last 30 Days Record</h2><div className="grid grid-cols-7 gap-1">{[...Array(30)].map((_, i) => { const date = new Date(); date.setDate(date.getDate() - i); const dateStr = getISODate(date); const record = attendanceHistory[dateStr]?.[classInfo.id]?.find(s => s.id === student.id); const status = record ? (record.present ? 'P' : 'A') : '-'; let bgColor = 'bg-gray-200 dark:bg-gray-700'; if (status === 'P') bgColor = 'bg-green-500 text-white'; if (status === 'A') bgColor = 'bg-red-500 text-white'; const mealServed = record?.mealServed; return (<div key={i} className={`h-10 w-10 flex items-center justify-center rounded relative ${bgColor}`} title={date.toLocaleDateString('en-IN')}>{status}{status === 'P' && mealServed && <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>}</div>);}).reverse()}</div></div></div>); };
const MidDayMealPage = ({ studentsToday, classes, onConfirmMeal, addToLiveFeed, showToast }) => {
    const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id);

    const presentStudents = studentsToday[selectedClassId]?.filter(s => s.present) || [];
    const mealsServed = presentStudents.filter(s => s.mealServed).length;

    const handleConfirmAll = () => {
        presentStudents.forEach(student => {
            if (!student.mealServed) {
                onConfirmMeal(student.id, selectedClassId);
            }
        });
        showToast("All meals confirmed for this class!");
        addToLiveFeed(`Mid-day meals confirmed for ${classes.find(c=>c.id === selectedClassId).name}.`);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Mid-Day Meal Confirmation</h1>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg">
                <div className="w-full sm:w-auto">
                    <label htmlFor="class-select" className="text-sm font-medium">Select Class:</label>
                    <select id="class-select" value={selectedClassId} onChange={e => setSelectedClassId(e.target.value)} className="w-full sm:w-auto mt-1 sm:mt-0 sm:ml-2 p-2 rounded-lg bg-gray-200 dark:bg-gray-700">
                        {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
                <div className="text-left sm:text-right mt-4 sm:mt-0">
                    <p className="text-2xl font-bold">{mealsServed} / {presentStudents.length}</p>
                    <p className="text-sm text-gray-500">Meals Served</p>
                </div>
            </div>

            <div className="bg-white/80 dark:bg-gray-800/80 p-4 rounded-2xl shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                     <h2 className="text-xl font-bold">Present Students</h2>
                     <button onClick={handleConfirmAll} className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg mt-4 sm:mt-0 w-full sm:w-auto">Confirm All</button>
                </div>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                    {presentStudents.map(student => (
                        <div key={student.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-100 dark:bg-gray-700/50">
                            <p>{student.name}</p>
                            <input type="checkbox" checked={student.mealServed} onChange={() => onConfirmMeal(student.id, selectedClassId)} className="w-5 h-5 accent-green-500" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
const ReportsPage = ({ attendanceHistory, classes }) => { const today=getISODate(new Date());const [selectedDate,setSelectedDate]=useState(today);const reportData=attendanceHistory[selectedDate]||{};const allStudents=Object.values(reportData).flat();const presentCount=allStudents.filter(s=>s.present).length;return( <div className="space-y-6"><h1 className="text-3xl font-bold">Attendance Report</h1><div className="mb-6 max-w-sm"><label htmlFor="report-date"className="block text-sm font-medium text-gray-700 dark:text-gray-300">Select Date</label><input type="date"id="report-date"value={selectedDate}onChange={e=>setSelectedDate(e.target.value)}max={today}className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white/50 dark:bg-gray-700/50"/></div><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20"><h2 className="text-2xl font-bold mb-4">Report for: {new Date(selectedDate).toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'})}</h2>{allStudents.length > 0?( <> <p className="mb-4 font-semibold">Total Present: {presentCount} / {allStudents.length}</p><div className="space-y-4">{classes.map(cls=>( <div key={cls.id}><h3 className="font-bold text-lg text-blue-600 dark:text-blue-400 border-b-2 border-blue-200 dark:border-blue-800 pb-1 mb-2">{cls.name}</h3>{ (reportData[cls.id] || []).length > 0 ? <ul className="space-y-1">{(reportData[cls.id] || []).map(s => ( <li key={s.id} className={`flex justify-between items-center p-2 rounded ${s.present ? 'bg-green-100 dark:bg-green-900/30' : ''}`}><span>{s.name}</span><span className={`font-semibold text-sm px-2 py-0.5 rounded-full ${s.present ? 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200' : 'bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200'}`}>{s.present ? 'Present' : 'Absent'}</span></li>))}</ul> : <p className="text-sm text-gray-500">No students in this class for this day.</p> }</div>))}</div></> ):( <p className="text-center text-gray-500 dark:text-gray-400 py-8">No attendance data found for the selected date.</p> )}</div></div>);};
const CalendarPage = ({ events, onAddEvent }) => { const [currentDate, setCurrentDate] = useState(new Date()); const [showAddModal, setShowAddModal] = useState(false); const renderHeader = () => (<div className="flex justify-between items-center mb-4"><button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>Prev</button><h2>{currentDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h2><button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>Next</button></div>); const renderCells = () => { const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1); const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0); const startDate = new Date(monthStart); startDate.setDate(startDate.getDate() - monthStart.getDay()); const endDate = new Date(monthEnd); endDate.setDate(endDate.getDate() + (6 - monthEnd.getDay())); const rows = []; let days = []; let day = new Date(startDate); while (day <= endDate) { for (let i = 0; i < 7; i++) { days.push(new Date(day)); day.setDate(day.getDate() + 1); } rows.push(days); days = []; } return (<div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-700">{rows.flat().map((d, i) => { const dayEvents = events.filter(e => getISODate(new Date(e.date)) === getISODate(d)); return (<div key={i} className={`p-2 h-24 overflow-y-auto bg-white dark:bg-gray-800 ${d.getMonth() !== currentDate.getMonth() ? 'text-gray-400 bg-gray-50 dark:bg-gray-800/50' : ''}`}><div className="font-bold">{d.getDate()}</div><div className="text-xs space-y-1">{dayEvents.map(event => (<div key={event.id} className="bg-blue-200 dark:bg-blue-800 rounded px-1 truncate">{event.title}</div>))}</div></div>);})}</div>);}; return (<div className="space-y-6"><div className="flex justify-between items-center"><h1 className="text-3xl font-bold">School Calendar</h1><button onClick={()=>setShowAddModal(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"><AddIcon/> Add Event</button></div><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20">{renderHeader()}{renderCells()}</div>{showAddModal && <AddEventModal onAdd={onAddEvent} onClose={()=>setShowAddModal(false)}/>}</div>);};
const AddEventModal = ({ onAdd, onClose }) => { const [title, setTitle] = useState(''); const [date, setDate] = useState(''); const handleSubmit = (e) => { e.preventDefault(); onAdd({ title, date }); onClose(); }; return (<Modal onClose={onClose}><h2 className="text-2xl font-bold mb-4">Add School Event</h2><form onSubmit={handleSubmit} className="space-y-4"><input type="text" placeholder="Event Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 bg-transparent border-b-2" required/><input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 bg-transparent border-b-2" required/><div className="flex justify-end gap-4 pt-4"><button type="button" onClick={onClose} className="px-6 py-2 rounded-lg">Cancel</button><button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Add</button></div></form></Modal>);};
const BroadcastPage = ({ showToast, addToLiveFeed }) => { const [message, setMessage] = useState(''); const handleSend = () => { if(message.trim()){ showToast(`Broadcast message sent: "${message}"`); addToLiveFeed(`Broadcast sent: "${message}"`); setMessage('');} else { showToast("Message cannot be empty.", "error"); } }; return (<div className="space-y-6"><h1 className="text-3xl font-bold">Broadcast Message</h1><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20"><p className="mb-4">Send a notification to all parents. This will simulate sending an an SMS to every contact in the system.</p><textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type your message here..." className="w-full p-3 h-40 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/50 dark:bg-gray-700/50 focus:ring-2 focus:ring-blue-500 outline-none"></textarea><div className="flex justify-end mt-4"><button onClick={handleSend} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 flex items-center gap-2"><SendIcon size={16}/> Send Broadcast</button></div></div></div>);};
const ClassManagementPage = ({ classes, onUpdateClasses, showToast }) => { const [localClasses, setLocalClasses] = useState(classes); const [editingClass, setEditingClass] = useState(null); const handleAddClass = () => { const newClass = { id: `C${Date.now()}`, name: 'New Class', grade: 0 }; setLocalClasses([...localClasses, newClass]); }; const handleUpdate = (id, field, value) => { setLocalClasses(localClasses.map(c => c.id === id ? { ...c, [field]: value } : c)); }; const handleSaveChanges = () => { onUpdateClasses(localClasses); showToast("Classes updated successfully!"); }; return (<div className="space-y-6"><div className="flex flex-col sm:flex-row justify-between items-start sm:items-center"><h1 className="text-3xl font-bold">Manage Classes</h1><button onClick={handleSaveChanges} className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg mt-4 sm:mt-0 w-full sm:w-auto">Save Changes</button></div><div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20 space-y-4">{localClasses.map(c => (<div key={c.id} className="flex items-center gap-4"><input type="text" value={c.name} onChange={(e) => handleUpdate(c.id, 'name', e.target.value)} className="w-full p-2 border-b-2" /><input type="number" value={c.grade} onChange={(e) => handleUpdate(c.id, 'grade', e.target.value)} className="w-24 p-2 border-b-2" /><button onClick={() => setLocalClasses(localClasses.filter(cls => cls.id !== c.id))} className="text-red-500"><DeleteIcon/></button></div>))}<button onClick={handleAddClass} className="w-full mt-4 p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-semibold rounded-lg">Add New Class</button></div></div>);};
const AddStudentModal = ({ onAdd, onClose }) => { const [name, setName] = useState(''); const [parentName, setParentName] = useState(''); const [parentContact, setParentContact] = useState(''); const [gender, setGender] = useState('Male'); return ( <Modal onClose={onClose}><h2 className="text-2xl font-bold mb-4">Add New Student</h2><form onSubmit={(e)=>{e.preventDefault(); onAdd({name, parentName, parentContact, gender}); onClose();}} className="space-y-4"><input type="text" placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 bg-transparent border-b-2" required /><input type="text" placeholder="Parent's Name" value={parentName} onChange={e => setParentName(e.target.value)} className="w-full p-2 bg-transparent border-b-2" /><input type="text" placeholder="Parent's Contact" value={parentContact} onChange={e => setParentContact(e.target.value)} className="w-full p-2 bg-transparent border-b-2" /><select value={gender} onChange={e=>setGender(e.target.value)} className="w-full p-2 bg-transparent border-b-2"><option>Male</option><option>Female</option></select><div className="flex justify-end gap-4 pt-4"><button type="button" onClick={onClose} className="px-6 py-2 rounded-lg">Cancel</button><button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Add</button></div></form></Modal> ) }
const EditStudentModal = ({ student, onUpdate, onClose }) => { const [name, setName] = useState(student.name); const [parentName, setParentName] = useState(student.parentName); const [parentContact, setParentContact] = useState(student.parentContact); const [gender, setGender] = useState(student.gender); const handleSubmit = (e) => { e.preventDefault(); if(!name.trim()) return; onUpdate(student.id, { name, parentName, parentContact, gender }); }; return ( <Modal onClose={onClose}><h2 className="text-2xl font-bold mb-4">Edit Student</h2><form onSubmit={handleSubmit} className="space-y-4"><input type="text" placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 bg-transparent border-b-2" required /><input type="text" placeholder="Parent's Name" value={parentName} onChange={e => setParentName(e.target.value)} className="w-full p-2 bg-transparent border-b-2" /><input type="text" placeholder="Parent's Contact" value={parentContact} onChange={e => setParentContact(e.target.value)} className="w-full p-2 bg-transparent border-b-2" /><select value={gender} onChange={e=>setGender(e.target.value)} className="w-full p-2 bg-transparent border-b-2"><option>Male</option><option>Female</option></select><div className="flex justify-end gap-4 pt-4"><button type="button" onClick={onClose} className="px-6 py-2 rounded-lg">Cancel</button><button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg">Update</button></div></form></Modal> ); };
const StudentProfileModal = ({ student, onUpdate, onClose }) => {
    const [name, setName] = useState(student.name);
    const [parentName, setParentName] = useState(student.parentName);
    const [parentContact, setParentContact] = useState(student.parentContact);
    const [gender, setGender] = useState(student.gender);
    const { showToast } = useTheme();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            showToast("Student name cannot be empty.", "error");
            return;
        }
        onUpdate(student.id, { name, parentName, parentContact, gender });
        onClose();
        showToast("Profile updated successfully!", "success");
    };

    return (
        <Modal onClose={onClose} size="sm">
            <h2 className="text-2xl font-bold mb-4">My Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none" required />
                <input type="text" placeholder="Parent's Name" value={parentName} onChange={e => setParentName(e.target.value)} className="w-full p-2 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none" />
                <input type="text" placeholder="Parent's Contact" value={parentContact} onChange={e => setParentContact(e.target.value)} className="w-full p-2 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none" />
                <select value={gender} onChange={e=>setGender(e.target.value)} className="w-full p-2 bg-transparent border-b-2 border-gray-400 focus:border-blue-500 outline-none">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
                <div className="flex justify-end gap-4 pt-4">
                    <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 font-semibold">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Update</button>
                </div>
            </form>
        </Modal>
    );
};
// New Student Dashboard Page
const StudentDashboardPage = ({ student, studentClass, todayAttendance, attendanceHistory, schoolEvents, onLogout, liveFeed, handleUpdateStudent, theme, setTheme }) => {
    const today = new Date();
    const todayStr = getISODate(today);
    const hasMeal = todayAttendance?.mealServed;
    const isPresent = todayAttendance?.present;

    const [showProfileModal, setShowProfileModal] = useState(false);
    const [time, setTime] = useState(new Date());
    useEffect(() => { const timer = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(timer); }, []);

    const attendanceRecords = [];
    for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = getISODate(date);
        const record = attendanceHistory[dateStr]?.[student.classId]?.find(s => s.id === student.id);
        if (record) attendanceRecords.push(record);
    }
    const presentDays = attendanceRecords.filter(r => r.present).length;
    const absentDays = attendanceRecords.filter(r => !r.present).length;

    const handleSelfCheckIn = () => {
        handleUpdateStudent(student.id, { present: true }, student.classId);
    };

    const handleUpdateStudentProfile = (studentId, updatedData) => {
        handleUpdateStudent(studentId, updatedData, student.classId);
        // Note: The `student` state in App.jsx is not directly updated here, but the data is saved.
        // For a more complete app, you would need to refresh the student object or use global state.
    };

    const getGreeting = () => { const h = new Date().getHours(); return h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening"; };

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <header className="sticky top-0 z-30 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                 <div className="flex items-center gap-3">
                    <img src={student.profilePicUrl} alt={student.name} className="w-10 h-10 rounded-full" />
                    <div>
                         <p className="font-semibold text-lg">Hi, {student.name}!</p>
                         <p className="text-xs text-gray-500">Student Portal</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    <button onClick={() => setShowProfileModal(true)} className="flex items-center gap-2 p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        <UserIcon className="h-5 w-5" />
                        <span className="hidden md:inline">My Profile</span>
                    </button>
                    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">{theme === 'light' ? <MoonIcon/> : <SunIcon/>}</button>
                    <button onClick={onLogout} className="flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg w-full sm:w-auto"><LogoutIcon/> Logout</button>
                 </div>
            </header>
            <main className="p-4 md:p-8 space-y-8">
                <div>
                     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                         <h1 className="text-3xl font-bold">{getGreeting()}, {student.name}!</h1>
                         <div className="text-left sm:text-right mt-2 sm:mt-0">
                             <p className="font-bold text-xl">{time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit'})}</p>
                             <p className="text-sm text-gray-500 dark:text-gray-400">{time.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                         </div>
                     </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimatedStatCard value={presentDays} label="Days Present (Last 30 Days)" />
                    <AnimatedStatCard value={absentDays} label="Days Absent (Last 30 Days)" />
                    <div className={`p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg text-white ${isPresent ? 'bg-green-600' : 'bg-red-600'}`}>
                        <h2 className="text-2xl font-bold mb-2">Today's Status</h2>
                        <p className="text-5xl font-extrabold">{isPresent ? 'Present' : 'Absent'}</p>
                    </div>
                     <div className={`p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg text-white ${hasMeal ? 'bg-blue-600' : 'bg-yellow-600'}`}>
                        <h2 className="text-2xl font-bold mb-2">Mid-Day Meal</h2>
                        <p className="text-5xl font-extrabold">{hasMeal ? 'Confirmed' : 'Pending'}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                     <div className="lg:col-span-2 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg">
                                <h2 className="text-2xl font-bold mb-2">My Class</h2>
                                <p className="text-4xl font-extrabold text-blue-500">{studentClass?.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Grade {studentClass?.grade}</p>
                            </div>
                            <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg">
                                 <h3 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Thought of the Day</h3>
                                 <p className="text-center text-sm italic text-gray-600 dark:text-gray-400 mt-4">"The best way to predict the future is to create it."</p>
                                 <p className="text-right text-xs mt-2">- Abraham Lincoln</p>
                            </div>
                          </div>
                          <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20">
                               <h2 className="text-xl font-bold mb-4">My Attendance History</h2>
                               <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Last 30 days. P = Present, A = Absent, highlighted circle means a meal was served.</p>
                               <div className="grid grid-cols-7 gap-1">
                                   {[...Array(30)].map((_, i) => { 
                                       const date = new Date(); 
                                       date.setDate(date.getDate() - i); 
                                       const dateStr = getISODate(date); 
                                       const record = attendanceHistory[dateStr]?.[student.classId]?.find(s => s.id === student.id);
                                       const status = record ? (record.present ? 'P' : 'A') : '-'; 
                                       let bgColor = 'bg-gray-200 dark:bg-gray-700'; 
                                       if (status === 'P') bgColor = 'bg-green-500 text-white'; 
                                       if (status === 'A') bgColor = 'bg-red-500 text-white'; 
                                       const mealServed = record?.mealServed; 
                                       return (
                                           <div key={i} className={`h-10 w-10 flex items-center justify-center rounded relative ${bgColor}`} title={date.toLocaleDateString('en-IN')}>
                                               {status}
                                               {status === 'P' && mealServed && <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white"></div>}
                                           </div>
                                       );
                                   }).reverse()}
                               </div>
                           </div>
                           <div className="p-6 bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-lg">
                                <h3 className="font-bold mb-2 text-gray-700 dark:text-gray-300">Daily Self Check-In</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Mark yourself present for the day with a single tap.</p>
                                <div className="mt-4 text-center">
                                    {isPresent ? (
                                        <p className="text-green-500 font-semibold text-lg flex items-center justify-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> You're checked in!</p>
                                    ) : (
                                        <button onClick={handleSelfCheckIn} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                                            Check In Now
                                        </button>
                                    )}
                                </div>
                            </div>
                     </div>
                     <div className="lg:col-span-1 space-y-6 flex flex-col">
                        <ActivityFeed feed={liveFeed} />
                         <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-white/20 flex-1">
                           <h2 className="text-xl font-bold mb-4">Upcoming School Events</h2>
                           <div className="space-y-4">
                              {schoolEvents.filter(e => new Date(e.date) >= today).slice(0, 5).map(event => (
                                  <div key={event.id} className="flex items-center gap-4 p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                                      <CalendarIcon className="h-6 w-6 text-blue-500"/>
                                      <div>
                                          <p className="font-semibold">{event.title}</p>
                                          <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                      </div>
                                  </div>
                              ))}
                           </div>
                       </div>
                    </div>
                </div>
            </main>
            {showProfileModal && <StudentProfileModal student={student} onUpdate={handleUpdateStudentProfile} onClose={() => setShowProfileModal(false)} />}
        </div>
    );
};


export default function Root() { return ( <ThemeProvider> <App /> </ThemeProvider> ); }
