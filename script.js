// store donors
let donors = [];

// function to add donor
function addDonor(){

let name = document.getElementById("donorName").value;
let blood = document.getElementById("donorBlood").value;
let organ = document.getElementById("donorOrgan").value;

if(name=="" || blood=="" || organ==""){
alert("Please fill all fields");
return;
}

let donor = {
name:name,
blood:blood,
organ:organ
};

donors.push(donor);

alert("Donor added successfully");

document.getElementById("donorName").value="";
}

// function to find matching donor
function findMatch(){

let blood = document.getElementById("patientBlood").value;
let organ = document.getElementById("patientOrgan").value;

let result = document.getElementById("result");

let match = donors.find(function(d){
return d.blood==blood && d.organ==organ;
});

if(match){
result.innerHTML = "Match Found: " + match.name;
}
else{
result.innerHTML = "No Match Found";
}

}