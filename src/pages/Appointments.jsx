// AppointmentForm.jsx
import React, { useEffect, useState } from "react";
import { Container, Form, Button, Alert, Table } from "react-bootstrap";
import axios from "axios";

const AppointmentForm = () => {
  const [formData, setFormData] = useState({email:"", date: "", time: "" });
  const [appointments, setAppointments] = useState([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Fetch appointments
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:4000/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    try {
      const res = await axios.post("http://localhost:4000/appointments", formData);
      if (res.status === 200) {
        setSuccess(true);
        fetchAppointments(); // refresh table
        setFormData({email: "", date: "", time: "" }); // reset form
      }
    } catch (err) {
      setError("Failed to book appointment.");
    }
  };

  return (
    <Container className="mt-3">
      <h3 className="text-center mt-5 mb-4">Book Appointment</h3>

      {success && <Alert variant="success">Appointment booked and email sent!</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "auto" }}>
      <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" placeholder="Enter Your Email" value={formData.email} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Appointment Date</Form.Label>
          <Form.Control type="date" name="date" value={formData.date} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Appointment Time</Form.Label>
          <Form.Control type="time" name="time" value={formData.time} onChange={handleChange} required />
        </Form.Group>
        <Button variant="primary" type="submit" className="w-100">
          Book Appointment
        </Button>
      </Form>

      {/* Appointment Table */}
      <h4 className="mt-5 text-center">Booked Appointments</h4>
      
        <Table striped bordered hover responsive className="mt-3 w-50" style={{ maxWidth: "500px", margin: "auto" }}>
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">No appointments booked.</td>
              </tr>
            ) : (
              appointments.map((appt, index) => (
                <tr key={appt._id || index}>
                  <td>{index + 1}</td>
                  <td>{appt.date}</td>
                  <td>{appt.time}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
    </Container>
  );
};

export default AppointmentForm;
