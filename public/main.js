const form = document.querySelector('#task-form');
const input = document.querySelector('#title');
const list = document.querySelector('#task-list');
const errorBox = document.querySelector('#error');

async function api(url, method = 'GET', body) {
  const response = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function addToList(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  const title = document.createElement('span');

  checkbox.type = 'checkbox';
  checkbox.checked = task.done;
  title.textContent = task.title;

  checkbox.addEventListener('change', async () => {
    errorBox.textContent = '';
    try {
      await api(`/api/tasks/${task.id}`, 'PATCH', { done: checkbox.checked });
    } catch (error) {
      checkbox.checked = !checkbox.checked;
      errorBox.textContent = error.message;
    }
  });

  label.append(checkbox, title);
  item.append(label);
  list.append(item);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorBox.textContent = '';
  try {
    addToList(await api('/api/tasks', 'POST', { title: input.value }));
    form.reset();
  } catch (error) {
    errorBox.textContent = error.message;
  }
});

api('/api/tasks')
  .then((tasks) => tasks.forEach(addToList))
  .catch((error) => { errorBox.textContent = error.message; });
