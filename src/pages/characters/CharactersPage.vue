<template>
  <div>
    <h3>Search Input placeholder</h3>
    <div class="characters">
      <character-card
        v-for="character in characters"
        :key="character.id"
        :character="character"
        :onClick="() => onCardClick(character.id)"
      />
    </div>
    <the-pagination
      :page="page"
      :pagination="pagination"
      @next="next"
      @prev="prev"
      @goToPage="goToPage"
      :nextDisabled="page === totalPages"
      :prevDisabled="page === 1"
    />
  </div>
</template>

<script>
import { computed, defineComponent, getCurrentInstance, ref, watch } from "vue";
import ThePagination from "../../components/ThePagination.vue";
import CharacterCard from "./CharacterCard.vue";
import { useCharacters } from "./hooks/useCharacters";

export default defineComponent({
  components: { CharacterCard, ThePagination },
  setup() {
    const resultsPerPage = 10;
    const page = ref(1);

    const apiPage = computed(() =>
      Math.ceil((page.value * resultsPerPage) / 20)
    );

    const { data, refetch } = useCharacters(apiPage);

    watch(apiPage, () => {
      refetch();
    });

    const characters = computed(() => {
      if (!data.value?.results) return [];
      const startIndex = ((page.value - 1) * resultsPerPage) % 20;
      return data.value.results.slice(startIndex, startIndex + resultsPerPage);
    });

    const totalPages = computed(() => {
      if (!data.value?.info) return 0;
      return Math.ceil(data.value.info.count / resultsPerPage);
    });

    const pagination = computed(() => {
      const pages = [];
      if (page.value > 0) pages.push(page.value);
      if (page.value + 1 <= totalPages.value) pages.push(page.value + 1);
      if (page.value + 2 < totalPages.value - 1) pages.push("...");
      if (totalPages.value - 1 > page.value + 2)
        pages.push(totalPages.value - 1);
      if (totalPages.value > page.value + 2) pages.push(totalPages.value);
      return pages;
    });

    const goToPage = (p) => {
      if (p !== "...") page.value = p;
    };

    const next = () => {
      if (page.value < totalPages.value) page.value++;
    };
    const prev = () => {
      if (page.value > 1) page.value--;
    };

    const { proxy } = getCurrentInstance();
    const router = proxy.$router;

    const onCardClick = (id) => {
      router.push(`/characters/${id}`);
    };

    return {
      characters,
      pagination,
      goToPage,
      next,
      prev,
      page,
      totalPages,
      onCardClick,
    };
  },
});
</script>

<style scoped>
.characters {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}
</style>