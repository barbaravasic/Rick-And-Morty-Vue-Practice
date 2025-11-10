<template>
  <div class="character-card">
    <img :src="character.image" :alt="character.name" />
    <div class="details">
      <div class="name">{{ character.name }}</div>
      <div class="location">
        <strong>Location:</strong> {{ character.location.name }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CharacterCard",
  props: {
    character: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.character-card {
  border: 1px solid #0b1f65;
  padding: 10px;
  text-align: center;
  border-radius: 5px;
}

.character-card img {
  max-width: 100%;
  height: auto;
}

.details {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10px;
}

.name {
  font-weight: bold;
  font-size: 14px;
}

.location {
  font-size: 12px;
  margin-top: 5px;
}
</style>