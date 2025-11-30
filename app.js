  let isLoginMode = true;
        let currentUser = null;
        const authSection = document.getElementById('auth-section');
        const appSection = document.getElementById('app-section');
        const authTitle = document.getElementById('auth-title');
        const authBtn = document.getElementById('auth-btn');
        const toggleLink = document.getElementById('toggle-auth');
        const usernameInput = document.getElementById('username-input');
        const passwordInput = document.getElementById('password-input');
        const authMsg = document.getElementById('auth-msg');
        const todoList = document.getElementById('todo-list');
        const welcomeMsg = document.getElementById('welcome-msg');

        window.onload = () => {
            const storedUser = localStorage.getItem('currentUser');
            if (storedUser) {
                currentUser = storedUser;
                showApp();
            }
        };

        function toggleAuthMode() {
            isLoginMode = !isLoginMode;
            authTitle.innerText = isLoginMode ? "Login" : "Sign Up";
            authBtn.innerText = isLoginMode ? "Login" : "Sign Up";
            toggleLink.innerText = isLoginMode ? "Don't have an account? Sign Up" : "Already have an account? Login";
            authMsg.innerText = "";
            usernameInput.value = "";
            passwordInput.value = "";
        }

        function handleAuth() {
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            if (!username || !password) {
                authMsg.innerText = "Please fill in all fields.";
                return;
            }

            const users = JSON.parse(localStorage.getItem('users')) || [];

            if (isLoginMode) {
                const user = users.find(u => u.username === username && u.password === password);
                if (user) {
                    currentUser = username;
                    localStorage.setItem('currentUser', username);
                    showApp();
                } else {
                    authMsg.innerText = "Invalid credentials.";
                }
            } else {
                if (users.some(u => u.username === username)) {
                    authMsg.innerText = "Username already exists.";
                } else {
                    users.push({ username, password });
                    localStorage.setItem('users', JSON.stringify(users));
                    alert("Account created! Please login.");
                    toggleAuthMode();
                }
            }
        }

        function logout() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            appSection.classList.add('hidden');
            authSection.classList.remove('hidden');
            usernameInput.value = "";
            passwordInput.value = "";
            authMsg.innerText = "";
        }

        function showApp() {
            authSection.classList.add('hidden');
            appSection.classList.remove('hidden');
            welcomeMsg.innerText = `${currentUser}'s Tasks`;
            renderTodos();
        }

        function getTodos() {
            return JSON.parse(localStorage.getItem('todos')) || [];
        }

        function renderTodos() {
            todoList.innerHTML = "";
            const allTodos = getTodos();
            
            const userTodos = allTodos.filter(todo => todo.owner === currentUser);

            userTodos.forEach(todo => {
                const li = document.createElement('li');
                
                li.innerHTML = `
                    <span class="todo-text">${todo.text}</span>
                    <div class="action-btn-group">
                        <button class="btn-edit" onclick="editTodo(${todo.id})">Edit</button>
                        <button class="btn-danger" onclick="deleteTodo(${todo.id})">Del</button>
                    </div>
                `;
                todoList.appendChild(li);
            });
        }

        function addTodo() {
            const input = document.getElementById('todo-input');
            const text = input.value.trim();

            if (!text) return;

            const allTodos = getTodos();
            const newTodo = {
                id: Date.now(), 
                owner: currentUser,
                text: text
            };

            allTodos.push(newTodo);
            localStorage.setItem('todos', JSON.stringify(allTodos));
            
            input.value = "";
            renderTodos();
        }

        function deleteTodo(id) {
            let allTodos = getTodos();
            allTodos = allTodos.filter(todo => todo.id !== id);
            localStorage.setItem('todos', JSON.stringify(allTodos));
            renderTodos();
        }

        function editTodo(id) {
            let allTodos = getTodos();
            const todoToEdit = allTodos.find(todo => todo.id === id);
            
            if (todoToEdit) {
                const newText = prompt("Update your task:", todoToEdit.text);
                
                if (newText !== null && newText.trim() !== "") {
                    todoToEdit.text = newText.trim();
                    localStorage.setItem('todos', JSON.stringify(allTodos));
                    renderTodos();
                }
            }
        }