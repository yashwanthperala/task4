/* ==== TO-DO LIST LOGIC ==== */
const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.textContent = todo;
        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.onclick = () => {
            todos.splice(index, 1);
            localStorage.setItem("todos", JSON.stringify(todos));
            renderTodos();
        };
        li.appendChild(delBtn);
        todoList.appendChild(li);
    });
}

addTodoBtn.addEventListener("click", () => {
    if (todoInput.value.trim() !== "") {
        todos.push(todoInput.value.trim());
        localStorage.setItem("todos", JSON.stringify(todos));
        renderTodos();
        todoInput.value = "";
    }
});

renderTodos();

/* ==== PRODUCT LIST LOGIC ==== */
const products = [
    { name: "Smartphone", category: "electronics", price: 500 },
    { name: "Laptop", category: "electronics", price: 1200 },
    { name: "T-shirt", category: "clothing", price: 20 },
    { name: "Jeans", category: "clothing", price: 40 },
    { name: "Headphones", category: "electronics", price: 80 }
];

const productList = document.getElementById("product-list");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");

function renderProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `<h4>${p.name}</h4><p>Category: ${p.category}</p><p>Price: $${p.price}</p>`;
        productList.appendChild(div);
    });
}

function filterAndSort() {
    let filtered = [...products];
    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }
    if (sortFilter.value === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortFilter.value === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    }
    renderProducts(filtered);
}

categoryFilter.addEventListener("change", filterAndSort);
sortFilter.addEventListener("change", filterAndSort);

renderProducts(products);

/* ==== FADE-IN ON SCROLL ==== */
const faders = document.querySelectorAll(".fade-in");

function checkFadeIn() {
    const triggerBottom = window.innerHeight * 0.85;
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < triggerBottom) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", checkFadeIn);
window.addEventListener("load", checkFadeIn);