# ToDoList 项目 - 零基础完整开发教程

## 教程目标

本教程将指导您从零开始创建一个完整的ToDoList应用，不仅教您如何开发，还会详细解释所有专业术语和技术决策的原因，帮助您真正理解Web开发的核心概念。

## 所需工具

- **文本编辑器**：用于编写代码，推荐VS Code（免费、功能强大、有丰富的插件）
- **浏览器**：用于测试应用，推荐Chrome（开发者工具强大）或Firefox
- **Python**：用于启动本地服务器（大多数操作系统已预装）
- **基本的计算机操作知识**：如创建文件夹、使用命令行等

## 基础知识准备

### 什么是Web应用？
Web应用是通过浏览器访问的应用程序，由三个主要部分组成：
- **HTML**：超文本标记语言，用于构建页面结构
- **CSS**：层叠样式表，用于设计页面样式
- **JavaScript**：脚本语言，用于实现交互功能

### 什么是本地存储？
本地存储（localStorage）是浏览器提供的一种存储机制，允许网站在用户的浏览器中存储数据，即使关闭浏览器后数据仍然保留。

### 什么是响应式设计？
响应式设计是一种设计方法，使网站能够根据不同设备的屏幕尺寸自动调整布局，提供最佳的用户体验。

## 步骤1：创建项目目录

1. **为什么需要项目目录？**
   - 项目目录是组织代码文件的容器，有助于保持代码的整洁和可管理性
   - 便于版本控制和团队协作

2. **创建步骤**：
   - 在您的电脑上创建一个名为`ToDoList`的文件夹
   - 打开命令行工具，进入该目录：
     ```bash
     cd path/to/ToDoList
     ```

## 步骤2：创建HTML文件

### 什么是HTML？
HTML（HyperText Markup Language）是用于创建网页的标准标记语言。它使用标签来描述网页的结构。

### 创建index.html文件

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ToDoList</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="todo-container">
        <h1>ToDoList</h1>
        <div class="todo-input">
            <input type="text" id="todo-input" placeholder="输入新任务...">
            <input type="datetime-local" id="reminder-time" title="设置提醒时间">
            <button id="add-btn">添加</button>
        </div>
        <ul id="todo-list"></ul>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### 代码详细解释

1. `<!DOCTYPE html>`：
   - **含义**：文档类型声明，告诉浏览器这是一个HTML5文档
   - **为什么需要**：确保浏览器以标准模式渲染页面，避免兼容模式下的显示问题

2. `<html lang="zh-CN">`：
   - **含义**：HTML根元素，`lang="zh-CN"`表示页面语言为中文
   - **为什么需要**：帮助屏幕阅读器正确发音，有利于SEO

3. `<head>`：
   - **含义**：头部区域，包含页面的元数据
   - **为什么需要**：存储不直接显示在页面上但对浏览器和搜索引擎重要的信息

4. `<meta charset="UTF-8">`：
   - **含义**：设置页面的字符编码为UTF-8
   - **为什么需要**：确保页面能正确显示各种语言的字符，避免乱码

5. `<meta name="viewport" content="width=device-width, initial-scale=1.0">`：
   - **含义**：设置视口大小，使页面在移动设备上正确显示
   - **为什么需要**：实现响应式设计的基础，确保页面在不同设备上都能正常显示

6. `<title>ToDoList</title>`：
   - **含义**：设置页面标题，显示在浏览器标签栏
   - **为什么需要**：提高用户体验，便于用户识别页面

7. `<link rel="stylesheet" href="style.css">`：
   - **含义**：引入外部CSS样式文件
   - **为什么需要**：将样式与结构分离，便于维护

8. `<body>`：
   - **含义**：主体区域，包含页面的可见内容
   - **为什么需要**：所有用户可见的内容都放在这里

9. `<div class="todo-container">`：
   - **含义**：创建一个容器元素，class属性用于标识和应用样式
   - **为什么需要**：将相关元素组织在一起，便于样式和布局控制

10. `<h1>ToDoList</h1>`：
    - **含义**：一级标题，显示应用名称
    - **为什么需要**：提供页面的主要标题，增强可读性

