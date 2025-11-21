import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Select from '../../components/Select';
import DataGrid from '../../components/DataGrid';
import IconButton from '../../components/IconButton';
import { saveToStorage, getFromStorage, deleteFromStorage } from '../../utils/storage';
// Icons replaced with text

const FeeStructure = () => {
  const [feeStructures, setFeeStructures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    class: '',
    feeType: '',
    amount: '',
    dueDate: '',
    description: ''
  });

  useEffect(() => {
    fetchFeeStructures();
    fetchClasses();
  }, []);

  const fetchClasses = () => {
    try {
      const classesData = getFromStorage('classes');
      const classOptions = classesData.map(cls => ({
        value: cls.id || cls.className,
        label: cls.className || cls.id
      }));
      // Add default class options if no classes exist
      if (classOptions.length === 0) {
        const defaultClasses = Array.from({ length: 12 }, (_, i) => ({
          value: `Class ${i + 1}`,
          label: `Class ${i + 1}`
        }));
        setClasses(defaultClasses);
      } else {
        setClasses(classOptions);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
      // Fallback to default classes
      const defaultClasses = Array.from({ length: 12 }, (_, i) => ({
        value: `Class ${i + 1}`,
        label: `Class ${i + 1}`
      }));
      setClasses(defaultClasses);
    }
  };

  const fetchFeeStructures = () => {
    try {
      const structures = getFromStorage('feeStructures');
      setFeeStructures(structures);
    } catch (error) {
      console.error('Error fetching fee structures:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('feeStructures', formData);
      setFormData({ class: '', feeType: '', amount: '', dueDate: '', description: '' });
      setLoading(false);
      fetchFeeStructures();
    } catch (error) {
      console.error('Error saving fee structure:', error);
      alert('Error saving fee structure');
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this fee structure?')) {
      try {
        deleteFromStorage('feeStructures', id);
        fetchFeeStructures();
      } catch (error) {
        console.error('Error deleting fee structure:', error);
      }
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'class', headerName: 'Class', width: 150 },
    { field: 'feeType', headerName: 'Fee Type', width: 150 },
    { field: 'amount', headerName: 'Amount', width: 120 },
    { field: 'dueDate', headerName: 'Due Date', width: 150 },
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
        title="Fee Structure"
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
                <Select
                  label="Class"
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  options={classes}
                  placeholder="Select Class"
                  required
                />
                <Input
                  label="Fee Type"
                  name="feeType"
                  value={formData.feeType}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Amount"
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <Input
                  label="Due Date"
                  name="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  as="textarea"
                  rows={3}
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : 'Add Fee Structure'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <h5>Fee Structures</h5>
          <DataGrid rows={feeStructures} columns={columns} />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default FeeStructure;

