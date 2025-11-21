import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import { saveToStorage, getByIdFromStorage } from '../../utils/storage';

const ClassForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    className: '',
    section: '',
    capacity: '',
    classTeacher: ''
  });

  useEffect(() => {
    if (isEdit) {
      fetchClass();
    }
  }, [id]);

  const fetchClass = () => {
    try {
      const classData = getByIdFromStorage('classes', id);
      if (classData) {
        setFormData(classData);
      }
    } catch (error) {
      console.error('Error fetching class:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('classes', formData, isEdit ? id : null);
      setLoading(false);
      navigate('/classes');
    } catch (error) {
      console.error('Error saving class:', error);
      alert('Error saving class');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title={isEdit ? 'Edit Class' : 'Add Class'}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/classes')}>
            Back to List
          </Button>
        }
      />
      <Card>
        <Card.Body>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <Input
                  label="Class Name"
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Section"
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Capacity"
                  name="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={handleChange}
                  required
                />
                <SelectWithFirebaseDatabase
                  label="Class Teacher"
                  name="classTeacher"
                  collectionName="teachers"
                  value={formData.classTeacher}
                  onChange={handleChange}
                  valueField="id"
                  labelField="firstName"
                  placeholder="Select Class Teacher"
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : isEdit ? 'Update Class' : 'Add Class'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/classes')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ClassForm;

