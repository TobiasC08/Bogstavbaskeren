export function visLobby() {
  const app = document.querySelector("#app");

  if (!app) {
    throw new Error("App-området blev ikke fundet.");
  }

  app.innerHTML = `
    <main class="lobby">
      <header class="lobby-header">
        <p class="eyebrow">INSERT COIN</p>
        <h1>ORDBASKEREN</h1>
        <p class="game-summary">2 SPILLERE <span>·</span> 1 SKJULT ORD <span>·</span> 8 GÆT</p>
      </header>

      <div class="lobby-content">
        <section class="room-actions" aria-label="Opret eller deltag i et rum">
          <label class="sr-only" for="player-name">Dit navn</label>
          <input id="player-name" class="lobby-input" type="text" placeholder="DIT NAVN" maxlength="20" />
          <button class="create-button" type="button">OPRET RUM</button>

          <p class="or-divider">ELLER</p>

          <label class="sr-only" for="room-code">Rumkode</label>
          <input
            id="room-code"
            class="lobby-input room-code-input"
            type="text"
            placeholder="RUMKODE"
            maxlength="6"
            autocomplete="off"
          />
          <button class="join-button" type="button">JOIN RUM</button>
        </section>

        <section class="how-to-play" aria-labelledby="how-to-play-title">
          <h2 id="how-to-play-title">SÅDAN SPILLER DU</h2>
          <ol>
            <li><span>1</span><p>Samme skjulte ord til jer begge <small>(7-10 bogstaver)</small></p></li>
            <li><span>2</span><p>Gæt på skift: 4 gæt hver</p></li>
            <li><span>3</span><p>Alle ser alle gæt i realtid</p></li>
            <li><span>4</span><p>Første der rammer ordet vinder</p></li>
          </ol>
          <div class="color-legend" aria-label="Farvernes betydning">
            <span><i class="color-box green"></i> RIGTIG<br />PLADS</span>
            <span><i class="color-box yellow"></i> FORKERT<br />PLADS</span>
            <span><i class="color-box gray"></i> IKKE I<br />ORDET</span>
          </div>
        </section>
      </div>

      <p class="waiting-note">EFTER OPRET RUM: KODE <strong>------</strong> · VENTER PÅ SPILLER 2...</p>
    </main>
  `;
}