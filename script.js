function cadastrar() {
    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const senha = document.querySelector("#senha").value;
    const confirmasenha = document.querySelector("#confirmasenha").value;

    if(senha !== confirmasenha){
        alert("Sua senha precisam ser iguais!");
        return;
    }if(nome == "" || email == "" || senha == ""){
        alert("Nenhum campo pode ficar sem dado!");
        return;
    }if(senha.length < 8){
        alert("Senha fraca!");
        return;
    }
    try{
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push([{'nome' : nome, 'email' : email, 'senha' : senha}]);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        alert("Usuario cadastrado com sucesso!");

        //limpar campo
        document.querySelector("#nome").value = "";
        document.querySelector("#email").value = "";
        document.querySelector("#senha").value = "";
        document.querySelector("#confirmasenha").value = "  ";
    }catch(error){
        alert("Error ao cadastrar!")
    }
}