import React from "react";
import { Row, Col } from "react-bootstrap";

const metrics = [
  { value: "7+", label: "Companies" },
  { value: "3L+", label: "Partners" },
  { value: "1.26Cr+", label: "Customers" },
];

const MetricsSection = () => (
  <section className="container py-5 fade-in">
    <Row className="text-center">
      {metrics.map((metric, idx) => (
        <Col key={idx} md={4} sm={12}>
          <h3>{metric.value}</h3>
          <p>{metric.label}</p>
        </Col>
      ))}
    </Row>
  </section>
);

export default MetricsSection;
