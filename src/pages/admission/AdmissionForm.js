import React, { useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { saveToStorage } from '../../utils/storage';
import PageHeader from '../../components/PageHeader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import DatePicker from '../../components/DatePicker';
import RadioButton from '../../components/RadioButton';

const AdmissionForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    class: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    admissionDate: '',
    previousSchool: '',
    documents: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      saveToStorage('admissions', {
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setLoading(false);
      alert('Admission application submitted successfully');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting admission:', error);
      alert('Error submitting admission');
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title="Admission Form"
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        }
      />
      <Card>
        <Card.Body>
          <form onSubmit={handleSubmit}>
            <h5 className="mb-3">Student Information</h5>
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
                <Input
                  label="Address"
                  name="address"
                  value={formData.address}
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
                <Input
                  label="Previous School"
                  name="previousSchool"
                  value={formData.previousSchool}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <h5 className="mb-3 mt-4">Parent/Guardian Information</h5>
            <div className="row">
              <div className="col-md-6">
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
              </div>
              <div className="col-md-6">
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
              <Input
                label="Documents (comma separated)"
                name="documents"
                value={formData.documents}
                onChange={handleChange}
                placeholder="Birth Certificate, Previous School Certificate, etc."
              />
            </div>
            
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Admission'}
              </Button>
              <Button type="button" variant="outline-secondary" className="ms-2" onClick={() => navigate('/dashboard')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdmissionForm;

