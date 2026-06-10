import { useState } from "react";
import { solveQuadratic } from "../services/calculator.service";
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";

const QuadraticSolver: React.FC = () => {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');

    const [x1, setX1] = useState<number | null>(null);
    const [x2, setX2] = useState<number | null>(null);

    const calculate = () => {
        try{
            const result = solveQuadratic(Number(a), Number(b), Number(c));
            setX1(result.x1);
            setX2(result.x2)
        }catch(error){
            alert((error as Error).message)
        }
    };

    return(
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButton slot="start">
                    <IonMenuButton />
                    </IonButton>
                    <IonTitle>Calculadora</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonItem>
                    <IonInput label="A" type="number" value={a} onIonInput={(e) => setA(e.detail.value!)}/>
                </IonItem>
                <IonItem>
                    <IonInput label="B" type="number" value={b} onIonInput={(e) => setB(e.detail.value!)}/>
                </IonItem>
                <IonItem>
                    <IonInput label="C" type="number" value={c} onIonInput={(e) => setC(e.detail.value!)}/>
                </IonItem>
                <IonButton expand="block" onClick={calculate}>Calculate</IonButton>
            
                {x1 !== null && (
                    <p>x1 = {x1}</p>
                )}

                {x2 !== null && (
                    <p>x2 = {x2}</p>
                )}
            </IonContent>
        </IonPage>
    )

}

export default QuadraticSolver;