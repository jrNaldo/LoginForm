// const { jsx } = require("react/jsx-runtime");
(function(){
    const apiUrl = `https://68fa0287ef8b2e621e7e6f61.mockapi.io/api/v1/usuarios`
    const submit = document.getElementById("isubmit")
    const especiais = "?/°!@#$%&*()"
    const errorModal = document.getElementById("errorModal")
    const descricaoError = document.getElementById("descricaoError")
    const closeBtn = document.getElementById("closeBtn")

    function mostrarErro(msg){
        errorModal.showModal()
        descricaoError.textContent = msg
    }

    async function fazerCadastro(usuario){
        try{
            const resp = await fetch(apiUrl)
            if(!resp.ok){
                mostrarErro(`HTTP Error: ${resp.status}`)
                return
            }
            
            const users = await resp.json()
            const emailExistente = users.some(u => u.email === usuario.email)
            if(!verificacaoCompativel(usuario)) return

            console.log(users.length)
            if(emailExistente){
                mostrarErro("Esse email ja esta cadastrado")

                return false
            }
            const resPost = await fetch(apiUrl, {
                method: 'POST',
                headers: {"Content-type": "application/json"},
                body: JSON.stringify(usuario)
            })
            const novoUser = await resPost.json()
            alert("Cadastro realizado com sucesso!")
            window.location.href = "home.html"
            return novoUser
        }catch(e){
            mostrarErro(e)
        }
    }

    function verificacaoCompativel(usuario){
        if(usuario.nome.length > 50 || usuario.nome.length < 8){
            mostrarErro("O nome tem que ter entre 8 a 50 caracteres")
            return false
        }
        if(!(usuario.email.endsWith(".com") && usuario.email.includes("@"))){
            mostrarErro("O email deve conter '@' e '.com' ")
            return false
        }
        if(![...especiais].some(s => usuario.senha.includes(s))){
            mostrarErro("Deve conter ao menos um caractere especial")
            return false
        }
        return true
    }

    
    submit.addEventListener("click", async function(e){
        e.preventDefault()
        const nome = document.getElementById("inome").value || ''
        const email = document.getElementById("iemail").value
        const senha = document.getElementById("isenha").value
        
        const usuario = {
            nome,
            email,
            senha
        }
       await fazerCadastro(usuario)
        console.log(usuario)
    })
    
    
    closeBtn.addEventListener("click", () => errorModal.close())
})();