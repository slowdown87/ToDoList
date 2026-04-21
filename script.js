function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function parseNaturalDateTime(input) {
    if (!input) return null;
    
    const text = input.trim().toLowerCase();
    const now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();
    let day = now.getDate();
    let hour = 9;
    let minute = 0;
    
    const today = new Date(year, month, day);
    const tomorrow = new Date(year, month, day + 1);
    const yesterday = new Date(year, month, day - 1);
    
    if (text.includes('今天') || text === '今天') {
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = now.getHours() + 1;
            if (hour < 9) hour = 9;
            if (hour > 23) hour = 23;
        }
    } else if (text.includes('明天') || text === '明天') {
        const tmrw = new Date(year, month, day + 1);
        year = tmrw.getFullYear();
        month = tmrw.getMonth();
        day = tmrw.getDate();
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 9;
        }
    } else if (text.includes('后天') || text === '后天') {
        const dayAfter = new Date(year, month, day + 2);
        year = dayAfter.getFullYear();
        month = dayAfter.getMonth();
        day = dayAfter.getDate();
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 9;
        }
    } else if (text.includes('大后天') || text === '大后天') {
        const dayAfter = new Date(year, month, day + 3);
        year = dayAfter.getFullYear();
        month = dayAfter.getMonth();
        day = dayAfter.getDate();
        hour = 9;
    } else if (text.includes('昨天') || text === '昨天') {
        const yest = new Date(year, month, day - 1);
        year = yest.getFullYear();
        month = yest.getMonth();
        day = yest.getDate();
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        }
    } else if (text.includes('下周') || text === '下周') {
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        for (let i = 0; i < weekDays.length; i++) {
            if (text.includes(weekDays[i])) {
                const nextWeek = new Date(year, month, day + 7);
                const targetDayOfWeek = i;
                const daysUntilTarget = (targetDayOfWeek - nextWeek.getDay() + 7) % 7;
                const targetDate = new Date(nextWeek);
                targetDate.setDate(nextWeek.getDate() + daysUntilTarget);
                year = targetDate.getFullYear();
                month = targetDate.getMonth();
                day = targetDate.getDate();
                const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
                if (timeMatch) {
                    hour = parseInt(timeMatch[1]);
                    if (timeMatch[2]) minute = parseInt(timeMatch[2]);
                } else {
                    hour = 9;
                }
                break;
            }
        }
    } else if (text.includes('这周') || text === '这周') {
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        for (let i = 0; i < weekDays.length; i++) {
            if (text.includes(weekDays[i])) {
                const targetDayOfWeek = i;
                const daysUntilTarget = (targetDayOfWeek - today.getDay() + 7) % 7;
                const targetDate = new Date(today);
                targetDate.setDate(today.getDate() + daysUntilTarget);
                if (targetDate < today) {
                    targetDate.setDate(targetDate.getDate() + 7);
                }
                year = targetDate.getFullYear();
                month = targetDate.getMonth();
                day = targetDate.getDate();
                const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
                if (timeMatch) {
                    hour = parseInt(timeMatch[1]);
                    if (timeMatch[2]) minute = parseInt(timeMatch[2]);
                } else {
                    hour = 9;
                }
                break;
            }
        }
    } else if (text.includes('本月') || text.includes('这个月')) {
        const monthMatch = text.match(/(\d{1,2})/);
        if (monthMatch) {
            day = parseInt(monthMatch[1]);
            if (day < 1) day = 1;
            if (day > 31) day = 31;
        }
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 9;
        }
    } else if (text.includes('下个月') || text.includes('下月')) {
        const nextMonth = new Date(year, month + 1, 1);
        year = nextMonth.getFullYear();
        month = nextMonth.getMonth();
        const monthMatch = text.match(/(\d{1,2})/);
        if (monthMatch) {
            day = parseInt(monthMatch[1]);
            if (day < 1) day = 1;
            if (day > 31) day = 31;
        } else {
            day = 1;
        }
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 9;
        }
    } else if (text.match(/\d+[天日]后/)) {
        const dayMatch = text.match(/(\d+)[天日]后/);
        if (dayMatch) {
            const daysLater = parseInt(dayMatch[1]);
            const targetDate = new Date(year, month, day + daysLater);
            year = targetDate.getFullYear();
            month = targetDate.getMonth();
            day = targetDate.getDate();
            const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
            if (timeMatch) {
                hour = parseInt(timeMatch[1]);
                if (timeMatch[2]) minute = parseInt(timeMatch[2]);
            } else {
                hour = 9;
            }
        }
    } else {
        const dateTimeMatch = text.match(/(\d{1,4})[/\-年月](\d{1,2})[/\-日]?(\d{0,2})?[点时:：]?(\d{0,2})?/);
        if (dateTimeMatch) {
            if (dateTimeMatch[1].length === 4) {
                year = parseInt(dateTimeMatch[1]);
            } else {
                const parsedYear = parseInt(dateTimeMatch[1]);
                if (parsedYear < 100) {
                    year = 2000 + parsedYear;
                } else {
                    year = parsedYear;
                }
            }
            month = parseInt(dateTimeMatch[2]) - 1;
            if (dateTimeMatch[3]) day = parseInt(dateTimeMatch[3]);
            if (dateTimeMatch[4]) hour = parseInt(dateTimeMatch[4]);
            if (dateTimeMatch[5]) minute = parseInt(dateTimeMatch[5]);
        }
    }
    
    if (text.includes('上午') || text.includes('早上') || text.includes('早晨')) {
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 9;
        }
    } else if (text.includes('下午') || text.includes('傍晚') || text.includes('晚上')) {
        const timeMatch = text.match(/(\d{1,2})[点时:：](\d{0,2})/);
        if (timeMatch) {
            hour = parseInt(timeMatch[1]);
            if (hour < 12) hour += 12;
            if (timeMatch[2]) minute = parseInt(timeMatch[2]);
        } else {
            hour = 14;
        }
    } else if (text.includes('中午')) {
        hour = 12;
        minute = 0;
    }
    
    if (hour > 23) hour = 23;
    if (minute > 59) minute = 59;
    
    return new Date(year, month, day, hour, minute);
}

