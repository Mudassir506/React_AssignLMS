import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { getFromStorage, deleteFromStorage } from '../../utils/storage';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    try {
      const studentsData = getFromStorage('students');
      setStudents(studentsData);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        deleteFromStorage('students', id);
        fetchStudents();
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Error deleting student');
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'studentId', headerName: 'Student ID', width: 150 },
    { field: 'firstName', headerName: 'First Name', width: 150 },
    { field: 'lastName', headerName: 'Last Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    { field: 'class', headerName: 'Class', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => navigate(`/students/edit/${params.row.id}`)} size="sm">
            Edit
          </IconButton>
          <IconButton onClick={() => navigate(`/students/transfer/${params.row.id}`)} size="sm" color="info">
            Transfer
          </IconButton>
          <IconButton onClick={() => handleDelete(params.row.id)} color="error" size="sm">
            Delete
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Container fluid>
      <PageHeader
        title="Student List"
        action={
          <>
            <Button variant="primary" onClick={() => navigate('/students/add')} className="me-2">
              Add Student
            </Button>
            <Button variant="outline-secondary" onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </Button>
          </>
        }
      />
      {loading ? (
        <div>Loading...</div>
      ) : (
        <DataGrid rows={students} columns={columns} />
      )}
    </Container>
  );
};

export default StudentList;

