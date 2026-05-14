const { patientClient, appointmentClient } = require("./grpcClient");

const typeDefs = `#graphql

type Patient {
  id: ID!
  nom: String!
  email: String!
  telephone: String!
}

type Appointment {
  id: ID!
  patient_id: Int!
  date: String!
  doctor: String!
  status: String!
}

type Query {
  getAllPatients: [Patient]
  getPatient(id: ID!): Patient
  getAllAppointments: [Appointment]
}

type Mutation {
  createPatient(
    nom: String!
    email: String!
    telephone: String!
  ): Patient

  createAppointment(
    patient_id: Int!
    date: String!
    doctor: String!
    status: String!
  ): Appointment
}
`;

const resolvers = {
  Query: {
    getAllPatients: () => patientClient.getAllPatients(),

    getPatient: (_, { id }) =>
      patientClient.getPatientById(id),

    getAllAppointments: () =>
      appointmentClient.getAllAppointments(),
  },

  Mutation: {
    createPatient: (_, args) =>
      patientClient.createPatient(args),

    createAppointment: (_, args) =>
      appointmentClient.createAppointment(args),
  },
};

module.exports = {
  typeDefs,
  resolvers,
};