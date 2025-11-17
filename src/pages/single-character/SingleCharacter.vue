<template>
  <div class="container">
    <div class="image-container">
      <img :src="characterInfo.image" :alt="characterInfo.name" />
    </div>
    <div class="details-container">
      <h2>{{ characterInfo.name }}</h2>
      <div><strong>Location:</strong> {{ characterInfo.location.name }}</div>
      <div><strong>Gender:</strong> {{ characterInfo.gender }}</div>
      <div><strong>Species:</strong> {{ characterInfo.species }}</div>
      <div><strong>Status:</strong> {{ characterInfo.status }}</div>
      <!-- <div><strong>Created:</strong> {{ characterInfo.created }}</div> -->
    </div>
  </div>
</template>

<script>
import { computed, defineComponent } from "vue";
import { getCurrentInstance } from "vue";
import { useSingleCharacter } from "./hooks/useSingleCharacter";

export default defineComponent({
  setup() {
    const { proxy } = getCurrentInstance();
    const route = proxy.$route;

    const characterId = route.params.id;

    const { data } = useSingleCharacter(characterId);

    const characterInfo = computed(() => {
      return data.value;
    });

    return { characterInfo };
  },
});
</script>

<style scoped>
.details-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
h2 {
  color: #0b1f65;
}

.container {
  display: flex;
  padding: 40px 20px;
  gap: 40px;
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 200px;
}

.image-container img {
  width: 100%;
}
</style>
