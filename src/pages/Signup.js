import React, { useState } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    // Simulate a brief loading state for better UX
    setTimeout(() => {
      navigate('/dashboard');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="signup-page">
      <Container fluid className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
        <Row className="w-100">
          <Col md={6} lg={5} xl={4} className="mx-auto">
            <Card className="signup-card shadow-lg">
              <Card.Body className="p-5">
                {/* Logo/Icon Section */}
                <div className="text-center mb-4">
                  <div className="signup-icon mb-3">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#4A90E2"/>
                      <path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#4A90E2"/>
                    </svg>
                  </div>
                  <h2 className="signup-title mb-2">Create Account</h2>
                  <p className="signup-subtitle text-muted">Join us and start managing your school</p>
                </div>

                <form onSubmit={handleSubmit} className="signup-form">
                  <div className="mb-3">
                    <label htmlFor="fullName" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-person me-2"></i>Full Name
                    </label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="form-control-lg"
                      label=""
                    />
                    {errors.fullName && <div className="text-danger small mt-1">{errors.fullName}</div>}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-envelope me-2"></i>Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="form-control-lg"
                      label=""
                    />
                    {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-lock me-2"></i>Password
                    </label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Minimum 6 characters"
                      className="form-control-lg"
                      label=""
                    />
                    {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
                    <div className="password-strength mt-2">
                      <div className={`strength-bar ${formData.password.length >= 6 ? 'strong' : formData.password.length >= 4 ? 'medium' : formData.password.length > 0 ? 'weak' : ''}`}></div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-lock-fill me-2"></i>Confirm Password
                    </label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-enter your password"
                      className="form-control-lg"
                      label=""
                    />
                    {errors.confirmPassword && <div className="text-danger small mt-1">{errors.confirmPassword}</div>}
                    {formData.confirmPassword && formData.password === formData.confirmPassword && (
                      <div className="text-success small mt-1">
                        <i className="bi bi-check-circle me-1"></i>Passwords match
                      </div>
                    )}
                  </div>

                  <div className="form-check mb-4">
                    <input className="form-check-input" type="checkbox" id="terms" required />
                    <label className="form-check-label" htmlFor="terms">
                      I agree to the <Link to="#" className="terms-link">Terms and Conditions</Link> and <Link to="#" className="terms-link">Privacy Policy</Link>
                    </label>
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="w-100 mb-3 signup-button"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-plus me-2"></i>
                        Create Account
                      </>
                    )}
                  </Button>
                  
                  <div className="divider my-4">
                    <span className="divider-text">or</span>
                  </div>
                  
                  <div className="text-center">
                    <p className="mb-3 text-muted">
                      Already have an account?{' '}
                      <Link to="/login" className="login-link fw-semibold">
                        Sign In
                      </Link>
                    </p>
                  </div>
                </form>
              </Card.Body>
            </Card>

            {/* Footer */}
            <div className="text-center mt-4">
              <p className="text-muted small">
                © 2024 Learning Management System. All rights reserved.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Signup;
