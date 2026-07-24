import React from 'react';
import { Navbar, Container, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <React.Fragment>
      <div className="App">
        {/* Navbar component */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">React-Bootstrap Challenge</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container>
          <h1 className="text-center mb-4">My First React App</h1>
          
          {/* 3 Cards */}
          <Row>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop" />
                <Card.Body>
                  <Card.Title>React Concepts</Card.Title>
                  <Card.Text>
                    Learning about Components, JSX, and Props to build interactive user interfaces efficiently.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=600&auto=format&fit=crop" />
                <Card.Body>
                  <Card.Title>React Bootstrap</Card.Title>
                  <Card.Text>
                    Using pre-built, styled components to rapidly develop responsive, mobile-first web applications.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" />
                <Card.Body>
                  <Card.Title>Clean Code</Card.Title>
                  <Card.Text>
                    Deleting unnecessary boilerplate files to keep the project clean and focused on essential code.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;
