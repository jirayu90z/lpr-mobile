import axios from "axios";
import _ from "lodash";

import { getConfigJson } from "./config";
import { getServer } from "./server";

export const getRouting = (geo1: any, geo2: any): Promise<any> => {
  geo1 = _.split(geo1, ",");
  const lng1 = geo1[0];
  const lat1 = geo1[1];

  geo2 = _.split(geo2, ",");
  const lng2 = geo2[0];
  const lat2 = geo2[1];
  const api = axios.create({ baseURL: getServer() + ":" + import.meta.env.VITE_API_PORT });
  return api.get(`/routing/${lng1},${lat1};${lng2},${lat2}`);
};


export const getMapConfig = (): any => {
  let json = getConfigJson() //JSON.parse(window.localStorage.getItem("config") || "[]");
  json = json.filter((v: any) => v.name === "map");
  return json.length > 0 ? json[0].value : null;
};
