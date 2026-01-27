
import { z } from 'zod';

export const AddressSchema = z.object({
  country: z.string().min(1, 'দেশ আবশ্যক'),
  division: z.string().min(1, 'বিভাগ আবশ্যক'),
  district: z.string().min(1, 'জেলা আবশ্যক'),
  upazila: z.string().min(1, 'উপজেলা আবশ্যক'),
  union: z.string().min(1, 'ইউনিয়ন আবশ্যক'),
  ward: z.string().min(1, 'ওয়ার্ড নম্বর আবশ্যক'),
  post_office: z.string().min(1, 'পোষ্ট অফিস (বাংলায়) আবশ্যক'),
  post_office_en: z.string().min(1, 'Post Office (in English) is required').regex(/^[a-zA-Z0-9\s.,'-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
  village: z.string().min(1, 'গ্রাম (বাংলায়) আবশ্যক'),
  village_en: z.string().min(1, 'Village (in English) is required').regex(/^[a-zA-Z0-9\s.,'-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
  house_name: z.string().min(1, 'বাড়ীর নাম (বাংলায়) আবশ্যক'),
  house_name_en: z.string().min(1, 'House Name (in English) is required').regex(/^[a-zA-Z0-9\s.,'-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
  holding_no: z.string().min(1, 'হোল্ডিং নম্বর (বাংলায়) আবশ্যক'),
  holding_no_en: z.string().min(1, 'Holding No. (in English) is required').regex(/^[a-zA-Z0-9\s/.,'-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
});

export const CitizenInfoSchema = z.object({
  application_id: z.string().optional(),
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  border_style: z.string().optional(),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  profession: z.string().min(1, 'পেশা আবশ্যক'),
  education: z.string().min(1, 'শিক্ষাগত যোগ্যতা আবশ্যক'),
  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  nationality_bn: z.string().min(1, 'জাতীয়তা (বাংলায়) আবশ্যক'),
  nationality_en: z.string().min(1, 'Nationality (in English) is required').regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  birth_address: AddressSchema,
  
  father_nid: z.string().optional(),
  father_dob: z.string().optional(),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality: z.string().optional(),
  
  mother_nid: z.string().optional(),
  mother_dob: z.string().optional(),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality: z.string().optional(),

  spouse_nid: z.string().optional(),
  spouse_dob: z.string().optional(),
  spouse_name_bn: z.string().optional(),
  spouse_name_en: z.string().optional(),
  spouse_nationality: z.string().optional(),

  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,

  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
  applicant_signature_name: z.string().min(1, "আবেদনকারীর নাম ও স্বাক্ষর আবশ্যক"),
  date: z.string().optional(),
  verifier_name: z.string().optional(),
});


export const SameNameCertificateSchema = CitizenInfoSchema.extend({
  nickname: z.string().min(1, 'প্রকাশে নাম / ওরফে নাম আবশ্যক'),
  nickname_en: z.string().min(1, 'Nickname (in English) is required').regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
});


export const HeirSchema = z.object({
  serial_no: z.string().min(1, "ক্রমিক নং আবশ্যক"),
  name: z.string().min(1, "ওয়ারিশের নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "ওয়ারিশের নাম (ইংরেজিতে) আবশ্যক"),
  nid: z.string().length(17, 'জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  relation: z.string().min(1, "সম্পর্ক (বাংলায়) আবশ্যক"),
  relation_en: z.string().min(1, "সম্পর্ক (ইংরেজিতে) আবশ্যক"),
  status: z.enum(['জীবিত', 'মৃত'], { required_error: "অবস্থা নির্বাচন করুন" }),
  comment: z.string().optional(),
});

export const FamilyMemberSchema = z.object({
  serial_no: z.string().min(1, "ক্রমিক নং আবশ্যক"),
  name: z.string().min(1, "সদস্যের নাম আবশ্যক"),
  nid: z.string().length(17, 'জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  age: z.string().min(1, "বয়স আবশ্যক"),
  relation: z.string().min(1, "সম্পর্ক আবশ্যক"),
  comment: z.string().optional(),
});

export const UnmarriedCertificateSchema = z.object({
  application_id: z.string().optional(),
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  applicant_phone: z.string().min(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').max(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  education: z.string().min(1, "শিক্ষাগত যোগ্যতা আবশ্যক"),
  religion: z.string().min(1, "ধর্ম আবশ্যক"),
  profession: z.string().min(1, "পেশা আবশ্যক"),
  
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality: z.string().min(1, 'পিতার জাতীয়তা আবশ্যক'),
  
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality: z.string().min(1, 'মাতার জাতীয়তা আবশ্যক'),

  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
  
  birth_address: AddressSchema,
  
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,

  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
  date: z.string().min(1, "তারিখ আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
});

export const HeirCertificateSchema = z.object({
  application_id: z.string().optional(),
  applicant_photo: z.string().min(1, 'আবেদনকারীর ছবি আবশ্যক'),
  applicant_name_bn: z.string().min(1, "আবেদনকারীর নাম (বাংলায়) আবশ্যক"),
  applicant_name_en: z.string().min(1, "Applicant's Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  applicant_nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  applicant_dob: z.string().min(1, 'আবেদনকারীর জন্ম তারিখ আবশ্যক'),
  applicant_relation_with_deceased: z.string().min(1, 'মৃত ব্যক্তির সাথে আবেদনকারীর সম্পর্ক আবশ্যক'),
  
  deceased_name_bn: z.string().min(1, "মৃত ব্যক্তির নাম (বাংলায়) আবশ্যক"),
  deceased_name_en: z.string().min(1, "Deceased's Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  deceased_death_cert_no: z.string().length(17, "মৃত্যু নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  deceased_dod: z.string().min(1, 'মৃত ব্যক্তির মৃত্যুর তারিখ আবশ্যক'),
  
  deceased_father_nid: z.string().optional(),
  deceased_father_dob: z.string().optional(),
  deceased_father_name_bn: z.string().min(1, "মৃত ব্যক্তির পিতার নাম (বাংলায়) আবশ্যক"),
  deceased_father_name_en: z.string().min(1, "Deceased's Father's Name (in English) is required"),
  
  deceased_mother_nid: z.string().optional(),
  deceased_mother_dob: z.string().optional(),
  deceased_mother_name_bn: z.string().min(1, "মৃত ব্যক্তির মাতার নাম (বাংলায়) আবশ্যক"),
  deceased_mother_name_en: z.string().min(1, "Deceased's Mother's Name (in English) is required"),
  
  is_deceased_married: z.boolean().default(false),
  deceased_spouse_nid: z.string().optional(),
  deceased_spouse_dob: z.string().optional(),
  deceased_spouse_name_bn: z.string().optional(),
  deceased_spouse_name_en: z.string().optional(),

  deceased_permanent_address: AddressSchema,
  
  heirs: z.array(HeirSchema).min(1, "অন্তত একজন ওয়ারিশের তথ্য দিন"),

  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
  applicant_signature_name: z.string().min(1, "আবেদনকারীর নাম ও স্বাক্ষর আবশ্যক"),
});


export const CharacterCertificateSchema = z.object({
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  applicant_phone: z.string().min(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').max(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  education: z.string().min(1, "শিক্ষাগত যোগ্যতা আবশ্যক"),
  religion: z.string().min(1, "ধর্ম আবশ্যক"),
  profession: z.string().min(1, "পেশা আবশ্যক"),
  
  father_nid: z.string().optional(),
  father_dob: z.string().optional(),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality: z.string().min(1, 'পিতার জাতীয়তা আবশ্যক'),
  
  mother_nid: z.string().optional(),
  mother_dob: z.string().optional(),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality: z.string().min(1, 'মাতার জাতীয়তা আবশ্যক'),

  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
  
  birth_address: AddressSchema,
  
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,

  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
  date: z.string().min(1, "তারিখ আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
});

export const AnnualIncomeCertificateSchema = z.object({
  application_id: z.string().optional(),
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  nationality_bn: z.string().default('বাংলাদেশী'),
  nationality_en: z.string().default('Bangladeshi'),
  
  income_amount: z.string().min(1, "আয়ের পরিমাণ আবশ্যক"),
  income_type: z.enum(["মাসিক", "বার্ষিক"], { required_error: "আয়ের ধরণ নির্বাচন করুন" }),
  income_source: z.string().min(1, "আয়ের উৎস আবশ্যক"),

  father_nid: z.string().optional(),
  father_dob: z.string().optional(),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality_bn: z.string().optional(),
  father_nationality_en: z.string().optional(),
  
  mother_nid: z.string().optional(),
  mother_dob: z.string().optional(),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality_bn: z.string().optional(),
  mother_nationality_en: z.string().optional(),

  is_married: z.boolean().default(false),
  spouse_nid: z.string().optional(),
  spouse_dob: z.string().optional(),
  spouse_name_bn: z.string().optional(),
  spouse_name_en: z.string().optional(),
  spouse_nationality: z.string().optional(),
  
  birth_address: AddressSchema,
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,
  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
  applicant_signature_name: z.string().min(1, "আবেদনকারীর নাম ও স্বাক্ষর আবশ্যক"),
  date: z.string().optional(),
  verifier_name: z.string().optional(),
});


export const MarriedCertificateSchema = z.object({
  application_id: z.string().optional(),
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  nationality_bn: z.string().default('বাংলাদেশী'),
  nationality_en: z.string().default('Bangladeshi'),
  
  father_nid: z.string().optional(),
  father_dob: z.string().optional(),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality_bn: z.string().optional(),
  father_nationality_en: z.string().optional(),
  
  mother_nid: z.string().optional(),
  mother_dob: z.string().optional(),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality_bn: z.string().optional(),
  mother_nationality_en: z.string().optional(),

  is_married: z.boolean().default(true),
  spouse_nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  spouse_dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  spouse_name_bn: z.string().min(1, "স্বামী/স্ত্রীর নাম (বাংলায়) আবশ্যক"),
  spouse_name_en: z.string().min(1, "Spouse's Name (in English) is required"),
  spouse_nationality: z.string().optional(),
  
  birth_address: AddressSchema,
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,
  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
  applicant_signature_name: z.string().min(1, "আবেদনকারীর নাম ও স্বাক্ষর আবশ্যক"),
  date: z.string().optional(),
  verifier_name: z.string().optional(),
});


export const WidowCertificateSchema = z.object({
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality: z.string().min(1, 'পিতার জাতীয়তা আবশ্যক'),
  
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality: z.string().min(1, 'মাতার জাতীয়তা আবশ্যক'),

  spouse_name_bn: z.string().min(1, "মৃত স্বামীর নাম (বাংলায়) আবশ্যক"),
  spouse_name_en: z.string().min(1, "Deceased Husband's Name (in English) is required"),
  husband_death_date: z.string().min(1, "স্বামীর মৃত্যুর তারিখ আবশ্যক"),
  husband_death_certificate: z.string().min(1, "স্বামীর মৃত্যুর সনদ আবশ্যক"),

  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
  
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  profession: z.string().optional(),
  education: z.string().optional(),
  
  birth_address: AddressSchema,
  
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,
  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
  date: z.string().min(1, "তারিখ আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
});


export const MedicalCertificateSchema = z.object({
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),

  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  
  nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
  profession: z.string().optional(),
  education: z.string().optional(),
  
  illness_details: z.string().min(1, 'অসুখের বিবরণ আবশ্যক'),
  prescription_doc: z.string().min(1, 'ডাক্তারের ব্যবস্থাপত্র আবশ্যক'),
  estimated_cost: z.string().min(1, 'আনুমানিক খরচ আবশ্যক'),

  birth_address: AddressSchema,
  permanent_address: AddressSchema,
  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,

  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
  date: z.string().min(1, "তারিখ আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
});

export const SingleMarriedCertificateSchema = z.object({
    application_id: z.string().optional(),
    photo: z.string().min(1, 'ছবি আবশ্যক'),
    name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
    name_en: z.string().min(1, "Name (in English) is required"),
    
    father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
    father_name_en: z.string().min(1, "Father's Name (in English) is required"),
    father_nationality: z.string().min(1, 'পিতার জাতীয়তা আবশ্যক'),
    
    mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
    mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
    mother_nationality: z.string().min(1, 'মাতার জাতীয়তা আবশ্যক'),
  
    spouse_name_bn: z.string().min(1, "স্বামীর/স্ত্রীর নাম (বাংলায়) আবশ্যক"),
    spouse_name_en: z.string().min(1, "Spouse's Name (in English) is required"),
  
    nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
    dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
    nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
    gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
    resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
    applicant_phone: z.string().min(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').max(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
    education: z.string().optional(),
    religion: z.string().optional(),
    profession: z.string().optional(),
    
    birth_address: AddressSchema,
    
    is_permanent_same_as_birth: z.boolean().default(false),
    permanent_address: AddressSchema,
  
    is_current_same_as_permanent: z.boolean().default(false),
    current_address: AddressSchema,
  
    signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
    date: z.string().min(1, "তারিখ আবশ্যক"),
    declaration: z.literal(true, {
      errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
    }),
  });
  
export const FamilyCertificateSchema = z.object({
  photo: z.string().min(1, 'ছবি আবশ্যক'),
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  resident_type: z.string().min(1, 'বাসিন্দা নির্বাচন করুন'),
  applicant_phone: z.string().min(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').max(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  education: z.string().min(1, "শিক্ষাগত যোগ্যতা আবশ্যক"),
  religion: z.string().min(1, "ধর্ম আবশ্যক"),
  profession: z.string().min(1, "পেশা আবশ্যক"),
  
  father_nid: z.string().optional(),
  father_dob: z.string().optional(),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  father_nationality: z.string().min(1, 'পিতার জাতীয়তা আবশ্যক'),
  
  mother_nid: z.string().optional(),
  mother_dob: z.string().optional(),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  mother_nationality: z.string().min(1, 'মাতার জাতীয়তা আবশ্যক'),

  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  nationality: z.string().min(1, 'জাতীয়তা আবশ্যক'),
  
  birth_address: AddressSchema,
  
  is_permanent_same_as_birth: z.boolean().default(false),
  permanent_address: AddressSchema,

  is_current_same_as_permanent: z.boolean().default(false),
  current_address: AddressSchema,
  
  family_members: z.array(FamilyMemberSchema).min(1, "অন্তত একজন সদস্যের তথ্য দিন"),

  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
  date: z.string().min(1, "তারিখ আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
});

export const TradeLicenseSchema = z.object({
  application_id: z.string().optional(),
  date: z.string().optional(),
  business_name: z.string().min(1, "ব্যবসার নাম আবশ্যক"),
  business_name_en: z.string().min(1, "Business Name (in English) is required").regex(/^[a-zA-Z0-9\s.,'-()]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
  business_type: z.string().min(1, "ব্যবসার ধরণ আবশ্যক"),
  business_type_en: z.string().min(1, "Business Type (in English) is required").regex(/^[a-zA-Z0-9\s.,'-()]+$/, 'শুধুমাত্র ইংরেজি অক্ষর, সংখ্যা এবং চিহ্ন অনুমোদিত'),
  capital_amount: z.string().min(1, "মূলধনের পরিমাণ আবশ্যক").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  current_address: AddressSchema,
  photo: z.string().min(1, 'প্রোপ্রাইটরের ছবি আবশ্যক'),
  name_bn: z.string().min(1, "প্রোপ্রাইটরের নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Proprietor's Name (in English) is required").regex(/^[a-zA-Z\s.-]+$/, 'শুধুমাত্র ইংরেজি অক্ষর অনুমোদিত'),
  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে").regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
  gender: z.string().min(1, 'লিঙ্গ নির্বাচন করুন'),
  applicant_phone: z.string().min(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').max(11, 'মোবাইল নম্বর অবশ্যই ১১ সংখ্যার হতে হবে').regex(/^\d+$/, 'শুধুমাত্র সংখ্যা অনুমোদিত'),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  is_permanent_same_as_current: z.boolean().default(false),
  permanent_address: AddressSchema,
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই প্রত্যয়নে সম্মতি দিতে হবে।" }),
  }),
  signature: z.string().min(1, "আবেদনকারীর স্বাক্ষর আবশ্যক"),
});


export const ApplicationSchema = CitizenInfoSchema.extend({});

export const DisabilityCertificateSchema = CharacterCertificateSchema.extend({
    disability_type: z.string().min(1, "প্রতিবন্ধকতার ধরন আবশ্যক"),
    disability_degree: z.string().min(1, "প্রতিবন্ধকতার মাত্রা আবশ্যক"),
});
