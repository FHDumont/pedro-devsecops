# Calculadora API — DevSecOps (Node.js)

API HTTP simples em **Express** para demonstrar práticas de **DevSecOps**: validação de entradas, cabeçalhos de segurança (`helmet`), limite de pedidos, testes automatizados, análise de dependências (**SCA**), lint e **CI/CD** com **GitHub Actions** (e opcionalmente GitLab ou Jenkins). O deploy de exemplo previsto é **AWS EC2** com **Docker**.

## Requisitos

- [Node.js](https://nodejs.org/) **20+**
- [npm](https://docs.npmjs.com/cli/v10/commands/npm-ci) (para `npm ci` no CI)
- [Docker](https://docs.docker.com/get-docker/) (opcional, para correr em contentor)

## Arranque rápido (local)

```bash
git clone <url-do-teu-repositório>
cd pedro-devsecops
npm ci
cp .env.example .env   # opcional: ajustar PORT
npm start
```

A API fica em `http://localhost:3000` (ou na porta definida em `PORT`).

Modo desenvolvimento (reinício automático ao alterar ficheiros):

```bash
npm run dev
```

## Endpoints

Todos os parâmetros numéricos são passados na query string: `?a=<número>&b=<número>`.

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/` | Ajuda (lista de endpoints) |
| `GET` | `/soma` | `a + b` |
| `GET` | `/subtracao` | `a - b` |
| `GET` | `/multiplicacao` | `a × b` |
| `GET` | `/divisao` | `a ÷ b` (divisão por zero → `400`) |

### Exemplos

```bash
curl "http://localhost:3000/"
curl "http://localhost:3000/soma?a=2&b=3"
curl "http://localhost:3000/divisao?a=10&b=2"
```

## Scripts npm

| Comando | Função |
|---------|--------|
| `npm start` | Sobe o servidor |
| `npm run dev` | Servidor com `--watch` |
| `npm test` | Testes (Node test runner + supertest) |
| `npm run lint` | ESLint |
| `npm run audit` | `npm audit --audit-level=high` |

## Docker

```bash
docker build -t calculadora-api:local .
docker run --rm -p 3000:3000 calculadora-api:local
```

A imagem corre como utilizador não privilegiado e inclui `HEALTHCHECK` na porta interna `3000`.

## CI/CD

### GitHub Actions (recomendado para começar)

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) corre em **push** e **pull request** para as branches `main` e `master`:

1. `npm ci`
2. `npm audit --audit-level=high`
3. `npm run lint`
4. `npm test`
5. `docker build` (validação da imagem)

Após fazer push para o GitHub, consulta o separador **Actions** do repositório para ver o estado do pipeline.

### GitLab CI

Ficheiro [`.gitlab-ci.yml`](.gitlab-ci.yml) com estágios **test** → **build** → **deploy**:

1. **test** — `npm ci`, `npm audit`, lint, testes  
2. **build** — `docker build` e push para o **Container Registry** do projeto (`$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA` e `latest`) — só em `main` / `master`  
3. **deploy** — `scp` do script [`scripts/gitlab-ec2-deploy.sh`](scripts/gitlab-ec2-deploy.sh) para a EC2 e execução por SSH: login no registry, `docker pull`, reinício do contentor `calculadora` na porta `80` — só em `main` / `master`

Configura no GitLab **Settings → CI/CD → Variables** (lista completa no cabeçalho do YAML): `EC2_HOST`, `EC2_USER`, `SSH_PRIVATE_KEY` (tipo **File**), `REGISTRY_DEPLOY_USER` e `REGISTRY_DEPLOY_PASSWORD` (Deploy Token com *read_registry* para a EC2 poder fazer pull). Na instância, o utilizador SSH deve conseguir correr `docker` (grupo `docker` ou equivalente).

### Jenkins (opcional)

O [`Jenkinsfile`](Jenkinsfile) é uma alternativa quando existe um servidor Jenkins; comenta no topo do ficheiro onde estão as opções mais simples.

## AWS EC2 (ideia de deploy)

1. Criar uma instância EC2 (por exemplo Amazon Linux 2023) com grupo de segurança que permita **apenas** o tráfego necessário (ex.: `80`/`443` para a API, **evitar** SSH aberto a `0.0.0.0/0` em trabalhos reais — restringir ao teu IP).
2. Instalar Docker na instância ou usar o script de exemplo [`scripts/ec2-docker-bootstrap.sh`](scripts/ec2-docker-bootstrap.sh) como ponto de partida.
3. Publicar a imagem num registo (ex.: **Amazon ECR**) e fazer `docker pull` + `docker run` na EC2, ou integrar esse passo num job de deploy no CI (com segredos em **GitHub Actions Secrets**, nunca no código).

## Estrutura do repositório

```
├── src/
│   ├── server.js           # Express, helmet, rate limit
│   ├── routes/calculator.js
│   └── lib/validate.js
├── test/
│   └── api.test.js
├── scripts/
│   ├── ec2-docker-bootstrap.sh
│   └── gitlab-ec2-deploy.sh   # usado pelo deploy no GitLab CI
├── .github/workflows/ci.yml
├── .gitlab-ci.yml
├── Dockerfile
├── Jenkinsfile
├── package.json
└── README.md
```

## Segurança (resumo)

- Entradas validadas e limitadas em magnitude; divisão por zero rejeitada.
- Sem segredos no repositório: usa variáveis de ambiente e *secrets* da plataforma de CI.
- Dependências verificadas no pipeline com `npm audit`.

## Licença

MIT — ajusta conforme as regras do teu curso ou remove esta secção se o repositório for só para entrega interna.