11. `<div class="todo-input">`：
    - **含义**：输入区域容器
    - **为什么需要**：组织输入框和添加按钮，便于布局

12. `<input type="text" id="todo-input" placeholder="输入新任务...">`：
    - **含义**：文本输入框，id属性用于JavaScript选择，placeholder属性显示提示文字
    - **为什么需要**：允许用户输入任务内容

13. `<input type="datetime-local" id="reminder-time" title="设置提醒时间">`：
    - **含义**：日期时间选择器，允许用户选择日期和时间
    - **为什么需要**：为任务设置提醒时间，实现定时提醒功能

14. `<button id="add-btn">添加</button>`：
    - **含义**：添加按钮，id属性用于JavaScript选择
    - **为什么需要**：触发添加任务的操作

15. `<ul id="todo-list"></ul>`：
    - **含义**：无序列表，用于显示任务列表，id属性用于JavaScript选择
    - **为什么需要**：结构化地显示任务项

16. `<script src="script.js"></script>`：
    - **含义**：引入外部JavaScript文件
    - **为什么需要**：实现交互功能

## 步骤3：创建CSS文件

### 什么是CSS？
CSS（Cascading Style Sheets）是用于描述HTML元素在屏幕上如何显示的语言。它控制页面的布局、颜色、字体等视觉效果。

### 创建style.css文件

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f5f5f5;
    color: #333;
}

.todo-container {
    max-width: 600px;
    margin: 50px auto;
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
}

.todo-input {
    display: flex;
    margin-bottom: 20px;
}

#todo-input {
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
}

#reminder-time {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
    margin-left: 10px;
}

#add-btn {
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    margin-left: 10px;
    cursor: pointer;
    font-size: 16px;
}

#add-btn:hover {
    background-color: #45a049;
}

#todo-list {
    list-style: none;
}

.todo-item {
    display: flex;
    align-items: center;
    padding: 10px;
    border-bottom: 1px solid #eee;
}

.todo-item:hover {
    background-color: #f9f9f9;
}

.todo-item.completed {
    text-decoration: line-through;
    color: #999;
}

.todo-item input[type="checkbox"] {
    margin-right: 10px;
    transform: scale(1.2);
}

.todo-item .todo-text {
    flex: 1;
}

.todo-item .delete-btn {
    background-color: #f44336;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 5px 10px;
    cursor: pointer;
    font-size: 14px;
}

.todo-item .delete-btn:hover {
    background-color: #d32f2f;
}

