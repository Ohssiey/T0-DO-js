// Variables

const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("enter-task");

// Event Listener for addTask

addTask.addEventListener('click', function() {

    let task = document.createElement('div');
    task.classList.add('task');

    let li = document.createElement('li');
    let taskText = inputTask.value.trim();
    li.innerText = taskText;
    task.appendChild(li);

    let checkButton = document.createElement('button');
    checkButton.innerText = 'done';
    checkButton.classList.add('done');
    task.appendChild(checkButton);

    let deleteButton = document.createElement('button');
    deleteButton.innerText = 'delete';
    deleteButton.classList.add('delete');
    task.appendChild(deleteButton);

    if(inputTask.value === ""){
        alert('Please Enter a task');
    } else {
        taskContainer.appendChild(task);
    }

    inputTask.value = "";

    checkButton.addEventListener('click', function(){
        checkButton.parentElement.style.textDecoration = "line-through";
    })

    deleteButton.addEventListener('click', function(e) {
        let target = e.target;
        target.parentElement.remove();
    })

})