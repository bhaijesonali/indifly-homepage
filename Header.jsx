import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

const Header = () => (
  <Navbar expand="lg" bg="light" variant="light" sticky="top">
    <Container>
      <Navbar.Brand href="#">Indifly Ventures</Navbar.Brand>
      <Navbar.Toggle aria-controls="navbar-nav" />
      <Navbar.Collapse id="navbar-nav">
        <Nav className="ms-auto">
          <Nav.Link href="#ventures">Ventures</Nav.Link>
          <Nav.Link href="#indsights">INDsights</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default Header;
