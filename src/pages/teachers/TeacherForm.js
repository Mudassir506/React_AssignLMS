import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import DatePicker from '../../components/DatePicker';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import RadioButton from '../../components/RadioButton';
import { saveToStorage, getByIdFromStorage } from '../../utils/storage';

const TeacherForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    teacherId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    qualification: '',
    experience: '',
    subject: '',
    joiningDate: '',
    salary: '',
    status: 'active'
  });

  useEffect(() => {
    if (isEdit) {
      fetchTeacher();
    }
  }, [id]);

  const fetchTeacher = () => {
    try {
      const teacher = getByIdFromStorage('teachers', id);
      if (teacher) {
        setFormData(teacher);
      }
    } catch (error) {
      console.error('Error fetching teacher:', error);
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
      saveToStorage('teachers', formData, isEdit ? id : null);
      setLoading(false);
      navigate('/teachers');
    } catch (error) {
      console.error('Error saving teacher:', error);
      alert('Error saving teacher');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title={isEdit ? 'Edit Teacher' : 'Add Teacher'}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/teachers')}>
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
                  label="Teacher ID"
                  name="teacherId"
                  value={formData.teacherId}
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
              </div>
              <div className="col-md-6">
                <Input
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Experience (Years)"
                  name="experience"
                  type="number"
                  value={formData.experience}
                  onChange={handleChange}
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
                <DatePicker
                  label="Joining Date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Salary"
                  name="salary"
                  type="number"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Saving...' : isEdit ? 'Update Teacher' : 'Add Teacher'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/teachers')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TeacherForm;

