import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import Select from './Select';

// Fallback options for different collections
const getFallbackOptions = (collectionName) => {
  const fallbacks = {
    classes: [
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
    ],
    subjects: [
      { value: '1', label: 'Mathematics' },
      { value: '2', label: 'English' },
      { value: '3', label: 'Science' },
      { value: '4', label: 'History' },
      { value: '5', label: 'Geography' },
      { value: '6', label: 'Computer Science' },
      { value: '7', label: 'Physics' },
      { value: '8', label: 'Chemistry' },
      { value: '9', label: 'Biology' }
    ],
    teachers: [
      { value: '1', label: 'Teacher 1' },
      { value: '2', label: 'Teacher 2' },
      { value: '3', label: 'Teacher 3' }
    ],
    students: [
      { value: '1', label: 'Student 1' },
      { value: '2', label: 'Student 2' },
      { value: '3', label: 'Student 3' }
    ],
    examSchedules: [
      { value: '1', label: 'Mid Term Exam' },
      { value: '2', label: 'Final Exam' },
      { value: '3', label: 'Quiz 1' }
    ],
    feeStructures: [
      { value: '1', label: 'Tuition Fee' },
      { value: '2', label: 'Library Fee' },
      { value: '3', label: 'Lab Fee' }
    ]
  };
  return fallbacks[collectionName] || [];
};

const SelectWithFirebaseDatabase = ({ 
  collectionName, 
  label, 
  value, 
  onChange, 
  valueField = 'id',
  labelField = 'name',
  placeholder,
  required,
  error,
  filter,
  ...props 
}) => {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setUseFallback(false);
        
        // Check if Firebase is configured
        if (!db || !collectionName) {
          throw new Error('Firebase not configured');
        }
        
        const querySnapshot = await getDocs(collection(db, collectionName));
        const data = [];
        querySnapshot.forEach((doc) => {
          const docData = { id: doc.id, ...doc.data() };
          if (!filter || filter(docData)) {
            data.push({
              value: docData[valueField] || doc.id,
              label: docData[labelField] || docData.name || doc.id
            });
          }
        });
        
        if (data.length > 0) {
          setOptions(data);
        } else {
          // Use fallback if no data found
          setOptions(getFallbackOptions(collectionName));
          setUseFallback(true);
        }
      } catch (error) {
        console.error('Error fetching data from Firebase, using fallback options:', error);
        // Use fallback options if Firebase fails
        setOptions(getFallbackOptions(collectionName));
        setUseFallback(true);
      } finally {
        setLoading(false);
      }
    };

    if (collectionName) {
      fetchData();
    }
  }, [collectionName, valueField, labelField, filter]);

  return (
    <Select
      label={label}
      value={value}
      onChange={onChange}
      options={options}
      placeholder={loading ? 'Loading...' : (useFallback ? `${placeholder || 'Select'} (Demo)` : placeholder)}
      required={required}
      error={error}
      disabled={loading}
      {...props}
    />
  );
};

export default SelectWithFirebaseDatabase;
