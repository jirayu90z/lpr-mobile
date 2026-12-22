import axios from "axios";

const keycloakHost = import.meta.env.VITE_KEYCLOAK_URL;
const realm = import.meta.env.VITE_KEYCLOAK_REALM;
const clientId: any = import.meta.env.VITE_KEYCLOAK_CLIENTID;

const api = axios.create({
  baseURL: keycloakHost,
});

export function keycloakLogin(username: string, password: string): Promise<any> {
  const formData = new URLSearchParams();
  formData.append("grant_type", "password");
  formData.append("username", username);
  formData.append("password", password);
  formData.append("client_id", clientId);
  return api.request({
    method: "POST",
    url: `/realms/${realm}/protocol/openid-connect/token`,
    data: formData,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
}


export function keycloakRefreshToken(): Promise<any> {
  const formData = new URLSearchParams();
  formData.append("grant_type", "refresh_token");
  formData.append("refresh_token", window.sessionStorage.getItem("kc_refresh_token")||"");
  formData.append("client_secret", "");
  formData.append("client_id", clientId);
  return api.request({
    method: "POST",
    url: `/realms/${realm}/protocol/openid-connect/token`,
    data: formData,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
}


export const saveKeycloakStorage = (auth_token: string, refresh_token: string): void => {
  window.sessionStorage.setItem("kc_auth_token", auth_token);
  window.sessionStorage.setItem("kc_refresh_token", refresh_token);
};

export const getKeycloakToken = (): string | null => {
  return window.sessionStorage.getItem("kc_auth_token");
};
