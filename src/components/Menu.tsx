import { useLocation } from "react-router";
import './Menu.css';
import {calculatorOutline, flashOutline, gridOutline, homeOutline} from 'ionicons/icons'
import { IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenu, IonMenuToggle, IonNote } from "@ionic/react";

interface AppPage{
    url: string, 
    iosIcon: string,
    mdIcon: string,
    title: string
}

const appPages: AppPage[] = [
    {
        title: "Home",
        url: './home',
        iosIcon: homeOutline,
        mdIcon: homeOutline
    },
     {
        title: "Multiplication",
        url: './multiplicationTable',
        iosIcon: gridOutline,
        mdIcon: gridOutline
    },
    {
        title: "Calculator",
        url: './calculate',
        iosIcon: calculatorOutline,
        mdIcon: calculatorOutline
    }
];

const Menu: React.FC = () => {
    const location = useLocation();
    return(
        <IonMenu contentId="main" type="overlay">
            <IonContent>
                <IonList id="main-list">
                    <IonListHeader>Primer parcial</IonListHeader>
                    <IonNote>Desarrollo de aplicaciones moviles</IonNote>
                    {appPages.map((appPage, index) => (
                        <IonMenuToggle key={index} autoHide={false}>
                            <IonItem className={location.pathname === appPage.url ? 'seleted' : ""}
                                routerLink={appPage.url}
                                routerDirection="none"
                                lines="none"
                                detail={false}
                            >
                                <IonIcon slot="start" ios={appPage.iosIcon} md={appPage.mdIcon}/>
                                <IonLabel>{appPage.title}</IonLabel>
                            </IonItem>
                        </IonMenuToggle>
                    ))}
                </IonList>
            </IonContent>
        </IonMenu>
    );
};

export default Menu;