function formatDateForInput(date) {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let categories = JSON.parse(localStorage.getItem('categories')) || ['工作', '生活', '学习'];
let currentFilter = 'all';
let currentStatusFilter = 'all';
let currentSort = 'createdAt';
let collapsedTasks = new Set();
let undoStack = [];
let redoStack = [];
const MAX_UNDO_STEPS = 20;

const todoInput = document.getElementById('todo-input');
const categorySelect = document.getElementById('category-select');
const prioritySelect = document.getElementById('priority-select');
const reminderTime = document.getElementById('reminder-time');
const recurrenceSelect = document.getElementById('recurrence-select');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const categoryBar = document.querySelector('.category-bar');
const filterSelect = document.getElementById('filter-select');
const sortSelect = document.getElementById('sort-select');
const searchInput = document.getElementById('search-input');
const themeToggle = document.getElementById('theme-toggle');
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const importFile = document.getElementById('import-file');
const archivedBtn = document.getElementById('archived-btn');

const statTotal = document.getElementById('stat-total');
const statCompleted = document.getElementById('stat-completed');
const statPending = document.getElementById('stat-pending');
const statStreak = document.getElementById('stat-streak');

const batchActionBar = document.getElementById('batch-action-bar');
const selectedCountEl = document.getElementById('selected-count');
const batchArchiveBtn = document.getElementById('batch-archive-btn');
const batchDeleteBtn = document.getElementById('batch-delete-btn');
const batchCancelBtn = document.getElementById('batch-cancel-btn');

let selectedTasks = new Set();

const listViewBtn = document.getElementById('list-view-btn');
const calendarViewBtn = document.getElementById('calendar-view-btn');
const todoListEl = document.getElementById('todo-list');
const calendarViewEl = document.getElementById('calendar-view');
const calendarTitle = document.getElementById('calendar-title');
const calendarDaysEl = document.getElementById('calendar-days');
const prevMonthBtn = document.getElementById('prev-month-btn');
const nextMonthBtn = document.getElementById('next-month-btn');

let currentView = 'list';
let currentCalendarDate = new Date();

const editModal = document.getElementById('edit-modal');
const editText = document.getElementById('edit-text');
const editDescription = document.getElementById('edit-description');
const editCategory = document.getElementById('edit-category');
const editPriority = document.getElementById('edit-priority');
const editReminder = document.getElementById('edit-reminder');
const editRecurrence = document.getElementById('edit-recurrence');
const editColor = document.getElementById('edit-color');
const colorOptions = document.querySelectorAll('.color-option');
const closeEditBtn = editModal.querySelector('.close-btn');
const cancelEditBtn = editModal.querySelector('.cancel-btn');
const saveEditBtn = editModal.querySelector('.save-btn');

const newSubtaskInput = document.getElementById('new-subtask');
const addSubtaskBtn = document.getElementById('add-subtask-btn');
const subtaskListEl = document.getElementById('subtask-list');

const linkedTaskSearch = document.getElementById('linked-task-search');
const addLinkedTaskBtn = document.getElementById('add-linked-task-btn');
const linkedTasksDropdown = document.getElementById('linked-tasks-dropdown');
const linkedTasksListEl = document.getElementById('linked-tasks-list');

const categoryModal = document.getElementById('category-modal');
const newCategoryInput = document.getElementById('new-category');
const addCategoryBtn = document.getElementById('add-category-btn');
const categoryListEl = document.getElementById('category-list');
const closeCategoryBtn = categoryModal.querySelector('.close-btn');
const cancelCategoryBtn = categoryModal.querySelector('.cancel-btn');

let currentEditIndex = -1;
let currentTaskSubtasks = [];
let currentLinkedTasks = [];
let reminderIntervals = {};
let selectedTaskIndex = -1;
let isAnyModalOpen = false;

const shortcutsModal = document.getElementById('shortcuts-modal');
const shortcutsBtn = document.getElementById('shortcuts-btn');
const closeShortcutsBtn = shortcutsModal.querySelector('.close-btn');

function saveToUndoStack() {
    undoStack.push(JSON.parse(JSON.stringify(todos)));
    if (undoStack.length > MAX_UNDO_STEPS) {
        undoStack.shift();
    }
    redoStack = [];
}

function undo() {
    if (undoStack.length === 0) {
        showToast('没有可撤销的操作');
        return;
    }
    redoStack.push(JSON.parse(JSON.stringify(todos)));
    todos = undoStack.pop();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
    renderStats();
    showToast('已撤销');
}

function redo() {
    if (redoStack.length === 0) {
        showToast('没有可重做的操作');
        return;
    }
    undoStack.push(JSON.parse(JSON.stringify(todos)));
    todos = redoStack.pop();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
    renderStats();
    showToast('已重做');
}

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function requestNotificationPermission() {
    if ('Notification' in window) {
        if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }
}

function formatDateTime(dateTimeStr) {
    if (!dateTimeStr) return '';
    const date = new Date(dateTimeStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function getRecurrenceLabel(recurrence) {
    const labels = {
        daily: '每天',
        weekly: '每周',
        monthly: '每月',
        yearly: '每年'
    };
    return labels[recurrence] || '';
}

function getNextRecurrenceDate(currentDate, recurrence) {
    const date = new Date(currentDate);
    
    switch(recurrence) {
        case 'daily':
            date.setDate(date.getDate() + 1);
            break;
        case 'weekly':
            date.setDate(date.getDate() + 7);
            break;
        case 'monthly':
            date.setMonth(date.getMonth() + 1);
            break;
        case 'yearly':
            date.setFullYear(date.getFullYear() + 1);
            break;
    }
    
    return date.toISOString();
}

function checkRecurringTasks() {
    const now = new Date();
    
    todos.forEach((todo) => {
        if (todo.completed && todo.recurrence && todo.recurrenceNextDate) {
            const nextDate = new Date(todo.recurrenceNextDate);
            
            if (nextDate <= now) {
                const newTodo = {
                    id: generateId(),
                    text: todo.text,
                    completed: false,
                    category: todo.category,
                    priority: todo.priority,
                    reminderTime: todo.reminderTime,
                    notified: false,
                    subtasks: [],
                    recurrence: todo.recurrence,
                    recurrenceNextDate: getNextRecurrenceDate(nextDate, todo.recurrence),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                
                todos.push(newTodo);
                localStorage.setItem('todos', JSON.stringify(todos));
                renderTodos();
            }
        }
    });
}

function checkReminders() {
    const now = new Date();
    
    todos.forEach((todo) => {
        if (todo.reminderTime && !todo.completed && !todo.notified) {
            const reminderDate = new Date(todo.reminderTime);
            
            if (reminderDate <= now) {
                showNotification(todo.text);
                todo.notified = true;
                localStorage.setItem('todos', JSON.stringify(todos));
            }
        }
    });
}

function showNotification(taskText) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('任务提醒', {
            body: `该完成任务了: ${taskText}`,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📋</text></svg>'
        });
    } else if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification('任务提醒', {
                    body: `该完成任务了: ${taskText}`,
                    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📋</text></svg>'
                });
            }
        });
    }
    
    alert(`任务提醒: ${taskText}`);
}

