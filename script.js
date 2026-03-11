function addTask(){

const input = document.getElementById("taskInput")
const taskText = input.value

if(taskText === "") return

const li = document.createElement("li")

li.innerHTML = `
<span onclick="toggleTask(this)">${taskText}</span>
<button onclick="deleteTask(this)">X</button>
`

document.getElementById("taskList").appendChild(li)

input.value = ""

}

function deleteTask(button){
button.parentElement.remove()
}

function toggleTask(task){
task.classList.toggle("completed")
}