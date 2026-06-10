import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonImg, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";

const Home: React.FC = () => {
    return(
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButton slot="start">
                        <IonMenuButton />
                    </IonButton>
                    <IonTitle>Home</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonCard>
                    <IonImg src="/profile.jpeg" alt="zorcis calderon"/>

                    <IonCardHeader>
                        <IonCardTitle>Zorcis Calderon</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>
                        <p><strong>Email:</strong> zorciscalderon793@gmail.com</p>
                    </IonCardContent>
                </IonCard>
            </IonContent>

        </IonPage>
    );
};

export default Home;