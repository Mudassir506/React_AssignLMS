import React, { useState, useEffect } from 'react';
import { Container, Card, Table } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc, collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';
import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import SelectWithFirebaseDatabase from '../../components/SelectWithFirebaseDatabase';
import Input from '../../components/Input';

const TeacherAllocation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [teacher, setTeacher] = useState(null);
  const [allocations, setAllocations] = useState([]);
  const [formData, setFormData] = useState({
    class: '',
    subject: ''
  });

  useEffect(() => {
    fetchTeacher();
    fetchAllocations();
  }, [id]);

  const fetchTeacher = async () => {
    try {
      const docRef = doc(db, 'teachers', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setTeacher(docSnap.data());
      }
    } catch (error) {
      console.error('Error fetching teacher:', error);
    }
  };

  const fetchAllocations = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'teacherAllocations'));
      const allocationsData = [];
      querySnapshot.forEach((doc) => {
        if (doc.data().teacherId === id) {
          allocationsData.push({ id: doc.id, ...doc.data() });
        }
      });
      setAllocations(allocationsData);
    } catch (error) {
      console.error('Error fetching allocations:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, 'teacherAllocations'), {
        teacherId: id,
        ...formData
      });
      setFormData({ class: '', subject: '' });
      fetchAllocations();
    } catch (error) {
      console.error('Error allocating teacher:', error);
      alert('Error allocating teacher');
    } finally {
      setLoading(false);
    }
  };

  if (!teacher) {
    return <div>Loading...</div>;
  }

  return (
    <Container fluid>
      <PageHeader
        title="Teacher Allocation"
        subtitle={`Allocating: ${teacher.firstName} ${teacher.lastName} (${teacher.teacherId})`}
        action={
          <Button variant="outline-secondary" onClick={() => navigate('/teachers')}>
            Back to List
          </Button>
        }
      />
      <Card className="mb-4">
        <Card.Body>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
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
              </div>
              <div className="col-md-6">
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
            </div>
            <div className="mt-3">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Allocating...' : 'Allocate'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <h5>Current Allocations</h5>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Class</th>
                <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {allocations.length === 0 ? (
                <tr>
                  <td colSpan="2" className="text-center">No allocations found</td>
                </tr>
              ) : (
                allocations.map((allocation) => (
                  <tr key={allocation.id}>
                    <td>{allocation.class}</td>
                    <td>{allocation.subject}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TeacherAllocation;

