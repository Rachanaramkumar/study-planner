document.addEventListener('DOMContentLoaded', function() {
    const titleInput = document.getElementById('assignment-title');
    const dateInput = document.getElementById('assignment-date');
    const priorityInput = document.getElementById('assignment-priority');
    const addButton = document.getElementById('add-assignment');
    const assignmentList = document.getElementById('assignment-list');
    const sortDateBtn = document.getElementById('sort-date');
    const filterHighBtn = document.getElementById('filter-high');
    const showAllBtn = document.getElementById('show-all');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks(filterPriority = null) {
        assignmentList.innerHTML = '';
        let displayedTasks = [...tasks];
        if (filterPriority) {
            displayedTasks = displayedTasks.filter(task => task.priority === filterPriority);
        }
        displayedTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <span class="title">${task.title}</span><br>
                    <span class="date">${task.date}</span>
                </div>
                <div>
                    <span class="priority ${task.priority}">${task.priority}</span>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
            li.querySelector('.delete-btn').addEventListener('click', () => {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });
            assignmentList.appendChild(li);
        });
    }

    addButton.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const date = dateInput.value;
        const priority = priorityInput.value;

        if (!title || !date) {
            alert('Please enter both title and date!');
            return;
        }

        tasks.push({ title, date, priority });
        saveTasks();
        renderTasks();

        titleInput.value = '';
        dateInput.value = '';
        priorityInput.value = 'Medium';
    });

    sortDateBtn.addEventListener('click', () => {
        tasks.sort((a, b) => new Date(a.date) - new Date(b.date));
        renderTasks();
    });

    filterHighBtn.addEventListener('click', () => {
        renderTasks('High');
    });

    showAllBtn.addEventListener('click', () => {
        renderTasks();
    });

    // Initial render
    renderTasks();
});
