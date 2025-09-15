const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const showAllButton = document.getElementById('showAll');
const showActiveButton = document.getElementById('showActive');
const showCompletedButton = document.getElementById('showCompleted');
const addTaskForm = document.getElementById("addTaskForm");

const tasksFromStorage = JSON.parse(localStorage.getItem('tasks'));
const tasks = tasksFromStorage != null ? tasksFromStorage : [];

addTaskButton.addEventListener('click', () => {
    addTaskForm.style.display = ""; });


showAllButton.addEventListener('click', () => renderFilteredTasks('all') );
showActiveButton.addEventListener('click', () => renderFilteredTasks('active') );
showCompletedButton.addEventListener('click', () => renderFilteredTasks('completed') );

addTaskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const taskName = document.getElementById("taskName").value;
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;
    const dueTime = document.getElementById("dueTime").value;
    
    const formattedDueDateAndTime = dueDate ? 
        new Date(dueDate + "T" + dueTime).toLocaleString()
    : "";

    addTask(taskName, description, formattedDueDateAndTime);

    addTaskForm.reset();

    addTaskForm.style.display = "none"
});
// { text, completed, deleted}
function addTask(taskName, description, dueDateAndTime) {
   
    //create element that represents task 
    const newTask = { 
        text: taskName, 
        description: description, 
        dueDateAndTime: dueDateAndTime,
        completed: false, 
        deleted: false
    };
    saveTaskToLocalStorage(newTask); //adds new task to array
    renderFilteredTasks('all'); //update list
}

function saveTaskToLocalStorage(task) {
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderFilteredTasks(filterType){
    const filteredTasks = filterTasks(filterType);
    renderTasks(filteredTasks);
}

function filterTasks(filterType) {
    resetButtonsBackground();
    switch(filterType) {
        case "all":
            showAllButton.style.backgroundColor = '#3F3047';
            return tasks.filter(task => !task.deleted);
        case "active":
            showActiveButton.style.backgroundColor = '#3F3047';
            return tasks.filter(task => !task.completed && !task.deleted);
        case "completed":
            showCompletedButton.style.backgroundColor = '#3F3047';
            return tasks.filter(task => task.completed && !task.deleted);
        default:
            return [];
    }
}
function resetButtonsBackground() {
    showAllButton.style.backgroundColor = '#0070FF';
    showCompletedButton.style.backgroundColor = '#0070FF';
    showActiveButton.style.backgroundColor = '#0070FF';

}
// Function to render tasks in a table
function renderTasks(filteredTasks) {
    taskList.innerHTML = ''; // Clear the existing task list
    // Iterate through each of the tasks from the array
    filteredTasks.forEach((task) => {
        if (!task.deleted) { // Check if the task is not marked as deleted
            // Create a new list item (task)
            const tr = document.createElement('tr');

            // Build the HTML structure for the task, including checkbox, task description, and delete button
            tr.innerHTML = `
                <td><input type="checkbox" ${task.completed ? 'checked' : ''}></td>
                <td>${task.text}</td>
                <td>${task.description}</td>
                <td>${task.dueDateAndTime}</td>
                <td><button class="delete">Delete</button></td>
            `;

            // Add a click event listener to the delete button to remove the task
            const deleteButton = tr.querySelector('.delete');
            deleteButton.addEventListener('click', () => deleteTask(tasks.indexOf(task)));

            // Add a change event listener to the checkbox to toggle the task status as either active or completed
            const checkbox = tr.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', () => toggleCompletion(tasks.indexOf(task)));

            // Add the new task to the task list
            taskList.appendChild(tr);
        }
    });
}//create a li
     
function deleteTask(index) {
    tasks[index].deleted = true;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderFilteredTasks('all'); //update list

}

function toggleCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderFilteredTasks('all'); //update list

}

renderFilteredTasks('all');