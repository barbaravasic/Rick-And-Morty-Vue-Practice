import axios from "axios";
import { useQuery } from "@tanstack/vue-query";

const fetchCharacters = async (page) => {
  const res = await axios.get(
    `https://rickandmortyapi.com/api/character?page=${page}`
  );
  return res.data;
};

export function useCharacters(pageRef) {
  const queryKey = ["characters", pageRef];
  return useQuery(queryKey, () => fetchCharacters(pageRef.value || 1), {
    keepPreviousData: true,
  });
}
