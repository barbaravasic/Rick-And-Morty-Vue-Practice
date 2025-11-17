import axios from "axios";
import { useQuery } from "@tanstack/vue-query";

const fetchCharacters = async ({ page, search }) => {
  let url = `https://rickandmortyapi.com/api/character?page=${page}`;

  if (search) {
    url += `&name=${search}`;
  }
  const res = await axios.get(url);
  return res.data;
};

export function useCharacters({ pageRef, searchRef }) {
  const queryKey = ["characters", pageRef, searchRef];
  return useQuery(
    queryKey,
    () =>
      fetchCharacters({ page: pageRef.value || 1, search: searchRef.value }),
    {
      keepPreviousData: true,
    }
  );
}
