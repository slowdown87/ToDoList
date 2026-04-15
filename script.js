function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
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

const categoryModal = document.getElementById('category-modal');
const newCategoryInput = document.getElementById('new-category');
const addCategoryBtn = document.getElementById('add-category-btn');
const categoryListEl = document.getElementById('category-list');
const closeCategoryBtn = categoryModal.querySelector('.close-btn');
const cancelCategoryBtn = categoryModal.querySelector('.cancel-btn');

let currentEditIndex = -1;
let currentTaskSubtasks = [];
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
    
    filteredTodos.forEach((todo, displayIndex) => {
        const originalIndex = todos.findIndex(t => t.id === todo.id);
        const li = document.createElement('li');
        const isSelected = selectedTaskIndex === displayIndex;
        li.className = `todo-item ${todo.completed ? 'completed' : ''} ${isSelected ? 'selected' : ''}`;
        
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
        
        li.innerHTML = `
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
}

function toggleSubtaskComplete(todoIndex, subtaskId) {
    const subtasks = todos[todoIndex].subtasks || [];
    const subtask = subtasks.find(s => s.id === subtaskId);
    if (subtask) {
        subtask.completed = !subtask.completed;
        todos[todoIndex].updatedAt = new Date().toISOString();
        renderTodos();
    }
}

function addTodo() {
    const text = todoInput.value.trim();
    const category = categorySelect.value;
    const priority = prioritySelect.value;
    const reminder = reminderTime.value;
    const recurrence = recurrenceSelect.value;
    
    if (text) {
        saveToUndoStack();
        
        const newTodo = {
            id: generateId(),
            text,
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
    }
}

function toggleComplete(index) {
    saveToUndoStack();
    todos[index].completed = !todos[index].completed;
    todos[index].updatedAt = new Date().toISOString();
    renderTodos();
}

function deleteTodo(index) {
    saveToUndoStack();
    todos.splice(index, 1);
    renderTodos();
}

function archiveTodo(originalIndex) {
    saveToUndoStack();
    todos[originalIndex].archived = true;
    todos[originalIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function unarchiveTodo(originalIndex) {
    saveToUndoStack();
    todos[originalIndex].archived = false;
    todos[originalIndex].updatedAt = new Date().toISOString();
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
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
