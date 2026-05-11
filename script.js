// ── Grab elements ──
const input    = document.getElementById('taskInput');
const addBtn   = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');

// ── Add task on button click ──
addBtn.addEventListener('click', addTask);

// ── Also add task on Enter key ──
input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') addTask();
});

// ── Main function: add a task ──
function addTask() {
  const text = input.value.trim();

  if (text === '') {
    input.placeholder = 'Please type something first!';
    return;
  }

  input.placeholder = 'Add a new task...';
  input.value = '';

  // Create list item
  const li = document.createElement('li');

  // Task text (click to mark done)
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = text;
  span.addEventListener('click', function() {
    li.classList.toggle('done');
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.classList.add('delete-btn');
  delBtn.textContent = '🗑️';
  delBtn.title = 'Delete task';
  delBtn.addEventListener('click', function() {
    li.remove();
    updateEmpty();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  updateEmpty();
}

// ── Show/hide the empty message ──
function updateEmpty() {
  emptyMsg.style.display = taskList.children.length === 0 ? 'block' : 'none';
}
