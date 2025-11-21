import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import { saveToStorage, getByIdFromStorage } from '../../utils/storage';

const SyllabusForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    class: '',
    subject: '',
    description: '',
    content: '',
    status: 'draft'
  });

  useEffect(() => {
    if (isEdit) {
      fetchSyllabus();
    }
  }, [id]);

  const fetchSyllabus = () => {
    try {
      const syllabus = getByIdFromStorage('syllabi', id);
      if (syllabus) {
        setFormData(syllabus);
      }
    } catch (error) {
      console.error('Error fetching syllabus:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('syllabi', formData, isEdit ? id : null);
      setLoading(false);
      navigate('/syllabus');
    } catch (error) {
      console.error('Error saving syllabus:', error);
      alert('Error saving syllabus');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title={isEdit ? 'Edit Syllabus' : 'Create Syllabus'}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/syllabus')}>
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
                  label="Title"
                  name="title"
                  value={formData.title}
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
              </div>
              <div className="col-md-6">
                <Input
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  as="textarea"
                  rows={3}
                />
                <Input
                  label="Content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  as="textarea"
                  rows={8}
                  required
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : isEdit ? 'Update Syllabus' : 'Create Syllabus'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/syllabus')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default SyllabusForm;