@media (max-width: 768px) {
    .todo-container {
        margin: 20px;
        padding: 15px;
    }
    
    .todo-input {
        flex-direction: column;
    }
    
    #add-btn {
        margin-left: 0;
        margin-top: 10px;
    }
}
```

### 代码详细解释

1. `* { margin: 0; padding: 0; box-sizing: border-box; }`：
   - **含义**：全局样式重置，设置所有元素的margin和padding为0，box-sizing为border-box
   - **为什么需要**：
     - `margin: 0; padding: 0;`：不同浏览器对元素有不同的默认margin和padding，重置后可以确保跨浏览器一致性
     - `box-sizing: border-box;`：使元素的宽度和高度包含padding和border，便于布局计算

2. `body { font-family: Arial, sans-serif; background-color: #f5f5f5; color: #333; }`：
   - **含义**：设置页面的默认字体、背景色和文字颜色
   - **为什么需要**：
     - `font-family: Arial, sans-serif;`：选择通用字体，确保在不同系统上都能正常显示
     - `background-color: #f5f5f5;`：设置浅灰色背景，使白色的内容区域更加突出
     - `color: #333;`：设置深灰色文字，提高可读性

3. `.todo-container { max-width: 600px; margin: 50px auto; background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); }`：
   - **含义**：设置应用容器的样式
   - **为什么需要**：
     - `max-width: 600px;`：限制容器宽度，使内容在大屏幕上不会过宽
     - `margin: 50px auto;`：上下边距50px，左右自动居中
     - `background-color: white;`：白色背景，与页面背景形成对比
     - `padding: 20px;`：内部边距，使内容不紧贴边缘
     - `border-radius: 8px;`：圆角边框，使界面更现代
     - `box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);`：添加阴影，增加立体感

4. `h1 { text-align: center; margin-bottom: 20px; color: #333; }`：
   - **含义**：设置标题样式
   - **为什么需要**：
     - `text-align: center;`：标题居中，视觉效果更好
     - `margin-bottom: 20px;`：与下方内容保持距离
     - `color: #333;`：深色文字，提高可读性

5. `.todo-input { display: flex; margin-bottom: 20px; }`：
   - **含义**：设置输入区域为flex布局
   - **为什么需要**：
     - `display: flex;`：使输入框和按钮并排排列，且输入框自动填充剩余空间
     - `margin-bottom: 20px;`：与下方任务列表保持距离

6. `#todo-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 16px; }`：
   - **含义**：设置输入框样式
   - **为什么需要**：
     - `flex: 1;`：使输入框填充剩余空间
     - `padding: 10px;`：内部边距，提高输入体验
     - `border: 1px solid #ddd;`：添加边框，使输入框更明显
     - `border-radius: 4px;`：圆角边框，与整体风格一致
     - `font-size: 16px;`：适当的字体大小，提高可读性

7. `#reminder-time { padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 16px; margin-left: 10px; }`：
   - **含义**：设置时间选择器样式
   - **为什么需要**：
     - `padding: 10px;`：内部边距，提高用户体验
     - `border: 1px solid #ddd;`：添加边框，使时间选择器更明显
     - `border-radius: 4px;`：圆角边框，与整体风格一致
     - `font-size: 16px;`：适当的字体大小，提高可读性
     - `margin-left: 10px;`：与输入框保持距离

8. `#add-btn { padding: 10px 20px; background-color: #4CAF50; color: white; border: none; border-radius: 4px; margin-left: 10px; cursor: pointer; font-size: 16px; }`：
   - **含义**：设置添加按钮样式
   - **为什么需要**：
     - `padding: 10px 20px;`：适当的内边距，使按钮更易点击
     - `background-color: #4CAF50;`：绿色背景，通常表示"添加"或"确认"操作
     - `color: white;`：白色文字，与绿色背景形成对比
     - `border: none;`：去除默认边框，使按钮更现代
     - `border-radius: 4px;`：圆角边框，与整体风格一致
     - `margin-left: 10px;`：与时间选择器保持距离
     - `cursor: pointer;`：鼠标悬停时显示指针，提示可点击
     - `font-size: 16px;`：适当的字体大小，提高可读性

9. `#add-btn:hover { background-color: #45a049; }`：
   - **含义**：设置按钮悬停效果
   - **为什么需要**：提供视觉反馈，增强用户体验

10. `#todo-list { list-style: none; }`：
    - **含义**：去除列表的默认样式（如 bullet points）
    - **为什么需要**：使任务列表更干净整洁

10. `.todo-item { display: flex; align-items: center; padding: 10px; border-bottom: 1px solid #eee; }`：
    - **含义**：设置任务项样式
    - **为什么需要**：
      - `display: flex; align-items: center;`：使任务项内的元素垂直居中对齐
      - `padding: 10px;`：内部边距，提高可读性
      - `border-bottom: 1px solid #eee;`：添加底边框，分隔不同任务

11. `.todo-item:hover { background-color: #f9f9f9; }`：
    - **含义**：设置任务项悬停效果
    - **为什么需要**：提供视觉反馈，增强用户体验

12. `.todo-item.completed { text-decoration: line-through; color: #999; }`：
    - **含义**：设置已完成任务的样式
    - **为什么需要**：
      - `text-decoration: line-through;`：添加删除线，直观表示任务已完成
      - `color: #999;`：灰色文字，进一步强调任务已完成

13. `.todo-item input[type="checkbox"] { margin-right: 10px; transform: scale(1.2); }`：
    - **含义**：设置复选框样式
    - **为什么需要**：
      - `margin-right: 10px;`：与任务文本保持距离
      - `transform: scale(1.2);`：放大复选框，提高可点击性

14. `.todo-item .todo-text { flex: 1; }`：
    - **含义**：设置任务文本样式
    - **为什么需要**：`flex: 1;`：使文本填充剩余空间

15. `.todo-item .delete-btn { background-color: #f44336; color: white; border: none; border-radius: 4px; padding: 5px 10px; cursor: pointer; font-size: 14px; }`：
    - **含义**：设置删除按钮样式
    - **为什么需要**：
      - `background-color: #f44336;`：红色背景，通常表示"删除"或"取消"操作
      - `color: white;`：白色文字，与红色背景形成对比
      - `border: none;`：去除默认边框，使按钮更现代
      - `border-radius: 4px;`：圆角边框，与整体风格一致
      - `padding: 5px 10px;`：适当的内边距，使按钮更易点击
      - `cursor: pointer;`：鼠标悬停时显示指针，提示可点击
      - `font-size: 14px;`：稍小的字体，与任务文本形成层次

16. `.todo-item .delete-btn:hover { background-color: #d32f2f; }`：
    - **含义**：设置删除按钮悬停效果
    - **为什么需要**：提供视觉反馈，增强用户体验

17. `@media (max-width: 768px) { ... }`：
    - **含义**：媒体查询，当屏幕宽度小于等于768px时应用的样式
    - **为什么需要**：实现响应式设计，使应用在移动设备上也能正常显示

18. `@media`内部的样式：
    - **含义**：调整移动设备上的布局
    - **为什么需要**：
      - `.todo-container { margin: 20px; padding: 15px; }`：减少边距和内边距，适应小屏幕
      - `.todo-input { flex-direction: column; }`：将输入框和按钮改为垂直排列
      - `#add-btn { margin-left: 0; margin-top: 10px; }`：调整按钮的边距，适应垂直布局

## 步骤4：创建JavaScript文件

### 什么是JavaScript？
JavaScript是一种脚本语言，用于为网页添加交互功能。它可以在浏览器中运行，也可以在服务器端运行（如Node.js）。

### 什么是DOM？
DOM（Document Object Model）是浏览器对HTML文档的内存表示，它将HTML元素转换为可通过JavaScript操作的对象。

### 创建script.js文件

```javascript
// 初始化任务列表
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// DOM 元素
const todoInput = document.getElementById('todo-input');
const reminderTime = document.getElementById('reminder-time');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

let reminderIntervals = {};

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

function checkReminders() {
    const now = new Date();
    
    todos.forEach((todo, index) => {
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

// 渲染任务列表
function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        let reminderHtml = '';
        if (todo.reminderTime) {
            reminderHtml = `<span class="reminder-time">⏰ ${formatDateTime(todo.reminderTime)}</span>`;
        }
        
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
            <span class="todo-text">${todo.text}</span>
            ${reminderHtml}
            <button class="delete-btn" onclick="deleteTodo(${index})">删除</button>
        `;
        todoList.appendChild(li);
    });
    
    // 保存到本地存储
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 添加任务
function addTodo() {
    const text = todoInput.value.trim();
    const reminder = reminderTime.value;
    
    if (text) {
        const newTodo = { 
            text, 
            completed: false,
            reminderTime: reminder || null,
            notified: false
        };
        todos.push(newTodo);
        todoInput.value = '';
        reminderTime.value = '';
        renderTodos();
    }
}

