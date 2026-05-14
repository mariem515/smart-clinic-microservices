const express = require("express");
const cors = require("cors");
const { Kafka } = require("kafkajs");

const app = express();
const PORT = 4003;

app.use(cors());
app.use(express.json());

// Kafka Consumer
const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({
  groupId: "notification-group",
});

// Stockage temporaire des notifications
let notifications = [
  {
    id: 1,
    message: "Bienvenue dans le service de notifications Smart Clinic",
    type: "INFO",
  },
];

// Connexion Kafka + écoute des événements
async function startConsumer() {
  await consumer.connect();
  console.log("Kafka Consumer connected");

  await consumer.subscribe({
    topic: "appointment-created",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const data = JSON.parse(message.value.toString());

      const notification = {
        id: Date.now(),
        message: `Rendez-vous créé pour le patient ${data.patientId} avec ${data.doctor} le ${data.date}`,
        type: "APPOINTMENT_CREATED",
      };

      notifications.push(notification);

      console.log("New notification received from Kafka:");
      console.log(notification);
    },
  });
}

startConsumer();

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

app.listen(PORT, () => {
  console.log(`Notification Service running on http://localhost:${PORT}`);
});