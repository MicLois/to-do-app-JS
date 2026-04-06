// Your Todo List App implementation will go here

// 1. DOM Selection & Setup
document.addEventListener("DOMContentLoaded", () => {
  // // id="todo-form
  const todoForm = document.getElementById("todo-form");
  // id="todo-input
  const todoInput = document.getElementById("todo-input");
  // id="todo-list (UL element)
  const todoList = document.getElementById("todo-list");

  // 6. Local Storage
  // create the empty array to store in memory 
  // check the dev tools for this!! 
  let allTodos = JSON.parse(localStorage.getItem("todos")) || []; // when we add an input, this should store the todo in memory

  updateTodoList();

  todoForm.addEventListener("submit", function (pageReload) {
    pageReload.preventDefault(); // stop page from reloading
    addTodo(); // add the todo to the array
  });

  function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText.length > 0) {
      allTodos.push(todoText);
      // 6. Local Storage
      saveTodos(); // don't fully understand this
      updateTodoList(); // update the list in the DOM
      todoInput.value = "";
    }
  }

  function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(allTodos)); // i don't really know what this means
  }

  //2. Adding Todos
  function updateTodoList() {
    todoList.innerHTML = ""; // clear list
    allTodos.forEach((todo) => {
      const todoItem = createTodoItem(todo);
      todoList.append(todoItem);
    });
  }

  // 3. Displaying Todos
  function createTodoItem(todo) {
    const todoLi = document.createElement("li"); // Create todo elements dynamically using `createElement`
    todoLi.className = "todo";

    // 4. Todo Interactions
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; // <input type="checkbox"> kinda
    checkbox.className = "todo-checkbox";
    todoLi.appendChild(checkbox);
    todoLi.appendChild(document.createTextNode(" " + todo));

    // Toggle strikethrough on check with CSS .completed {}
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        todoLi.classList.add("completed");
      } else {
        todoLi.classList.remove("completed");
      }
    });

    // Without return todoLi, nothing gets added to the DOM
    return todoLi;
  }
});
