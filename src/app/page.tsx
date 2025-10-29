
"use client";

import { useState } from "react";
import type { z } from "zod";
import { Search, HeartPulse } from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TaxVerificationStep from "@/components/tax-verification-step";
import ApplicationForm from "@/components/application-form";
import SubmissionResult from "@/components/submission-result";
import ApplicationSearch from "@/components/application-search";
import HomePageOptions from "@/components/home-page-options";
import { ApplicationSchema, UnmarriedCertificateSchema, CharacterCertificateSchema, MarriedCertificateSchema, WidowCertificateSchema, DisabilityCertificateSchema, MedicalCertificateSchema, SingleMarriedCertificateSchema, SameNameCertificateSchema, TradeLicenseSchema, FamilyCertificateSchema } from "@/lib/schema";
import { submitApplication, findApplicationById } from "./actions";
import { Button } from "@/components/ui/button";
import type { ApplicationData, FormState, AddressInfo } from "@/lib/types";
import UnmarriedCertificateForm from "@/components/unmarried-certificate-form";
import CharacterCertificateForm from "@/components/character-certificate-form";
import MarriedCertificateForm from "@/components/married-certificate-form";
import WidowCertificateForm from "@/components/widow-certificate-form";
import DisabilityCertificateForm from "@/components/disability-certificate-form";
import MedicalCertificateForm from "@/components/medical-certificate-form";
import SingleMarriedCertificateForm from "@/components/single-married-certificate-form";
import SameNameCertificateForm from "@/components/same-name-certificate-form";
import TradeLicenseForm from "@/components/trade-license-form";
import FamilyCertificateForm from "@/components/family-certificate-form";
import NationalityCertificateForm from "@/components/nationality-certificate-form";


type ApplicationType = "warish" | "unmarried" | "character" | "nationality" | "inheritance" | "landless" | "remarriage" | "married" | "widow" | "disability" | "medical" | "single-married" | "same-name" | "trade-license" | "family";

