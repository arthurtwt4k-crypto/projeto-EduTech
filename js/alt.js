const fromCadastro =  document.getElementById("formCadastro");

// Cria uma variavel para receber a url da requisição API

const API_URL = "http://localhost:3000";
// use o localhost para desenvolvimento local
// use o link di rebder para prdução / quando publicar o site
if(fromCadastro){
    fromCadastro.addEventListener("Submit", function(evento){
        evento.preventDefault() // evita que o form atualize a página

        const nome = document.getElementById("nomeCadastro").value;
        const email = document.getElementById("emailCadastro").value;
        const senha = document.getElementById("senhaCadastro").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;
        const mensagem = document.getElementById ("mensagem").value;

        // Acessar o parágrafo e limpar ele
        mensagem.textContent = ""

        // VALIDAÇÃO - Campo vazio > interrompe
        if(!nome|| !email || !senha || !confirmarSenha){
            mensagem.textContent = "Preencha tdos os campos"
            return
        }

        // Validação - Senhas Diferentes > Interrompe
        if(senha !== confirmarSenha){
            mensagem.textContent = "As senhas não iguais, por favor, tente novamente."
            return
        }
        })
    try {
        //Enviar os dados para o servidor
        const resposta = fetch (`${API_URL}/cadastro`,{
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({nome,email,senha})
        });
                const dados = resposta.json();

        // Exibe mensagem e sucesso js
        mensagem.textContent = dados.mensagem || dados.erro

        // 200 - 299 = sucesso > Limpa o formulario
        if(resposta.ok){
            fromCadastro.reset()
        }
    }   

    catch(erro){
        mensagem.textContent = erro
    } 
}

const formLogin = document.getElementById("formLogin")
if (formLogin) {
    formLogin.addEventListener("submit", async function(event){
    event.preventDefault();

    // lê o que o usuario digitou
    const email = document.getElementById("emailLogin");
    const senha = document.getElementById("senhaLogin");
    const mensagem = document.getElementById("mensagemLogin");
    mensagem.textContent = "" // apaga a mensagem no parágrafo
    
    // validação de campos obrigatórios
    if(!email || !senha){
        mensagem.textContent = "Preencha email e senha."
        return
    }
    try {
        // Envia os dados para o servidor
        const resposta = await fetch(`${API_URL}/login`,{
            method: "post",
            headers: {"content-type":"application/json"},
            credentials: "include",
            // Necessário paraos cookir da sessão funcionar
            body: JSON.stringify({emai,senha})
        })

        // lÊ A RESPOSTA DO SERVIDOR COMO OBJETO JS
        const dados = await resposta.json();

        // Exie a mensagem de sucesso ou erro retornada pela API
        mensagem.textContent = dados.mensagem || dados.erro

        // Login Ok > Redirenciona para pagina de cursos
        if(resposta.ok)
            window.location.href("../pages/cursos.html")
    } catch (error) {
        console.log(error) // Aparece no terminal para o dev
        mensagem.textContent = "Erro ao conectar com o servidor." // Aparece no parágrafo para o usuário.
    }
    })

}
