
"use client";

import { useState, useEffect, Suspense } from "react";
import type { z } from "zod";
import { Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from 'next/navigation'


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


type ApplicationType = "unmarried" | "character" | "nationality" | "inheritance" | "landless" | "remarriage" | "married" | "widow" | "disability" | "medical" | "single-married" | "same-name" | "trade-license" | "family";

function HomePageContent() {
  const [step, setStep] = useState<"options" | "verification" | "form" | "submitting" | "result" | "search">("options");
  const [formState, setFormState] = useState<FormState>(null);
  const [applicationData, setApplicationData] = useState<z.infer<typeof ApplicationSchema> | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<AddressInfo | null>(null);
  const [foundApplication, setFoundApplication] = useState<ApplicationData | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [applicationType, setApplicationType] = useState<ApplicationType | null>(null);
  
  const searchParams = useSearchParams()
  const formQuery = searchParams.get('form') as ApplicationType | null;

  useEffect(() => {
    if (formQuery) {
        handleStartApplication(formQuery);
    }
  }, [formQuery]);

  
  const handleStartApplication = (type: ApplicationType) => {
    setApplicationType(type);
    setStep("verification");
  };

  const handleTaxVerificationSuccess = () => {
    setStep("form");
  };

  const handleFormSubmit = (type: ApplicationType) => async (data: any) => {
    setStep("submitting");
    // This is a workaround to fit different schemas into the main one.
    // In a real app, you'd have different submission logic or a more unified schema.
    const submissionData: z.infer<typeof ApplicationSchema> = {
      photo: data.photo || '',
      name_bn: data.name_bn,
      name_en: data.name_en,
      death_registration_no: data.nid, // Using NID as a placeholder
      dod: data.dob, // Using DOB as a placeholder for non-warish
      gender: data.gender || 'N/A',
      resident_type: data.resident_type || 'N/A',
      birth_address: data.birth_address,
      is_permanent_same_as_birth: data.is_permanent_same_as_birth,
      permanent_address: data.permanent_address,
      is_current_same_as_permanent: data.is_current_same_as_permanent,
      current_address: data.current_address,
      father_name_bn: data.father_name_bn,
      father_name_en: data.father_name_en,
      father_nationality: data.father_nationality || 'বাংলাদেশী',
      mother_name_bn: data.mother_name_bn,
      mother_name_en: data.mother_name_en,
      mother_nationality: data.mother_nationality || 'বাংলাদেশী',
      applicant_relation: data.applicant_relation || 'Self',
      applicant_name: data.name_bn,
      applicant_nid: data.nid,
      applicant_dob: data.dob,
      applicant_phone: data.applicant_phone || 'N/A',
      applicant_signature_name: data.signature,
      declaration: data.declaration,
      heirs: data.heirs || data.family_members || [],
    };

    setApplicationData(submissionData);
    const result = await submitApplication(submissionData, type);
    
    if (result.success === false && result.errors) {
      setStep("form"); // Go back to form if validation fails
      setFormState(result); // This will allow the form to show errors
      return;
    }


    if (result.success && result.applicationId) {
      const appWithDate = await findApplicationById(result.applicationId);
      if (!appWithDate.notFound && appWithDate.application) {
        setFoundApplication(appWithDate.application as ApplicationData);
      }
    }
    setFormState(result);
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
     // Clear the query parameter from the URL
    window.history.pushState({}, '', '/');
  };
  
  const handleNewApplication = () => {
    setStep("options");
    handleReset();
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
            case 'inheritance':
                return <ApplicationForm onSubmit={handleFormSubmit('inheritance')} onAddressChange={setSelectedAddress} />;
             case 'family':
                return <FamilyCertificateForm onSubmit={handleFormSubmit('family')} />;
            case 'unmarried':
                return <NationalityCertificateForm onSubmit={handleFormSubmit('unmarried')} />;
            case 'character':
                return <CharacterCertificateForm onSubmit={handleFormSubmit('character')} />;
            case 'nationality':
                 return <NationalityCertificateForm onSubmit={handleFormSubmit('nationality')} />;
            case 'landless':
                 return <CharacterCertificateForm onSubmit={handleFormSubmit('landless')} />;
            case 'remarriage':
                 return <UnmarriedCertificateForm onSubmit={handleFormSubmit('remarriage')} />;
            case 'married':
                 return <MarriedCertificateForm onSubmit={handleFormSubmit('married')} />;
            case 'single-married':
                 return <SingleMarriedCertificateForm onSubmit={handleFormSubmit('single-married')} />;
            case 'widow':
                 return <WidowCertificateForm onSubmit={handleFormSubmit('widow')} />;
            case 'disability':
                 return <DisabilityCertificateForm onSubmit={handleFormSubmit('disability')} />;
             case 'medical':
                 return <MedicalCertificateForm onSubmit={handleFormSubmit('medical')} />;
            case 'same-name':
                return <SameNameCertificateForm onSubmit={handleFormSubmit('same-name')} />;
            case 'trade-license':
                return <TradeLicenseForm onSubmit={handleFormSubmit('trade-license')} />;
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
        return formState && <SubmissionResult result={formState} onReset={handleNewApplication} applicationData={foundApplication} applicationType={applicationType} />;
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
               <div className="text-center mt-6 no-print">
                    <Button variant="outline" onClick={handleReset}>
                        মূল পাতায় ফিরুন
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
    
export default function Home() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HomePageContent />
        </Suspense>
    )
}
