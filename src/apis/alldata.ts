import axios from "axios";

import { getServer } from "./server";

const port = import.meta.env.VITE_API_PORT;
const header = { "Content-Type": "application/x-www-form-urlencoded" };
export const getAlert = (): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/alerts");
};

export const getTransactBySide = (side: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get(`/transacsSite/${side}`);
};

export const getBlacklistBySearch = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.post("/fullBlacklist", {
    blacklist_type: formData.blacklistType,
    plate_num: formData.plateNo,
    province: formData.province,
    plate_type: formData.plateType,
    car_type: formData.carType,
    car_brand: formData.carBrand,
    car_color: formData.carColor,
    owner_name: formData.owner,
    owner_addy: formData.address,
    notes: formData.remark,
    // offset: 0
  });
};

export const saveBlacklist = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.post("/saveBlacklist", {
    id: "",
    blacklisttype: formData.blacklistType ?? "",
    plate_number: formData.plateNo ?? "",
    province_organization: formData.province ?? "",
    platetype: formData.plateType ?? "",
    cartype: formData.carType ?? "",
    carbrand: formData.carBrand ?? "",
    carcolor: formData.carColor ?? "",
    owner: formData.owner_name ?? "",
    owner_address_and_detail: formData.owner_address ?? "",
    remark: formData.remark ?? "",
    image_car: formData.image ?? "",
    alertto: "HTY,PTN,NTW,SKL,TKB,BTG,ISOC4,MAIN,PKT"
  });
};

export const getBlacklistDetail = (id: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/blacklist/" + id, {});
};

export const getTransactBySearch = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.post("/transacs", {
    plate_num: formData.plateNo,
    province: formData.province,
    platetype: formData.plateType,
    car_type: formData.carType,
    car_brand: formData.carBrand,
    car_color: formData.carColor,
    ckpt: formData.checkpoint,
    from_date: formData.dateFrom,
    to_date: formData.dateTo,
    offset: formData.offset || "0",
    regex_match: formData.regex_match,
    exact_match: formData.exact_match,
  });
};

export const getTransactDetail = (id: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/transacs/" + id, {});
};

export const getAlertBySearch = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.post("/alerts", {
    plate_num: formData.plateNo,
    province: formData.province,
    platetype: formData.plateType,
    car_type: formData.carType,
    car_brand: formData.carBrand,
    car_color: formData.carColor,
    ckpt: formData.checkpoint,
    from_date: formData.dateFrom,
    to_date: formData.dateTo,
    owner: "",
    detail: "",
    blacklisttype: formData.blacklisttype || "",
    offset: formData.offset || "0",
  });
};

export const getAlertDetail = (id: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/alerts/" + id, {});
};

export const getCctvImage = (ip: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/cctvimage/" + ip, {});
};

export const getYamlConfig = (): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.get("/yamlconfig", {});
};
