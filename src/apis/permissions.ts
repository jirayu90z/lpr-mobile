import { Camera } from "@capacitor/camera";
import { Geolocation } from "@capacitor/geolocation";
import { PushNotifications } from "@capacitor/push-notifications";
import { isPlatform } from "@ionic/react";
// import { BackgroundRunner } from "@capacitor/background-runner";

export function allowGeolocation(): void {
  if (isPlatform("capacitor")) {
    Geolocation.checkPermissions().then(async (res) => {
      console.log("Geolocation Allowed", res.location, res.coarseLocation);
      if (res.location !== "granted" || res.coarseLocation !== "granted") {
        const rq = await Geolocation.requestPermissions({ permissions: ["coarseLocation", "location"] });
        if (rq.coarseLocation === "granted" || rq.location === "granted") {
          console.log("Geolocation allowed");
        } else {
          console.log("Geolocation not allowed");
        }
      }
    });
  } else {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(() => {});
    }
  }
}

export function allowNotification(): void {
  if (isPlatform("capacitor")) {
    PushNotifications.checkPermissions().then((status) => {
      console.log("Notification Allowed", status.receive);
      if (status.receive !== "granted") {
        PushNotifications.requestPermissions();
      }
    });
  }
}

export function allowCamera(): Promise<any> {
  return new Promise((resolve, reject) => {
    if (isPlatform("capacitor")) {
      Camera.checkPermissions().then((status) => {
        console.log("Camera Allowed", status.camera);
        if (status.camera !== "granted") {
          Camera.requestPermissions({ permissions: ["camera"] })
            .then((status) => {
              resolve(status);
            })
            .catch((rea) => {
              reject(rea);
            });
        } else {
          resolve(status);
        }
      });
    } else {
      reject("not capacitor");
    }
  });
}

// export function allowBackgroundRun() {
//   if (isPlatform("capacitor")) {
//     BackgroundRunner.checkPermissions().then((status) => {
//       console.log("Background Allowed", status.geolocation, status.notifications);
//       if (status.geolocation !== "granted" || status.notifications !== "granted") {
//         BackgroundRunner.requestPermissions({ apis: ["notifications", "geolocation"] });
//       }
//     });
//   }
// }
