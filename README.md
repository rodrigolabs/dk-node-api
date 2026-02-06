# API Node

API Node.js com Express contendo 3 endpoints para demonstração.

## Endpoints

### `GET /`
Endpoint principal que retorna informações do servidor.

**Resposta:**
```json
{
  "host": "nome-do-servidor",
  "datetime": "2026-02-06 14:30:45"
}
```

### `GET /health-check`
Endpoint de verificação de saúde da aplicação.

**Resposta:**
```json
{
  "message": "up"
}
```

### `GET /down`
Endpoint que encerra o servidor propositalmente (útil para testes de resiliência).

**Resposta:**
```json
{
  "message": "Servidor sendo encerrado..."
}
```

## Instalação e Execução Local

### Instalar dependências
```bash
npm install
```

### Executar em modo produção
```bash
npm start
```

### Executar em modo desenvolvimento (com nodemon)
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

## Docker

### Buildar a imagem
```bash
docker build -t dk-node-api .
```

### Rodar o container
```bash
docker run -p 3000:3000 dk-node-api
```

### Rodar em background
```bash
docker run -d -p 3000:3000 --name dk-node-api-container dk-node-api
```

### Ver logs do container
```bash
docker logs dk-node-api-container
```

### Parar o container
```bash
docker stop dk-node-api-container
```

### Remover o container
```bash
docker rm dk-node-api-container
```

## Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
PORT=3000
NODE_ENV=development
```

## Healthcheck

O Dockerfile inclui um healthcheck que verifica o endpoint `/health-check` a cada 30 segundos para garantir que o container está saudável.
