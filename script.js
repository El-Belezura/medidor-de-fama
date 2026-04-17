const data = [
  {
    nome: "Kael, o Fragmentado",
    faccoes: [
      {
        nome: "Ordem do Véu",
        valor: 75,
        historico: [
          "+30 selou uma fenda dimensional",
          "+20 protegeu um artefato ancestral"
        ]
      },
      {
        nome: "Consórcio do Vazio",
        valor: -60,
        historico: [
          "-40 destruiu um portal instável",
          "-20 traiu um emissário"
        ]
      }
    ]
  },
  {
    nome: "Lyra das Mil Faces",
    faccoes: [
      {
        nome: "Círculo de Ether",
        valor: 85,
        historico: [
          "+50 manipulou linhas do destino",
          "+35 enganou uma entidade superior"
        ]
      },
      {
        nome: "Inquisição Prismática",
        valor: -30,
        historico: [
          "-30 uso ilegal de magia proibida"
        ]
      }
    ]
  }
];

function getTitulo(valor) {
  if (valor >= 80) return "Avatar da Facção";
  if (valor >= 50) return "Campeão";
  if (valor >= 10) return "Aliado";
  if (valor > -10) return "Neutro";
  if (valor > -50) return "Suspeito";
  if (valor > -80) return "Inimigo";
  return "Anomalia Caçada";
}

const container = document.getElementById("container");

data.forEach(player => {
  const divPlayer = document.createElement("div");
  divPlayer.className = "player";

  const title = document.createElement("h2");
  title.textContent = player.nome;
  divPlayer.appendChild(title);

  player.faccoes.forEach(f => {
    const divFaction = document.createElement("div");
    divFaction.className = "faction";

    const label = document.createElement("p");
    label.innerHTML = `<strong>${f.nome}</strong> — ${getTitulo(f.valor)} (${f.valor})`;
    divFaction.appendChild(label);

    const bar = document.createElement("div");
    bar.className = "bar";

    const fill = document.createElement("div");
    fill.className = "fill";

    let width = Math.abs(f.valor);
    fill.style.width = width + "%";

    if (f.valor >= 0) {
      fill.style.background = "linear-gradient(90deg, #00ffcc, #00cc66)";
      fill.textContent = "Fama";
    } else {
      fill.style.background = "linear-gradient(90deg, #ff4d4d, #990000)";
      fill.textContent = "Infâmia";
    }

    bar.appendChild(fill);
    divFaction.appendChild(bar);

    // HISTÓRICO
    const log = document.createElement("div");
    log.className = "log";
    log.innerHTML = f.historico.map(h => `• ${h}`).join("<br>");

    divFaction.appendChild(log);
    divPlayer.appendChild(divFaction);
  });

  container.appendChild(divPlayer);
});