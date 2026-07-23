import React from "react";
import { Navbar, Container, Nav, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">

        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>My React App</Navbar.Brand>
            <Nav>
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1 className="text-center">Welcome to React Bootstrap</h1>
        </Container>

        {/* Cards */}
        <Container className="d-flex justify-content-around mt-4">

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card One</Card.Title>
              <Card.Text>
                This is the first card.
              </Card.Text>
              <Button variant="primary">Learn More</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card Two</Card.Title>
              <Card.Text>
                This is the second card.
              </Card.Text>
              <Button variant="success">Learn More</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card Three</Card.Title>
              <Card.Text>
                This is the third card.
              </Card.Text>
              <Button variant="warning">Learn More</Button>
            </Card.Body>
          </Card>

        </Container>

      </div>
    </>
  );
}

export default App;