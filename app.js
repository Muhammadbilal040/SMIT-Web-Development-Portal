
/* ================= TEACHERS DATA ================= */

let teachers = [

{
    name:"Sir Zubair",
    available:true,
    course:"Modern Web Development",
    campus:"Auto Bhan Campus",
    contact:"0340-3656269",
    leaves:"2 Leaves",

    students:[
        {name:"Muhammad Bilal", status:"Present"},
        {name:"Prem Kumar", status:"Absent"},
        {name:"Shahbaz Shaikh", status:"Leave"},
        {name:"Osama Khan", status:"Present"},
        {name:"Bilal Brohi", status:"Present"}
    ]
},

{
    name:"Sir Sheraz",
    available:true,
    course:"JavaScript",
    campus:"Memon Socity Campus",
    contact:"0300-00000000",
    leaves:"1 Leave",

    students:[
        {name:"Ahmed", status:"Present"},
        {name:"Talha", status:"Leave"},
        {name:"Areeb", status:"Present"},
        {name:"Farhan", status:"Absent"}
    ]
},

{
    name:"Sir Ajmal",
    available:false,
    course:"HTML & CSS",
    campus:"Auto Bhan Campus",
    contact:"0311-2286817",
    leaves:"4 Leaves",

    students:[
        {name:"Huzaifa", status:"Present"},
        {name:"Abdullah", status:"Absent"},
        {name:"Kashif", status:"Leave"}
    ]
},

{
    name:"Sir Shoaib",
    available:true,
    course:"React JS",
    campus:"Auto Bhan Campus",
    contact:"0312-3672594",
    leaves:"0 Leaves",

    students:[
        {name:"Saad", status:"Present"},
        {name:"Usman", status:"Present"},
        {name:"Noman", status:"Leave"},
        {name:"Yasir", status:"Absent"}
    ]
}

];


/* ================= FIRST PAGE ================= */

let container = document.getElementById("container");

teachers.forEach((teacher,index)=>{

let dotColor = teacher.available ? "green" : "red";

let studentsHTML = "";

teacher.students.forEach((student)=>{

let statusClass = "";
let studentDot = "";

if(student.status === "Present"){

statusClass = "present";
studentDot = "green";

}

else if(student.status === "Absent"){

statusClass = "absent";
studentDot = "red";

}

else{

statusClass = "leave";
studentDot = "yellow";

}

studentsHTML += `

<div class="student-box">

<div class="student-left">

<div class="dot ${studentDot}"></div>

<span>${student.name}</span>

</div>

<div class="status ${statusClass}">

${student.status}

</div>

</div>

`;

});


container.innerHTML += `

<div class="card">

<div class="teacher-header">

<div class="teacher-name">

<div class="dot ${dotColor}"></div>

<h2>${teacher.name}</h2>

</div>

<h4>${teacher.available ? "Available" : "Not Available"}</h4>

</div>

<div class="teacher-info">

<p><b>Course:</b> ${teacher.course}</p>

<p><b>Campus:</b> ${teacher.campus}</p>

</div>

<div class="students">

<h3>Students Attendance</h3>

${studentsHTML}

</div>

<!-- ================= RATING ================= -->

<div class="rating">

<h3>Give Rating</h3>

<div class="stars" id="stars-${index}">

<span onclick="rate(${index},1)">★</span>

<span onclick="rate(${index},2)">★</span>

<span onclick="rate(${index},3)">★</span>

<span onclick="rate(${index},4)">★</span>

<span onclick="rate(${index},5)">★</span>

</div>

</div>

<button class="btn" onclick="viewDetails(${index})">

View Details

</button>

</div>

`;

});


/* ================= RATING FUNCTION ================= */

function rate(index,star){

let stars = document.querySelectorAll(`#stars-${index} span`);

stars.forEach((item,i)=>{

if(i < star){

item.style.color = "gold";

}

else{

item.style.color = "lightgray";

}

});

alert("You Rated " + star + " Stars ⭐");

}


/* ================= SECOND PAGE ================= */

function viewDetails(index){

let teacher = teachers[index];

document.getElementById("homePage").style.display = "none";

document.getElementById("detailPage").style.display = "block";

document.getElementById("sirName").innerText = teacher.name;

document.getElementById("sirLeaves").innerText = teacher.leaves;

document.getElementById("sirContact").innerText = teacher.contact;

document.getElementById("sirCourse").innerText = teacher.course;

document.getElementById("sirCampus").innerText = teacher.campus;

}


/* ================= THIRD PAGE ================= */

function submitApplication(event){

event.preventDefault();

document.getElementById("detailPage").style.display = "none";

document.getElementById("successPage").style.display = "flex";

}


/* ================= BACK HOME ================= */

function goHome(){

document.getElementById("successPage").style.display = "none";

document.getElementById("homePage").style.display = "block";

}

