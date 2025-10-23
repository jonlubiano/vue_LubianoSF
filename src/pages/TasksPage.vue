<template>
  <div>
    <TaskForm :editTask="editingTask" @save-task="saveTask" />
    <TaskList
      :tasks="tasks"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
      @edit-task="setEditTask"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'

const tasks = ref([])
const editingTask = ref(null)


onMounted(async () => {
  const stored = localStorage.getItem('tasks')
  if (stored) tasks.value = JSON.parse(stored)
  else {

    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
    const data = await res.json()
    tasks.value = data.map(t => ({ id: t.id, title: t.title, completed: t.completed }))
  }
})

watch(tasks, (val) => {
  localStorage.setItem('tasks', JSON.stringify(val))
}, { deep: true })

function saveTask(title) {
  if (editingTask.value) {
    editingTask.value.title = title
    editingTask.value = null
  } else {
    tasks.value.push({ id: Date.now(), title, completed: false })
  }
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function toggleTask(id) {
  const task = tasks.value.find(t => t.id === id)
  if (task) task.completed = !task.completed
}

function setEditTask(task) {
  editingTask.value = task
}
</script>
