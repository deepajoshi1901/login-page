function togglePassword(){
let pass=document.getElementById("password");
pass.type = pass.type==="password" ? "text" : "password";
}

function login(){
let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;
let msg=document.getElementById("message");
let loader=document.getElementById("loader");

msg.textContent="";
loader.style.display="block";

setTimeout(()=>{
loader.style.display="none";

if(user==="admin" && pass==="1234"){
msg.textContent="Login Successful 🎉";
msg.className="success";
}else{
msg.textContent="Invalid Username or Password";
msg.className="error";
}
},1500);
}
