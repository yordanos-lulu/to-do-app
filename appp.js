const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    // create delete button
    const del = document.createElement("button");
    del.textContent = "X";
    del.className = "deleteBtn";
    del.onclick = () => li.remove();

    li.appendChild(del);
    list.appendChild(li);

    input.value = "";
});