// 切换完成状态
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// 删除任务
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// 事件监听
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

requestNotificationPermission();

setInterval(checkReminders, 60000);

checkReminders();

// 初始渲染
renderTodos();
```

### 代码详细解释

1. `let todos = JSON.parse(localStorage.getItem('todos')) || [];`：
   - **含义**：从本地存储加载任务列表，如果没有则初始化为空数组
   - **为什么需要**：
     - `localStorage.getItem('todos')`：从本地存储获取名为'todos'的数据
     - `JSON.parse()`：将JSON字符串转换为JavaScript对象
     - `|| []`：如果本地存储中没有数据，使用空数组作为默认值

2. `const todoInput = document.getElementById('todo-input');`：
   - **含义**：获取输入框元素
   - **为什么需要**：通过DOM API获取页面元素，以便在JavaScript中操作

3. `const reminderTime = document.getElementById('reminder-time');`：
   - **含义**：获取时间选择器元素
   - **为什么需要**：通过DOM API获取页面元素，以便在JavaScript中操作提醒时间

4. `const addBtn = document.getElementById('add-btn');`：
   - **含义**：获取添加按钮元素
   - **为什么需要**：通过DOM API获取页面元素，以便在JavaScript中操作

5. `const todoList = document.getElementById('todo-list');`：
   - **含义**：获取任务列表元素
   - **为什么需要**：通过DOM API获取页面元素，以便在JavaScript中操作

6. `let reminderIntervals = {};`：
   - **含义**：存储提醒定时器的对象
   - **为什么需要**：用于管理每个任务的提醒定时器

7. `function requestNotificationPermission() { ... }`：
   - **含义**：请求浏览器通知权限的函数
   - **为什么需要**：浏览器通知需要用户授权，此函数在页面加载时请求权限

8. `function formatDateTime(dateTimeStr) { ... }`：
   - **含义**：格式化日期时间的函数
   - **为什么需要**：将日期时间格式化为用户友好的显示格式（如：2026-03-24 10:30）

9. `function checkReminders() { ... }`：
   - **含义**：检查是否有任务需要提醒的函数
   - **为什么需要**：定期检查任务列表，找出需要提醒的任务

10. `function showNotification(taskText) { ... }`：
    - **含义**：显示通知的函数
    - **为什么需要**：通过浏览器通知API和弹窗提醒用户

11. `function renderTodos() { ... }`：
     - **含义**：渲染任务列表到页面
     - **为什么需要**：将内存中的任务数据显示到页面上

12. `todoList.innerHTML = '';`：
    - **含义**：清空任务列表的现有内容
    - **为什么需要**：确保每次渲染都是从空开始，避免重复显示任务

13. `todos.forEach((todo, index) => { ... });`：
    - **含义**：遍历任务数组，为每个任务创建对应的HTML元素
    - **为什么需要**：将数组中的每个任务转换为页面上的元素

14. `const li = document.createElement('li');`：
    - **含义**：创建一个li元素
    - **为什么需要**：每个任务项在HTML中是一个li元素

15. `li.className = `todo-item ${todo.completed ? 'completed' : ''}`;`：
    - **含义**：设置li元素的类名，根据任务是否完成添加completed类
    - **为什么需要**：通过类名控制任务项的样式，特别是已完成任务的样式

16. `li.innerHTML = ...;`：
    - **含义**：设置li元素的HTML内容，包含复选框、任务文本、提醒时间和删除按钮
    - **为什么需要**：创建任务项的完整结构

17. `todoList.appendChild(li);`：
    - **含义**：将创建的li元素添加到任务列表中
    - **为什么需要**：将生成的任务项显示在页面上

18. `localStorage.setItem('todos', JSON.stringify(todos));`：
    - **含义**：将任务列表保存到本地存储
    - **为什么需要**：
      - `JSON.stringify(todos)`：将JavaScript对象转换为JSON字符串
      - `localStorage.setItem()`：将数据存储到本地存储，确保刷新页面后数据仍然保留

19. `function addTodo() { ... }`：
    - **含义**：添加新任务的函数
    - **为什么需要**：处理用户添加任务的操作

20. `const text = todoInput.value.trim();`：
    - **含义**：获取输入框的值并去除首尾空格
    - **为什么需要**：
      - `todoInput.value`：获取输入框的当前值
      - `trim()`：去除首尾空格，避免添加空任务或只包含空格的任务

21. `const reminder = reminderTime.value;`：
    - **含义**：获取时间选择器的值
    - **为什么需要**：获取用户设置的提醒时间

22. `if (text) { ... }`：
    - **含义**：检查输入是否为空
    - **为什么需要**：避免添加空任务

23. `const newTodo = { text, completed: false, reminderTime: reminder || null, notified: false };`：
    - **含义**：创建新的任务对象
    - **为什么需要**：
      - `text`：任务文本
      - `completed: false`：初始完成状态为未完成
      - `reminderTime: reminder || null`：提醒时间，如果没有设置则为null
      - `notified: false`：初始提醒状态为未提醒

24. `todos.push(newTodo);`：
    - **含义**：向任务数组添加一个新任务对象
    - **为什么需要**：将新任务添加到数组末尾

25. `todoInput.value = ''; reminderTime.value = '';`：
    - **含义**：清空输入框和时间选择器
    - **为什么需要**：方便用户输入下一个任务

26. `renderTodos();`：
    - **含义**：重新渲染任务列表
    - **为什么需要**：更新页面显示，包括新添加的任务

27. `function toggleComplete(index) { ... }`：
    - **含义**：切换任务完成状态的函数
    - **为什么需要**：处理用户点击复选框的操作

28. `todos[index].completed = !todos[index].completed;`：
    - **含义**：反转任务的完成状态
    - **为什么需要**：`!`运算符用于取反布尔值

21. `function deleteTodo(index) { ... }`：
    - **含义**：删除任务的函数
    - **为什么需要**：处理用户点击删除按钮的操作

22. `todos.splice(index, 1);`：
    - **含义**：从任务数组中删除指定索引的任务
    - **为什么需要**：
      - `splice(index, 1)`：从index位置开始，删除1个元素

23. `addBtn.addEventListener('click', addTodo);`：
    - **含义**：为添加按钮添加点击事件监听器，点击时调用addTodo函数
    - **为什么需要**：响应用户点击添加按钮的操作

24. `todoInput.addEventListener('keypress', (e) => { ... });`：
    - **含义**：为输入框添加键盘按下事件监听器，按Enter键时调用addTodo函数
    - **为什么需要**：提供键盘快捷操作，增强用户体验

25. `if (e.key === 'Enter') { addTodo(); }`：
    - **含义**：检查按下的键是否是Enter键，如果是则调用addTodo函数
    - **为什么需要**：实现按Enter键添加任务的功能

26. `renderTodos();`：
    - **含义**：初始渲染任务列表
    - **为什么需要**：页面加载时显示保存在本地存储中的任务

## 步骤5：测试应用

### 为什么需要测试？
测试是确保应用功能正常的重要步骤，通过测试可以发现和修复潜在的问题，提高应用的质量和可靠性。

### 测试步骤

1. **启动本地服务器**：
   ```bash
   # 使用Python 3
   python -m http.server 8000
   
   # 或使用Python 2
   python -m SimpleHTTPServer 8000
   ```
   - **为什么需要本地服务器**：某些浏览器出于安全考虑，不允许从本地文件系统直接加载的页面使用localStorage等功能

2. **在浏览器中打开 `http://localhost:8000`**

