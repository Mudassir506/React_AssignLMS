import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const PageHeader = ({ title, subtitle, action }) => {
  return (
    <Container fluid className="mb-4">
      <Row className="align-items-center">
        <Col>
          <h1 className="mb-2">{title}</h1>
          {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
        </Col>
        {action && <Col xs="auto">{action}</Col>}
      </Row>
    </Container>
  );
};

export default PageHeader;
