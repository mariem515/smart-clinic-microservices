const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express4");
const {
  ApolloServerPluginLandingPageLocalDefault,
} = require("@apollo/server/plugin/landingPage/default");

const { typeDefs, resolvers } = require("./schema");
const { patientClient, appointmentClient } = require("./grpcClient");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// REST
app.get("/", (req, res) => {
  res.json({ message: "Smart Clinic API Gateway is running" });
});

app.get("/patients", (req, res) => {
  res.json(patientClient.getAllPatients());
});

app.get("/patients/:id", (req, res) => {
  res.json(patientClient.getPatientById(req.params.id));
});

app.post("/patients", (req, res) => {
  res.status(201).json(patientClient.createPatient(req.body));
});

app.get("/appointments", (req, res) => {
  res.json(appointmentClient.getAllAppointments());
});

app.post("/appointments", (req, res) => {
  res.status(201).json(appointmentClient.createAppointment(req.body));
});

// GraphQL
async function startServer() {
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    csrfPrevention: false,
    plugins: [ApolloServerPluginLandingPageLocalDefault({ embed: true })],
  });

  await apolloServer.start();

  app.use("/graphql", cors(), express.json(), expressMiddleware(apolloServer));

  app.listen(PORT, () => {
    console.log(`API Gateway running on http://localhost:${PORT}`);
    console.log(`GraphQL running on http://localhost:${PORT}/graphql`);
  });
}

startServer();