<template>
  <div class="pagination">
    <button @click="$emit('prev')" :disabled="prevDisabled">Prev</button>
    <div class="pages">
      <template v-for="i in pagination">
        <div v-if="i === '...'" :key="'dots-' + i">…</div>
        <button
          v-else
          :key="'btn-' + i"
          @click="$emit('goToPage', i)"
          :class="{ active: i === page }"
        >
          {{ i }}
        </button>
      </template>
    </div>
    <button @click="$emit('next')" :disabled="nextDisabled">Next</button>
  </div>
</template>

<script>
export default {
  name: "ThePagination",
  emits: ["next", "prev", "goToPage"],
  props: {
    nextDisabled: {
      type: Boolean,
      required: true,
    },
    prevDisabled: {
      type: Boolean,
      required: true,
    },
    pagination: {
      type: Array,
      required: true,
    },
    page: {
      type: Number,
      required: true,
    },
  },
};
</script>

<style scoped>
.pagination {
  display: flex;
  gap: 10px;
  width: 100%;
  justify-content: center;
  align-items: center;
}

.pages {
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
}

button {
  border: none;
  background-color: transparent;
  cursor: pointer;
  padding: 5px 10px;
}

button:hover {
  background-color: #e8e3cc;
  border-radius: 5px;
}

button.active {
  background-color: #e8e3cc;
  border-radius: 5px;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
