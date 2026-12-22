let setSelectServer = "";
let setSelectLPREngine = "";
let setEngineApiKey = "";
let setPortLPREngine = import.meta.env.VITE_PREDICT_PORT;
const protocol = "http://";

// const listServer = [
//   { name: "ระบบทดสอบภายใน", lprserver: "192.168.10.41", lprengine: "192.168.11.36" },
//   { name: "ทดสอบ ศชต.", lprserver: "172.17.60.2", lprengine: "172.72.60.36" },
// ];

// function selectServerName(name: string) {
//   window.sessionStorage.setItem("servername", name);
// }

// function getServerName() {
//   return window.sessionStorage.getItem("servername") || "";
// }

function setServer(ipaddressServer: string): void {
  window.localStorage.setItem("serverdata", protocol + ipaddressServer);
  setSelectServer = protocol + ipaddressServer;
}

function setServerEngine(ipaddressEngine: string, portEngine: string, apiKey: string): void {
  window.localStorage.setItem("serverengine", protocol + ipaddressEngine);
  window.localStorage.setItem("portengine", portEngine);
  window.localStorage.setItem("apikeyengine", apiKey);
  setSelectLPREngine = protocol + ipaddressEngine;
  setPortLPREngine = portEngine;
  setEngineApiKey = apiKey;
}

function getServer(): string {
  return window.localStorage.getItem("serverdata") || setSelectServer;
}
function getServerEngine(): string {
  return window.localStorage.getItem("serverengine") || setSelectLPREngine;
}

function getPortEngine(): string {
  return window.localStorage.getItem("portengine") || setPortLPREngine;
}

function getApiKeyEngine(): string {
  return window.localStorage.getItem("apikeyengine") || setEngineApiKey;
}

export { setServer, getServer, setServerEngine, getPortEngine, getServerEngine, getApiKeyEngine, protocol };