function renderCategoryBar() {
    categoryBar.innerHTML = '';
    
    const allBtn = document.createElement('button');
    allBtn.className = `category-btn ${currentFilter === 'all' ? 'active' : ''}`;
    allBtn.textContent = '全部';
    allBtn.dataset.category = 'all';
    allBtn.onclick = () => filterByCategory('all');
    categoryBar.appendChild(allBtn);
    
    categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${currentFilter === cat ? 'active' : ''}`;
        btn.textContent = cat;
        btn.dataset.category = cat;
        btn.onclick = () => filterByCategory(cat);
        categoryBar.appendChild(btn);
    });
    
    const manageBtn = document.createElement('button');
    manageBtn.className = 'manage-categories-btn';
    manageBtn.textContent = '管理分类...';
    manageBtn.onclick = openCategoryModal;
    categoryBar.appendChild(manageBtn);
}

function renderCategorySelects() {
    categorySelect.innerHTML = '<option value="">无分类</option>';
    editCategory.innerHTML = '<option value="">无分类</option>';
    
    categories.forEach((cat) => {
        const opt1 = document.createElement('option');
        opt1.value = cat;
        opt1.textContent = cat;
        categorySelect.appendChild(opt1);
        
        const opt2 = document.createElement('option');
        opt2.value = cat;
        opt2.textContent = cat;
        editCategory.appendChild(opt2);
    });
}

function filterByCategory(category) {
    currentFilter = category;
    renderCategoryBar();
    renderTodos();
}

function openEditModal(index) {
    currentEditIndex = index;
    const todo = todos[index];
    editText.value = todo.text;
    editDescription.value = todo.description || '';
    editCategory.value = todo.category || '';
    editPriority.value = todo.priority || 'medium';
    editReminder.value = todo.reminderTime || '';
    editRecurrence.value = todo.recurrence || '';
    
    const selectedColor = todo.color || '';
    editColor.value = selectedColor;
    colorOptions.forEach(opt => {
        opt.classList.remove('selected');
        if (opt.dataset.color === selectedColor) {
            opt.classList.add('selected');
        }
    });
    
    currentTaskSubtasks = JSON.parse(JSON.stringify(todo.subtasks || []));
    renderSubtaskList();
    
    currentLinkedTasks = JSON.parse(JSON.stringify(todo.linkedTasks || []));
    renderLinkedTasksList();
    linkedTaskSearch.value = '';
    
    editModal.classList.add('show');
}

function closeEditModal() {
    editModal.classList.remove('show');
    currentEditIndex = -1;
    currentTaskSubtasks = [];
}

function saveEdit() {
    if (currentEditIndex >= 0) {
        saveToUndoStack();
        
        const todo = todos[currentEditIndex];
        todo.text = editText.value.trim();
        todo.description = editDescription.value.trim() || null;
        todo.category = editCategory.value || null;
        todo.priority = editPriority.value;
        todo.reminderTime = editReminder.value || null;
        todo.recurrence = editRecurrence.value || null;
        todo.color = editColor.value || null;
        
        if (todo.recurrence && todo.reminderTime) {
            todo.recurrenceNextDate = getNextRecurrenceDate(todo.reminderTime, todo.recurrence);
        } else {
            todo.recurrenceNextDate = null;
        }
        
        todo.subtasks = currentTaskSubtasks;
        todo.linkedTasks = currentLinkedTasks;
        todo.updatedAt = new Date().toISOString();
        
        if (!todo.text) {
            alert('任务内容不能为空');
            return;
        }
        
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
        closeEditModal();
    }
}

function renderSubtaskList() {
    subtaskListEl.innerHTML = '';
    
    currentTaskSubtasks.forEach((subtask, index) => {
        const li = document.createElement('li');
        li.className = 'subtask-item';
        li.innerHTML = `
            <input type="checkbox" ${subtask.completed ? 'checked' : ''} onchange="toggleSubtask(${index})">
            <span class="subtask-text ${subtask.completed ? 'completed' : ''}">${subtask.text}</span>
            <button class="delete-subtask-btn" onclick="deleteSubtask(${index})">&times;</button>
        `;
        subtaskListEl.appendChild(li);
    });
}

function renderLinkedTasksList() {
    linkedTasksListEl.innerHTML = '';
    linkedTasksDropdown.classList.add('hidden');
    
    currentLinkedTasks.forEach((linkedId, index) => {
        const linkedTodo = todos.find(t => t.id === linkedId);
        if (!linkedTodo) return;
        
        const li = document.createElement('li');
        li.className = `linked-task-item ${linkedTodo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span class="linked-task-text">${linkedTodo.text}</span>
            <span class="linked-task-status">${linkedTodo.completed ? '✅' : '⏳'}</span>
            <button class="delete-linked-task-btn" onclick="deleteLinkedTask(${index})">&times;</button>
        `;
        linkedTasksListEl.appendChild(li);
    });
}

function searchLinkedTasks(query) {
    if (!query) {
        linkedTasksDropdown.classList.add('hidden');
        return;
    }
    
    const searchResults = todos.filter(t => 
        t.id !== todos[currentEditIndex]?.id &&
        !currentLinkedTasks.includes(t.id) &&
        t.text.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
    
    if (searchResults.length === 0) {
        linkedTasksDropdown.classList.add('hidden');
        return;
    }
    
    linkedTasksDropdown.innerHTML = '';
    searchResults.forEach(todo => {
        const div = document.createElement('div');
        div.className = `linked-task-dropdown-item ${todo.completed ? 'completed' : ''}`;
        div.textContent = todo.text;
        div.onclick = () => addLinkedTask(todo.id);
        linkedTasksDropdown.appendChild(div);
    });
    
    linkedTasksDropdown.classList.remove('hidden');
}

function addLinkedTask(todoId) {
    if (!currentLinkedTasks.includes(todoId)) {
        currentLinkedTasks.push(todoId);
        renderLinkedTasksList();
        linkedTaskSearch.value = '';
        linkedTasksDropdown.classList.add('hidden');
    }
}

function deleteLinkedTask(index) {
    currentLinkedTasks.splice(index, 1);
    renderLinkedTasksList();
}

linkedTaskSearch.addEventListener('input', (e) => {
    searchLinkedTasks(e.target.value);
});

linkedTaskSearch.addEventListener('focus', (e) => {
    if (e.target.value) {
        searchLinkedTasks(e.target.value);
    }
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.linked-tasks-section')) {
        linkedTasksDropdown.classList.add('hidden');
    }
});

function addSubtask() {
    const text = newSubtaskInput.value.trim();
    if (text) {
        currentTaskSubtasks.push({
            id: generateId(),
            text,
            completed: false
        });
        newSubtaskInput.value = '';
        renderSubtaskList();
    }
}

function toggleSubtask(index) {
    currentTaskSubtasks[index].completed = !currentTaskSubtasks[index].completed;
    renderSubtaskList();
}

function deleteSubtask(index) {
    currentTaskSubtasks.splice(index, 1);
    renderSubtaskList();
}

function toggleSubtasksCollapse(todoId) {
    if (collapsedTasks.has(todoId)) {
        collapsedTasks.delete(todoId);
    } else {
        collapsedTasks.add(todoId);
    }
    renderTodos();
}

function openCategoryModal() {
    newCategoryInput.value = '';
    renderCategoryList();
    categoryModal.classList.add('show');
}

function closeCategoryModal() {
    categoryModal.classList.remove('show');
}

function renderCategoryList() {
    categoryListEl.innerHTML = '';
    
    categories.forEach((cat, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${cat}</span>
            <button class="delete-category-btn" onclick="deleteCategory(${index})">删除</button>
        `;
        categoryListEl.appendChild(li);
    });
}

