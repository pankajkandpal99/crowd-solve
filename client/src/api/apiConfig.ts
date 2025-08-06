import { API_BASE_URL } from "../config/config";

const API_ENDPOINTS = {
  AUTH: {
    REGISTER: `${API_BASE_URL}/api/v1/auth/register`,
    LOGIN: `${API_BASE_URL}/api/v1/auth/login`,
    LOGOUT: `${API_BASE_URL}/api/v1/auth/logout`,
  },
  USER: {
    CURRENT_USER: `${API_BASE_URL}/api/v1/users/me`,
    PROFILE: `${API_BASE_URL}/api/v1/users/profile`,
    UPDATE_PROFILE: `${API_BASE_URL}/api/v1/users/update`,
  },
  PROBLOME: {
    CREATE: `${API_BASE_URL}/api/v1/problome/create`,
    GET_ALL: `${API_BASE_URL}/api/v1/problome/get-all`,
    GET_BY_ID: `${API_BASE_URL}/api/v1/problome/get-by-id`,
  },
  ADMIN: {},
};

export { API_ENDPOINTS };
