<template>
  <div class="text-center">
    <h2>About This App</h2>
    <p>TASK MANAGER NI SIYA!!</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      info: 'This page uses the Options API'
    }
  },
  mounted() {
    console.log(this.info)
  }
}
</script>