function addCategory() {
    const name = newCategoryInput.value.trim();
    if (name && !categories.includes(name)) {
        categories.push(name);
        localStorage.setItem('categories', JSON.stringify(categories));
        newCategoryInput.value = '';
        renderCategoryBar();
        renderCategorySelects();
        renderCategoryList();
    } else if (categories.includes(name)) {
        alert('该分类已存在');
    }
}

function deleteCategory(index) {
    const cat = categories[index];
    if (confirm(`确定要删除分类"${cat}"吗？相关任务将变为无分类。`)) {
        todos.forEach(todo => {
            if (todo.category === cat) {
                todo.category = null;
            }
        });
        categories.splice(index, 1);
        localStorage.setItem('categories', JSON.stringify(categories));
        localStorage.setItem('todos', JSON.stringify(todos));
        if (currentFilter === cat) {
            currentFilter = 'all';
        }
        renderCategoryBar();
        renderCategorySelects();
        renderCategoryList();
        renderTodos();
    }
}

function getPriorityLabel(priority) {
    const labels = {
        high: '高',
        medium: '中',
        low: '低'
    };
    return labels[priority] || '中';
}

function getFilteredTodos() {
    let filtered = todos;
    
    if (currentFilter === 'archived') {
        filtered = filtered.filter(todo => todo.archived);
    } else {
        filtered = filtered.filter(todo => !todo.archived);
    }
    
    const searchText = searchInput.value.trim().toLowerCase();
    if (searchText) {
        filtered = filtered.filter(todo => 
            todo.text.toLowerCase().includes(searchText) ||
            (todo.category && todo.category.toLowerCase().includes(searchText)) ||
            (todo.description && todo.description.toLowerCase().includes(searchText))
        );
    }
    
    if (currentFilter !== 'all' && currentFilter !== 'archived') {
        filtered = filtered.filter(todo => todo.category === currentFilter);
    }
    
    if (currentStatusFilter === 'active') {
        filtered = filtered.filter(todo => !todo.completed);
    } else if (currentStatusFilter === 'completed') {
        filtered = filtered.filter(todo => todo.completed);
    }
    
    filtered.sort((a, b) => {
        switch(currentSort) {
            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                const priorityA = priorityOrder[a.priority] ?? 1;
                const priorityB = priorityOrder[b.priority] ?? 1;
                if (priorityA !== priorityB) return priorityA - priorityB;
                return new Date(b.createdAt) - new Date(a.createdAt);
                
            case 'category':
                const categoryA = a.category || 'zzz';
                const categoryB = b.category || 'zzz';
                if (categoryA !== categoryB) return categoryA.localeCompare(categoryB);
                return new Date(b.createdAt) - new Date(a.createdAt);
                
            case 'createdAt':
            default:
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });
    
    return filtered;
}

function calculateStreak() {
    const activeTodos = todos.filter(t => !t.archived);
    const completedTodos = activeTodos.filter(t => t.completed);
    
    if (completedTodos.length === 0) return 0;
    
    completedTodos.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    const completionDates = completedTodos.map(t => {
        const d = new Date(t.updatedAt);
        d.setHours(0, 0, 0, 0);
        return d.getTime();
    });
    
    const uniqueDates = [...new Set(completionDates)].sort((a, b) => b - a);
    
    for (let i = 0; i < uniqueDates.length; i++) {
        const expectedDate = new Date(currentDate);
        expectedDate.setDate(expectedDate.getDate() - i);
        expectedDate.setHours(0, 0, 0, 0);
        
        if (uniqueDates[i] === expectedDate.getTime()) {
            streak++;
        } else {
            if (i === 0 && uniqueDates[i] === new Date(currentDate.setDate(currentDate.getDate() - 1)).getTime()) {
                streak++;
                currentDate = new Date();
                currentDate.setHours(0, 0, 0, 0);
            } else {
                break;
            }
        }
    }
    
    return streak;
}

function switchView(view) {
    currentView = view;
    
    if (view === 'list') {
        listViewBtn.classList.add('active');
        calendarViewBtn.classList.remove('active');
        todoListEl.classList.remove('hidden');
        calendarViewEl.classList.add('hidden');
    } else {
        listViewBtn.classList.remove('active');
        calendarViewBtn.classList.add('active');
        todoListEl.classList.add('hidden');
        calendarViewEl.classList.remove('hidden');
        renderCalendar();
    }
}

function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    calendarTitle.textContent = `${year}年${month + 1}月`;
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    calendarDaysEl.innerHTML = '';
    
    for (let i = 0; i < startDay; i++) {
        const prevDay = new Date(year, month, -startDay + i + 1);
        const dayEl = createDayElement(prevDay, true, today);
        calendarDaysEl.appendChild(dayEl);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dayEl = createDayElement(date, false, today);
        calendarDaysEl.appendChild(dayEl);
    }
    
    const totalCells = startDay + daysInMonth;
    const remainingCells = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remainingCells; i++) {
        const nextDay = new Date(year, month + 1, i);
        const dayEl = createDayElement(nextDay, true, today);
        calendarDaysEl.appendChild(dayEl);
    }
}