3. **测试以下功能**：
   - **添加任务**：在输入框中输入任务内容，点击"添加"按钮或按Enter键
   - **设置提醒**：使用时间选择器设置提醒时间，测试提醒功能
   - **标记任务完成**：点击任务前的复选框
   - **删除任务**：点击任务右侧的"删除"按钮
   - **本地存储**：刷新页面，确认任务仍然存在
   - **响应式设计**：调整浏览器窗口大小，测试在不同屏幕尺寸下的显示效果
   - **定时提醒**：设置一个接近当前时间的提醒，等待提醒触发

## 步骤6：部署应用

### 为什么需要部署？
部署是将应用发布到互联网上，使其他用户可以访问的过程。

### 部署方法

#### 方法1：使用GitHub Pages

1. **什么是GitHub Pages？**
   GitHub Pages是GitHub提供的静态网站托管服务，允许用户免费托管静态网站。

2. **部署步骤**：
   - 创建GitHub仓库
   - 将项目文件推送到仓库
   - 在仓库设置中启用GitHub Pages
   - 访问生成的GitHub Pages URL

#### 方法2：使用其他静态网站托管服务

- **Netlify**：提供免费的静态网站托管，支持自动部署
- **Vercel**：专注于前端项目的托管平台，提供免费计划
- **Firebase Hosting**：Google提供的托管服务，适合小型应用
- **AWS S3**：Amazon提供的存储服务，可用于托管静态网站

