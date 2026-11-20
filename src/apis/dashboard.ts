import axios from "axios";
import { getServer } from "./server";
import { getConfigJson } from "./config";

export const getDashboard = (from_date: string, to_date: string, day: any) => {
  const fData = { from_date, to_date, day: day === 0 ? "today" : day + "d" };
  const api = axios.create({ baseURL: getServer() + ":" + import.meta.env.VITE_API_PORT });
  return api.post("/dashboardData", fData, { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
};

export const getDashboardConfig = () => {
  let json = getConfigJson() 
  json = json.filter((v: any) => v.name === "dashboard");
  return json.length > 0 ? json[0].value : null;
};
