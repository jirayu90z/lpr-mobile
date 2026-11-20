export function dateFormat(timestamp: string) {
  const d = new Date(timestamp);
  return d.toLocaleDateString("en-GB", { timeZone: "Asia/Bangkok" }) + " " + d.toLocaleTimeString("th", { timeZone: "Asia/Bangkok" });
}

export function dateFormatSpace(timestamp: string, type: "date" | "time" | "datetime" = "datetime") {
  const d = new Date(timestamp);
  switch (type) {
    case "date":
      return d.toLocaleDateString("en-GB", { timeZone: "Asia/Bangkok" });
    case "time":
      return d.toLocaleTimeString("th", { timeZone: "Asia/Bangkok" });
    case "datetime":
    default:
      return d.toLocaleDateString("en-GB", { timeZone: "Asia/Bangkok" }) + " " + d.toLocaleTimeString("th", { timeZone: "Asia/Bangkok" });
  }
}

export function convertField(array: any[], val: string) {
  const f = array.find((a) => a.value.includes(val));
  return f ? f.label : val;
}
