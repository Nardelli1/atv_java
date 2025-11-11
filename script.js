function myFunction() {
    var element = document.body;
    element.classList.toggle("dark-mode");
  }
// Get the modal
var modal = document.getElementById("myModal");
// Get the button that opens the modal
var btn1 = document.getElementById("myBtn1");
var btn2 = document.getElementById("myBtn2");
var btn3 = document.getElementById("myBtn3");
var btn4 = document.getElementById("myBtn4");
var btn5 = document.getElementById("myBtn5");
var btn6 = document.getElementById("myBtn6");
var btn7 = document.getElementById("myBtn7");
var btn8 = document.getElementById("myBtn8");
// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];
// When the user clicks on the button, open the modal
btn1.onclick = function() {
  modal.style.display = "block";
}
btn2.onclick = function() {
  modal.style.display = "block";
}
btn3.onclick = function() {
  modal.style.display = "block";
}
btn4.onclick = function() {
  modal.style.display = "block";
}
btn5.onclick = function() {
  modal.style.display = "block";
}
btn6.onclick = function() {
  modal.style.display = "block";
}
btn7.onclick = function() {
  modal.style.display = "block";
}
btn8.onclick = function() {
  modal.style.display = "block";
}
// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}
// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
function mascara_nome(){
  let nome = document.getElementById("nome").value
  localStorage.setItem("nome-env",nome)
}
function mascara_endereco(){
  let endereco = document.getElementById("endereco").value
  localStorage.setItem("endereco-env",endereco)
}
function mascara_telefone ()
{
  //limitador
  let tel = document.getElementById("telefone").value
  console.log(tel)
  tel=tel.slice(0,14) //(pode limitar a quantidade de char na entrada pelo java script)
  console.log(tel)
  document.getElementById("telefone").value=tel
  tel=document.getElementById("telefone").value.slice(0,10)
  console.log(tel)
    //máscara
    let tel_formatado = document.getElementById("telefone").value
    if (tel_formatado[0]!="(")
    {
        if(tel_formatado[0]!=undefined)
        {
            document.getElementById("telefone").value="("+tel_formatado[0];
        }
    }
    if (tel_formatado[3]!=")")
    {
        if(tel_formatado[3]!=undefined)
        {
            document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
        }
    }
    if (tel_formatado[9]!="-")
    {
        if(tel_formatado[9]!=undefined)
        {
            document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
        }
    }
  localStorage.setItem("telefone-env", tel_formatado)
}
function mascara_cpf()
{   let cpf_formato = document.getElementById("cpf").value
    if (cpf_formato[3]!=".") 
    {
        if (cpf_formato[3]!=undefined) 
        {
            document.getElementById("cpf").value=cpf_formato.slice(0,3)+"."+cpf_formato[3]    
        }    
    }
    if (cpf_formato[7]!=".") 
    {
        if (cpf_formato[7]!=undefined) 
        {
            document.getElementById("cpf").value=cpf_formato.slice(0,7)+"."+cpf_formato[7]    
        }    
    }
    if (cpf_formato[11]!="-") 
    {
        if (cpf_formato[11]!=undefined) 
        {
            document.getElementById("cpf").value=cpf_formato.slice(0,11)+"-"+cpf_formato[11]    
        }    
    }
  localStorage.setItem("cpf-env", cpf_formato)
}
function mascara_idade(){
  let idade = document.getElementById("idade").value
  localStorage.setItem("idade-env",idade)
  console.log("idade-env");
}
function mascara_rg()
{   let rg_formato = document.getElementById("rg").value
    if (rg_formato[2]!=".") 
    {
        if (rg_formato[2]!=undefined) 
        {
            document.getElementById("rg").value=rg_formato.slice(0,2)+"."+rg_formato[2]    
        }    
    }
    if (rg_formato[6]!=".") 
    {
        if (rg_formato[6]!=undefined) 
        {
            document.getElementById("rg").value=rg_formato.slice(0,6)+"."+rg_formato[6]    
        }    
    }
    if (rg_formato[9]!="-") 
    {
        if (rg_formato[9]!=undefined) 
        {
            document.getElementById("rg").value=rg_formato.slice(0,9)+"-"+rg_formato[9]    
        }    
    }
  localStorage.setItem("rg-env", rg_formato)
  console.log("rg-env");
}      
addEventListener("DOMContentLoaded",()=>{
  document.getElementById("nome-env").innerHTML ="Nome: "+ localStorage.getItem("nome-env")
  document.getElementById("endereco-env").innerHTML = "Endereco: " + localStorage.getItem("endereco-env")
  document.getElementById("tel-env").innerHTML = "Telefone: " + localStorage.getItem("telefone-env")
  document.getElementById("cpf-env").innerHTML = "CPF: " + localStorage.getItem("cpf-env")
  document.getElementById("idade-env").innerHTML = "Idade: " + localStorage.getItem("idade-env")
  document.getElementById("rg-env").innerHTML = "RG: " + localStorage.getItem("rg-env")
})