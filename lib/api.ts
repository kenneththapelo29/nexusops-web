import ky from "ky"

export const apiClient = ky.create({
  prefixUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
})
