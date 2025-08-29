const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

function createTaskElement(taskText) {
  const nuevaTarea = document.createElement('li');
  nuevaTarea.classList.add('task-item');
  nuevaTarea.textContent = taskText;

  const deleteButton = document.createElement('button');
  deleteButton.classList.add('delete-btn');
  deleteButton.textContent = 'Eliminar';

  deleteButton.addEventListener('click', function() {
    nuevaTarea.remove();
    saveTasks();
  });

  nuevaTarea.appendChild(deleteButton);
  taskList.appendChild(nuevaTarea);
}

addButton.addEventListener('click', function() {
  const value = taskInput.value;
  if (value !== '') {
    createTaskElement(value);
    taskInput.value = '';
    saveTasks();
  }
});

function saveTasks() {
  const items = taskList.querySelectorAll('.task-item');
  const data = [];
  items.forEach(function(li) {
    const text = li.firstChild.textContent;
    data.push(text);
  });
  localStorage.setItem('tasks', JSON.stringify(data));
}

function loadTasks() {
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    const Taskarr = JSON.parse(savedTasks);
    Taskarr.forEach(function(text) {
      createTaskElement(text);
    });
  }
}

loadTasks();
