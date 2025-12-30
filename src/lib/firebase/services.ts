
import { 
  getFirestore, 
  collection, 
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import { firebaseApp } from "./config";

const db = getFirestore(firebaseApp);

interface ApplicationPayload {
    formData: any;
    certificate_type: string;
    applicant_name_bn: string;
}

export async function saveApplication(payload: ApplicationPayload) {
    try {
        const { formData, ...restPayload } = payload;
        const docRef = await addDoc(collection(db, "applications"), {
            ...formData,
            ...restPayload,
            status: "Pending",
            submissionDate: serverTimestamp(),
        });
        console.log("Document written with ID: ", docRef.id);
        return { id: docRef.id };
    } catch (e) {
        console.error("Error adding document: ", e);
        throw new Error("Could not save application.");
    }
}
