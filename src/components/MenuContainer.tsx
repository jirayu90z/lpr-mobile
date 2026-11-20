import { IonButton } from "@ionic/react";
import "../css/ExploreContainer.css";

import { useIonRouter } from "@ionic/react";
import { menuController } from '@ionic/core/components';
import { removeStorageAll } from "../apis/auth";

interface ContainerProps { }

const MenuContainer: React.FC<ContainerProps> = () => {
  const router = useIonRouter();

  const goToPage = (path: string) => {

    if (path !== "") {
      menuController.close();
      router.push(path, "forward", "replace");
    }
  };

  return (
    <div>
      
      <IonButton
        size="large"
        expand="block"
        fill="solid"
        color="danger"
        className="ion-text-start"
        onClick={() => {
          goToPage("/");
          removeStorageAll();
        }}
      >
        ออกจากระบบ
      </IonButton>
      <p>หน่วยงาน: เครื่องทดสอบ</p>
    </div>
  );
};

export default MenuContainer;
