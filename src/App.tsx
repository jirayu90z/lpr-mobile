import { SplashScreen } from "@capacitor/splash-screen";
import { IonApp, IonRouterOutlet, setupIonicReact, IonRoute } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Navigate } from "react-router-dom";
// import Home from "./pages/LiveView";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

/* Theme variables */
import "./theme/variables.css";

import "primereact/resources/themes/md-light-indigo/theme.css";
import "primeflex/primeflex.css";
import "./theme/custom.css";

import { getAuthToken } from "./apis/auth";
import Dashboard from "./pages/Dashboard";
import LiveCctvPage from "./pages/LiveCCTV";
import LoginPage from "./pages/Login";
import MainPage from "./pages/Main";
import MapPage from "./pages/Map";
import MorePage from "./pages/More";
import NewsPage from "./pages/News";
import NotificationPage from "./pages/Notification";
import NotificationDetailPage from "./pages/NotificationDetail";
import RecognizePage from "./pages/Recognize";
import ReportPage from "./pages/Report";
import SearchPage from "./pages/Search";
import SearchAlertPage from "./pages/SearchAlert";
import SearchTransactPage from "./pages/SearchTransact";

// Show the splash for two seconds and then automatically hide it:
SplashScreen.show({
  showDuration: 3000,
  autoHide: true,
});

setupIonicReact({ mode: "md" });

window.addEventListener("online", () => console.log("Became online"));
window.addEventListener("offline", () => {
  alert("Internet is offline!");
});

const AuthProvider = ({ children }: any) => {
  const auth = getAuthToken();
  if (auth) return children;
  else {
    return <Navigate to="/" replace />;
  }
};

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <IonRouterOutlet>
        <IonRoute path="/" element={<LoginPage />} />
        <IonRoute
          path="/main"
          element={
            <AuthProvider>
              <MainPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/liveview"
          element={
            <AuthProvider>
              <LiveCctvPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/dashboard"
          element={
            <AuthProvider>
              <Dashboard />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/transacts"
          element={
            <AuthProvider>
              <SearchTransactPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/alert"
          element={
            <AuthProvider>
              <SearchAlertPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/report"
          element={
            <AuthProvider>
              <ReportPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/map"
          element={
            <AuthProvider>
              <MapPage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/recognize"
          element={
            <AuthProvider>
              <RecognizePage />
            </AuthProvider>
          }
        />
        <IonRoute
          path="/vehicle"
          element={
            <AuthProvider>
              <SearchPage />
            </AuthProvider>
          }
        />

        <IonRoute path="/notification" element={<NotificationPage />} />
        <IonRoute path="/notification/:id" element={<NotificationDetailPage />} />
        <IonRoute path="/more" element={<MorePage />} />
        <IonRoute path="/news" element={<NewsPage />} />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
