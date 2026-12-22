import { App } from "@capacitor/app";
import { IonContent, IonPage, IonTitle, IonInput, IonButton, IonCard, IonCardContent, useIonLoading, IonText, IonIcon, useIonRouter, isPlatform } from "@ionic/react";
import { key, person, globe } from "ionicons/icons";
import _ from "lodash";
import { Checkbox } from "primereact/checkbox";
import { Message } from "primereact/message";
import { useEffect, useState } from "react";
import type { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";

import { getUserAccount, loginAuth, removeUserAccount, saveStorage, saveUserAccount } from "../apis/auth";
import { saveConfigJson, setAllowBlacklist, setIsMockupData, setPermissions } from "../apis/config";
import { getConfig } from "../apis/masterdata";
import { registerNotifications, startNotification, unSubsctibeFcm } from "../apis/notification";
// import { keycloakLogin, saveKeycloakStorage } from "../apis/keycloak";
import { allowGeolocation, allowNotification } from "../apis/permissions";
import { getServer, getServerEngine, protocol, setServer } from "../apis/server";

// import { NavigationBar } from "@capgo/capacitor-navigation-bar";

import "../css/ExploreContainer.css";

type InputsLogin = {
  username: string;
  password: string;
  ipserver: string;
  ipengine: string;
};

const LoginPage: React.FC = () => {
  const [message, setMessage] = useState("");
  const [presentLoading, dismissLoading] = useIonLoading();
  const [remember, setRemember] = useState(getUserAccount() !== "" ? true : false);
  const router = useIonRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitted, isValid },
    getValues,
    setValue,
  } = useForm<InputsLogin>({
    mode: "all",
    reValidateMode: "onBlur",
  });

  useEffect(() => {
    // console.log(getValues());
    allowNotification();
    //setMessage("");
  }, [isValid]);

  useEffect(() => {
    setValue("ipserver", getServer().replace(protocol, ""));
    // NavigationBar.setNavigationBarColor({ color: "#ffffff" });
    App.addListener("backButton", (event) => {
      App.exitApp();
      // if (!event.canGoBack) {
      //   App.exitApp();
      // } else {
      //   window.history.back();
      // }
    });

    if (getUserAccount() !== "") {
      setValue("username", getUserAccount());
    }

    if (window.localStorage.getItem("noti_topic")) {
      unSubsctibeFcm();
    }

    return () => {
      App.removeAllListeners();
    };
  }, []);

  function submitedLogin() {
    getConfig()
      .then((res) => {
        console.log("App Config", JSON.stringify(res));
        if (res.ok) {
          saveConfigJson(res.data);
          allowGeolocation();
          startNotification();

          if (getServerEngine()) router.push("/main?login=1", "root", "replace");
          else router.push("/more", "root", "replace");

          registerNotifications();
        } else {
          console.warn(res.error);
        }
      })
      .catch((err) => {
        console.warn(err);
      });
  }

  const onSubmit: SubmitHandler<InputsLogin> = (data) => {
    setServer(getValues("ipserver"));
    presentLoading({
      message: "Logging In...",
    });
    setMessage("");

    // keycloakLogin(import.meta.env.VITE_KEYCLOAK_USER, import.meta.env.VITE_KEYCLOAK_PASS)
    //   .then((res) => {
    //     const d = res.data;
    //     if (res.status === 200) {
    //       // console.log(d.access_token)
    //       saveKeycloakStorage(d.access_token, d.refresh_token);
    //     }
    //   })
    //   .catch((err) => {
    //     console.warn(err);
    //   });

    // For Apple Testing Only
    if (isPlatform("ios") && getValues("ipserver") === "1.1.1.1" && data.username === "appletest@visiongroup.co.th" && data.password === "RbrygVxESWMK8CFq") {
      setMessage("");
      saveStorage("token1234", "", data.username);
      setAllowBlacklist(true);
      setIsMockupData(true);
      
      allowGeolocation();

      router.push("/main", "root", "replace");
      setTimeout(() => {
        dismissLoading();
      }, 100);

      return;
    }

    loginAuth(data.username, data.password)
      .then((res) => {
        const d = res.data;
        if (d.ok) {
          console.log(d);
          const user = d.$user || {};
          saveStorage(user.auth_token, user.ke, user.mail);
          if (remember) saveUserAccount(data.username);
          else removeUserAccount();

          setPermissions(user.details);

          if (user.details.permissions === "all" || user.details.addedit_blacklist === "1") {
            setAllowBlacklist(true);
          } else {
            setAllowBlacklist(false);
          }

          submitedLogin();
        } else {
          setMessage("Login not authenticated");
        }
      })
      .catch((err) => {
        console.log(err);
        setMessage("Login not authenticated");
      })
      .finally(() => {
        setTimeout(() => {
          dismissLoading();
        }, 100);
      });
  };

  const regexIp = /^(\b25[0-5]|\b2[0-4][0-9]|\b[01]?[0-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/;
  // const regexIp = /^(\b25[0-5]|\b2[0-4][0-9]|\b[01]?[0-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}:[0-9]{2,5}$/;

  const onRememberChange = (ev: any) => {
    setRemember(ev.checked);
  };

  return (
    <>
      <IonPage>
        <IonContent fullscreen className="title-bar">
          <IonTitle size="large" className="ion-text-center" style={{ marginTop: "1em" }}>
            <div style={{ height: "3vh" }}></div>
            <div style={{ height: "3em" }}></div>
            {/* <img src={"./img/logo1.png"} style={{ height: "5em", padding: "0em 0" }} />
            <br />*/}
            <img src={"./img/logo2.png"} style={{ height: "3em", padding: "0em 0" }} />
            {/* <div style={{ height: "7em" }}></div> */}
          </IonTitle>

          <div className="grid">
            <div className="col-12 md:col-6 md:col-offset-3">
              <IonCard style={{ borderRadius: "1em", margin: "0 2em" }}>
                <IonCardContent>
                  <IonText color={"dark"}>
                    <h2 className="ion-text-center font-bold">VSS LPR</h2>
                  </IonText>
                  <p className="ion-text-center">Login to your account.</p>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{ margin: ".75em" }}>
                      <IonInput
                        // label="LPR Server [IP Address:Port]"
                        label="LPR Server Host"
                        labelPlacement="floating"
                        fill="outline"
                        // placeholder="xxx.xxx.xxx.xxx:xxxx"
                        placeholder="IP Address / Hostname"
                        color={errors.ipserver ? "danger" : "primary"}
                        {...register("ipserver", { required: true })}
                      >
                        <IonIcon slot="start" icon={globe} aria-hidden="true" size="large" color="secondary"></IonIcon>
                      </IonInput>
                    </div>

                    <div style={{ margin: ".75em" }}>
                      <IonInput {...register("username", { required: true })} label="Account" labelPlacement="floating" fill="outline" placeholder="Type your username" color={errors.username ? "danger" : "primary"} autocomplete="email">
                        <IonIcon slot="start" icon={person} aria-hidden="true" size="large" color="secondary"></IonIcon>
                      </IonInput>
                    </div>

                    <div style={{ margin: ".75em" }}>
                      <IonInput {...register("password", { required: true })} label="Password" labelPlacement="floating" fill="outline" placeholder="Type your password" type="password" color={errors.password ? "danger" : "primary"} autocomplete="current-password">
                        <IonIcon slot="start" icon={key} aria-hidden="true" size="large" color="secondary"></IonIcon>
                      </IonInput>
                    </div>

                    <div style={{ margin: ".75em" }}>
                      <div className="flex align-items-center">
                        <Checkbox inputId="ingredient5" name="remember" onChange={onRememberChange} checked={remember} />
                        <label htmlFor="ingredient5" className="ml-2">
                          Remember Account
                        </label>
                      </div>
                    </div>

                    <div style={{ margin: ".5em" }}>
                      <IonButton size="large" expand="block" fill="solid" color="secondary" className="ion-text-start" type="submit">
                        LOGIN
                      </IonButton>
                    </div>
                  </form>

                  {isSubmitted && (errors.ipengine || errors.ipserver) && (
                    <div style={{ margin: ".5em", color: "#cb1a27" }} className="ion-text-center">
                      <Message severity="error" text={"Please Input Server Host"} style={{ padding: "0 2px" }} />
                    </div>
                  )}

                  {isSubmitted && (errors.username || errors.password) && (
                    <div style={{ margin: ".5em", color: "#cb1a27" }} className="ion-text-center">
                      <Message severity="error" text={"Please Input Username & Password"} style={{ padding: "0 2px" }} />
                    </div>
                  )}

                  {isValid && message && (
                    <div style={{ margin: ".5em", color: "#cb1a27" }} className="ion-text-center">
                      <Message severity="error" text={message} style={{ padding: "0 2px" }} />
                    </div>
                  )}
                </IonCardContent>
              </IonCard>
            </div>
          </div>
        </IonContent>
      </IonPage>
    </>
  );
};

export default LoginPage;
