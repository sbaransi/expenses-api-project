import api from "./api";

interface Creds {
   userName: string;
  password: string;
  age: number;
  phone: string;
}
const baseUrl = "http://localhost:3000";
export async function login({ userName, password }: Creds) {
  // Example: POST /auth/login -> { token }
  const { data } = await api.post(baseUrl + "/auth/login", {
    userName,
    password,
  });
  if (!data?.token) throw new Error("No token returned");
  localStorage.setItem("token", data.token);
}

export async function register({ userName, password, age, phone }: Creds) {
  // Example: POST /auth/register
  const { data } = await api.post("/auth/register", { userName, password, age, phone });
  return data;
}

export function logout() {
  localStorage.removeItem("token");
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}
