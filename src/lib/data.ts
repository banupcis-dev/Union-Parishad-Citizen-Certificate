import { z } from 'zod';
import { ApplicationSchema } from './schema';

type Application = z.infer<typeof ApplicationSchema>;

// In-memory storage for submitted applications
// In a real application, this would be a database.
const submittedApplications: (Application & { id: string, submissionDate: string })[] = [];


export const previousApplications = [
  {
    name_bn: "মোঃ আরিফুল ইসলাম",
    name_en: "Md. Ariful Islam",
    nid: "19901234567890123",
    dob: "1990-05-15",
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
  },
  {
    name_bn: "তাসনিয়া আহমেদ",
    name_en: "Tasnia Ahmed",
    nid: "19950102030405060",
    dob: "1995-02-20",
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
  },
];

// Function to add a new application
export function addApplication(application: Application): string {
  const newId = Math.random().toString(36).substring(2, 8).toUpperCase();
  const submissionDate = new Date().toISOString();
  const newApplication = { ...application, id: newId, submissionDate };
  submittedApplications.push(newApplication);
  console.log("New application added:", newApplication);
  console.log("All applications:", submittedApplications);
  return newId;
}

// Function to find an application by ID
export function getApplicationById(id: string): (Application & { id: string, submissionDate: string }) | undefined {
  console.log("Searching for ID:", id);
  console.log("Searching in:", submittedApplications);
  const found = submittedApplications.find(app => app.id.toUpperCase() === id.toUpperCase());
  console.log("Found:", found);
  return found;
}

// Function to get all applications for duplicate check
export function getAllApplications(): (Application & { id: string, submissionDate: string })[] {
    // In a real scenario, you'd fetch from a database.
    // Here, we combine predefined previous applications with newly submitted ones.
    const all = [...previousApplications.map(p => ({...p, id: 'prev_' + Math.random(), submissionDate: new Date().toISOString()})), ...submittedApplications];
    return all;
}
