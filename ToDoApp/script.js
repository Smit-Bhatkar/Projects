// script.js

// Select elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Add task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return; // Prevent empty tasks

  // Create task element
  const taskItem = document.createElement('li');
  taskItem.innerHTML = `
    <span>${taskText}</span>
    <button class="delete">Delete</button>
  `;

  // Mark as completed
  taskItem.addEventListener('click', (e) => {
    if (e.target.tagName === 'SPAN') {
      taskItem.classList.toggle('completed');
    }
  });

  // Delete task
  taskItem.querySelector('.delete').addEventListener('click', () => {
    taskItem.remove();
  });

  // Append to list and clear input
  taskList.appendChild(taskItem);
  taskInput.value = '';
});
