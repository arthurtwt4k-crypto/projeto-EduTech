// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// ==============================IMPORTAÇÕES=====================================
// 2.1 - Importa a conexão com o banco de dados
const db = require("../db.js");

// 2.2 - Importar o sessin que permite gerenciar sessões de usuário
const session = require("express-secion");

// 2.3 - Importa o bcrypts - Para criptografar e comparar a senha.
const bcrypts = require("bcryptjs");
// ==============================================================================

// 3 - Cria o SERVIDOR  (como ligar um PC)
const app = express();

// 4 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
app.use(cors());

// 5 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
app.use(express.json());

// 6 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
app.post("/contato",(req,res) => {
    // 7 - req-body contém os 
    // dados enviados pelo form (nome,email,mensagem)
    console.log(req.body);   
        // Mostra os dados no terminal pra você ver
    
    // 8 - Envia uma resposta de volta para o navegador
    res.send("Mensagem recebida com sucesso!");
    }); 

app.post("/cadastro",async (req,res) => {
    try {
        // const nome = req.body.nome
        // const email = req.body.email
        // const senha = req.body.senha
        const {nome,email,senha} = req.body // forma destruturada js

        if(!nome || !email || !senha){
            return res.status(400).json ({erro:"Preencha todos os campos"})
        }

        // CRIA UM ARRAY [ROWS] e guardE dentro o resultado do select
        const [rows] = db.execute("SELECT id FROM tb_usuarios where email =?", [email])
        // Busca se o email existe no banco e retorna o id
        
        if(rows.lenght>0){
            return res.status(400).json({erro: "E-mail já cadastrado."})
        }

        // Criptografa a senha e guarda dentro da varíavel
        const senhaHash = await bcrypts.hash(senha,10)
        // gera o hash da senha com custo 10(mais seguro)


        await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES(?,?,?)"[nome,email,senhaHash])
        // Substitui os ? oekis valores reais vindo do form

        res.status(201).json(mensagem = "Cadastro realizado com sucesso")
    } catch (error) {
        // RETORNA SE O SERVIDOR NÃO CONSEGUIR CADASTRAR
        console.error(error)
        res.status(500).json({"Erro ao cadastrar usuário!"})
    }
});

app.post("/login",(req,res) => {
    
});
    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });