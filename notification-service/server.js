const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4003;

app.use(cors());
app.use(express.json());

// Stockage temporaire des notifications
let notifications = [
  {
    id: 1,
    message: "Bienvenue dans le service de notifications Smart Clinic",
    type: "INFO",
  },
];

// Route de test
app.get("/", (req, res) => {
  res.json({
    message: "Notification Service is running",
  });
});

// Récupérer toutes les notifications
app.get("/notifications", (req, res) => {
  res.json(notifications);
});

// Simuler la réception d’un événement Kafka
app.post("/simulate-appointment-created", (req, res) => {
  const { patientId, date, doctor } = req.body;

  const notification = {
    id: Date.now(),
    message: `Rendez-vous créé pour le patient ${patientId} avec ${doctor} le ${date}`,
    type: "APPOINTMENT_CREATED",
  };

  notifications.push(notification);

  res.status(201).json({
    message: "Notification created from simulated Kafka event",
    notification,
  });
});

app.listen(PORT, () => {
  console.log(`Notification Service running on http://localhost:${PORT}`);
});