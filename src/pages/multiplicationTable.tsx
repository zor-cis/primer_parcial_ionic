import { useState } from "react"
import { generatedMultiplicationTale } from "../services/multiplicationTable.service";
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";

const MutiplicationTable: React.FC = () => {
    const [number, setNumber] = useState('');
    const [table, setTable] = useState<string[]>([]);

    const generatedTable = () => {
        const value = Number(number);
        const results = generatedMultiplicationTale(value);
        setTable(results)
    };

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
                <IonItem>
                    <IonInput type="number" label="Number" value={number} onIonInput={(e) => setNumber(e.detail.value!)}/>
                </IonItem>
                <IonButton expand="block" onClick={generatedTable}>
                    Generate table
                </IonButton>

                <IonList>
                    {table.map((row, index) => (
                        <IonItem key={index}>
                            <IonLabel>{row}</IonLabel>
                        </IonItem>
                    ))}
                </IonList>
            </IonContent>
        </IonPage>
    )
} 

export default MutiplicationTable;