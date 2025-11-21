import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Input from '../../components/Input';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import DatePicker from '../../components/DatePicker';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
// Icons replaced with text

const ExamSchedule = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    examName: '',
    class: '',
    subject: '',
    examDate: '',
    startTime: '',
    endTime: '',
    roomNumber: '',
    invigilator: ''
  });

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'examSchedules'));
      const examsData = [];
      querySnapshot.forEach((doc) => {
        examsData.push({ id: doc.id, ...doc.data() });
      });
      setExams(examsData);
    } catch (error) {
      console.error('Error fetching exams:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'examSchedules'), formData);
      setFormData({
        examName: '',
        class: '',
        subject: '',
        examDate: '',
        startTime: '',
        endTime: '',
        roomNumber: '',
        invigilator: ''
      });
      setLoading(false);
      // Refresh list in background without blocking
      fetchExams().catch(err => console.error('Error refreshing list:', err));
    } catch (error) {
      console.error('Error saving exam schedule:', error);
      alert('Error saving exam schedule');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this exam schedule?')) {
      try {
        await deleteDoc(doc(db, 'examSchedules', id));
        fetchExams();
      } catch (error) {
        console.error('Error deleting exam schedule:', error);
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'examName', headerName: 'Exam Name', width: 150 },
    { field: 'class', headerName: 'Class', width: 120 },
    { field: 'subject', headerName: 'Subject', width: 150 },
    { field: 'examDate', headerName: 'Date', width: 120 },
    { field: 'startTime', headerName: 'Start Time', width: 120 },
    { field: 'endTime', headerName: 'End Time', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: (params) => (
        <IconButton onClick={() => handleDelete(params.row.id)} color="error" size="sm">
          Delete
        </IconButton>
      ),
    },
  ];

  return (
    <Container fluid>
      <PageHeader
        title="Exam Schedule"
        action={
          <Button variant="outline-secondary" onClick={() => window.history.back()}>
            Back
          </Button>
        }
      />
      <Card className="mb-4">
        <Card.Body>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <Input
                  label="Exam Name"
                  name="examName"
                  value={formData.examName}
                  onChange={handleChange}
                  required
                />
                <SelectWithFirebaseDatabase
                  label="Class"
                  name="class"
                  collectionName="classes"
                  value={formData.class}
                  onChange={handleChange}
                  valueField="id"
                  labelField="className"
                  required
                />
                <SelectWithFirebaseDatabase
                  label="Subject"
                  name="subject"
                  collectionName="subjects"
                  value={formData.subject}
                  onChange={handleChange}
                  valueField="id"
                  labelField="name"
                  required
                />
                <DatePicker
                  label="Exam Date"
                  name="examDate"
                  value={formData.examDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <Input
                  label="Start Time"
                  name="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="End Time"
                  name="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Room Number"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                />
                <SelectWithFirebaseDatabase
                  label="Invigilator"
                  name="invigilator"
                  collectionName="teachers"
                  value={formData.invigilator}
                  onChange={handleChange}
                  valueField="id"
                  labelField="firstName"
                  placeholder="Select Invigilator"
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : 'Schedule Exam'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <h5>Exam Schedules</h5>
          <DataGrid rows={exams} columns={columns} />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ExamSchedule;

