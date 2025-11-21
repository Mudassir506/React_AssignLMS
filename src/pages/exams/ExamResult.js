import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { getFromStorage, saveToStorage } from '../../utils/storage';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import Select from '../../components/Select';
import Input from '../../components/Input';
import DataGrid from '../../components/DataGrid';

const ExamResult = () => {
  const [loading, setLoading] = useState(false);
  const [selectedExam, setSelectedExam] = useState('');
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    examId: '',
    marks: '',
    grade: '',
    remarks: ''
  });

  useEffect(() => {
    if (selectedExam) {
      fetchStudents();
      fetchResults();
    }
  }, [selectedExam]);

  const fetchStudents = () => {
    try {
      const exams = getFromStorage('examSchedules');
      const exam = exams.find(e => e.id === selectedExam);
      if (exam) {
        const allStudents = getFromStorage('students');
        const studentsData = allStudents.filter(s => s.class === exam.class);
        setStudents(studentsData);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchResults = () => {
    try {
      const allResults = getFromStorage('examResults');
      const resultsData = allResults.filter(r => r.examId === selectedExam);
      setResults(resultsData);
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateGrade = (marks) => {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    return 'F';
  };

  const handleMarksChange = (e) => {
    const marks = parseFloat(e.target.value);
    const grade = calculateGrade(marks);
    setFormData({ ...formData, marks: e.target.value, grade });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('examResults', {
        ...formData,
        examId: selectedExam
      });
      setTimeout(() => {
        setFormData({ studentId: '', examId: '', marks: '', grade: '', remarks: '' });
        fetchResults();
        setLoading(false);
      }, 100);
    } catch (error) {
      console.error('Error saving result:', error);
      alert('Error saving result');
      setLoading(false);
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'studentId', headerName: 'Student ID', width: 150 },
    { field: 'marks', headerName: 'Marks', width: 120 },
    { field: 'grade', headerName: 'Grade', width: 100 },
    { field: 'remarks', headerName: 'Remarks', width: 200 },
  ];

  return (
    <Container fluid>
      <PageHeader
        title="Exam Results"
        action={
          <Button variant="outline-secondary" onClick={() => window.history.back()}>
            Back
          </Button>
        }
      />
      <Card className="mb-4">
        <Card.Body>
          <div className="row mb-3">
            <div className="col-md-6">
              <SelectWithFirebaseDatabase
                label="Select Exam"
                collectionName="examSchedules"
                value={selectedExam}
                onChange={(e) => {
                  setSelectedExam(e.target.value);
                  setFormData({ ...formData, examId: e.target.value });
                }}
                valueField="id"
                labelField="examName"
                placeholder="Select Exam"
              />
            </div>
          </div>
          
          {selectedExam && (
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <Select
                    label="Student"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    options={students.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName} (${s.studentId})` }))}
                    required
                  />
                  <Input
                    label="Marks"
                    name="marks"
                    type="number"
                    value={formData.marks}
                    onChange={handleMarksChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <Input
                    label="Grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    readOnly
                  />
                  <Input
                    label="Remarks"
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                    as="textarea"
                    rows={3}
                  />
                </div>
              </div>
              <div className="mt-3">
                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? 'Saving...' : 'Add Result'}
                </Button>
              </div>
            </form>
          )}
        </Card.Body>
      </Card>
      
      {selectedExam && (
        <Card>
          <Card.Body>
            <h5>Results</h5>
            <DataGrid rows={results} columns={columns} />
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default ExamResult;

