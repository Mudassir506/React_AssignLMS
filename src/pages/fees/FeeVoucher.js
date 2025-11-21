import React, { useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import Select from '../../components/Select';

const FeeVoucher = () => {
  const [selectedSubmission, setSelectedSubmission] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [voucherData, setVoucherData] = useState(null);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'feeSubmissions'));
        const submissionsData = [];
        querySnapshot.forEach((doc) => {
          submissionsData.push({ id: doc.id, ...doc.data() });
        });
        setSubmissions(submissionsData);
      } catch (error) {
        console.error('Error fetching submissions:', error);
      }
    };
    fetchSubmissions();
  }, []);

  const handleFetchVoucher = async () => {
    if (!selectedSubmission) return;
    
    setLoading(true);
    try {
      const submissionDocRef = doc(db, 'feeSubmissions', selectedSubmission);
      const submissionDocSnap = await getDoc(submissionDocRef);
      if (submissionDocSnap.exists()) {
        const submission = submissionDocSnap.data();
        const studentDocRef = doc(db, 'students', submission.studentId);
        const studentDocSnap = await getDoc(studentDocRef);
        const student = studentDocSnap.exists() ? studentDocSnap.data() : null;
        
        setVoucherData({ ...submission, student });
      }
    } catch (error) {
      console.error('Error fetching voucher:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Container fluid>
      <PageHeader
        title="Fee Voucher"
        action={
          <Button variant="outline-secondary" onClick={() => window.history.back()}>
            Back
          </Button>
        }
      />
      <Card className="mb-4">
        <Card.Body>
          <div className="row">
            <div className="col-md-6">
              <Select
                label="Select Fee Submission"
                value={selectedSubmission}
                onChange={(e) => setSelectedSubmission(e.target.value)}
                options={submissions.map(s => ({ value: s.id, label: `${s.receiptNumber} - ${s.amount}` }))}
                placeholder="Select receipt number"
              />
            </div>
            <div className="col-md-6 d-flex align-items-end">
              <Button variant="primary" onClick={handleFetchVoucher} disabled={loading || !selectedSubmission}>
                {loading ? 'Loading...' : 'Generate Voucher'}
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>
      
      {voucherData && (
        <Card className="print-voucher">
          <Card.Body>
            <div className="text-center mb-4">
              <h3>Fee Payment Voucher</h3>
              <p className="text-muted">Receipt Number: {voucherData.receiptNumber}</p>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Student Name:</strong> {voucherData.student?.firstName} {voucherData.student?.lastName}
              </div>
              <div className="col-md-6">
                <strong>Student ID:</strong> {voucherData.student?.studentId}
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Class:</strong> {voucherData.student?.class}
              </div>
              <div className="col-md-6">
                <strong>Payment Date:</strong> {new Date(voucherData.paymentDate).toLocaleDateString()}
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Amount:</strong> ${voucherData.amount}
              </div>
              <div className="col-md-6">
                <strong>Payment Method:</strong> {voucherData.paymentMethod}
              </div>
            </div>
            <div className="text-center mt-4">
              <Button variant="primary" onClick={handlePrint}>
                Print Voucher
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default FeeVoucher;

