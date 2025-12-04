import React from "react";
import { Row, Col, Card } from "react-bootstrap";

const expertise = [
  {
    title: "Marketing & Growth",
    desc: "From brand positioning to performance campaigns, fuel your visibility and demand.",
  },
  {
    title: "Product & Technology",
    desc: "Build, scale, and secure your tech with agile engineering and cloud support.",
  },
  {
    title: "Legal & Compliance",
    desc: "Robust legal frameworks to safeguard your venture.",
  },
  {
    title: "People & Culture",
    desc: "HR support to attract, nurture, and retain talent.",
  },
];

const ExpertiseSection = () => (
  <section className="container py-5 fade-in" id="expertise">
    <h2 className="mb-4">Integrated Expertise</h2>
    <Row>
      {expertise.map((exp, idx) => (
        <Col md={3} sm={6} xs={12} key={idx} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>{exp.title}</Card.Title>
              <Card.Text>{exp.desc}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </section>
);

export default ExpertiseSection;
