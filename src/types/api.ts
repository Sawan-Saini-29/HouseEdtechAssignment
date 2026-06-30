export type ApiStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ApiState<T> {
  data: T | null;
  status: ApiStatus;
  error: string | null;
}

export interface ApiError {
  message: string;
  code?: string;
}

export interface FetchOptions {
  page?: number;
  limit?: number;
  delay?: number;
}

export interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}
