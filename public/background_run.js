console.log("Background Runner | Test Run ...");
addEventListener("remoteNotification", (resolve, reject, args) => {
  try {
    console.log("Background Runner | received silent push notification");

    console.log("Background Runner | ", CapacitorNotifications);

    let notiOpts = {
      notifications: [
        { id: Math.floor(Math.random() * 1000000), title: "แจ้งเตือนแบล็กลิสต์", body: `พบทะเบียนรถต้องสงสัย`  },
      ],
    };
   
    CapacitorNotifications.schedule(notiOpts);
    

    resolve();
  } catch (err) {
    console.log("Background Runner | Error: " + err);
    reject();
  }
});
