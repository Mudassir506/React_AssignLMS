import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import Input from '../../components/Input';
import DatePicker from '../../components/DatePicker';

const TransferStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(null);
  const [formData, setFormData] = useState({
    transferToClass: '',
    transferDate: '',
    reason: '',
    remarks: ''
  });

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const docRef = doc(db, 'students', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setStudent(docSnap.data());
      }
    } catch (error) {
      console.error('Error fetching student:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateDoc(doc(db, 'students', id), {
        class: formData.transferToClass,
        transferDate: formData.transferDate,
        transferReason: formData.reason,
        transferRemarks: formData.remarks,
        previousClass: student?.class
      });
      alert('Student transferred successfully');
      navigate('/students');
    } catch (error) {
      console.error('Error transferring student:', error);
      alert('Error transferring student');
    } finally {
      setLoading(false);
    }
  };

  if (!student) {
    return <div>Loading...</div>;
  }

  return (
    <Container fluid>
      <PageHeader
        title="Transfer Student"
        subtitle={`Transferring: ${student.firstName} ${student.lastName} (${student.studentId})`}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/students')}>
            Back to List
          </Button>
        }
      />
      <Card>
        <Card.Body>
          <div className="mb-3">
            <strong>Current Class:</strong> {student.class}
          </div>
          <form onSubmit={handleSubmit}>
            <SelectWithFirebaseDatabase
              label="Transfer To Class"
              name="transferToClass"
              collectionName="classes"
              value={formData.transferToClass}
              onChange={handleChange}
              valueField="id"
              labelField="className"
              required
            />
            <DatePicker
              label="Transfer Date"
              name="transferDate"
              value={formData.transferDate}
              onChange={handleChange}
              required
            />
            <Input
              label="Reason for Transfer"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
            />
            <Input
              label="Remarks"
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              as="textarea"
              rows={3}
            />
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Transferring...' : 'Transfer Student'}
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

export default TransferStudent;

