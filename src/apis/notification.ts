import { PushNotifications } from "@capacitor/push-notifications";
import { FCM } from "@capacitor-community/fcm";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
import { isPlatform } from "@ionic/react";
import axios from "axios";

import { getYamlConfig } from "./alldata";
import { getAlertType, getLastAlertId } from "./checkbacklist";
import { getServer } from "./server";

const port = import.meta.env.VITE_API_PORT;
const headers = { "Content-Type": "application/x-www-form-urlencoded" };

let timerNoti: any;
let intervalRun: any;

let push_notification_topic = "lpralert_";

let lastAlertId: any = null;

// export async function scheduleNotifications(msg: string) {
//   console.log("Local Notification Running ...", msg);
//   if (isPlatform("capacitor")) {
//     let notiOpts: ScheduleOptions = {
//       notifications: [
//         {
//           id: Math.floor(Math.random() * 1000000),
//           title: "LPR แจ้งเตือนรถต้องสงสัย",
//           body: msg,
//           extra: { data: Math.round(Math.random() * 1000) },
//         },
//       ],
//     };
//     try {
//       await LocalNotifications.schedule(notiOpts);
//       LocalNotifications.addListener("localNotificationActionPerformed", (payload) => {
//         // triggers when the notification is clicked.
//         console.log("notification triggered:", JSON.stringify(payload));

//         var event = new CustomEvent("push-alert-car", { detail: payload, cancelable: true });
//         // Dispatch/Trigger/Fire the event
//         document.dispatchEvent(event);
//       });
//     } catch (error) {}
//   }
// }

// function pushNotificationAlert(alertData: any) {
//   const plateNum = alertData[0].t_plate_num;
//   const api = axios.create({ baseURL: getServer() + ":" + port, headers: headers });
//   api.post("/pushNotification", {
//     title: "LPR แจ้งเตือนรถต้องสงสัย",
//     body: "ตรวจพบรถต้องสงสัย ทะเบียนรถ " + plateNum,
//   });
// }

export function speakThaiSpace(text: any): string {
  text = text.split("");
  text = text.map((t: string) => {
    // if(/[ศ]/g.test(t)) return `(${t}อ)`
    if (/[ก-ฮ]/g.test(t)) return `(${t}อ)`;
    else return `(${t})`;
  });
  return text.join(" ");
}

export async function textToSpeech(text: string): Promise<void> {
  // const { languages } = await TextToSpeech.getSupportedLanguages()
  console.log("Speak TTS:", text);

  // const { voices } = await SpeechSynthesis.getVoices()
  // console.log('Supported voices:', voices.filter((f) => (f.language === "th-TH")));

  const speakOptions = {
    text,
    lang: "th-TH",
    rate: 1.2,
    pitch: 1.0,
    volume: 1.3,
  };
  try {
    await TextToSpeech.speak(speakOptions);
    console.log("Speech completed");
  } catch (error) {
    console.error("Speech failed:", error);
  }
}

export function sendPushNotificationAlert(title: string, body: string, image: string = ""): void {
  const api = axios.create({ baseURL: getServer() + ":" + port, headers: headers });
  api.post("/pushNotification", {
    title,
    body,
    image
  });
}

function checkForAlerts() {
  getLastAlertId().then((res) => {
    if (res.status === 200) {
      const newAlertId = res.data[0];
      const newAlertDetail = res.data[2];
      const newAlertType = res.data[1];
      console.log("Last Alert ID", newAlertId, lastAlertId);
      if (lastAlertId !== null && newAlertId > lastAlertId) {
        const plate_num = newAlertDetail.t_plate_num || newAlertDetail.b_plate_num;
        const plate_province = newAlertDetail.t_province || newAlertDetail.b_province;
        // const address = newAlertDetail.t_address;
        textToSpeech(`พบรถ${getAlertType(newAlertType)} ${speakThaiSpace(plate_num)} ${plate_province}`); //เจ้าหน้าที่กรุณาดำเนินการตรวจสอบ

        setTimeout(() => {
          alert(`ตรวจพบรถ${getAlertType(newAlertType)} ทะเบียนรถ: ${plate_num} ${plate_province}`);
        }, 100);

        // sendPushNotificationAlert("LPR แจ้งเตือนรถต้องสงสัย", `ตรวจพบรถ${getAlertType(newAlertType)} ทะเบียนรถ: ${plate_num} ${plate_province}`)
      }
      lastAlertId = newAlertId;
    }
  });
}

