import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate a brief loading state for better UX
    setTimeout(() => {
      // Directly navigate to dashboard without authentication
      navigate('/dashboard');
      setLoading(false);
    }, 500);
  };

  const handleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="login-page">
      <Container fluid className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
        <Row className="w-100">
          <Col md={5} lg={4} xl={4} className="mx-auto">
            <Card className="login-card shadow-lg">
              <Card.Body className="p-5">
                {/* Logo/Icon Section */}
                <div className="text-center mb-4">
                  <div className="login-icon mb-3">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#4A90E2"/>
                      <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#4A90E2"/>
                      <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#4A90E2"/>
                    </svg>
                  </div>
                  <h2 className="login-title mb-2">Welcome Back</h2>
                  <p className="login-subtitle text-muted">Sign in to your account to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-envelope me-2"></i>Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="form-control-lg"
                      label=""
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold d-flex align-items-center">
                      <i className="bi bi-lock me-2"></i>Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="form-control-lg"
                      label=""
                    />
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="rememberMe" />
                      <label className="form-check-label" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>
                    <Link to="#" className="text-decoration-none forgot-password-link">
                      Forgot password?
                    </Link>
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="w-100 mb-3 login-button"
                    size="lg"
                    onClick={handleSignIn}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Signing in...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Sign In
                      </>
                    )}
                  </Button>
                  
                  <div className="divider my-4">
                    <span className="divider-text">or</span>
                  </div>
                  
                  <div className="text-center">
                    <p className="mb-3 text-muted">
                      Don't have an account?{' '}
                      <Link to="/signup" className="signup-link fw-semibold">
                        Create Account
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

export default Login;

