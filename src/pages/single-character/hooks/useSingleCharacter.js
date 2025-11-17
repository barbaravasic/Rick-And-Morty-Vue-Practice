import axios from "axios";
import { useQuery } from "@tanstack/vue-query";

const fetchSingleCharacter = async (id) => {
  const res = await axios.get(
    `https://rickandmortyapi.com/api/character/${id}`
  );
  return res.data;
};

export function useSingleCharacter(characterId) {
  const queryKey = ["single-character", characterId];
  return useQuery(queryKey, () => fetchSingleCharacter(characterId), {
    refetchOnWindowFocus: false,
  });
}
