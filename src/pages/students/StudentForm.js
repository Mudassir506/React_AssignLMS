import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Select from '../../components/Select';
import DatePicker from '../../components/DatePicker';
import RadioButton from '../../components/RadioButton';
import { saveToStorage, getByIdFromStorage } from '../../utils/storage';

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    class: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    admissionDate: '',
    status: 'active'
  });

  useEffect(() => {
    if (isEdit) {
      fetchStudent();
    }
  }, [id]);

  const fetchStudent = () => {
    try {
      const student = getByIdFromStorage('students', id);
      if (student) {
        setFormData(student);
      }
    } catch (error) {
      console.error('Error fetching student:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Instant save to localStorage
      saveToStorage('students', formData, isEdit ? id : null);
      
      // Navigate immediately after successful save
      setLoading(false);
      navigate('/students');
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Error saving student');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title={isEdit ? 'Edit Student' : 'Add Student'}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/students')}>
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
                  label="Student ID"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <DatePicker
                  label="Date of Birth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Gender <span className="text-danger">*</span></label>
                  <div>
                    <RadioButton
                      label="Male"
                      name="gender"
                      value="male"
                      checked={formData.gender === 'male'}
                      onChange={handleChange}
                    />
                    <RadioButton
                      label="Female"
                      name="gender"
                      value="female"
                      checked={formData.gender === 'female'}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <Input
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
                <Select
                  label="Class"
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  options={[
                    { value: '1', label: 'Class 1' },
                    { value: '2', label: 'Class 2' },
                    { value: '3', label: 'Class 3' },
                    { value: '4', label: 'Class 4' },
                    { value: '5', label: 'Class 5' },
                    { value: '6', label: 'Class 6' },
                    { value: '7', label: 'Class 7' },
                    { value: '8', label: 'Class 8' },
                    { value: '9', label: 'Class 9' },
                    { value: '10', label: 'Class 10' },
                    { value: '11', label: 'Class 11' },
                    { value: '12', label: 'Class 12' }
                  ]}
                  placeholder="Select Class"
                  required
                />
                <Input
                  label="Parent Name"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Parent Phone"
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Parent Email"
                  name="parentEmail"
                  type="email"
                  value={formData.parentEmail}
                  onChange={handleChange}
                />
                <DatePicker
                  label="Admission Date"
                  name="admissionDate"
                  value={formData.admissionDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : isEdit ? 'Update Student' : 'Add Student'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/students')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentForm;
