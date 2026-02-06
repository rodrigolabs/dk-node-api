const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Função para formatar data no formato YYYY-mm-dd HH:ii:ss
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// Endpoint principal
app.get('/', (req, res) => {
  const hostname = os.hostname();
  const currentDateTime = formatDate(new Date());
  
  res.json({
    host: hostname,
    datetime: currentDateTime
  });
});

// Endpoint health-check
app.get('/health-check', (req, res) => {
  res.json({
    message: 'up'
  });
});

// Endpoint down
app.get('/down', (req, res) => {
  res.json({
    message: 'Servidor sendo encerrado...'
  });
  
  // Encerra o servidor após enviar a resposta
  setTimeout(() => {
    process.exit(1);
  }, 100);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
