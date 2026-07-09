export interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface SignupResponse {
  message: string;
}
