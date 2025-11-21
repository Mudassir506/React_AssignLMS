import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { getFromStorage, deleteFromStorage } from '../../utils/storage';
// Icons replaced with text

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = () => {
    setLoading(true);
    try {
      const teachersData = getFromStorage('teachers');
      setTeachers(teachersData);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        deleteFromStorage('teachers', id);
        fetchTeachers();
      } catch (error) {
        console.error('Error deleting teacher:', error);
        alert('Error deleting teacher');
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'teacherId', headerName: 'Teacher ID', width: 150 },
    { field: 'firstName', headerName: 'First Name', width: 150 },
    { field: 'lastName', headerName: 'Last Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    { field: 'subject', headerName: 'Subject', width: 150 },
    { field: 'qualification', headerName: 'Qualification', width: 200 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => navigate(`/teachers/edit/${params.row.id}`)} size="sm">
            Edit
          </IconButton>
          <IconButton onClick={() => navigate(`/teachers/allocation/${params.row.id}`)} size="sm" color="info">
            Allocate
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
        title="Teacher List"
        action={
          <>
            <Button variant="primary" onClick={() => navigate('/teachers/add')} className="me-2">
              Add Teacher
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
        <DataGrid rows={teachers} columns={columns} />
      )}
    </Container>
  );
};

export default TeacherList;

