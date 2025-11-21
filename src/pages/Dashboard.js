import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const menuItems = [
    { 
      title: 'Students', 
      icon: '👥', 
      path: '/students', 
      color: '#1976d2',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      count: '0',
      description: 'Manage student records'
    },
    { 
      title: 'Teachers', 
      icon: '👨‍🏫', 
      path: '/teachers', 
      color: '#2e7d32',
      gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      count: '0',
      description: 'Manage teacher information'
    },
    { 
      title: 'Subjects', 
      icon: '📚', 
      path: '/subjects', 
      color: '#ed6c02',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      count: '0',
      description: 'Manage subject details'
    },
    { 
      title: 'School', 
      icon: '🏫', 
      path: '/school', 
      color: '#9c27b0',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      count: '1',
      description: 'School registration'
    },
    { 
      title: 'Syllabus', 
      icon: '📖', 
      path: '/syllabus', 
      color: '#d32f2f',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      count: '0',
      description: 'Create and manage syllabus'
    },
    { 
      title: 'Classes', 
      icon: '🏛️', 
      path: '/classes', 
      color: '#0288d1',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      count: '0',
      description: 'Manage class information'
    },
    { 
      title: 'Fees', 
      icon: '💰', 
      path: '/fees', 
      color: '#388e3c',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      count: '0',
      description: 'Fee structure and payments'
    },
    { 
      title: 'Admission', 
      icon: '📝', 
      path: '/admission', 
      color: '#7b1fa2',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      count: '0',
      description: 'Student admission process'
    },
    { 
      title: 'Exams', 
      icon: '📊', 
      path: '/exams', 
      color: '#f57c00',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      count: '0',
      description: 'Schedule and manage exams'
    },
  ];

  const stats = [
    { label: 'Total Students', value: '0', icon: '👥', color: '#667eea' },
    { label: 'Total Teachers', value: '0', icon: '👨‍🏫', color: '#11998e' },
    { label: 'Active Classes', value: '0', icon: '🏛️', color: '#f5576c' },
    { label: 'Total Subjects', value: '0', icon: '📚', color: '#4facfe' },
  ];

  return (
    <div className="dashboard-page">
      {/* Header Section */}
      <div className="dashboard-header">
        <Container fluid>
          <Row className="align-items-center">
            <Col>
              <div className="dashboard-welcome">
                <h1 className="dashboard-title">Welcome Back! 👋</h1>
                <p className="dashboard-subtitle">Here's what's happening with your school today</p>
              </div>
            </Col>
            <Col xs="auto">
              <Button 
                variant="outline-light" 
                onClick={handleLogout}
                className="logout-btn"
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      <Container fluid className="dashboard-content">
        {/* Statistics Cards */}
        <Row className="mb-4">
          {stats.map((stat, index) => (
            <Col md={3} sm={6} key={index} className="mb-3">
              <Card className="stat-card h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="stat-label mb-1">{stat.label}</p>
                      <h3 className="stat-value mb-0">{stat.value}</h3>
                    </div>
                    <div className="stat-icon" style={{ color: stat.color }}>
                      <span style={{ fontSize: '2.5rem' }}>{stat.icon}</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Quick Actions Section */}
        <div className="mb-4">
          <h3 className="section-title">
            <i className="bi bi-grid-3x3-gap me-2"></i>
            Quick Actions
          </h3>
          <p className="section-subtitle text-muted">Access all modules from here</p>
        </div>

        {/* Menu Cards */}
        <Row>
          {menuItems.map((item, index) => (
            <Col md={4} lg={3} key={index} className="mb-4">
              <Card 
                className="menu-card h-100"
                onClick={() => navigate(item.path)}
                style={{ 
                  background: item.gradient,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <Card.Body className="d-flex flex-column">
                  <div className="menu-card-header">
                    <div className="menu-icon-wrapper">
                      <span className="menu-icon">{item.icon}</span>
                    </div>
                    {item.count !== '0' && (
                      <Badge bg="light" text="dark" className="menu-badge">
                        {item.count}
                      </Badge>
                    )}
                  </div>
                  <div className="menu-card-content">
                    <h5 className="menu-title">{item.title}</h5>
                    <p className="menu-description">{item.description}</p>
                  </div>
                  <div className="menu-card-footer">
                    <span className="menu-link">
                      Open <i className="bi bi-arrow-right ms-1"></i>
                    </span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard;
