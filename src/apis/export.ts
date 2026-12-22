import axios from "axios";

import { getServer } from "./server";

const port = import.meta.env.VITE_API_PORT;
const header = { "Content-Type": "application/x-www-form-urlencoded" };

export function processPdfExport (type: string , data:any): Promise<string> {
  return new Promise<string>((resolve, reject) => {});
}


export const getReportTransaction = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: header });
  return api.post("/reportTransaction", {
    from_date: formData.dateFrom,
    to_date: formData.dateTo,
    site_id: formData.ckpt,
    report_type: "pdf",
  });
};

export const getReportTransactionGeneration = (formData: any): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port});
  return api.post("/generatePdf", {
    jsonFilePath: formData.file,
    params: {
      allsize: formData.size,
      firsttime: formData.dateFrom,
      lasttime: formData.dateTo,
      logo: ""
    },
  });
};

export const getReportTransactionProgress = (file: string): Promise<any> => {
  const api = axios.create({ baseURL: getServer() + ":" + port});
  return api.get("/checkProgressExport?progressFilePath="+file);
};