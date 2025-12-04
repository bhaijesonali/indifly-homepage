import React from "react";
import { Row, Col, Card } from "react-bootstrap";

const sectors = [
  { title: "Payments", desc: "Seamless digital payments for everyone." },
  {
    title: "Financial Services",
    desc: "Secure financial tools for individuals.",
  },
  { title: "ONDC Logistics", desc: "Reliable logistics for digital commerce." },
  { title: "Indipe", desc: "Innovative solutions for emerging businesses." },
  { title: "Indiconnect", desc: "Connecting brands and users efficiently." },
  { title: "IndiNXT", desc: "Next-gen technology solutions." },
];

const SectorsSection = () => (
  <section className="container py-5" id="ventures">
    <h2 className="mb-4">Our Sectors</h2>
    <Row>
      {sectors.map((sector, idx) => (
        <Col md={4} sm={6} xs={12} key={idx} className="mb-3">
          <Card className="h-100 fade-in">
            <Card.Body>
              <Card.Title>{sector.title}</Card.Title>
              <Card.Text>{sector.desc}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </section>
);

export default SectorsSection;