function createDayElement(date, isOtherMonth, today) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';
    
    if (isOtherMonth) {
        dayEl.classList.add('other-month');
    }
    
    if (date.getTime() === today.getTime()) {
        dayEl.classList.add('today');
    }
    
    const dayHeader = document.createElement('div');
    dayHeader.className = 'calendar-day-header';
    dayHeader.textContent = date.getDate();
    dayEl.appendChild(dayHeader);
    
    const dateStr = date.toISOString().split('T')[0];
    const dayTodos = todos.filter(t => {
        if (t.archived) return false;
        if (!t.reminderTime) return false;
        return t.reminderTime.startsWith(dateStr);
    });
    
    dayTodos.forEach(todo => {
        const taskEl = document.createElement('div');
        taskEl.className = 'calendar-task';
        if (todo.completed) {
            taskEl.classList.add('completed');
        }
        if (todo.priority === 'high') {
            taskEl.classList.add('high-priority');
        } else if (todo.priority === 'medium') {
            taskEl.classList.add('medium-priority');
        }
        taskEl.textContent = todo.text;
        taskEl.onclick = () => {
            const index = todos.findIndex(t => t.id === todo.id);
            if (index !== -1) {
                openEditModal(index);
            }
        };
        dayEl.appendChild(taskEl);
    });
    
    return dayEl;
}

function updateBatchActionBar() {
    const count = selectedTasks.size;
    selectedCountEl.textContent = count;
    
    if (count > 0) {
        batchActionBar.classList.remove('hidden');
    } else {
        batchActionBar.classList.add('hidden');
    }
}

function toggleTaskSelection(index) {
    const todo = getFilteredTodos()[index];
    if (!todo) return;
    
    const originalIndex = todos.findIndex(t => t.id === todo.id);
    
    if (selectedTasks.has(originalIndex)) {
        selectedTasks.delete(originalIndex);
    } else {
        selectedTasks.add(originalIndex);
    }
    
    renderTodos();
    updateBatchActionBar();
}

function selectAllVisibleTasks() {
    const filtered = getFilteredTodos();
    filtered.forEach((todo, displayIndex) => {
        const originalIndex = todos.findIndex(t => t.id === todo.id);
        selectedTasks.add(originalIndex);
    });
    renderTodos();
    updateBatchActionBar();
}

function clearSelection() {
    selectedTasks.clear();
    renderTodos();
    updateBatchActionBar();
}

function batchArchive() {
    if (selectedTasks.size === 0) return;
    
    saveToUndoStack();
    
    selectedTasks.forEach(index => {
        todos[index].archived = true;
        todos[index].updatedAt = new Date().toISOString();
    });
    
    localStorage.setItem('todos', JSON.stringify(todos));
    selectedTasks.clear();
    updateBatchActionBar();
    renderTodos();
    renderStats();
    showToast('已批量归档');
}

