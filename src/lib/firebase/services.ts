'use client';

import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  addDoc,
  serverTimestamp,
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

export async function saveApplication(payload: ApplicationPayload) {
  const { formData, ...restPayload } = payload;
  const applicationId = Math.floor(100000 + Math.random() * 900000).toString();
  
  const cleanedData: { [key: string]: any } = {};
  for (const key in formData) {
    if (formData[key] !== undefined) {
      cleanedData[key] = formData[key];
    }
  }

  const applicationData = {
    ...restPayload,
    formData: cleanedData,
    status: 'Pending',
    submissionDate: serverTimestamp(),
    id: applicationId,
  };

  const docRef = doc(collection(db, 'applications'), applicationId);

  try {
    await setDoc(docRef, applicationData);
    return { id: applicationId };
  } catch (serverError: any) {
     const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'create',
      requestResourceData: applicationData,
    } satisfies SecurityRuleContext);

    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}

export async function getApplicationById(
  id: string
): Promise<ApplicationData | null> {
  try {
    const docRef = doc(db, 'applications', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        formData: data.formData,
        submissionDate:
          data.submissionDate?.toDate().toLocaleDateString('bn-BD') || 'N/A',
      } as ApplicationData;
    } else {
      console.log('No such document!');
      return null;
    }
  } catch (error) {
    console.error('Error getting document:', error);
    throw new Error('Could not fetch application.');
  }
}

export async function updateApplicationStatus(
  id: string,
  status: 'Approved' | 'Rejected'
) {
  const docRef = doc(db, 'applications', id);
  const updatePayload = { status: status };

  try {
    await updateDoc(docRef, updatePayload);
  } catch(serverError: any) {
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
    await addDoc(transactionCollectionRef, payload);
  } catch (serverError: any) {
    const permissionError = new FirestorePermissionError({
      path: transactionCollectionRef.path,
      operation: 'create',
      requestResourceData: payload,
    });
    errorEmitter.emit('permission-error', permissionError);
    throw serverError;
  }
}
