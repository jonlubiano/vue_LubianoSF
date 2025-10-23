<template>
  <li :class="['list-group-item', { 'text-decoration-line-through bg-light': task.completed }]">
    <div class="d-flex justify-content-between align-items-center">
      <span @click="toggleComplete" style="cursor:pointer;">
        {{ task.title }}
      </span>
      <div>
        <button @click="$emit('edit', task)" class="btn btn-sm btn-warning me-2">Edit</button>
        <button @click="$emit('delete', task.id)" class="btn btn-sm btn-danger">Delete</button>
      </div>
    </div>
  </li>
</template>

<script>
export default {
  props: ['task'],
  methods: {
    toggleComplete() {
      this.$emit('toggle', this.task.id)
    }
  }
}
</script>