function batchDelete() {
    if (selectedTasks.size === 0) return;
    
    if (confirm(`确定要删除选中的 ${selectedTasks.size} 个任务吗？`)) {
        saveToUndoStack();
        
        const indicesToDelete = Array.from(selectedTasks).sort((a, b) => b - a);
        indicesToDelete.forEach(index => {
            todos.splice(index, 1);
        });
        
        localStorage.setItem('todos', JSON.stringify(todos));
        selectedTasks.clear();
        updateBatchActionBar();
        renderTodos();
        renderStats();
        showToast('已批量删除');
    }
}

batchArchiveBtn.addEventListener('click', batchArchive);
batchDeleteBtn.addEventListener('click', batchDelete);
batchCancelBtn.addEventListener('click', clearSelection);

function renderStats() {
    const activeTodos = todos.filter(t => !t.archived);
    const completedTodos = activeTodos.filter(t => t.completed);
    const pendingTodos = activeTodos.filter(t => !t.completed);
    
    statTotal.textContent = activeTodos.length;
    statCompleted.textContent = completedTodos.length;
    statPending.textContent = pendingTodos.length;
    statStreak.textContent = calculateStreak();
}

function renderTodos() {
    todoList.innerHTML = '';
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        
        if (currentFilter === 'archived') {
            emptyState.innerHTML = `
                <div class="empty-icon">📦</div>
                <h3>暂无归档任务</h3>
                <p>已完成的任务可以归档到这里</p>
            `;
        } else if (searchInput.value.trim()) {
            emptyState.innerHTML = `
                <div class="empty-icon">🔍</div>
                <h3>没有找到任务</h3>
                <p>尝试其他关键词或筛选条件</p>
            `;
        } else {
            emptyState.innerHTML = `
                <div class="empty-icon">✨</div>
                <h3>开始你的任务之旅</h3>
                <p>在上方输入框中添加新任务<br>按 <kbd>N</kbd> 快速添加</p>
                <div class="empty-tips">
                    <span>💡 提示：按</span>
                    <kbd>?</kbd>
                    <span>查看所有快捷键</span>
                </div>
            `;
        }
        
        todoList.appendChild(emptyState);
        return;
    }
    
    filteredTodos.forEach((todo, displayIndex) => {
        const originalIndex = todos.findIndex(t => t.id === todo.id);
        const li = document.createElement('li');
        const isSelected = selectedTaskIndex === displayIndex;
        const isBatchSelected = selectedTasks.has(originalIndex);
        li.className = `todo-item ${todo.completed ? 'completed' : ''} ${isSelected ? 'selected' : ''} ${isBatchSelected ? 'batch-selected' : ''}`;
        
        const isBatchMode = selectedTasks.size > 0;
        
        let reminderHtml = '';
        if (todo.reminderTime) {
            reminderHtml = `<span class="reminder-time">⏰ ${formatDateTime(todo.reminderTime)}</span>`;
        }
        
        const priority = todo.priority || 'medium';
        const priorityHtml = `<span class="priority-badge ${priority}">${getPriorityLabel(priority)}</span>`;
        
        let categoryHtml = '';
        if (todo.category) {
            categoryHtml = `<span class="category-tag">${todo.category}</span>`;
        }
        
        let recurrenceHtml = '';
        if (todo.recurrence) {
            recurrenceHtml = `<span class="recurrence-badge">🔄 ${getRecurrenceLabel(todo.recurrence)}</span>`;
        }
        
        const subtasks = todo.subtasks || [];
        const completedSubtasks = subtasks.filter(s => s.completed).length;
        const subtaskCountHtml = subtasks.length > 0 
            ? `<span class="subtask-count">(${completedSubtasks}/${subtasks.length})</span>` 
            : '';
        
        const toggleBtn = subtasks.length > 0 
            ? `<button class="toggle-subtasks-btn" onclick="toggleSubtasksCollapse('${todo.id}')">${collapsedTasks.has(todo.id) ? '▶' : '▼'}</button>`
            : '';
        
        let colorIndicator = '';
        if (todo.color) {
            colorIndicator = `<span class="color-indicator" style="background-color: ${todo.color}"></span>`;
        }
        
        let archiveBtn = '';
        if (currentFilter === 'archived') {
            archiveBtn = `<button class="unarchive-btn" onclick="unarchiveTodo(${originalIndex})">📤 恢复</button>`;
        } else {
            archiveBtn = `<button class="archive-btn" onclick="archiveTodo(${originalIndex})">📦</button>`;
        }
        
        const batchCheckbox = isBatchMode 
            ? `<input type="checkbox" class="batch-checkbox" ${isBatchSelected ? 'checked' : ''} onclick="toggleTaskSelection(${displayIndex})">` 
            : '';
        
        li.innerHTML = `
            ${batchCheckbox}
            ${toggleBtn}
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${originalIndex})">
            ${colorIndicator}
            <span class="todo-text">${todo.text}</span>
            ${subtaskCountHtml}
            ${categoryHtml}
            ${priorityHtml}
            ${recurrenceHtml}
            ${reminderHtml}
            ${archiveBtn}
            <button class="edit-btn" onclick="openEditModal(${originalIndex})">编辑</button>
            <button class="delete-btn" onclick="deleteTodo(${originalIndex})">删除</button>
        `;
        
        li.draggable = true;
        li.dataset.index = originalIndex;
        
        todoList.appendChild(li);
        
        if (subtasks.length > 0 && !collapsedTasks.has(todo.id)) {
            const subtaskUl = document.createElement('ul');
            subtaskUl.className = 'todo-subtasks';
            
            subtasks.forEach((subtask) => {
                const subLi = document.createElement('li');
                subLi.className = `todo-item ${subtask.completed ? 'completed' : ''}`;
                subLi.innerHTML = `
                    <input type="checkbox" ${subtask.completed ? 'checked' : ''} onchange="toggleSubtaskComplete(${originalIndex}, '${subtask.id}')">
                    <span class="todo-text">${subtask.text}</span>
                `;
                subtaskUl.appendChild(subLi);
            });
            
            todoList.appendChild(subtaskUl);
        }
    });
    
    localStorage.setItem('todos', JSON.stringify(todos));
    renderStats();
    initDragAndDrop();
    
    if (currentView === 'calendar') {
        renderCalendar();
    }
}

