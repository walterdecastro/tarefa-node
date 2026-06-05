//1 - import do express
//2 - app recebe o retorno da função/método express()
//3 - constante port recebe o número 5000
const express = require("express");
const app = express();
const port = 5000;

//constante path recebe a importação do built module path
const path = require("path");

const login = require('./login');

//middleware para formatar o body html
app.use(
    express.urlencoded({
        extended: true
    })
);

//middleware para converter o response http em json
app.use(express.json());

//middleware para encontrar arquivos estáticos
app.use(express.static('public'));

//constante basePath recebe a concatenação de dirname padrão com a pasta templates para as páginas html
const basePath = path.join(__dirname, 'templates');

app.use("/login", login);

//caminho de home
app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`);
});

//rodar o app escutando na porta configurada na const port
app.listen(port, () => {
    console.log(`App rodando na porta: ${port}`);
})