(function(){
    const apiUrl = `https://68fa0287ef8b2e621e7e6f61.mockapi.io/api/v1/usuarios`
    const submit = document.getElementById("isubmit")
    const errorModal = document.getElementById("errorModal")
    const descricaoError = document.getElementById("descricaoError")
    const closeBtn = document.getElementById("closeBtn")

    function mostrarErro(msg){
        errorModal.showModal()
        descricaoError.textContent = msg
    }

    async function fazerLogin(usuario) {
        const resp = await fetch(apiUrl)
        
        if(!resp.ok){
            mostrarErro(`HTTP> ${resp.status}`)
            return
        }
        
        const users = await resp.json()
        const user = users.find(u => u.email === usuario.email)

        if(!user){
            mostrarErro("Esse email não existe, faça Cadastro")
            return false
        }

        if(user.senha === usuario.senha){
            localStorage.setItem("UserLogado", JSON.stringify(user))
            window.location.href = 'home.html'
        }else{
            mostrarErro("Senha Incorreta")
            return false
        }
        return true
    }

    submit.addEventListener("click", async function(e){
        e.preventDefault()
        const email = document.getElementById("iemail").value
        const senha = document.getElementById("isenha").value
        
        const usuario = {
            email,
            senha
        }
        await fazerLogin(usuario)
    })
    
    
    closeBtn.addEventListener("click", () => errorModal.close())
})();