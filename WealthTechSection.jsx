import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";

const features = [
  "User-friendly mutual fund investments",
  "Secure UPI transactions",
  "Advanced portfolio tracking tools",
  "Personalized financial guidance",
  "Partner program for mutual fund distribution",
];

const WealthTechSection = () => (
  <section className="container py-5 fade-in" id="wealthtech">
    <h2 className="mb-4">Wealth Tech</h2>
    <Row>
      {features.map((feat, idx) => (
        <Col md={4} sm={6} xs={12} key={idx} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Text>{feat}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
    <div className="mt-4">
      <Button className="btn btn-primary btn-custom mx-2">
        Install the App
      </Button>
      <Button className="btn btn-secondary btn-custom mx-2">
        Explore More
      </Button>
    </div>
  </section>
);

export default WealthTechSection;
