import axios from "axios";

import { getServer } from "./server";

let siteStorageData :any= [];

export const getSiteFromIP = (ip: string): string => {
  const f = siteStorageData.find((s:any) => s.ipaddress === ip);
  return f ? f.cctv_name : "";
}


export const getSites = async (): Promise<any> => {
  try {
    const api = axios.create({ baseURL: getServer() + ":" + import.meta.env.VITE_API_PORT });
    const res = await api.get("/sites");
    if (res.status === 200) {
      siteStorageData = res.data;
      return { ok: true, data: res.data };
    } else {
      return { ok: false };
    }
  } catch (err) {
    return { ok: false };
  }
};

export const getCameras = async (): Promise<any> => {
  try {
    const api = axios.create({ baseURL: getServer() + ":" + import.meta.env.VITE_API_PORT });
    const res = await api.get("/sites");
    if (res.status === 200) {
      return { ok: true, data: res.data };
    } else {
      return { ok: false };
    }
  } catch (err) {
    return { ok: false };
  }
};

export const getConfig = async (): Promise<any> => {
  try {
    const api = axios.create({ baseURL: getServer() + ":" + import.meta.env.VITE_API_PORT });
    const res = await api.get("/config?config_name=");
    if (res.status === 200) {
      return { ok: true, data: res.data };
    } else {
      return { ok: false, error: `Error ${res.status}` };
    }
  } catch (err) {
    return { ok: false , error: err };
  }
};
