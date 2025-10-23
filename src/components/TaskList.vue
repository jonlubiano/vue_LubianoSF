<template>
  <ul class="list-group">
    <TaskItem
      v-for="task in props.tasks"
      :key="task.id"
      :task="task"
      @delete="onDelete"
      @toggle="onToggle"
      @edit="onEdit"
    />
  </ul>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import TaskItem from './TaskItem.vue'


const props = defineProps({
  tasks: {
    type: Array,
    required: true,
    default: () => []
  }
})


const emit = defineEmits(['delete-task', 'toggle-task', 'edit-task'])


function onDelete(id) {
  emit('delete-task', id)
}

function onToggle(id) {
  emit('toggle-task', id)
}

function onEdit(task) {
  emit('edit-task', task)
}
</script>

<style scoped>

</style>
