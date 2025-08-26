import React from "react";
import { Container, Card, Row, Col } from "react-bootstrap";
import { useLocation, Link } from "react-router-dom";
import DietImg1 from "../assets/DietImg1.jpg";
import workout from "../assets/workout.jpg";
import Workouts from "../components/Workouts";

const Workout = () => {
  const location = useLocation();
  const userData = location.state?.userData;

  // Function to calculate BMI (default to 22 if no data is provided)
  const calculateBMI = (weight, height) => {
    if (!weight || !height) return "22"; // Default BMI if data is missing
    return ((weight / (height * height)) * 10000).toFixed(1);
  };

  const bmi = userData ? calculateBMI(userData.weight, userData.height) : "22";

  // Default Diet Plan
  let dietPlan = {
    breakfast: "Oatmeal with fruits , nuts and water",
    lunch: "Grilled chicken with quinoa and steamed vegetables and water",
    dinner: "Salmon with roasted sweet potatoes , salad and water",
    snacks: "Greek yogurt with honey and nuts",
    
  };

  if (bmi > 25) {
    dietPlan = {
      breakfast: "Egg whites with whole grain toast and water",
      lunch: "Grilled fish with brown rice , veggies and water",
      dinner: "Salad with lean protein (chicken/tofu) and water",
      snacks: "Almonds and green tea",
      
    };
  }

  if (userData?.condition === "diabetes") {
    dietPlan = {
      breakfast: "Scrambled eggs with whole-wheat toast and water",
      lunch: "Grilled salmon with steamed vegetables and water",
      dinner: "Vegetable stir-fry with tofu and water",
      snacks: "Nuts and sugar-free yogurt",
      
    };
  } else if (userData?.condition === "high BP") {
    dietPlan = {
      breakfast: "Banana smoothie with chia seeds and water",
      lunch: "Grilled chicken with spinach , quinoa and water",
      dinner: "Lentil soup with mixed greens and water",
      snacks: "Low-sodium nuts and dark chocolate",
      
    };
  }

  // Default Workout Plan
  let workoutPlan = {
    exercises: ["Morning Walk (30 min)", "Light Yoga", "Stretching"],
    intensity: "Low",
  };

  if (bmi > 25) {
    workoutPlan = {
      exercises: ["Brisk Walking (45 min)", "Strength Training", "Cycling"],
      intensity: "Medium",
    };
  }

  if (userData?.condition === "diabetes") {
    workoutPlan = {
      exercises: ["Walking (30 min)", "Strength Training (3 days/week)", "Stretching"],
      intensity: "Medium",
    };
  }if (userData?.condition === "cardiac") {
    workoutPlan = {
      exercises: ["Yoga", "Breathing Exercises", "Light Cardio"],
      intensity: "Low",
    };
  }else if (userData?.condition === "high BP") {
    workoutPlan = {
      exercises: ["Yoga", "Breathing Exercises", "Light Cardio"],
      intensity: "Low",
    };
  }

  return (
    <div>
      {/* Diet Plan Section  */}
      <div style={{ backgroundImage: `url(${DietImg1})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "30px", }}
      >
        <Container>
          <h2 className="text-center mb-2 mt-4 text-dark fw-bolder">🥗 Your Personalized Diet Plan</h2>

          {userData ? (
            <Row className="justify-content-center">
              <Col md={8}>
                <Card className="p-4 ms-5 me-5 shadow-lg fw-bolder" style={{ border: 'none', fontSize: '20px' }}>
                  <h4>BMI: {bmi}</h4>
                  <p><strong>Breakfast:</strong> {dietPlan.breakfast}</p>
                  <p><strong>Lunch:</strong> {dietPlan.lunch}</p>
                  <p><strong>Dinner:</strong> {dietPlan.dinner}</p>
                  <p><strong>Snacks:</strong> {dietPlan.snacks}</p>
                </Card>
              </Col>
            </Row>
          ) : (
            <p className="text-white text-center">No diet plan available. <Link to="/#fill-form">Please fill out the form.</Link></p>
          )}
        </Container>
      </div>

      {/* Workout Plan Section */}
      <div style={{ backgroundImage: `url(${workout})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "30px", }}>
        <Container>
          <h2 className="text-center mb-4">Your Personalized Workout Plan</h2>

          <Row className="justify-content-center">
            <Col md={8}>
              <Card className="p-4 shadow-lg" style={{ border: 'none' }}>
                <h4>Recommended Daily Exercises:</h4>
                <ul>
                  {workoutPlan.exercises.map((exercise, index) => (
                    <li key={index}>{exercise}</li>
                  ))}
                </ul>
                <p><strong>Intensity Level:</strong> {workoutPlan.intensity}</p>
              </Card>
            </Col>
          </Row>
          <Row className="">
            <Col md={8}>
              <div className='me-5 ms-5 mb-5'>
                <Workouts />
              </div>
            </Col>
          </Row>
        </Container>
      </div>


    </div>
  );
};

export default Workout;
