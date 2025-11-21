import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { saveToStorage, getByIdFromStorage } from '../../utils/storage';

const SubjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: ''
  });

  useEffect(() => {
    if (isEdit) {
      fetchSubject();
    }
  }, [id]);

  const fetchSubject = () => {
    try {
      const subject = getByIdFromStorage('subjects', id);
      if (subject) {
        setFormData(subject);
      }
    } catch (error) {
      console.error('Error fetching subject:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('subjects', formData, isEdit ? id : null);
      setLoading(false);
      navigate('/subjects');
    } catch (error) {
      console.error('Error saving subject:', error);
      alert('Error saving subject');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title={isEdit ? 'Edit Subject' : 'Add Subject'}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/subjects')}>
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
                  label="Subject Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Subject Code"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  as="textarea"
                  rows={4}
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : isEdit ? 'Update Subject' : 'Add Subject'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/subjects')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default SubjectForm;

