const email = document.getElementById("email")
const pass = document.getElementById("pass")
const btnregis = document.getElementById("btnregis")

// setitem

btnregis.addEventListener ("click" , function (){
    localStorage.setItem ("email" , email.value)
    localStorage.setItem ("password" , pass.volue)
})

emailstorage = localStorage.getItem("email")
passwstorage - localStorage.getItem("password")
dadosEmail.innettext = emailstorage
dadosPass.innertext = passwstorage

