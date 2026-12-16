class GameManager {
  constructor() {
    this.rum = new Map();
  }

  opretRum(name, socketId) {
    const rumkode = this.lavRumkode();

    const rum = {
      rumkode,
      status: "venter",
      spillere: [
        {
          name,
          number: 1,
          socketId,
          online: true,
        },
      ],
      antalBogstaver: null,
      gaet: [],
      tur: 1,
      turSlutter: null,
      offlineSlutter: null,
      resultat: null,
    };

    this.rum.set(rumkode, rum);

    return {
      rumkode,
      spillernummer: 1,
    };
  }

  joinRum(name, rumkode, socketId) {
    const normaliseretRumkode = rumkode.trim().toUpperCase();
    const rum = this.rum.get(normaliseretRumkode);

    if (!rum) {
      return { fejl: "Rumkoden findes ikke." };
    }

    if (rum.spillere.length >= 2) {
      return { fejl: "Rummet er allerede fyldt." };
    }

    rum.spillere.push({
      name,
      number: 2,
      socketId,
      online: true,
    });

    return {
      rumkode: normaliseretRumkode,
      spillernummer: 2,
    };
  }

  getSpilstatus(rumkode) {
    const rum = this.rum.get(rumkode);

    if (!rum) {
      return null;
    }

    return {
      rumkode: rum.rumkode,
      status: rum.status,
      spillere: rum.spillere.map((spiller) => ({
        name: spiller.name,
        number: spiller.number,
        online: spiller.online,
      })),
      antalBogstaver: rum.antalBogstaver,
      gaet: rum.gaet,
      tur: rum.tur,
      turSlutter: rum.turSlutter,
      offlineSlutter: rum.offlineSlutter,
      resultat: rum.resultat,
    };
  }

  lavRumkode() {
    const tegn = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let rumkode = "";

    do {
      rumkode = "";

      for (let i = 0; i < 4; i += 1) {
        const index = Math.floor(Math.random() * tegn.length);
        rumkode += tegn[index];
      }
    } while (this.rum.has(rumkode));

    return rumkode;
  }
}

module.exports = GameManager;