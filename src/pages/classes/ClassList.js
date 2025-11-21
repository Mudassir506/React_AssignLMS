import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { getFromStorage, deleteFromStorage } from '../../utils/storage';
// Icons replaced with text

const ClassList = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = () => {
    setLoading(true);
    try {
      const classesData = getFromStorage('classes');
      setClasses(classesData);
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        deleteFromStorage('classes', id);
        fetchClasses();
      } catch (error) {
        console.error('Error deleting class:', error);
        alert('Error deleting class');
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'className', headerName: 'Class Name', width: 200 },
    { field: 'section', headerName: 'Section', width: 150 },
    { field: 'capacity', headerName: 'Capacity', width: 120 },
    { field: 'classTeacher', headerName: 'Class Teacher', width: 200 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => navigate(`/classes/edit/${params.row.id}`)} size="sm">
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
        title="Class List"
        action={
          <>
            <Button variant="primary" onClick={() => navigate('/classes/add')} className="me-2">
              Add Class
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
        <DataGrid rows={classes} columns={columns} />
      )}
    </Container>
  );
};

export default ClassList;

