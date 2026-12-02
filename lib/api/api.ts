import axios from "axios";

const apiKey = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

export const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ?? "https://notehub-public.goit.study/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + apiKey,
  },
});
