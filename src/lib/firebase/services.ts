
import { 
  getFirestore, 
  collection, 
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp
} from "firebase/firestore";
import { firebaseApp } from "./config";
import type { ApplicationData } from "@/lib/types";

const db = getFirestore(firebaseApp);

interface ApplicationPayload {
    formData: any;
    certificate_type: string;
    applicant_name_bn: string;
}

export async function saveApplication(payload: ApplicationPayload) {
    try {
        const { formData, ...restPayload } = payload;
        
        const applicationId = Math.floor(100000 + Math.random() * 900000).toString();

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
            id: applicationId,
        });

        console.log("Document written with ID: ", applicationId);
        return { id: applicationId };
    } catch (e) {
        console.error("Error adding document: ", e);
        throw new Error("Could not save application.");
    }
}

export async function getApplicationById(id: string): Promise<ApplicationData | null> {
    try {
        const docRef = doc(db, "applications", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                id: docSnap.id,
                ...data,
                formData: data.formData,
                submissionDate: data.submissionDate?.toDate().toLocaleDateString('bn-BD') || 'N/A',
            } as ApplicationData;
        } else {
            console.log("No such document!");
            return null;
        }
    } catch (error) {
        console.error("Error getting document:", error);
        throw new Error("Could not fetch application.");
    }
}

export async function updateApplicationStatus(id: string, status: "Approved" | "Rejected") {
    try {
        const docRef = doc(db, "applications", id);
        await updateDoc(docRef, {
            status: status
        });
        console.log(`Document ${id} status updated to ${status}`);
    } catch (error) {
        console.error("Error updating status: ", error);
        throw new Error("Could not update application status.");
    }
}
