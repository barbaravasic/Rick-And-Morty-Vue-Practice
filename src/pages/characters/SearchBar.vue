<template>
  <div class="search-bar-container">
    <input
      :value="value"
      @input="$emit('input', $event.target.value)"
      placeholder="Search"
      class="search-bar"
    />
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: String,
      default: "",
    },
  },
};
</script>

<style scoped>
.search-bar-container {
  width: 100%;
  display: flex;
  justify-content: center;
}

.search-bar {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  width: 100%;
  box-sizing: border-box;
  max-width: 500px;
}
</style>