let draggedIndex = null;

function initDragAndDrop() {
    const items = todoList.querySelectorAll('.todo-item:not(.todo-subtasks li)');
    
    items.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('dragleave', handleDragLeave);
    });
}

function handleDragStart(e) {
    draggedIndex = parseInt(e.target.dataset.index);
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.innerHTML);
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    const items = todoList.querySelectorAll('.todo-item');
    items.forEach(item => item.classList.remove('drag-over'));
    draggedIndex = null;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    const item = e.target.closest('.todo-item');
    if (item && !item.classList.contains('dragging')) {
        item.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    const item = e.target.closest('.todo-item');
    if (item) {
        item.classList.remove('drag-over');
    }
}

function handleDrop(e) {
    e.preventDefault();
    
    const item = e.target.closest('.todo-item');
    if (!item || !draggedIndex) return;
    
    const dropIndex = parseInt(item.dataset.index);
    
    if (draggedIndex !== dropIndex) {
        saveToUndoStack();
        
        const draggedTodo = todos[draggedIndex];
        todos.splice(draggedIndex, 1);
        todos.splice(dropIndex, 0, draggedTodo);
        
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
        
        showToast('任务已重新排序');
    }
    
    item.classList.remove('drag-over');
}

function toggleSubtaskComplete(todoIndex, subtaskId) {
    const subtasks = todos[todoIndex].subtasks || [];
    const subtask = subtasks.find(s => s.id === subtaskId);
    if (subtask) {
        subtask.completed = !subtask.completed;
        todos[todoIndex].updatedAt = new Date().toISOString();
        renderTodos();
        renderStats();
    }
}

function addTodo() {
    const text = todoInput.value.trim();
    const category = categorySelect.value;
    const priority = prioritySelect.value;
    let reminder = reminderTime.value;
    const recurrence = recurrenceSelect.value;
    
    if (text) {
        saveToUndoStack();
        
        const naturalDatePatterns = [
            /(.+?)(今天|明天|后天|大后天|昨天|下周|这周|本月|下个月|上午|下午|中午|早上|晚上|后天|天前)(\s*\d{1,2}[点时:：]?\d{0,2})?/,
            /(.+?)(本周?[一二三四五六日]|下周?[一二三四五六日]|本月?\d{1,2}日?)(\s*\d{1,2}[点时])?/,
            /(.+?)(\d+[天日]后)(\s*\d{1,2}[点时])?/,
            /(.+?)(\d{4}[/\-]\d{1,2}[/\-]\d{1,2})(\s*\d{1,2}[点时])?/
        ];
        
        let finalText = text;
        
        for (const pattern of naturalDatePatterns) {
            const match = text.match(pattern);
            if (match) {
                const datePart = match.slice(2).join('');
                const parsedDate = parseNaturalDateTime(datePart);
                if (parsedDate && parsedDate > new Date()) {
                    reminder = formatDateForInput(parsedDate);
                    finalText = match[1].trim() || text;
                    break;
                }
            }
        }
        
        const newTodo = {
            id: generateId(),
            text: finalText,
            completed: false,
            category: category || null,
            priority: priority,
            reminderTime: reminder || null,
            notified: false,
            subtasks: [],
            recurrence: recurrence || null,
            recurrenceNextDate: recurrence && reminder ? getNextRecurrenceDate(reminder, recurrence) : null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        todos.push(newTodo);
        todoInput.value = '';
        categorySelect.value = '';
        prioritySelect.value = 'medium';
        reminderTime.value = '';
        recurrenceSelect.value = '';
        renderTodos();
        renderStats();
        
        if (finalText !== text) {
            showToast(`已设置提醒时间：${formatDateForDisplay(reminder)}`);
        }
    }
}

function formatDateForDisplay(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${month}月${day}日 ${hours}:${minutes}`;
}

function toggleComplete(index) {
    saveToUndoStack();
    todos[index].completed = !todos[index].completed;
    todos[index].updatedAt = new Date().toISOString();
    renderTodos();
    renderStats();
}

function deleteTodo(index) {
    saveToUndoStack();
    todos.splice(index, 1);
    renderTodos();
    renderStats();
}

function archiveTodo(originalIndex) {
    saveToUndoStack();
    todos[originalIndex].archived = true;
    todos[originalIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
    renderStats();
}

function unarchiveTodo(originalIndex) {
    saveToUndoStack();
    todos[originalIndex].archived = false;
    todos[originalIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
    renderStats();
}

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

closeEditBtn.addEventListener('click', closeEditModal);
cancelEditBtn.addEventListener('click', closeEditModal);
saveEditBtn.addEventListener('click', saveEdit);

editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

addSubtaskBtn.addEventListener('click', addSubtask);
newSubtaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addSubtask();
    }
});

colorOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        colorOptions.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        editColor.value = opt.dataset.color;
    });
});

archivedBtn.addEventListener('click', () => {
    filterByCategory('archived');
});

closeCategoryBtn.addEventListener('click', closeCategoryModal);
cancelCategoryBtn.addEventListener('click', closeCategoryModal);
addCategoryBtn.addEventListener('click', addCategory);
newCategoryInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addCategory();
    }
});

categoryModal.addEventListener('click', (e) => {
    if (e.target === categoryModal) {
        closeCategoryModal();
    }
});

filterSelect.addEventListener('change', (e) => {
    currentStatusFilter = e.target.value;
    renderTodos();
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderTodos();
});

searchInput.addEventListener('input', () => {
    renderTodos();
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
} else if (savedTheme === 'light') {
    document.body.classList.remove('dark');
    themeToggle.textContent = '🌙';
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
const modKey = isMac ? '⌘' : 'Ctrl';

const modKeyElements = document.querySelectorAll('[id^="mod-key-"]');
modKeyElements.forEach(el => {
    el.textContent = modKey;
});

requestNotificationPermission();

exportBtn.addEventListener('click', () => {
    const data = {
        version: '2.3.0',
        exportDate: new Date().toISOString(),
        todos: todos,
        categories: categories
    };
    
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `todolist-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

listViewBtn.addEventListener('click', () => switchView('list'));
calendarViewBtn.addEventListener('click', () => switchView('calendar'));

prevMonthBtn.addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
});