## 常见问题及解决方案

### 1. 任务没有保存到本地存储
- **可能原因**：
  - 浏览器不支持localStorage
  - localStorage被禁用
  - 代码中localStorage相关部分有错误
- **解决方案**：
  - 检查浏览器是否支持localStorage（现代浏览器都支持）
  - 检查浏览器设置，确保localStorage未被禁用
  - 打开浏览器开发者工具，检查控制台是否有错误

### 2. 响应式设计不生效
- **可能原因**：
  - 缺少viewport元标签
  - 媒体查询语法错误
- **解决方案**：
  - 确保HTML头部包含 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
  - 检查媒体查询语法是否正确

### 3. 功能不工作
- **可能原因**：
  - JavaScript代码有错误
  - DOM元素ID与JavaScript选择器不匹配
  - 事件监听器未正确绑定
- **解决方案**：
  - 打开浏览器开发者工具，检查控制台是否有错误
  - 检查HTML中元素的ID是否与JavaScript中的选择器匹配
  - 检查事件监听器是否正确绑定

### 4. 定时提醒不工作
- **可能原因**：
  - 浏览器通知权限被拒绝
  - 页面未保持打开状态
  - 系统时间与提醒时间不匹配
- **解决方案**：
  - 检查浏览器通知权限设置，确保已允许通知
  - 确保页面保持打开状态（定时提醒功能需要页面运行）
  - 检查系统时间是否正确
  - 尝试使用弹窗提醒作为备用方案

