const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");

const pendingTasks = document.getElementById("pendingTasks");


// Load saved tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display saved tasks

tasks.forEach(function(task) {

    createTask(task);

});


// Add Task Button

addTaskBtn.addEventListener("click", function() {

    addTask();

});


// Enter Key

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Add Task Function

function addTask() {

    const taskText = taskInput.value.trim();


    // Check empty task

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    // Create task object

    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    // Add task to array

    tasks.push(task);


    // Save task

    saveTasks();


    // Display task

    createTask(task);


    // Clear input

    taskInput.value = "";


    // Update statistics

    updateStats();

}


// Create Task Function

function createTask(task) {

    // Create list item

    const li = document.createElement("li");


    // Create task text

    const span = document.createElement("span");

    span.textContent = task.text;


    // If completed

    if (task.completed) {

        span.classList.add("completed");

    }


    // Complete Button

    const completeBtn = document.createElement("button");

    completeBtn.textContent = "Complete";


    // Edit Button

    const editBtn = document.createElement("button");

    editBtn.textContent = "Edit";


    // Delete Button

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";


    // Complete Task

    completeBtn.addEventListener("click", function() {

        task.completed = !task.completed;


        span.classList.toggle("completed");


        saveTasks();

        updateStats();

    });


    // Edit Task

    editBtn.addEventListener("click", function() {

        const newText = prompt(
            "Edit your task:",
            task.text
        );


        if (newText !== null) {

            const updatedText = newText.trim();


            if (updatedText !== "") {

                task.text = updatedText;

                span.textContent = updatedText;

                saveTasks();

            }

        }

    });


    // Delete Task

    deleteBtn.addEventListener("click", function() {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );


        if (confirmDelete) {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });


            li.remove();


            saveTasks();

            updateStats();

        }

    });


    // Add elements to li

    li.appendChild(span);

    li.appendChild(completeBtn);

    li.appendChild(editBtn);

    li.appendChild(deleteBtn);


    // Add li to task list

    taskList.appendChild(li);


    // Update statistics

    updateStats();

}


// Save Tasks

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// Update Statistics

function updateStats() {

    const total = tasks.length;


    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    const pending = total - completed;


    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}