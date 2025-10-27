import { z } from 'zod';
import { ApplicationSchema } from './schema';
import { ApplicationData, Status } from './types';

// In-memory storage for submitted applications
// In a real application, this would be a database.
const submittedApplications: ApplicationData[] = [];


export const previousApplications: Omit<ApplicationData, 'id' | 'submissionDate' | 'status'>[] = [
  {
    name_bn: "মোঃ আরিফুল ইসলাম",
    name_en: "Md. Ariful Islam",
    photo: "https://picsum.photos/seed/1/200/200",
    death_registration_no: "19901234567890123",
    dod: "2023-05-15",
    gender: "পুরুষ",
    birth_address: {
      country: "Bangladesh",
      division: "চট্টগ্রাম",
      district: "কুমিল্লা",
      upazila: "মুরাদনগর",
      union: "ঘারমোড়া",
      ward: "01",
      post_office: "ঘারমোড়া",
      post_office_en: "Gharmora",
      village: "ঘারমোড়া",
      village_en: "Gharmora",
      house_name: "ইসলাম ভিলা",
      house_name_en: "Islam Villa",
      holding_no: "123",
      holding_no_en: "123",
    },
    is_permanent_same_as_birth: true,
    permanent_address: {
        country: "Bangladesh",
        division: "চট্টগ্রাম",
        district: "কুমিল্লা",
        upazila: "মুরাদনগর",
        union: "ঘারমোড়া",
        ward: "01",
        post_office: "ঘারমোড়া",
        post_office_en: "Gharmora",
        village: "ঘারমোড়া",
        village_en: "Gharmora",
        house_name: "ইসলাম ভিলা",
        house_name_en: "Islam Villa",
        holding_no: "123",
        holding_no_en: "123",
    },
    is_current_same_as_permanent: true,
    current_address: {
        country: "Bangladesh",
        division: "চট্টগ্রাম",
        district: "কুমিল্লা",
        upazila: "মুরাদনগর",
        union: "ঘারমোড়া",
        ward: "01",
        post_office: "ঘারমোড়া",
        post_office_en: "Gharmora",
        village: "ঘারমোড়া",
        village_en: "Gharmora",
        house_name: "ইসলাম ভিলা",
        house_name_en: "Islam Villa",
        holding_no: "123",
        holding_no_en: "123",
    },
    father_name_bn: "মোঃ নুরুল ইসলাম",
    father_name_en: "Md. Nurul Islam",
    father_nationality: "বাংলাদেশী",
    mother_name_bn: "আরিফা বেগম",
    mother_name_en: "Arifa Begum",
    mother_nationality: "বাংলাদেশী",
    applicant_relation: "পুত্র",
    applicant_name: "মোঃ আসাদুল ইসলাম",
    applicant_nid: "19951234567890123",
    applicant_dob: "1995-01-01",
    applicant_signature_name: "মোঃ আসাদুল ইসলাম",
    declaration: true,
    heirs: [
        { serial_no: "১", name: "আরিফা বেগম", nid: "19701234567890123", age: "৫০", relation: "স্ত্রী", comment: "" },
        { serial_no: "২", name: "মোঃ আসাদুল ইসলাম", nid: "19951234567890123", age: "২৫", relation: "পুত্র", comment: "" }
    ]
  },
  {
    name_bn: "তাসনিয়া আহমেদ",
    name_en: "Tasnia Ahmed",
    photo: "https://picsum.photos/seed/2/200/200",
    death_registration_no: "19950102030405060",
    dod: "2024-01-20",
    gender: "নারী",
     birth_address: {
      country: "Bangladesh",
      division: "চট্টগ্রাম",
      district: "কুমিল্লা",
      upazila: "মুরাদনগর",
      union: "ঘারমোড়া",
      ward: "02",
      post_office: "রামচন্দ্রপুর",
      post_office_en: "Ramchandrapur",
      village: "উত্তরপাড়া",
      village_en: "Uttarpara",
      house_name: "আহমেদ বাড়ি",
      house_name_en: "Ahmed Bari",
      holding_no: "45-B",
      holding_no_en: "45-B",
    },
    is_permanent_same_as_birth: true,
     permanent_address: {
      country: "Bangladesh",
      division: "চট্টগ্রাম",
      district: "কুমিল্লা",
      upazila: "মুরাদনগর",
      union: "ঘারমোড়া",
      ward: "02",
      post_office: "রামচন্দ্রপুর",
      post_office_en: "Ramchandrapur",
      village: "উত্তরপাড়া",
      village_en: "Uttarpara",
      house_name: "আহমেদ বাড়ি",
      house_name_en: "Ahmed Bari",
      holding_no: "45-B",
      holding_no_en: "45-B",
    },
    is_current_same_as_permanent: true,
     current_address: {
      country: "Bangladesh",
      division: "চট্টগ্রাম",
      district: "কুমিল্লা",
      upazila: "মুরাদনগর",
      union: "ঘারমোড়া",
      ward: "02",
      post_office: "রামচন্দ্রপুর",
      post_office_en: "Ramchandrapur",
      village: "উত্তরপাড়া",
      village_en: "Uttarpara",
      house_name: "আহমেদ বাড়ি",
      house_name_en: "Ahmed Bari",
      holding_no: "45-B",
      holding_no_en: "45-B",
    },
    father_name_bn: "জহির আহমেদ",
    father_name_en: "Zahir Ahmed",
    father_nationality: "বাংলাদেশী",
    mother_name_bn: "ফাতেমা আহমেদ",
    mother_name_en: "Fatema Ahmed",
    mother_nationality: "বাংলাদেশী",
    applicant_relation: "স্বামী",
    applicant_name: "জহির আহমেদ",
    applicant_nid: "19651234567890123",
    applicant_dob: "1965-01-01",
    applicant_signature_name: "জহির আহমেদ",
    declaration: true,
    heirs: [
        { serial_no: "১", name: "জহির আহমেদ", nid: "19651234567890123", age: "৬০", relation: "স্বামী", comment: "" },
    ]
  },
];

// Seed the in-memory array with previous applications
if (submittedApplications.length === 0) {
    previousApplications.forEach((app, index) => {
        const submissionDate = new Date();
        submissionDate.setDate(submissionDate.getDate() - (previousApplications.length - index));
        submittedApplications.push({
            ...app,
            id: `PREV${100 + index}`,
            submissionDate: submissionDate.toISOString(),
            status: "Approved"
        });
    });
}


// Function to add a new application
export function addApplication(application: z.infer<typeof ApplicationSchema>): string {
  const newId = Math.random().toString(36).substring(2, 8).toUpperCase();
  const submissionDate = new Date().toISOString();
  const newApplication: ApplicationData = { 
    ...application, 
    id: newId, 
    submissionDate,
    status: "Pending"
  };
  submittedApplications.push(newApplication);
  return newId;
}

// Function to find an application by ID
export function getApplicationById(id: string): ApplicationData | undefined {
  const found = submittedApplications.find(app => app.id.toUpperCase() === id.toUpperCase());
  return found;
}

// Function to get all applications for duplicate check
export function getAllApplications(): ApplicationData[] {
    return submittedApplications;
}

export function getSubmittedApplications(): ApplicationData[] {
    return submittedApplications.sort((a,b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());
}

export function updateStatus(id: string, status: Status): void {
    const appIndex = submittedApplications.findIndex(app => app.id.toUpperCase() === id.toUpperCase());
    if (appIndex !== -1) {
        submittedApplications[appIndex].status = status;
    } else {
        throw new Error("Application not found");
    }
}
