import axios from "axios";

const baseurl = import.meta.env.VITE_BASEURL;
const api = axios.create({ baseURL: import.meta.env.VITE_BASEURL });

export const getCameras = (): Promise<any> => {
  const auth_token = window.sessionStorage.getItem("app_auth_token") || "";
  const ke = window.sessionStorage.getItem("app_ke") || "";
  return api.get(`/${auth_token}/monitor/${ke}`);
};

export const urlCamera = (monitorId: string): string => {
  const auth_token = window.sessionStorage.getItem("app_auth_token") || "";
  const ke = window.sessionStorage.getItem("app_ke") || "";
  return `${baseurl}/${auth_token}/hls/${ke}/${monitorId}/s.m3u8`;
};