export default function Home() {
  const [step, setStep] = useState<"options" | "verification" | "form" | "submitting" | "result" | "search">("options");
  const [formState, setFormState] = useState<FormState>(null);
  const [applicationData, setApplicationData] = useState<z.infer<typeof ApplicationSchema> | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<AddressInfo | null>(null);
  const [foundApplication, setFoundApplication] = useState<ApplicationData | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [applicationType, setApplicationType] = useState<ApplicationType | null>(null);

  
  const handleStartApplication = (type: ApplicationType) => {
    setApplicationType(type);
    setStep("verification");
  };

  const handleTaxVerificationSuccess = () => {
    setStep("form");
  };

  const handleWarishFormSubmit = async (data: z.infer<typeof ApplicationSchema>) => {
    setStep("submitting");
    setApplicationData(data);
    const result = await submitApplication(data);
    setFormState(result);
    if(result.success && result.applicationId) {
      const appWithDate = await findApplicationById(result.applicationId);
      if(!appWithDate.notFound && appWithDate.application) {
         setFoundApplication(appWithDate.application as ApplicationData);
      }
    }
    setStep("result");
  };

  const handleUnmarriedFormSubmit = async (data: z.infer<typeof UnmarriedCertificateSchema>) => {
    setStep("submitting");
    // Placeholder for unmarried submission logic
    console.log("Unmarried Form Submitted", data);
    setFormState({
        success: true,
        message: "আপনার অবিবাহিত সনদের আবেদন সফলভাবে জমা হয়েছে!",
        // Mocking an ID for now
        applicationId: `UNMARRIED_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    });
    // In a real scenario, you'd have a different application data structure for unmarried certs.
    // For now, we'll reuse the foundApplication state with a cast, which is not ideal.
    setFoundApplication({
        ...data,
        id: `UNMARRIED_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob, // Using dob for dod as a placeholder
        gender: "N/A",
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };

  const handleCharacterFormSubmit = async (data: z.infer<typeof CharacterCertificateSchema>) => {
    setStep("submitting");
    // Placeholder for character submission logic
    console.log("Character Form Submitted", data);
    setFormState({
        success: true,
        message: "আপনার চারিত্রিক সনদের আবেদন সফলভাবে জমা হয়েছে!",
        applicationId: `CHAR_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    });
    setFoundApplication({
        ...data,
        id: `CHAR_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob, // Using dob for dod as a placeholder
        gender: data.gender,
        applicant_phone: data.applicant_phone,
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };
  
    const handleMarriedFormSubmit = async (data: z.infer<typeof MarriedCertificateSchema>) => {
    setStep("submitting");
    // Placeholder for married submission logic
    console.log("Married Form Submitted", data);
    setFormState({
        success: true,
        message: "আপনার বিবাহিত সনদের আবেদন সফলভাবে জমা হয়েছে!",
        applicationId: `MARR_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    });
    setFoundApplication({
        ...data,
        id: `MARR_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob, // Using dob for dod as a placeholder
        gender: "N/A",
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };
  
   const handleWidowFormSubmit = async (data: z.infer<typeof WidowCertificateSchema>) => {
    setStep("submitting");
    console.log("Widow Form Submitted", data);
    setFormState({
        success: true,
        message: "আপনার বিধবা সনদের আবেদন সফলভাবে জমা হয়েছে!",
        applicationId: `WIDW_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    });
    setFoundApplication({
        ...data,
        id: `WIDW_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob,
        gender: "N/A",
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };

  const handleDisabilityFormSubmit = async (data: z.infer<typeof DisabilityCertificateSchema>) => {
    setStep("submitting");
    console.log("Disability Form Submitted", data);
    const mockId = `DIS_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setFormState({
        success: true,
        message: "আপনার প্রতিবন্ধী সনদের আবেদন সফলভাবে জমা হয়েছে!",
        applicationId: mockId
    });
    setFoundApplication({
        ...data,
        id: mockId,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob, 
        gender: "N/A", 
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };
  
    const handleMedicalFormSubmit = async (data: z.infer<typeof MedicalCertificateSchema>) => {
    setStep("submitting");
    console.log("Medical Form Submitted", data);
    const mockId = `MED_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setFormState({
        success: true,
        message: "আপনার চিকিৎসার জন্য আবেদন সফলভাবে জমা হয়েছে!",
        applicationId: mockId
    });
    setFoundApplication({
        ...data,
        id: mockId,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: data.dob, 
        gender: "N/A", 
        death_registration_no: data.nid,
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };


  const handleGenericFormSubmit = (type: ApplicationType) => async (data: any) => {
    setStep("submitting");
    console.log(`${type} Form Submitted`, data);
    const mockId = `${type.toUpperCase()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setFormState({
        success: true,
        message: `আপনার ${getTitle()} সফলভাবে জমা হয়েছে!`,
        applicationId: mockId
    });
    setFoundApplication({
        ...data,
        id: mockId,
        submissionDate: new Date().toISOString(),
        status: "Pending",
        name_bn: data.name_bn,
        name_en: data.name_en,
        dod: "", // Not applicable for these certs
        gender: data.gender,
        applicant_phone: data.applicant_phone,
        death_registration_no: "", // Not applicable
        heirs: [],
        applicant_relation: "Self",
        applicant_name: data.name_bn,
        applicant_nid: data.nid,
        applicant_dob: data.dob,
        applicant_signature_name: data.signature,
    } as unknown as ApplicationData);
    setStep("result");
  };
  
  const handleReset = () => {
    setStep("options");
    setFormState(null);
    setApplicationData(null);
    setSelectedAddress(null);
    setFoundApplication(null);
    setSearchError(null);
    setApplicationType(null);
  };
  
  const handleNewApplication = () => {
    setStep("form");
    setFormState(null);
    setApplicationData(null);
    // Keep selectedAddress and applicationType
    setFoundApplication(null);
    setSearchError(null);
  };

  const handleSearch = async (id: string) => {
    setSearchError(null);
    setFoundApplication(null);
    const result = await findApplicationById(id);
    if (result.notFound || !result.application) {
      setSearchError("আপনার প্রদত্ত আইডি দিয়ে কোনো আবেদন পাওয়া যায়নি।");
    } else {
      setFoundApplication(result.application as ApplicationData);
    }
  };
  
  const getAddressTitle = () => {
    if (!selectedAddress) return "";
    const { ward, union, upazila, district } = selectedAddress;
    return `${ward}নং ${union}, ${upazila}, ${district}`;
  }
  
  const getTitle = () => {
      switch (applicationType) {
        case 'warish': return "ওয়ারিশ সনদের জন্য আবেদন";
        case 'family': return "পারিবারিক সনদের জন্য আবেদন";
        case 'unmarried': return "অবিবাহিত সনদের জন্য আবেদন";
        case 'character': return "চারিত্রিক সনদের জন্য আবেদন";
        case 'nationality': return "নাগরিকত্ব সনদের জন্য আবেদন";
        case 'inheritance': return "উত্তরাধিকার সনদের জন্য আবেদন";
        case 'landless': return "ভূমিহীন সনদের জন্য আবেদন";
        case 'remarriage': return "পুনঃবিবাহ না হওয়া সনদের জন্য আবেদন";
        case 'married': return "বিবাহিত সনদের জন্য আবেদন";
        case 'widow': return "বিধবা সনদের জন্য আবেদন";
        case 'disability': return "প্রতিবন্ধী সনদের জন্য আবেদন";
        case 'medical': return "বিনামূল্যে চিকিৎসা প্রদানের জন্য আবেদন";
        case 'single-married': return "একমাত্র বিবাহিত স্ত্রী/স্বামী সনদের জন্য আবেদন";
        case 'same-name': return "একই নামের সনদের জন্য আবেদন করুন";
        case 'trade-license': return "ট্রেড লাইসেন্স এর জন্য আবেদন করুন";
        default: return "আবেদনপত্র";
      }
  }
  
  const getSubTitle = () => {
      switch (applicationType) {
        case 'warish': return "Application for Successor Certificate";
        case 'family': return "Application for Family Certificate";
        case 'unmarried': return "Application for Unmarried Certificate";
        case 'character': return "Application for Character Certificate";
        case 'nationality': return "Application for Nationality Certificate";
        case 'inheritance': return "Application for Inheritance Certificate";
        case 'landless': return "Application for Landless Certificate";
        case 'remarriage': return "Application for No Remarriage Certificate";
        case 'married': return "Application for Married Certificate";
        case 'widow': return "Application for Widow Certificate";
        case 'disability': return "Application for Disability Certificate";
        case 'medical': return "Application for Free Medical Treatment";
        case 'single-married': return "Application for Only Married Spouse Certificate";
        case 'same-name': return "Application for Same Name Certificate";
        case 'trade-license': return "Application for Trade License";
        default: return "Application Form";
      }
  }
  
  const renderStep = () => {
    switch(step) {
      case "options":
        return <HomePageOptions onStartApplication={handleStartApplication} />;
      case "verification":
        return <TaxVerificationStep onSuccess={handleTaxVerificationSuccess} />;
      case "form":
        switch (applicationType) {
            case 'warish':
                return <ApplicationForm onSubmit={handleWarishFormSubmit} onAddressChange={setSelectedAddress} />;
             case 'family':
                return <FamilyCertificateForm onSubmit={handleGenericFormSubmit('family')} />;
            case 'unmarried':
                return <UnmarriedCertificateForm onSubmit={handleUnmarriedFormSubmit} />;
            case 'character':
                return <CharacterCertificateForm onSubmit={handleCharacterFormSubmit} />;
            case 'nationality':
                 return <NationalityCertificateForm onSubmit={handleGenericFormSubmit('nationality')} />;
            case 'inheritance':
                return <ApplicationForm onSubmit={handleGenericFormSubmit('inheritance')} onAddressChange={setSelectedAddress} />;
            case 'landless':
                 return <CharacterCertificateForm onSubmit={handleGenericFormSubmit('landless')} />;
            case 'remarriage':
                 return <UnmarriedCertificateForm onSubmit={handleGenericFormSubmit('remarriage')} />;
            case 'married':
                 return <MarriedCertificateForm onSubmit={handleMarriedFormSubmit} />;
            case 'single-married':
                 return <SingleMarriedCertificateForm onSubmit={handleGenericFormSubmit('single-married')} />;
            case 'widow':
                 return <WidowCertificateForm onSubmit={handleWidowFormSubmit} />;
            case 'disability':
                 return <DisabilityCertificateForm onSubmit={handleDisabilityFormSubmit} />;
             case 'medical':
                 return <MedicalCertificateForm onSubmit={handleMedicalFormSubmit} />;
            case 'same-name':
                return <SameNameCertificateForm onSubmit={handleGenericFormSubmit('same-name')} />;
            case 'trade-license':
                return <TradeLicenseForm onSubmit={handleGenericFormSubmit('trade-license')} />;
            default:
                return null;
        }
      case "submitting":
        return (
          <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
              <h2 className="font-headline text-xl font-semibold">আপনার আবেদন জমা দেওয়া হচ্ছে...</h2>
              <p className="text-muted-foreground">অনুগ্রহপূর্বক অপেক্ষা করুন। আমরা আপনার তথ্য যাচাই করছি।</p>
          </div>
        );
      case "result":
        return formState && <SubmissionResult result={formState} onReset={handleNewApplication} applicationData={foundApplication}/>;
      case "search":
        return (
          <ApplicationSearch 
            onSearch={handleSearch} 
            foundApplication={foundApplication} 
            searchError={searchError} 
            onReset={handleReset}
          />
        );
      default:
        return <HomePageOptions onStartApplication={handleStartApplication} />;
    }
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 p-4 sm:p-6 md:p-8 main-container">
      <div className="w-full max-w-5xl">
        <Card className="w-full shadow-2xl print-container">
          <CardHeader>
             {step !== "options" && (
              <>
                <CardTitle className="text-center font-headline text-2xl md:text-3xl">
                  {getTitle()}
                </CardTitle>
                <p className="text-center text-muted-foreground">
                  {getSubTitle()}
                </p>
                {selectedAddress && (
                    <p className="text-center font-semibold pt-2">{getAddressTitle()}</p>
                )}
              </>
            )}
          </CardHeader>
          <CardContent>
            {renderStep()}
             {step !== "options" && step !== "search" && (
               <div className="text-center mt-6">
                    <Button asChild variant="outline" onClick={handleReset}>
                        <Link href="#">মূল পাতায় ফিরুন</Link>
                    </Button>
                </div>
            )}
            
            {step === "options" && (
               <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Button variant="outline" onClick={() => setStep("search")}>
                        <Search className="mr-2 h-4 w-4" />
                        আবেদন খুঁজুন
                    </Button>
                     <Button variant="outline" asChild>
                       <Link href="/admin/dashboard">অ্যাডমিন প্যানেল</Link>
                    </Button>
                     <Button variant="outline" asChild>
                       <Link href="/applications">সকল আবেদন</Link>
                    </Button>
                </div>
            )}
            
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
