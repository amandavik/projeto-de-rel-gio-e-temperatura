// ===== RELÓGIO =====
// Atualiza a hora na tela a cada 1 segundo

function atualizarRelogio() {
    const agora = new Date();
    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");
  
    document.getElementById("relogio").textContent = horas + ":" + minutos + ":" + segundos;
  }
  
  setInterval(atualizarRelogio, 1000);
  atualizarRelogio();
  
  
  // ===== TEMPERATURA =====
  // Busca a temperatura de Campinas usando a API Open-Meteo (gratuita, sem chave)
  
  const latitude = -22.9099;
  const longitude = -47.0626;
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current_weather=true";
  
  fetch(url)
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {
      const temperatura = dados.current_weather.temperature;
      document.getElementById("temperatura").textContent = temperatura;
    })
    .catch(function (erro) {
      document.getElementById("temperatura").textContent = "erro";
      console.log("Erro ao buscar temperatura:", erro);
    });