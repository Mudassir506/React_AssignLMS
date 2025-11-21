import React, { useState, useEffect } from 'react';
import { Container, Card } from 'react-bootstrap';
import { collection, getDocs, addDoc, query, where, doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import Select from '../../components/Select';
import Input from '../../components/Input';
import DatePicker from '../../components/DatePicker';

const FeeSubmission = () => {
  const [loading, setLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [feeStructures, setFeeStructures] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    feeStructureId: '',
    amount: '',
    paymentDate: '',
    paymentMethod: 'cash',
    receiptNumber: ''
  });

  useEffect(() => {
    if (selectedStudent) {
      fetchFeeStructures();
    }
  }, [selectedStudent]);

  const fetchFeeStructures = async () => {
    try {
      const studentDocRef = doc(db, 'students', selectedStudent);
      const studentDocSnap = await getDoc(studentDocRef);
      if (studentDocSnap.exists()) {
        const studentData = studentDocSnap.data();
        const structuresQuery = query(collection(db, 'feeStructures'), where('class', '==', studentData.class));
        const structuresSnapshot = await getDocs(structuresQuery);
        const structures = [];
        structuresSnapshot.forEach((doc) => {
          structures.push({ id: doc.id, ...doc.data() });
        });
        setFeeStructures(structures);
      }
    } catch (error) {
      console.error('Error fetching fee structures:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeeStructureSelect = (e) => {
    const structureId = e.target.value;
    const structure = feeStructures.find(s => s.id === structureId);
    if (structure) {
      setFormData({ ...formData, feeStructureId: structureId, amount: structure.amount });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'feeSubmissions'), {
        ...formData,
        studentId: selectedStudent,
        submissionDate: new Date().toISOString()
      });
      alert('Fee submitted successfully');
      setFormData({ studentId: '', feeStructureId: '', amount: '', paymentDate: '', paymentMethod: 'cash', receiptNumber: '' });
      setSelectedStudent('');
    } catch (error) {
      console.error('Error submitting fee:', error);
      alert('Error submitting fee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <PageHeader
        title="Fee Submission"
        action={
          <Button variant="outline-secondary" onClick={() => window.history.back()}>
            Back
          </Button>
        }
      />
      <Card>
        <Card.Body>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <SelectWithFirebaseDatabase
                  label="Student"
                  name="studentId"
                  collectionName="students"
                  value={selectedStudent}
                  onChange={(e) => {
                    setSelectedStudent(e.target.value);
                    setFormData({ ...formData, studentId: e.target.value });
                  }}
                  valueField="id"
                  labelField="firstName"
                  required
                />
                <Select
                  label="Fee Structure"
                  name="feeStructureId"
                  value={formData.feeStructureId}
                  onChange={handleFeeStructureSelect}
                  options={feeStructures.map(s => ({ value: s.id, label: `${s.feeType} - ${s.amount}` }))}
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
                <DatePicker
                  label="Payment Date"
                  name="paymentDate"
                  value={formData.paymentDate}
                  onChange={handleChange}
                  required
                />
                <Select
                  label="Payment Method"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  options={['cash', 'bank', 'online', 'cheque']}
                  required
                />
                <Input
                  label="Receipt Number"
                  name="receiptNumber"
                  value={formData.receiptNumber}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Fee'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default FeeSubmission;

