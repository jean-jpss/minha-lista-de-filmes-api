# Minha Lista de Filmes: API (backend)

Backend da Atividade Individual 06 (App Full Stack) do curso de Análise e Desenvolvimento de Sistemas (ADS).

A API guarda os filmes da "Minha Lista de Filmes" em um banco MongoDB e oferece as rotas para cadastrar, listar, buscar, editar e excluir filmes. Ela é consumida pelo aplicativo mobile, que fica em um repositório separado (`minha-lista-de-filmes-app`).

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| Node.js | 20.19 ou superior | Ambiente de execução |
| Express | 5 | Servidor e rotas da API |
| Mongoose | 9 | Conexão com o MongoDB, modelo e validações |
| MongoDB | Atlas ou local | Banco de dados |
| cors | 2 | Libera o acesso à API a partir de outros endereços |
| dotenv | 18 | Lê as configurações do arquivo `.env` |

## Estrutura

```
minha-lista-de-filmes-api/
├── src/
│   ├── server.js          Cria o servidor, registra as rotas e trata os erros
│   ├── database.js        Conecta ao MongoDB
│   ├── models/
│   │   └── Filme.js       Modelo do filme e regras de validação
│   └── routes/
│       └── filmes.js      Rotas do CRUD
├── .env.example           Modelo das configurações (sem credenciais)
├── .gitignore
├── package.json
└── README.md
```

## Entidade Filme

| Campo | Tipo | Obrigatório | Regras |
|---|---|---|---|
| `titulo` | texto | sim | até 100 caracteres |
| `ano` | número inteiro | sim | de 1888 a 2100 |
| `diretor` | texto | não | |
| `genero` | texto | não | |
| `status` | texto | não | `Quero ver` (padrão) ou `Assistido` |
| `nota` | número inteiro | não | de 0 a 10, ou `null` |
| `poster` | texto | não | vazio ou link começando com `http://` ou `https://` |

O MongoDB também cria `_id`. O Mongoose adiciona `createdAt` e `updatedAt`.

## Rotas

| Método | Rota | O que faz | Resposta de sucesso |
|---|---|---|---|
| GET | `/` | Verifica se a API está no ar | 200 |
| GET | `/filmes` | Lista todos os filmes, do mais recente para o mais antigo | 200 com a lista |
| GET | `/filmes/:id` | Busca um filme pelo id | 200 com o filme |
| POST | `/filmes` | Cadastra um filme | 201 com o filme criado |
| PUT | `/filmes/:id` | Edita um filme | 200 com o filme atualizado |
| DELETE | `/filmes/:id` | Exclui um filme | 200 com `{ "mensagem": "Filme excluído com sucesso." }` |

Exemplo de corpo para `POST` e `PUT`:

```json
{
  "titulo": "A Viagem de Chihiro",
  "ano": 2001,
  "diretor": "Hayao Miyazaki",
  "genero": "Animação",
  "status": "Assistido",
  "nota": 10,
  "poster": ""
}
```

Respostas de erro (sempre no formato `{ "erro": "mensagem" }`):

| Código | Quando acontece | Exemplo de mensagem |
|---|---|---|
| 400 | Dados inválidos | `O título é obrigatório. A nota deve ser de 0 a 10.` |
| 400 | Id fora do formato do MongoDB | `Id inválido.` |
| 400 | Corpo que não é JSON | `O corpo da requisição não é um JSON válido.` |
| 404 | Filme não existe | `Filme não encontrado.` |
| 404 | Rota não existe | `Rota não encontrada.` |
| 500 | Erro inesperado | `Erro interno no servidor.` |

## Requisitos

- Node.js 20.19 ou superior (confira com `node -v`).
- Um banco MongoDB: no MongoDB Atlas (gratuito, na nuvem) ou instalado no computador.

## Configuração do banco de dados

Escolha uma das opções.

### Opção A: MongoDB Atlas (na nuvem, sem instalar nada)

1. Crie uma conta em https://www.mongodb.com/cloud/atlas e crie um cluster no plano gratuito (Free).
2. Na área de acesso ao banco (Database Access), crie um usuário com senha.
3. Na área de acesso pela rede (Network Access), adicione o seu endereço IP. Para testes, também é possível liberar qualquer endereço com `0.0.0.0/0`.
4. No cluster, clique em **Connect**, escolha a conexão por **Drivers** e copie o endereço que começa com `mongodb+srv://`.
5. No endereço copiado, troque `<db_password>` pela senha do usuário e coloque o nome do banco depois de `.mongodb.net/`. Exemplo:

```
mongodb+srv://joao:minhasenha@cluster0.abcde.mongodb.net/minha-lista-de-filmes?retryWrites=true&w=majority
```

### Opção B: MongoDB local

1. Instale o **MongoDB Community Server** pelo site oficial: https://www.mongodb.com/try/download/community
2. Durante a instalação no Windows, mantenha a opção de instalar como serviço. Assim o MongoDB inicia junto com o computador.
3. Use o endereço:

```
mongodb://127.0.0.1:27017/minha-lista-de-filmes
```

## Instalação e execução

1. Abra a pasta do projeto no VS Code e abra o terminal (`Ctrl + '`).
2. Instale as dependências:

```
npm install
```

3. Crie o arquivo `.env` a partir do modelo. No terminal do Windows (PowerShell):

```
copy .env.example .env
```

4. Abra o `.env` e coloque em `MONGODB_URI` o endereço do seu banco (Atlas ou local). O arquivo `.env` não vai para o GitHub, porque contém a senha do banco.
5. Inicie a API:

```
npm run dev
```

O comando `npm run dev` reinicia a API sozinho quando um arquivo é salvo. Também é possível usar `npm start`.

Se tudo estiver certo, o terminal mostra:

```
Conectado ao MongoDB.
API rodando em http://localhost:3000
```

6. Teste no navegador: abra http://localhost:3000/filmes. Com o banco vazio, a resposta é `[]`.

## Acesso pelo celular

O aplicativo roda no celular, e o celular não enxerga o `localhost` do computador. Para o app acessar a API:

1. Deixe o computador e o celular na mesma rede Wi-Fi.
2. Descubra o IP do computador. No terminal, rode `ipconfig` e procure o "Endereço IPv4" da placa de rede Wi-Fi (algo como `192.168.0.15`).
3. No app, coloque esse endereço em `src/services/api.js`, por exemplo `http://192.168.0.15:3000`.
4. Teste no navegador do celular: `http://192.168.0.15:3000/filmes` deve mostrar a lista.
5. Se o Windows perguntar, permita o Node.js no Firewall em **redes privadas**. Se a rede Wi-Fi estiver marcada como pública no Windows, mude para privada ou libere a porta 3000.

## Publicação no GitHub

Crie um repositório público e vazio (por exemplo `minha-lista-de-filmes-api`) e rode, dentro da pasta do projeto:

```
git init
git add .
git commit -m "Atividade 06 - API da Minha Lista de Filmes"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/minha-lista-de-filmes-api.git
git push -u origin main
```

O `.gitignore` impede o envio da pasta `node_modules` e do arquivo `.env`.
