import axios from "axios";
import { getServer } from "./server";
import { clearConfigJson, getConfigJson } from "./config";

export const loginAuth = (username: string, password: string) => {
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

export const saveStorage = (auth_token: string, ke: string, user: string) => {
  window.sessionStorage.setItem("app_auth_token", auth_token);
  window.sessionStorage.setItem("app_ke", ke);
  window.sessionStorage.setItem("app_ipaddress", "");
  const _user = user.split("@");
  window.localStorage.setItem("app_userid", _user[0]);
};

export const getAuthToken = () => {
  return window.sessionStorage.getItem("app_auth_token");
};

export const getUserId = () => {
  return window.localStorage.getItem("app_userid") || "";
};


export const saveUserAccount = (user: string) => {
  return window.localStorage.setItem("app_account", user);
};

export const getUserAccount = () => {
  return window.localStorage.getItem("app_account") || "";
};

export const removeUserAccount = () => {
  return window.localStorage.removeItem("app_account");
};

export const getMainIpAddress = () => {
  return window.sessionStorage.getItem("app_ipaddress");
};

export const removeStorageAll = () => {
  window.sessionStorage.clear();
  window.localStorage.removeItem("app_userid");
  clearConfigJson();
};

export const isSession = () => {
  return window.sessionStorage.getItem("app_auth_token") !== null;
};

export const getConfigSession = (type: string) => {
  const sessionConfig = getConfigJson() 
  console.log(sessionConfig);
  return sessionConfig.filter((v: any) => v.name === type)[0].value || null;
};
