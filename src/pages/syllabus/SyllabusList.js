import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { getFromStorage, deleteFromStorage, saveToStorage } from '../../utils/storage';
// Icons replaced with text

const SyllabusList = () => {
  const [syllabi, setSyllabi] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSyllabi();
  }, []);

  const fetchSyllabi = () => {
    setLoading(true);
    try {
      const syllabiData = getFromStorage('syllabi');
      setSyllabi(syllabiData);
    } catch (error) {
      console.error('Error fetching syllabi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this syllabus?')) {
      try {
        deleteFromStorage('syllabi', id);
        fetchSyllabi();
      } catch (error) {
        console.error('Error deleting syllabus:', error);
        alert('Error deleting syllabus');
      }
    }
  };

  const handleRelease = (id) => {
    try {
      const syllabus = getFromStorage('syllabi').find(s => s.id === id);
      if (syllabus) {
        saveToStorage('syllabi', { ...syllabus, status: 'released', releaseDate: new Date().toISOString() }, id);
        fetchSyllabi();
        alert('Syllabus released successfully');
      }
    } catch (error) {
      console.error('Error releasing syllabus:', error);
      alert('Error releasing syllabus');
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'title', headerName: 'Title', width: 200 },
    { field: 'class', headerName: 'Class', width: 150 },
    { field: 'subject', headerName: 'Subject', width: 150 },
    { field: 'status', headerName: 'Status', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 250,
      renderCell: (params) => (
        <>
          <IconButton onClick={() => navigate(`/syllabus/edit/${params.row.id}`)} size="sm">
            Edit
          </IconButton>
          {params.row.status !== 'released' && (
            <IconButton onClick={() => handleRelease(params.row.id)} color="success" size="sm">
              Release
            </IconButton>
          )}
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
        title="Syllabus List"
        action={
          <>
            <Button variant="primary" onClick={() => navigate('/syllabus/add')} className="me-2">
              Create Syllabus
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
        <DataGrid rows={syllabi} columns={columns} />
      )}
    </Container>
  );
};

export default SyllabusList;