importBtn.addEventListener('click', () => {
    importFile.click();
});

importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            
            if (data.todos && Array.isArray(data.todos)) {
                if (confirm(`确定要导入数据吗？这将覆盖当前所有数据（${todos.length}个任务）。`)) {
                    todos = data.todos;
                    if (data.categories && Array.isArray(data.categories)) {
                        categories = data.categories;
                    }
                    
                    localStorage.setItem('todos', JSON.stringify(todos));
                    localStorage.setItem('categories', JSON.stringify(categories));
                    
                    currentFilter = 'all';
                    currentStatusFilter = 'all';
                    currentSort = 'createdAt';
                    collapsedTasks.clear();
                    
                    renderCategoryBar();
                    renderCategorySelects();
                    renderTodos();
                    renderStats();
                    
                    alert(`成功导入 ${todos.length} 个任务！`);
                }
            } else {
                alert('无效的数据格式！');
            }
        } catch (err) {
            alert('导入失败：' + err.message);
        }
    };
    reader.readAsText(file);
    importFile.value = '';
});

setInterval(checkReminders, 60000);
setInterval(checkRecurringTasks, 60000);

checkReminders();
checkRecurringTasks();

renderCategoryBar();
renderCategorySelects();
renderTodos();
renderStats();

function closeAllModals() {
    editModal.classList.remove('show');
    categoryModal.classList.remove('show');
    shortcutsModal.classList.remove('show');
    isAnyModalOpen = false;
}

function openShortcutsModal() {
    shortcutsModal.classList.add('show');
    isAnyModalOpen = true;
}

function closeShortcutsModal() {
    shortcutsModal.classList.remove('show');
    isAnyModalOpen = false;
}

shortcutsBtn.addEventListener('click', openShortcutsModal);
closeShortcutsBtn.addEventListener('click', closeShortcutsModal);
shortcutsModal.addEventListener('click', (e) => {
    if (e.target === shortcutsModal) {
        closeShortcutsModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (isAnyModalOpen) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
        return;
    }
    
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const ctrlKey = isMac ? e.metaKey : e.ctrlKey;
    
    if (e.key === 'Escape') {
        selectedTaskIndex = -1;
        renderTodos();
        return;
    }
    
    if (e.key === '?') {
        openShortcutsModal();
        return;
    }
    
    if (ctrlKey && e.key === 'F') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
    }
    
    if (ctrlKey && e.key === 'D') {
        e.preventDefault();
        themeToggle.click();
        return;
    }
    
    if (ctrlKey && e.shiftKey && e.key === 'Z') {
        e.preventDefault();
        redo();
        return;
    }
    
    if (ctrlKey && e.key === 'A' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        selectAllVisibleTasks();
        return;
    }
    
    if (ctrlKey && e.key === 'Z') {
        e.preventDefault();
        undo();
        return;
    }
    
    const filteredTodos = getFilteredTodos();
    
    if (e.key === 'n' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        todoInput.focus();
        return;
    }
    
    if (e.key === 'ArrowUp' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        if (filteredTodos.length > 0) {
            if (selectedTaskIndex === -1) {
                selectedTaskIndex = 0;
            } else {
                selectedTaskIndex = Math.max(0, selectedTaskIndex - 1);
            }
            renderTodos();
            scrollToSelectedTask();
        }
        return;
    }
    
    if (e.key === 'ArrowDown' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        if (filteredTodos.length > 0) {
            if (selectedTaskIndex === -1) {
                selectedTaskIndex = 0;
            } else {
                selectedTaskIndex = Math.min(filteredTodos.length - 1, selectedTaskIndex + 1);
            }
            renderTodos();
            scrollToSelectedTask();
        }
        return;
    }
    
    if (selectedTaskIndex !== -1) {
        const originalIndex = todos.findIndex(t => t.id === filteredTodos[selectedTaskIndex].id);
        
        if (e.key === 'e' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            openEditModal(originalIndex);
            return;
        }
        
        if (e.key === 'd' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            if (confirm('确定要删除这个任务吗？')) {
                todos.splice(originalIndex, 1);
                selectedTaskIndex = -1;
                localStorage.setItem('todos', JSON.stringify(todos));
                renderTodos();
            }
            return;
        }
        
        if (e.key === 'a' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            archiveTodo(originalIndex);
            selectedTaskIndex = -1;
            return;
        }
        
        if (e.key === ' ') {
            e.preventDefault();
            toggleComplete(originalIndex);
            return;
        }
    }
});

function scrollToSelectedTask() {
    const todoItems = document.querySelectorAll('.todo-item');
    if (todoItems[selectedTaskIndex]) {
        todoItems[selectedTaskIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}
