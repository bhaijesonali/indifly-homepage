import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";

const blogs = [
  { title: "Lorem Ipsum blog Title", desc: "Lorem Ipsum Subtext Title" },
  { title: "Lorem Ipsum blog Title", desc: "Lorem Ipsum Subtext Title" },
  { title: "Lorem Ipsum blog Title", desc: "Lorem Ipsum Subtext Title" },
];

const INDsightsSection = () => (
  <section className="container py-5 fade-in" id="indsights">
    <h2 className="mb-4">INDsights</h2>
    <Row>
      {blogs.map((blog, idx) => (
        <Col md={4} sm={6} xs={12} key={idx} className="mb-3">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>{blog.title}</Card.Title>
              <Card.Text>{blog.desc}</Card.Text>
              <Button variant="primary">Read more</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </section>
);

export default INDsightsSection;
