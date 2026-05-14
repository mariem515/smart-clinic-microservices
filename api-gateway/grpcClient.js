const grpc = require("@grpc/grpc-js");

/*
Pour l’instant on simule les appels gRPC.
Quand Najet terminera patient-service et appointment-service,
on branchera les vrais fichiers .proto ici.
*/

const patientClient = {
  getAllPatients: () => {
    return [
      {
        id: 1,
        nom: "Mariem Attia",
        email: "mariem@email.com",
        telephone: "22111222",
      },
      {
        id: 2,
        nom: "Najet Ben Ali",
        email: "najet@email.com",
        telephone: "55666777",
      },
    ];
  },

  getPatientById: (id) => {
    return {
      id: id,
      nom: "Patient Test",
      email: "patient@test.com",
      telephone: "99887766",
    };
  },

  createPatient: (data) => {
    return {
      id: Date.now(),
      ...data,
    };
  },
};

const appointmentClient = {
  getAllAppointments: () => {
    return [
      {
        id: 1,
        patient_id: 1,
        date: "2026-05-20",
        doctor: "Dr Ahmed",
        status: "confirmed",
      },
    ];
  },

  createAppointment: (data) => {
    return {
      id: Date.now(),
      ...data,
    };
  },
};

module.exports = {
  patientClient,
  appointmentClient,
};