export const BASE_URL = process.env.BASE_URL || 'https://todo.qacart.com';
export const HOME_PAGE_URL = `${BASE_URL}/`;
export const LOGIN_PAGE_URL = `${BASE_URL}/login`;
export const API_BASE_URL = process.env.API_BASE_URL || `${BASE_URL}/api/v1`;
export const LOGIN_API_ENDPOINT = `${API_BASE_URL}/users/login`;
export const STORAGE_STATE_PATH = 'storageState.json';
export const DEFAULT_TIMEOUT = process.env.DEFAULT_TIMEOUT ? parseInt(process.env.DEFAULT_TIMEOUT, 10) : 90000;
