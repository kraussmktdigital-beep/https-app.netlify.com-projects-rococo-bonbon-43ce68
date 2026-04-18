const firebaseConfig = {
  apiKey: "AIzaSyDPWszT1ekCHGhi_WG8RhzZe9LptBntomA",
  authDomain: "rotaexpertlite.firebaseapp.com",
  projectId: "rotaexpertlite"
};

firebase.initializeApp(firebaseConfig);

// 🔥 IMPORTANTE: mantém login salvo ao trocar de página
firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL)
  .then(() => {
    console.log("Persistência de login ativa");
  })
  .catch((error) => {
    console.log("Erro persistência:", error);
  });
