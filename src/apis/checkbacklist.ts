import axios from "axios";
import _ from "lodash";
import { getServer } from "./server";
import { getConfigJson } from "./config";

const port = import.meta.env.VITE_API_PORT;

export const getLastAlertId = () => {
  const api = axios.create({ baseURL: getServer() + ":" + port });
  return api.get("/latestAlertBl");
};

export const getLastAlertById = () => {
  const api = axios.create({ baseURL: getServer() + ":" + port });
  return api.get("/latestAlertId");
};

export const getLastTransactId = () => {
  const api = axios.create({ baseURL: getServer() + ":" + port });
  return api.get("/latestTransacId");
};

export const getLastAlertDetailById = (id: any) => {
  const api = axios.create({ baseURL: getServer() + ":" + port });
  return api.get("/alerts/" + id);
};

export const getAlertConfig = () => {
  let json = getConfigJson() 
  json = json.filter((v: any) => v.name === "alert");
  return json.length > 0 ? json[0].value : null;
};

export const getAlertType = (type:any) => {
  let json = getConfigJson() 
  json = json.filter((v: any) => v.name === "alert");
  json = json.length > 0 ? JSON.parse(json[0].value) : [];
  
  const find = _.find(json, (j:any) => j.value === type)
  return find ? find.label : type;
};

export const getAlertTypeColor = (type:any) => {
  let json = getConfigJson() 
  json = json.filter((v: any) => v.name === "alert");
  json = json.length > 0 ? JSON.parse(json[0].value) : [];
  
  const find = _.find(json, (j:any) => j.value === type)
  return find ? find.color : "unset";
};

// export async function scheduleNotifications(msg?: string) {
//   if (isPlatform("capacitor")) {
//     let notiOpts: ScheduleOptions = { notifications: [{ id: 111, title: "แจ้งเตือนแบล็กลิสต์", body: msg || `พบทะเบียนรถต้องสงสัย` }] };

//     try {
//       await LocalNotifications.schedule(notiOpts);
//     } catch (error) {}
//   }
// }