export function startNotification() : void {
  // timerNoti = setInterval(() => {
  //   scheduleNotifications("ทดสอบแจ้งเตือน");
  // }, 60000);
  intervalRun = setInterval(() => {
    checkForAlerts();
  }, 3000);
}

export async function stopNotification() : Promise<void> {
  clearInterval(timerNoti);
  clearInterval(intervalRun);
  timerNoti = null;
  intervalRun = null;
  lastAlertId = null;
  // await PushNotifications.unregister();
  await unSubsctibeFcm();
}

export const addPushNotificationsListeners = async () : Promise<void> => {
  // const yamlConfigRes = await getYamlConfig();
  // if (yamlConfigRes.status === 200) {
  //   const yamlConfig = yamlConfigRes.data;
  //   push_notification_topic = "lpralert_" + (yamlConfig?.servercode ?? "");
  //   console.log({ push_notification_topic });
  // }

  await PushNotifications.addListener("registration", (token) => {
    console.info("Device Token: ", token.value);
    sessionStorage.setItem("noti_token", token.value);

    // Get FCM token instead of the APN one returned by Capacitor
    // FCM.getToken()
    //   .then((r) => console.info(`FCM Token: ${r.token}`))
    //   .catch((err) => console.log(err));

    FCM.subscribeTo({ topic: push_notification_topic })
      .then((r) => {
        console.log(JSON.stringify(r));
        console.log(`subscribed to topic : ` + push_notification_topic);
        window.localStorage.setItem("noti_topic", push_notification_topic);

        // getDeliveredNotifications();
      })
      .catch((err) => console.log(err));
  });

  await PushNotifications.addListener("registrationError", (err) => {
    console.error("Registration error: ", err.error);
  });

  await PushNotifications.addListener("pushNotificationReceived", (notification) => {
    console.log("Push notification received: ", JSON.stringify(notification));
  });

  await PushNotifications.addListener("pushNotificationActionPerformed", (notification) => {
    console.log("Push notification action performed", notification.actionId, notification.inputValue);
  });
};

export const registerNotifications = async () : Promise<void> => {
  console.log("===RUN SUBSCRIBE FCM===");
  const yamlConfigRes = await getYamlConfig();

  if (yamlConfigRes.status === 200) {
    const yamlConfig = yamlConfigRes.data;
    console.log(JSON.stringify({ yamlConfig }));
    push_notification_topic = "lpralert_" + (yamlConfig?.servercode ?? "");
    console.log("push_notification_topic : ", push_notification_topic);
  }

  if (isPlatform("ios") || isPlatform("android")) {
    let permStatus = await PushNotifications.checkPermissions();

    if (permStatus.receive === "prompt") {
      permStatus = await PushNotifications.requestPermissions();
    }

    if (permStatus.receive !== "granted") {
      alert("User denied permissions!");
    }

    await addPushNotificationsListeners();
    console.log("===RUN REGISTER PUSH NOTIFICATION===");
    await PushNotifications.register();
  }
};

export const unSubsctibeFcm = async (): Promise<void> => {
  if (isPlatform("ios") || isPlatform("android")) {
    console.log("===RUN UNSUBSCRIBE FCM===");
    try {
      PushNotifications.removeAllListeners();
      PushNotifications.unregister();
      FCM.unsubscribeFrom({ topic: window.localStorage.getItem("noti_topic") || push_notification_topic })
        .then(() => {
          console.log(`unsubscribed from topic : ` + push_notification_topic);
        })
        .catch((err) => console.error(err));
    } catch (err) {
      console.error(err);
    }
  }
};

// const getDeliveredNotifications = async () => {
//   const notificationList = await PushNotifications.getDeliveredNotifications();
//   console.log("delivered notifications", JSON.stringify(notificationList));
// };
