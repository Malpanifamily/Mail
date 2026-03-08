
const API_URL = "https://script.google.com/macros/s/AKfycbwuBpq1pZNR1iJhngw8l8q72--7NyYTyaphsEtooIF1g7E8mKfoWB8ht4dbzQ5BLRZkog/exec";

async function sendMail(){
let status = document.getElementById("status");
status.innerText="Sending...";

let fileInput = document.getElementById("file");
let file = fileInput.files[0];

let base64="";
let filename="";

if(file){

let reader = new FileReader();

reader.onload = async function(){

base64 = reader.result.split(",")[1];
filename = file.name;

await sendData(base64,filename);

}

reader.readAsDataURL(file);

}else{

await sendData("","");

}

}

async function sendData(base64,filename){

let data={

to:document.getElementById("to").value,
subject:document.getElementById("subject").value,
message:document.getElementById("message").value,
file:base64,
filename:filename

};

await fetch(API_URL,{
method:"POST",
body:JSON.stringify(data)
});

document.getElementById("status").innerText="Mail Sent Successfully";

}
