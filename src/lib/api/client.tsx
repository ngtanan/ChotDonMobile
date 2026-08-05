import axios from 'axios';
import Env from 'env';
import { toUserFacingError } from './errors';

export const client = axios.create({
  baseURL: Env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.response.use(
  response => response,
  error => Promise.reject(toUserFacingError(error)),
);
