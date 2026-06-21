function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskSection = document.createElement("div");
    taskSection.classList.add("task-section");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkbox");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    checkbox.addEventListener("change", function(){
        taskSpan.classList.toggle("completed");
    });

    taskSection.appendChild(checkbox);
    taskSection.appendChild(taskSpan);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function(){
        li.remove();
    };

    li.appendChild(taskSection);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}