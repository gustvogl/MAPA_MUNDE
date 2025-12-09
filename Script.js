// Funções simples para fazer o mapa-múndi funcionar

// Objeto com informações sobre cada continente
const infoContinentes = {
    "america-norte": "América do Norte: lar das Montanhas Rochosas e do Rio Mississipi!",
    "america-sul": "América do Sul: onde ficam os Andes e a Floresta Amazônica!",
    "europa": "Europa: cheia de história, castelos e montanhas famosas como os Alpes!",
    "africa": "África: continente com o deserto do Saara e o famoso Rio Nilo!",
    "asia": "Ásia: o maior continente, com o Himalaia e o Monte Everest!",
    "australia-oceania": "Austrália e Oceania: terra dos cangurus e da Grande Barreira de Corais!"
};

// Ativar cliques no mapa
window.onload = () => {
    const areas = document.querySelectorAll('area');

    areas.forEach(area => {
        area.addEventListener('click', () => {
            const id = area.id;
            alert(infoContinentes[id] || "Informação não encontrada.");
        });
    });

    // Botão de geolocalização
    const localizaçãoBtn = document.getElementById('getLocation');

    localizaçãoBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            alert("Geolocalização não suportada pelo navegador.");
            return;
        }

        navigator.geolocation.getCurrentPosition(sucesso, erro);
    });
};

function sucesso(pos) {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    // Sistema simples baseado em latitude para estimar continente
    let continente = "";

    if (lat > 15 && lon < -30) continente = "América do Norte";
    else if (lat < 15 && lon < -30) continente = "América do Sul";
    else if (lat > 35 && lon > -10 && lon < 40) continente = "Europa";
    else if (lat < 35 && lat > -35 && lon > -20 && lon < 50) continente = "África";
    else if (lat > 5 && lon > 40) continente = "Ásia";
    else if (lat < 0 && lon > 110) continente = "Oceania";
    else continente = "Não identificado";

    alert(`Você está aproximadamente no continente: ${continente}`);
}

function erro() {
    alert("Não foi possível obter sua localização.");
}
