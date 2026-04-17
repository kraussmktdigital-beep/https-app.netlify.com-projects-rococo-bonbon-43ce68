console.log("APP JS CARREGOU");

firebase.auth().onAuthStateChanged(user => {

  if(!user){
    window.location.href = "index.html";
    return;
  }

  console.log("LOGADO:", user.email);

});