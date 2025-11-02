(function(){
    const passwordIcon = document.getElementById("passwordIcon")
    const senha = document.getElementById("isenha")

    passwordIcon.addEventListener("click", function(){
        if(senha.type === 'password'){
            senha.type = 'text'
            passwordIcon.classList.remove("fa-eye-slash")
            passwordIcon.classList.add("fa-eye")
        }else{
            senha.type = 'password'
            passwordIcon.classList.remove("fa-eye")
            passwordIcon.classList.toggle("fa-eye-slash")
        }
    })
})();