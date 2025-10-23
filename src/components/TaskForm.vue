<template>
  <form @submit.prevent="handleSubmit" class="mb-3">
    <div class="input-group">
      <input v-model="taskTitle" class="form-control" placeholder="Enter a new task..." />
      <button class="btn btn-primary" type="submit">
        {{ editMode ? 'Update' : 'Add' }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  editTask: Object
})
const emit = defineEmits(['save-task'])

const taskTitle = ref('')
const editMode = ref(false)

watch(() => props.editTask, (newVal) => {
  if (newVal) {
    taskTitle.value = newVal.title
    editMode.value = true
  }
})

function handleSubmit() {
  if (!taskTitle.value.trim()) return
  emit('save-task', taskTitle.value)
  taskTitle.value = ''
  editMode.value = false
}
</script>
