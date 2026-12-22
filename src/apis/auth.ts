import axios from "axios";

import { clearConfigJson, getConfigJson } from "./config";
import { getServer } from "./server";

export const loginAuth = (username: string, password: string): Promise<any> => {
  const api = axios.create({ baseURL: getServer() });
  return api.post(
    "/?json=true",
    {
      mail: username,
      pass: password,
      function: "dash",
    },
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      timeout: 10000,
    }
  );
};

export const saveStorage = (auth_token: string, ke: string, user: string): void => {
  window.sessionStorage.setItem("app_auth_token", auth_token);
  window.sessionStorage.setItem("app_ke", ke);
  window.sessionStorage.setItem("app_ipaddress", "");
  const _user = user.split("@");
  window.localStorage.setItem("app_userid", _user[0]);
};

export const getAuthToken = (): string | null => {
  return window.sessionStorage.getItem("app_auth_token");
};

export const getUserId = (): string => {
  return window.localStorage.getItem("app_userid") || "";
};


export const saveUserAccount = (user: string): void => {
  window.localStorage.setItem("app_account", user);
};

export const getUserAccount = (): string => {
  return window.localStorage.getItem("app_account") || "";
};

export const removeUserAccount = (): void => {
  window.localStorage.removeItem("app_account");
};

export const getMainIpAddress = (): string | null => {
  return window.sessionStorage.getItem("app_ipaddress");
};

export const removeStorageAll = (): void => {
  window.sessionStorage.clear();
  window.localStorage.removeItem("app_userid");
  clearConfigJson();
};

export const isSession = (): boolean => {
  return window.sessionStorage.getItem("app_auth_token") !== null;
};

export const getConfigSession = (type: string): any => {
  const sessionConfig = getConfigJson() 
  console.log(sessionConfig);
  return sessionConfig.filter((v: any) => v.name === type)[0].value || null;
};
