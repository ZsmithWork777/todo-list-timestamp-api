const taskInput  = document.getElementById('taskInput');   // Input field
const addtaskBtn = document.getElementById('addTaskBtn');  // "Add Task" button
const taskList   = document.getElementById('taskList');    // List container

// Optional: nicer timestamp (e.g., "Aug 9, 10:14 PM")
function formatTimestamp(d = new Date()) {
  return d.toLocaleString(undefined, {
    month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit'
  });
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  // <li class="todo-item">
  const li = document.createElement('li');
  li.classList.add('todo-item');

  // Left side: text + timestamp
  // <div class="content">
  //   <span class="task-text">…</span>
  //   <span class="timestamp">…</span>
  // </div>
  const content = document.createElement('div');
  content.classList.add('content');

  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = taskText;

  const time = document.createElement('span');
  time.classList.add('timestamp');
  time.textContent = formatTimestamp();

  content.appendChild(span);
  content.appendChild(time);

  // Toggle complete by clicking the content area
  content.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Right side: buttons
  // <div class="actions"><button class="edit">EDIT</button> …</div>
  const actions = document.createElement('div');
  actions.classList.add('actions');

  const editBtn = document.createElement('button');
  editBtn.textContent = 'EDIT';
  editBtn.classList.add('edit');

  // Prevent click from toggling "completed"
  editBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const newText = prompt('Edit your task', span.textContent);
    if (newText !== null) {
      const trimmed = newText.trim();
      if (trimmed) span.textContent = trimmed;
    }
  });

  const delBtn = document.createElement('button');
  delBtn.textContent = 'DELETE';
  delBtn.classList.add('delete');
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();   // don’t toggle when deleting
    li.remove();
  });

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  // Build the li
  li.appendChild(content);
  li.appendChild(actions);
  taskList.appendChild(li);

  // Simulated API save
  saveToAPI(span.textContent, time.textContent);

  // Reset
  taskInput.value = '';
  taskInput.focus();
}

// Fake API function (console only)
function saveToAPI(task, timestamp) {
  console.log('Saving to API…', { task, timestamp });
}

addtaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

