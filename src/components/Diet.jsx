import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Diet = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    age: "",
    gender: "",
    weight: "",
    height: "",
    condition: "",
  });

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    {
      sessionStorage.getItem("token")?
      navigate("/workout", { state: { userData } })// Navigate and pass data
      :
      alert('PLEASE LOGIN.....!!!')
    }  
  };

  

  return (
    <Container className="mt-5 mb-5" >
      <h2 className="text-center mb-3 fw-bolder">Personalized Diet Planner</h2>
      <Row className="justify-content-center" >
        <Col xs={6}>
          <Card className=" text-dark" style={{ border: 'none', fontWeight: '1500', fontSize: '20px' }}>
            <Form onSubmit={handleSubmit} >
              <Row >
                <Col lg={6}>
                  <Form.Group className="mb-4 " >
                    <Form.Label>Age</Form.Label>
                    <Form.Control type="number" name="age" value={userData.age} onChange={handleChange} required/>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="mb-4">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select name="gender" value={userData.gender} onChange={handleChange}>
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col lg={6}>
                  <Form.Group className="mb-4">
                    <Form.Label>Weight (kg)</Form.Label>
                    <Form.Control
                      type="number"
                      name="weight"
                      value={userData.weight}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="mb-4">
                    <Form.Label>Height (cm)</Form.Label>
                    <Form.Control
                      type="number"
                      name="height"
                      value={userData.height}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label>Medical Condition</Form.Label>
                <Form.Select name="condition" value={userData.condition} onChange={handleChange}>
                  <option value="">None</option>
                  <option value="diabetes">Diabetes</option>
                  <option value="high BP">High Blood Pressure</option>
                  <option value="cardiac">Cardiac Problems</option>
                </Form.Select>
              </Form.Group>

              {/* Show Type of Workout only if no medical condition is selected */}
              {userData.condition === "" && (
                <Form.Group className="mb-4">
                  <Form.Label>Type of Workout</Form.Label>
                  <Form.Select name="workoutType" value={userData.workoutType} onChange={handleChange}>
                    <option value="fitness">Fitness</option>
                    <option value="bodybuilding">Body Building</option>
                    <option value="cardio">Cardio</option>
                    <option value="fatcut">Fat Cut</option>
                  </Form.Select>
                </Form.Group>
              )}


              <Button variant="primary" type="submit" className="mb-5">
                Get My Diet Plan
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Diet;
