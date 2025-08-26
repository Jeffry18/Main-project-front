import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";

const BMICal = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(bmiValue);
      determineCategory(bmiValue);
    }
  };

  const determineCategory = (bmiValue) => {
    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue >= 18.5 && bmiValue < 24.99) {
      setCategory("Normal weight");
    } else if (bmiValue >= 25 && bmiValue < 29.99) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4 fw-bolder">BMI Calculator</h2>
      <Form style={{fontWeight:'1000', fontSize:'20px'}}>
        <Form.Group className="mb-4">
          <Form.Label>Weight (kg)</Form.Label>
          <Form.Control
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in kg"
          />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>Height (cm)</Form.Label>
          <Form.Control
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height in cm"
          />
        </Form.Group>
        <Button variant="primary" onClick={calculateBMI} className="w-100">
          Calculate BMI
        </Button>
      </Form>
      {bmi && (
        <Alert variant="info" className="mt-3 text-center">
          <h4>BMI: {bmi}</h4>
          <p>Category: {category}</p>
        </Alert>
      )}
    </Container>
  );
};

export default BMICal;
