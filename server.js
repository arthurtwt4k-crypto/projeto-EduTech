// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// ==============================IMPORTAÇÕES=====================================
// 2.1 - Importa a conexão com o banco de dados
const db = require("db.js");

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

    // Define a rota post "/cadastro"
    // aponta para cadastro.html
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
        res.status(500).json("Erro ao cadastrar usuário!")
    }
});

// 7 - Define a rota post "/login"
// aponta para login.html
app.post("/login",async(req,res) => {
    try{
        const email = req.body.email
        const senha = req.body.senha
        if(!email || !senha){
            return res.status (400).json({mensagem: "Preencha todos os campos"})
        }

        // Cria array [rows] e guardo dentro o resultado do select
        const[rows] = await db.execute("SELECT id,nome,email,senha from tb_usuarios where email = ?",[email]) 
        // Busca se o email existe no banco e retorna o ID

        if(rows.lenght == 0){
            // Retorna 401 se não achar o usuario com este email
            return res.status(401).json({error: "Usúario não encontrado"});
        }

        const usuario =rows[0] // pega o primeiro(e único) resultado da linha da consulta SQL

        // Descriptografar a senha e guardar dentro de uma variavel 
        const senhaCorreta = await bcrypts.compare(senha,usuario.senha)
        // comparar a senha digitada no form com a senha hash salva no banco (true/false)

        if(!senhaCorreta){
            // senha hash for diferente da senha digitada será false
            return res.status(401).json({error: "Senha inválida"})
        }

        req.session.usuario = {
            // Cria a sessão do servidor com os dados do usuário

            1: usuario.id, // id interno do usuario
            nome: usuario.nome, // nome para exibir na interface
            email: usuario.email // email para referencia futura
        }
        res.status(200).json({mensagem: "Login realizado com sucesso!"}
            // status 200 -> sucesso
        )
    }
    catch(error){
        console.error(error)
        res.status(500).json({error: "Erro ao fazer login."})
    }
});
    // 9 - Inicia o servidor na porta 3000
    // Depois disso, o servidor fica "ouvindo" por novas mensagens
    app.listen(3000, ()=>{
        console.log("Sevidor rodando em http://localhost:3000");
    });