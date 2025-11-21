# Learning Management System (LMS)

A comprehensive Learning Management System built with React, Firebase, Bootstrap, and Material-UI.

## Features

### Modules

1. **Students**
   - Add/Edit Student
   - Student List
   - Transfer Student

2. **Teachers**
   - Add/Edit Teacher
   - Teacher List
   - Teacher Allocation

3. **Subjects**
   - Add/Edit Subject
   - Subject List

4. **School**
   - School Registration

5. **Syllabus**
   - Create Syllabus
   - Syllabus List
   - Release Syllabus

6. **Classes**
   - Class Registration
   - Class List

7. **Fees**
   - Fee Structure
   - Fee Submission
   - Fee Voucher (with printing)

8. **Admission**
   - Create Admission

9. **Exams**
   - Exam Schedule
   - Exam Results

## Tech Stack

- **React** - UI Library
- **React Router DOM** - Routing
- **Firebase** - Backend (Authentication & Firestore)
- **Bootstrap** - CSS Framework
- **Material-UI (MUI)** - Component Library

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase:
   - Open `src/config/firebase.js`
   - Replace the Firebase configuration with your own:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

3. Set up Firebase Firestore:
   - Create the following collections in Firestore:
     - `students`
     - `teachers`
     - `subjects`
     - `schools`
     - `syllabi`
     - `classes`
     - `feeStructures`
     - `feeSubmissions`
     - `admissions`
     - `examSchedules`
     - `examResults`
     - `teacherAllocations`

4. Start the development server:
```bash
npm start
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Input.js
│   ├── Button.js
│   ├── IconButton.js
│   ├── Select.js
│   ├── SelectWithFirebaseDatabase.js
│   ├── DataGrid.js
│   ├── PageHeader.js
│   ├── DatePicker.js
│   ├── RadioButton.js
│   └── Checkbox.js
├── config/
│   └── firebase.js      # Firebase configuration
├── pages/
│   ├── Login.js
│   ├── Dashboard.js
│   ├── students/
│   ├── teachers/
│   ├── subjects/
│   ├── school/
│   ├── syllabus/
│   ├── classes/
│   ├── fees/
│   ├── admission/
│   └── exams/
└── App.js               # Main app with routing
```

## Usage

1. **Login**: Use Firebase Authentication to login
2. **Dashboard**: Access all modules from the dashboard
3. **Navigation**: Use the menu cards to navigate to different modules
4. **CRUD Operations**: All modules support Create, Read, Update, and Delete operations
5. **Printing**: Fee vouchers can be printed using the browser's print functionality

## Components

### Custom Components

- **Input**: Text input with validation
- **Button**: Styled button component
- **IconButton**: Icon button from MUI
- **Select**: Dropdown select component
- **SelectWithFirebaseDatabase**: Select component that fetches data from Firestore
- **DataGrid**: Data table from MUI
- **PageHeader**: Page header with title and actions
- **DatePicker**: Date input component
- **RadioButton**: Radio button component
- **Checkbox**: Checkbox component

## Firebase Collections Structure

### Students
- studentId, firstName, lastName, email, phone, dateOfBirth, gender, address, class, parentName, parentPhone, parentEmail, admissionDate, status

### Teachers
- teacherId, firstName, lastName, email, phone, dateOfBirth, gender, address, qualification, experience, subject, joiningDate, salary, status

### Subjects
- name, code, description

### Classes
- className, section, capacity, classTeacher

### Fee Structures
- class, feeType, amount, dueDate, description

### Fee Submissions
- studentId, feeStructureId, amount, paymentDate, paymentMethod, receiptNumber

### Exam Schedules
- examName, class, subject, examDate, startTime, endTime, roomNumber, invigilator

### Exam Results
- examId, studentId, marks, grade, remarks

## Notes

- Make sure to set up Firebase Authentication (Email/Password) in your Firebase console
- All data is stored in Firestore
- The app uses protected routes - users must be logged in to access pages
- Update Firebase configuration before running the app

## License

This project is for educational purposes.
