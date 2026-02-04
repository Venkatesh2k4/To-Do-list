// Todo Class
class TodoApp {
  constructor() {
    this.todos = this.getTodos();
    this.taskInput = document.getElementById("task");
    this.todoContainer = document.getElementById("todos");
    this.alertMessage = document.getElementById("alert");

    this.bindEvents();
    this.render();
  }

  // Get todos from localStorage
  getTodos() {
    return JSON.parse(localStorage.getItem("todo")) || [];
  }

  // Save todos to localStorage
  saveTodos() {
    localStorage.setItem("todo", JSON.stringify(this.todos));
  }

  // Add new todo
  addTodo = () => {
    const task = this.taskInput.value.trim();

    if (!task) {
      this.showAlert(true);
      return;
    }

    this.showAlert(false);

    this.todos.push({
      id: Date.now(),
      text: task,
      completed: false
    });

    this.saveTodos();
    this.taskInput.value = "";
    this.render();
  };

  // Delete todo
  deleteTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveTodos();
    this.render();
  }

  // Toggle completed state
  toggleTodo(id) {
    this.todos = this.todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );
    this.saveTodos();
    this.render();
  }

  // Render todos
  render() {
    if (this.todos.length === 0) {
      this.todoContainer.innerHTML = "<p>No tasks available</p>";
      return;
    }

    this.todoContainer.innerHTML = `
      <ul>
        ${this.todos
          .map(
            todo => `
          <li class="${todo.completed ? "done" : ""}">
            <span data-action="toggle" data-id="${todo.id}">
              ${todo.text}
            </span>
            <button data-action="delete" data-id="${todo.id}">
              Delete
            </button>
          </li>
        `
          )
          .join("")}
      </ul>
    `;
  }

  // Alert control
  showAlert(show) {
    this.alertMessage.style.display = show ? "block" : "none";
  }

  // Event delegation
  bindEvents() {
    document.getElementById("add").addEventListener("click", this.addTodo);

    this.todoContainer.addEventListener("click", event => {
      const { action, id } = event.target.dataset;
      if (!action) return;

      if (action === "delete") this.deleteTodo(Number(id));
      if (action === "toggle") this.toggleTodo(Number(id));
    });
  }
}

// Initialize app
new TodoApp();