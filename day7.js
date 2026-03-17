function addTask() {
   
      const newTask = document.createElement('list')
      const taskList = document.getElementById('taskList')

      taskList.appendChild(newTask)
      newTask.textContent = document.getElementById('inputTask').value
      document.getElementById('inputTask').value = ""
    deleteTask(newTask)

}
function deleteTask(newTask) {

 const deleteButton = document.createElement('button')
 deleteButton.textContent = "Delete"
 newTask.appendChild(deleteButton)
 deleteButton.onclick = function() {
  newTask.remove()
}
}