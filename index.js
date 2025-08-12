const taskInput = document.getElementById('taskInput');
const addTask = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const showCompletedCheckbox = document.getElementById('showCompleted');

addTask.addEventListener('click', addNewTask);

showCompletedCheckbox.addEventListener('change', () => renderTasks());

const tasks = [];
// { text, completed, deleted}
function addNewTask() {
    // get user input
    const taskName = taskInput.value.trim();
    if(taskName === "") return;
    //create element that represents task 
    const newTask = { text: taskName, completed: false, deleted: false}
    tasks.push(newTask);
    taskInput.value = '';
    
    renderTasks();
}

function renderTasks() {
    console.log(tasks);
    //reset task list
    taskList.innerHTML = '';
    const showCompleted = showCompletedCheckbox.checked;
    //iterate over tasks array
    for( let i = 0; i < tasks.length; i++) {
      const { text, completed, deleted} = tasks[i];
      if(!deleted && (showCompleted || !completed)){
         //create a li
        const li = document.createElement("li");
        //check box + span + button 
        li.innerHTML = `
        <input type="checkbox" ${completed ? "checked" : ""}>
        <span class="task ${completed ? "completed" : ""}">${text}</span>
        <button class='delete'>Delete</button>
        `;

     //add event listeners to 
    const deleteButton = li.querySelector('.delete');
    deleteButton.addEventListener('click', () => deleteTask(i));
    const checkbox = li.querySelector("input[type='checkbox']");
    checkbox.addEventListener('change', () => toggleCompletion(i));
    //append this li to the ul 

        taskList.appendChild(li);
      }
    }
   
    

    
}
function deleteTask(index) {
    tasks[index].deleted = true;
    renderTasks();
}

function toggleCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}