const monthYearElement = document.getElementById('monthYear');
const datesElement = document.getElementById('dates');
const preBtn = document.getElementById('preBtn');
const nextBtn = document.getElementById('nextBtn');
const selectedDateElement = document.getElementById('selectedDate');
const userNameInput = document.getElementById('userName');
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

let currentDate = new Date();
let tasks = {};

const updateCalendar = () => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const totalDays = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();
    const lastDayIndex = lastDay.getDay();

    const monthYearString = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    monthYearElement.textContent = monthYearString;

    let datesHTML = '';
    for (let i = 1; i <= totalDays; i++) {
        const date = new Date(currentYear, currentMonth, i);
        const activeClass = date.toDateString() === new Date().toDateString() ? 'active' : '';
        datesHTML += `<div class="date ${activeClass}" data-date="${date.toISOString().split('T')[0]}">${i}</div>`;
    }
    datesElement.innerHTML = datesHTML;
    document.querySelectorAll('.date').forEach(date => {
        date.addEventListener('click', (e) => {
            const selectedDate = e.target.getAttribute('data-date');
            selectedDateElement.textContent = selectedDate;
            displayTasks(selectedDate);
        });
    });
};

const displayTasks = (date) => {
    taskList.innerHTML = '';
    if (tasks[date]) {
        tasks[date].forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `${task.user}: ${task.task} <button onclick="removeTask('${date}', ${index})">✔</button>`;
            taskList.appendChild(li);
        });
    }
};

const addTask = () => {
    const user = userNameInput.value.trim();
    const task = taskInput.value.trim();
    const date = selectedDateElement.textContent;
    if (!user || !task || !date) return;

    if (!tasks[date]) tasks[date] = [];
    tasks[date].push({ user, task });
    taskInput.value = '';
    displayTasks(date);
};

const removeTask = (date, index) => {
    tasks[date].splice(index, 1);
    if (tasks[date].length === 0) delete tasks[date];
    displayTasks(date);
};

addTaskButton.addEventListener('click', addTask);
preBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCalendar();
});
nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCalendar();
});

updateCalendar();
