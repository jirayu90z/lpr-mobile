import {  IonItem, IonList, IonIcon } from "@ionic/react";
import "../css/ExploreContainer.css";
import { videocam } from "ionicons/icons";
import { useState, useEffect } from "react";

import { getCameras } from "../apis/camera";

import ViewVideo from "./ViewVideo";

interface ContainerProps {}

const CameraContainer: React.FC<ContainerProps> = () => {
  // const data = ["กล้อง Gate 1", "กล้อง Gate 2", "กล้อง Gate 3"];
  const [results, setResults] = useState([]);
  const [currentId, setCurrentId] = useState("");
  const [video, setVideo] = useState(true);
  const [cameraUrl, setCameraUrl] = useState("");

  useEffect(() => {
    getCameras()
      .then((res) => {
        if (res.status === 200) {
          const d = res.data;
          const arr = d.map((c: any) => ({
            name: c.name,
            id: c.mid,
            stream: c.streamsSortedByType,
          }));
          setResults(arr);
          navigateCamera(arr[0].id);
        }
      })
      .catch((err) => {
        console.log(err);
      });

    return () => {};
  }, []);

  // const handleInput = (ev: Event) => {
  //   let query = "";
  //   const target = ev.target as HTMLIonSearchbarElement;
  //   if (target) query = target.value!.toLowerCase();

  //   setResults(data.filter((d) => d.name.toLowerCase().indexOf(query) > -1));
  // };

  function navigateCamera(mid: string) {
    setVideo(false);
    setCurrentId(mid);
    setTimeout(() => {
      // setCameraUrl(urlCamera(mid));
      setCameraUrl(`https://poc-server.kepha-it.xyz:25000/video-test-lpr/1.mp4`);
      setVideo(true);
    }, 200);
  }

  return (
    <div>
      {/* <IonSearchbar debounce={500} onIonInput={(ev) => handleInput(ev)} placeholder="ค้นหากล้อง"></IonSearchbar>*/}
      {video && <ViewVideo url={cameraUrl} />}
      <IonList style={{display: "none"}}>
        {results.map((result: any, i) => (
          <IonItem button={true} key={i} onClick={() => navigateCamera(result.id)} color={result.id === currentId ? "primary" : ""}>
            <IonIcon icon={videocam}></IonIcon>&nbsp;{result.name}
          </IonItem>
        ))}
      </IonList>
    </div>
  );
};

export default CameraContainer;