### 5. 页面样式不正确
- **可能原因**：
  - CSS文件路径错误
  - CSS语法错误
  - 样式优先级问题
- **解决方案**：
  - 检查CSS文件路径是否正确
  - 打开浏览器开发者工具，检查控制台是否有CSS错误
  - 检查样式优先级，使用更具体的选择器或添加!important（谨慎使用）

## 扩展功能建议

### 1. 任务编辑功能
- **实现方法**：双击任务文本，将其转换为可编辑的输入框
- **为什么有用**：允许用户修改已添加的任务内容

### 2. 任务分类
- **实现方法**：添加分类选择器，将任务按类别分组显示
- **为什么有用**：帮助用户更好地组织和管理任务

### 3. 任务优先级
- **实现方法**：为任务添加优先级级别（高、中、低）
- **为什么有用**：帮助用户识别重要任务

### 4. 任务过期提醒
- **实现方法**：添加任务截止日期，当任务接近截止日期时显示提醒
- **为什么有用**：帮助用户及时完成任务
- **状态**：✅ 已实现定时提醒功能

### 5. 数据导出/导入
- **实现方法**：添加导出按钮，将任务数据导出为JSON文件；添加导入功能，从JSON文件加载任务
- **为什么有用**：允许用户备份和恢复任务数据

### 6. 暗黑模式
- **实现方法**：添加主题切换按钮，切换浅色和深色主题
- **为什么有用**：减少夜间使用时的眼睛疲劳

### 7. 动画效果
- **实现方法**：为任务的添加、删除、完成操作添加过渡动画
- **为什么有用**：增强用户体验，使操作更加直观

## 总结

通过本教程，您已经学会了：

### 核心概念
- **HTML**：构建页面结构的标记语言
- **CSS**：设计页面样式的样式表语言
- **JavaScript**：实现交互功能的脚本语言
- **DOM**：文档对象模型，用于JavaScript操作HTML元素
- **localStorage**：浏览器本地存储，用于持久化数据
- **响应式设计**：使网站适配不同屏幕尺寸的设计方法
- **Web Notifications API**：浏览器通知API，用于发送桌面通知

### 开发技能
- 创建和组织Web项目文件结构
- 编写语义化的HTML代码
- 使用CSS设计美观的界面
- 使用JavaScript实现交互功能
- 实现本地存储功能
- 实现定时提醒功能
- 使用浏览器通知API
- 测试和部署Web应用

### 问题解决能力
- 识别和修复常见的Web开发问题
- 调试JavaScript代码
- 优化用户体验

现在您已经掌握了Web开发的基本技能，可以尝试创建更复杂的应用，或者根据自己的需求扩展这个ToDoList应用。Web开发是一个持续学习的过程，不断实践和探索新的技术和方法，您的技能会不断提高！