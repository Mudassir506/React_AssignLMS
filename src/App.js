import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

// Students
import StudentList from './pages/students/StudentList';
import StudentForm from './pages/students/StudentForm';
import TransferStudent from './pages/students/TransferStudent';

// Teachers
import TeacherList from './pages/teachers/TeacherList';
import TeacherForm from './pages/teachers/TeacherForm';
import TeacherAllocation from './pages/teachers/TeacherAllocation';

// Subjects
import SubjectList from './pages/subjects/SubjectList';
import SubjectForm from './pages/subjects/SubjectForm';

// School
import SchoolRegistration from './pages/school/SchoolRegistration';

// Syllabus
import SyllabusList from './pages/syllabus/SyllabusList';
import SyllabusForm from './pages/syllabus/SyllabusForm';

// Classes
import ClassList from './pages/classes/ClassList';
import ClassForm from './pages/classes/ClassForm';

// Fees
import FeeStructure from './pages/fees/FeeStructure';
import FeeSubmission from './pages/fees/FeeSubmission';
import FeeVoucher from './pages/fees/FeeVoucher';

// Admission
import AdmissionForm from './pages/admission/AdmissionForm';

// Exams
import ExamSchedule from './pages/exams/ExamSchedule';
import ExamResult from './pages/exams/ExamResult';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Students Routes */}
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/add" element={<StudentForm />} />
        <Route path="/students/edit/:id" element={<StudentForm />} />
        <Route path="/students/transfer/:id" element={<TransferStudent />} />
        
        {/* Teachers Routes */}
        <Route path="/teachers" element={<TeacherList />} />
        <Route path="/teachers/add" element={<TeacherForm />} />
        <Route path="/teachers/edit/:id" element={<TeacherForm />} />
        <Route path="/teachers/allocation/:id" element={<TeacherAllocation />} />
        
        {/* Subjects Routes */}
        <Route path="/subjects" element={<SubjectList />} />
        <Route path="/subjects/add" element={<SubjectForm />} />
        <Route path="/subjects/edit/:id" element={<SubjectForm />} />
        
        {/* School Routes */}
        <Route path="/school" element={<SchoolRegistration />} />
        
        {/* Syllabus Routes */}
        <Route path="/syllabus" element={<SyllabusList />} />
        <Route path="/syllabus/add" element={<SyllabusForm />} />
        <Route path="/syllabus/edit/:id" element={<SyllabusForm />} />
        
        {/* Classes Routes */}
        <Route path="/classes" element={<ClassList />} />
        <Route path="/classes/add" element={<ClassForm />} />
        <Route path="/classes/edit/:id" element={<ClassForm />} />
        
        {/* Fees Routes */}
        <Route path="/fees" element={<FeeStructure />} />
        <Route path="/fees/structure" element={<FeeStructure />} />
        <Route path="/fees/submission" element={<FeeSubmission />} />
        <Route path="/fees/voucher" element={<FeeVoucher />} />
        
        {/* Admission Routes */}
        <Route path="/admission" element={<AdmissionForm />} />
        
        {/* Exams Routes */}
        <Route path="/exams" element={<ExamSchedule />} />
        <Route path="/exams/schedule" element={<ExamSchedule />} />
        <Route path="/exams/result" element={<ExamResult />} />
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
