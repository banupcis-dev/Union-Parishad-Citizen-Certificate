
import { 
  getFirestore, 
  collection, 
  doc,
  setDoc,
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
        
        // Generate a 6-digit random application ID
        const applicationId = Math.floor(100000 + Math.random() * 900000).toString();

        // Firestore doesn't allow `undefined` values. We need to clean the object.
        const cleanedData: { [key: string]: any } = {};
        for (const key in formData) {
            if (formData[key] !== undefined) {
                cleanedData[key] = formData[key];
            }
        }
        
        const docRef = doc(collection(db, "applications"), applicationId);

        await setDoc(docRef, {
            ...restPayload,
            formData: cleanedData,
            status: "Pending",
            submissionDate: serverTimestamp(),
            id: applicationId, // Also save the ID inside the document
        });

        console.log("Document written with ID: ", applicationId);
        return { id: applicationId };
    } catch (e) {
        console.error("Error adding document: ", e);
        throw new Error("Could not save application.");
    }
}
