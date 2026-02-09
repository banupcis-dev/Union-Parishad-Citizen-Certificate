
'use client';

import {
  getFirestore,
  collection,
  doc,
  getDoc,
  updateDoc,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { firebaseApp } from './config';
import type { ApplicationData, TransactionData } from '@/lib/types';
import { errorEmitter } from '@/lib/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/lib/firebase/errors';

const db = getFirestore(firebaseApp);

interface ApplicationPayload {
  formData: any;
  certificate_type: string;
  applicant_name_bn: string;
}

export async function saveApplication(payload: ApplicationPayload): Promise<{ id: string }> {
  const appCollectionRef = collection(db, "applications");
  
  try {
    const { formData, ...restPayload } = payload;
    const cleanedData: { [key: string]: any } = {};
    for (const key in formData) {
      if (formData[key] !== undefined) {
        cleanedData[key] = formData[key];
      }
    }

    const applicationData = {
      ...restPayload,
      formData: cleanedData,
      status: 'Pending' as const,
      submissionDate: serverTimestamp(),
    };

    const docRef = await addDoc(appCollectionRef, applicationData);
    return { id: docRef.id };

  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: appCollectionRef.path,
      operation: 'create',
      requestResourceData: payload,
    });
    errorEmitter.emit('permission-error', permissionError);
    
    throw serverError;
  }
}

export async function getApplicationById(
  id: string
): Promise<ApplicationData | null> {
  const docRef = doc(db, 'applications', id);
  try {
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      const formDataWithId = {
        ...data.formData,
        application_id: docSnap.id,
      };
      return {
        id: docSnap.id,
        ...data,
        formData: formDataWithId,
        submissionDate:
          data.submissionDate?.toDate().toLocaleDateString('bn-BD') || 'N/A',
      } as ApplicationData;
    } else {
      console.log('No such document!');
      return null;
    }
  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'get',
    } satisfies SecurityRuleContext);

    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}

export async function updateApplicationStatus(
  id: string,
  status: 'Approved' | 'Rejected'
) {
  const docRef = doc(db, 'applications', id);
  const updatePayload = { status };
  try {
    await updateDoc(docRef, updatePayload);
    errorEmitter.emit('application-updated');
  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'update',
      requestResourceData: updatePayload,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}

export async function saveTransaction(payload: TransactionData) {
  const transactionCollectionRef = collection(db, 'transactions');
  try {
    await addDoc(transactionCollectionRef, payload)
  } catch (serverError) {
      const permissionError = new FirestorePermissionError({
        path: transactionCollectionRef.path,
        operation: 'create',
        requestResourceData: payload,
      });
      errorEmitter.emit('permission-error', permissionError);
      throw serverError;
  }
}

// Collection Read Operations
export async function getApprovedApplications(): Promise<ApplicationData[]> {
  const collRef = collection(db, "applications");
  const q = query(
    collRef,
    where("certificate_type", "==", "নাগরিক সনদ"),
    where("status", "==", "Approved"),
    orderBy("submissionDate", "desc")
  );

  try {
    const querySnapshot = await getDocs(q);
    const apps = querySnapshot.docs.map(doc => {
      const data = doc.data();
      const formDataWithId = {
        ...data.formData,
        application_id: doc.id,
      };
      return {
        id: doc.id,
        ...data,
        formData: formDataWithId,
        submissionDate: (data.submissionDate as Timestamp)?.toDate() || new Date(),
      } as unknown as ApplicationData;
    });

    return apps.map(app => ({
      ...app,
      submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
    }));
  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: collRef.path,
      operation: 'list',
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}

export async function getCitizenApplications(): Promise<ApplicationData[]> {
  const collRef = collection(db, "applications");
  const q = query(
    collRef,
    where("certificate_type", "==", "নাগরিক সনদ")
  );
  try {
    const querySnapshot = await getDocs(q);
    const apps = querySnapshot.docs.map(doc => {
      const data = doc.data();
      const formDataWithId = {
        ...data.formData,
        application_id: doc.id,
      };
      return {
        id: doc.id,
        ...data,
        formData: formDataWithId,
        submissionDate: (data.submissionDate as Timestamp)?.toDate() || new Date(),
      } as unknown as ApplicationData;
    });

    apps.sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

    const formattedApps = apps.map(app => ({
        ...app,
        submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
    }));

    return formattedApps;
  } catch (serverError: any) {
     const permissionError = new FirestorePermissionError({
      path: collRef.path,
      operation: 'list',
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}

export async function getHeirApplications(): Promise<ApplicationData[]> {
  const collRef = collection(db, "applications");
  const q = query(
    collRef,
    where("certificate_type", "==", "ওয়ারিশ সনদ")
  );
  try {
    const querySnapshot = await getDocs(q);
    const apps = querySnapshot.docs.map(doc => {
      const data = doc.data();
      const formDataWithId = {
        ...data.formData,
        application_id: doc.id,
      };
      return {
        id: doc.id,
        ...data,
        formData: formDataWithId,
        submissionDate: (data.submissionDate as Timestamp)?.toDate() || new Date(),
      } as unknown as ApplicationData;
    });

    apps.sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

    const formattedApps = apps.map(app => ({
        ...app,
        submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
    }));

    return formattedApps;
  } catch (serverError: any) {
     const permissionError = new FirestorePermissionError({
      path: collRef.path,
      operation: 'list',
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}


export async function getRecentApplications(): Promise<ApplicationData[]> {
    const collRef = collection(db, "applications");
    const q = query(collRef, orderBy("submissionDate", "desc"), limit(10));
    try {
        const querySnapshot = await getDocs(q);
        const apps = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            applicant_name_bn: data.applicant_name_bn,
            certificate_type: data.certificate_type,
            submissionDate: data.submissionDate?.toDate().toLocaleDateString('bn-BD') || 'N/A',
            status: data.status,
            formData: data.formData,
          } as ApplicationData;
        });
        return apps;
    } catch (serverError: any) {
        const permissionError = new FirestorePermissionError({
            path: collRef.path,
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        throw serverError;
    }
}

export async function getTransactions(): Promise<(TransactionData & { id: string })[]> {
  const collRef = collection(db, "transactions");
  const q = query(
    collRef,
    orderBy("transactionDate", "desc")
  );
   try {
      const querySnapshot = await getDocs(q);
      const transactions = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          transactionDate: data.transactionDate?.toDate() || new Date(),
        } as unknown as (TransactionData & { id: string });
      });
      return transactions;
   } catch(serverError: any) {
        const permissionError = new FirestorePermissionError({
            path: collRef.path,
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        throw serverError;
   }
}

export async function isFeePaidForApplication(applicationId: string): Promise<boolean> {
  const collRef = collection(db, "transactions");
  const q = query(collRef, where("applicationId", "==", applicationId));
  try {
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: collRef.path,
      operation: 'list',
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}
