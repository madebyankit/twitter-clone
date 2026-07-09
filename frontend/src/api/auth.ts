import { apiFetch } from "@/api/client";
import type { LoginResponse, SignupResponse } from "@/types/Fetch";
import type { SignUpFormType } from "@/types/LoginForm";

export async function Login(
  loginData: URLSearchParams,
): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/token", {
    method: "POST",
    body: loginData,
    //can not do JSON.stringyfy, it throws 422 error, since backend expects form parameters
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
}

export async function Signin(data: SignUpFormType): Promise<SignupResponse> {
  return apiFetch<SignupResponse>("/auth/new", {
    method: "POST",
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      username: data.username,
      password: data.password,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });
}
