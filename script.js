// ----------------------------
// Live Clock (Landing Page)
// ----------------------------

function updateClock() {

    let clock = document.getElementById("clock");

    if (clock) {

        let now = new Date();

        clock.innerHTML = now.toLocaleString();

    }

}

setInterval(updateClock, 1000);
updateClock();


// ----------------------------
// Go To Task Page
// ----------------------------

function goToTasks() {

    let input = document.getElementById("taskInput");

    if (input) {

        let task = input.value.trim();

        if (task !== "") {

            localStorage.setItem("firstTask", task);

        }

    }

    document.body.classList.add("fadeOut");

    setTimeout(function () {

        window.location.href = "tasks.html";

    }, 600);

}


// ----------------------------
// Load Tasks
// ----------------------------

window.onload = function () {

    if (document.getElementById("taskList")) {

        loadTasks();

    }

};


// ----------------------------
// Add Task
// ----------------------------

function addTask() {

    let input = document.getElementById("taskInput");

    let time = document.getElementById("taskTime");

    let task = input.value.trim();

    if (task == "") return;

    createTask(task, time.value);

    input.value = "";

    time.value = "";

    saveTasks();

}


// ----------------------------
// Create Task
// ----------------------------

function createTask(taskText, dueTime = "", completed = false) {

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    if (completed) {

        li.classList.add("completed");

    }

    li.innerHTML = `

    <label>

        <input type="checkbox" ${completed ? "checked" : ""}>

        <div class="taskInfo">

            <span class="taskText">${taskText}</span>

            <small class="taskDate">${dueTime}</small>

        </div>

    </label>

    <div class="buttons">

        <button class="editBtn">
            Edit
        </button>

        <button class="deleteBtn">
            Delete
        </button>

    </div>

    `;

    taskList.appendChild(li);

}

// ----------------------------
// Delete / Complete
// ----------------------------

document.addEventListener("click",function(e){

    // Delete

    if(e.target.classList.contains("deleteBtn")){

        e.target.closest("li").remove();

        saveTasks();

    }

    // Complete

    if(e.target.type==="checkbox"){

        e.target.closest("li").classList.toggle("completed");

        saveTasks();

    }

    // Edit

    if(e.target.classList.contains("editBtn")){

        let li=e.target.closest("li");

        let text=li.querySelector(".taskText");

        let newTask=prompt("Edit Task",text.innerText);

        if(newTask!=null && newTask.trim()!=""){

            text.innerText=newTask;

            saveTasks();

        }

    }

});

// ----------------------------
// Save Tasks
// ----------------------------

function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function(item){

        tasks.push({

            text:item.querySelector(".taskText").innerText,

            due:item.querySelector(".taskDate").innerText,

            completed:item.querySelector("input").checked

        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

}


// ----------------------------
// Load Saved Tasks
// ----------------------------

function loadTasks() {

    let saved=JSON.parse(localStorage.getItem("tasks")) || [];

    saved.forEach(function(task){

        createTask(task.text,task.due,task.completed);

    });


    // Add first task from landing page

    let firstTask = localStorage.getItem("firstTask");

    if (firstTask) {

        createTask(firstTask);

        localStorage.removeItem("firstTask");

        saveTasks();

    }

}
function login(){

    let username=document.getElementById("username").value.trim();

    let password=document.getElementById("password").value.trim();

    if(username==""){

        alert("Please enter User ID.");

        return;

    }

    if(password==""){

        alert("Please enter Password.");

        return;

    }

    let regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(!regex.test(password)){

        alert("Password must contain:\n\n• At least 8 characters\n• One uppercase letter\n• One lowercase letter\n• One number\n• One special character");

        return;

    }

    if(username==="admin" && password==="Admin@123"){

        alert("Login Successful!");

        document.body.classList.add("fadeOut");

        setTimeout(function(){

            window.location.href="tasks.html";

        },600);

    }

    else{

        alert("Invalid User ID or Password.");

    }

}
// ==============================
// PASSWORD STRENGTH
// ==============================

function checkPassword(){

    let pass=document.getElementById("password").value;

    let length=pass.length>=8;

    let upper=/[A-Z]/.test(pass);

    let lower=/[a-z]/.test(pass);

    let number=/[0-9]/.test(pass);

    let special=/[!@#$%^&*(),.?":{}|<>]/.test(pass);

    updateRule("length",length);

    updateRule("upper",upper);

    updateRule("lower",lower);

    updateRule("number",number);

    updateRule("special",special);

}

function updateRule(id,status){

    let item=document.getElementById(id);

    if(status){

        item.innerHTML="✅ "+item.innerHTML.substring(2);

        item.style.color="lime";

    }

    else{

        item.innerHTML="❌ "+item.innerHTML.substring(2);

        item.style.color="red";

    }

}


// ==============================
// REGISTER
// ==============================

function registerUser(){

    let fullname=document.getElementById("fullname").value.trim();

    let username=document.getElementById("username").value.trim();

    let email=document.getElementById("email").value.trim();

    let password=document.getElementById("password").value;

    let confirm=document.getElementById("confirmPassword").value;

    if(fullname==""||username==""||email==""||password==""||confirm==""){

        alert("Please fill all fields.");

        return;

    }

    if(password!=confirm){

        alert("Passwords do not match.");

        return;

    }

    let regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if(!regex.test(password)){

        alert("Password is not strong enough.");

        return;

    }

    localStorage.setItem("fullname",fullname);

    localStorage.setItem("username",username);

    localStorage.setItem("email",email);

    localStorage.setItem("password",password);

    alert("Registration Successful!");

    window.location.href="index.html";

}


// ==============================
// LOGIN
// ==============================

function loginUser(){

    let username=document.getElementById("loginUsername").value.trim();

    let password=document.getElementById("loginPassword").value;

    if(username==""||password==""){

        alert("Please enter User ID and Password.");

        return;

    }

    let storedUser=localStorage.getItem("username");

    let storedPass=localStorage.getItem("password");

    if(username===storedUser && password===storedPass){

        alert("Login Successful!");

        window.location.href="tasks.html";

    }

    else{

        alert("Login Failed!");

    }

}