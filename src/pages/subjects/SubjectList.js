import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { getFromStorage, deleteFromStorage } from '../../utils/storage';
// Icons replaced with text

const SubjectList = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = () => {
    setLoading(true);
    try {
      const subjectsData = getFromStorage('subjects');
      setSubjects(subjectsData);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        deleteFromStorage('subjects', id);
        fetchSubjects();
      } catch (error) {
        console.error('Error deleting subject:', error);
        alert('Error deleting subject');
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'name', headerName: 'Subject Name', width: 200 },
    { field: 'code', headerName: 'Subject Code', width: 150 },
    { field: 'description', headerName: 'Description', width: 300 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => navigate(`/subjects/edit/${params.row.id}`)} size="sm">
            Edit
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
        title="Subject List"
        action={
          <>
            <Button variant="primary" onClick={() => navigate('/subjects/add')} className="me-2">
              Add Subject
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
        <DataGrid rows={subjects} columns={columns} />
      )}
    </Container>
  );
};

export default SubjectList;

