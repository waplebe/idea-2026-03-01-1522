document.addEventListener('DOMContentLoaded', function() {
    const newTaskButton = document.getElementById('newTaskButton');
    const taskList = document.getElementById('task-list');

    // Fetch tasks from the backend
    fetch('/tasks')
        .then(response => response.json())
        .then(tasks => {
            taskList.innerHTML = ''; // Clear existing tasks
            tasks.forEach(task => {
                const taskElement = document.createElement('div');
                taskElement.innerHTML = `
                    <h3>${task.title}</h3>
                    <p>${task.description}</p>
                    <button class="delete-task" data-id="${task.id}">Delete</button>
                `;
                taskList.appendChild(taskElement);
            });
        })
        .catch(error => console.error('Error fetching tasks:', error));

    // Add new task
    newTaskButton.addEventListener('click', () => {
        const title = prompt("Enter task title:");
        const description = prompt("Enter task description:");

        if (title && description) {
            fetch('/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: title, description: description })
            })
            .then(response => response.json())
            .then(newTask => {
                // Refresh task list after creation
                fetch('/tasks')
                    .then(response => response.json())
                    .then(tasks => {
                        taskList.innerHTML = '';
                        tasks.forEach(task => {
                            const taskElement = document.createElement('div');
                            taskElement.innerHTML = `
                                <h3>${task.title}</h3>
                                <p>${task.description}</p>
                                <button class="delete-task" data-id="${task.id}">Delete</button>
                            `;
                            taskList.appendChild(taskElement);
                        });
                    });
            })
            .catch(error => console.error('Error creating task:', error));
        }
    });

    // Delete task
    taskList.addEventListener('click', function(event) {
        if (event.target.classList.contains('delete-task')) {
            const taskId = event.target.dataset.id;
            if (confirm('Are you sure you want to delete this task?')) {
                fetch(`/tasks/${taskId}`, { method: 'DELETE' })
                    .then(response => response.json())
                    .then(result => {
                        // Refresh task list after deletion
                        fetch('/tasks')
                            .then(response => response.json())
                            .then(tasks => {
                                taskList.innerHTML = '';
                                tasks.forEach(task => {
                                    const taskElement = document.createElement('div');
                                    taskElement.innerHTML = `
                                        <h3>${task.title}</h3>
                                        <p>${task.description}</p>
                                        <button class="delete-task" data-id="${task.id}">Delete</button>
                                    `;
                                    taskList.appendChild(taskElement);
                                });
                            });
                    });
            }
        }
    });
});