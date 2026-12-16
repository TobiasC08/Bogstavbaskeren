const GameManager = require("./game/rumstyring");

function erGyldigtNavn(name) {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.trim().length <= 20
  );
}

function registerSocketHandlers(io) {
  const gameManager = new GameManager();

  io.on("connection", (socket) => {
    socket.on("opretRum", (name) => {
      if (!erGyldigtNavn(name)) {
        socket.emit("fejl", "Skriv et navn på 1-20 tegn.");
        return;
      }

      const rum = gameManager.opretRum(name.trim(), socket.id);

      socket.join(rum.rumkode);
      socket.emit("rumKlar", rum.rumkode, rum.spillernummer);

      io.to(rum.rumkode).emit(
        "spilstatus",
        gameManager.getSpilstatus(rum.rumkode)
      );
    });

    socket.on("joinRum", (name, rumkode) => {
      if (!erGyldigtNavn(name)) {
        socket.emit("fejl", "Skriv et navn på 1-20 tegn.");
        return;
      }

      if (typeof rumkode !== "string" || rumkode.trim().length !== 4) {
        socket.emit("fejl", "Rumkoden skal være på 4 tegn.");
        return;
      }

      const rum = gameManager.joinRum(name.trim(), rumkode.trim(), socket.id);

      if (rum.fejl) {
        socket.emit("fejl", rum.fejl);
        return;
      }

      socket.join(rum.rumkode);
      socket.emit("rumKlar", rum.rumkode, rum.spillernummer);

      io.to(rum.rumkode).emit(
        "spilstatus",
        gameManager.getSpilstatus(rum.rumkode)
      );
    });
  });
}

module.exports = { registerSocketHandlers };