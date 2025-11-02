
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApplicationData } from "@/lib/types";
import { Printer } from "lucide-react";
import { useRef } from "react";

interface FeeCollectionFormProps {
  application: ApplicationData;
  onSubmit: () => void;
}

const certificateFees: Record<string, number> = {
    warish: 100,
    family: 100,
    unmarried: 50,
    character: 50,
    nationality: 50,
    inheritance: 100,
    landless: 20,
    remarriage: 50,
    married: 50,
    widow: 20,
    disability: 0,
    medical: 0,
    'single-married': 50,
    'same-name': 50,
    'trade-license': 500,
    default: 50,
};


export default function FeeCollectionForm({ application, onSubmit }: FeeCollectionFormProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const fee = certificateFees[application.certificate_type || 'default'] ?? certificateFees.default;

  const handlePrint = () => {
    const printContent = printRef.current;
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Fee Receipt</title>
              <style>
                body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; padding: 2rem; }
                .receipt-container { border: 1px solid #ccc; padding: 2rem; max-width: 600px; margin: auto; }
                h2 { text-align: center; font-size: 1.5rem; margin-bottom: 2rem; }
                .info-grid { display: grid; grid-template-columns: 150px 1fr; gap: 0.5rem 1rem; margin-bottom: 2rem;}
                .info-grid > dt { font-weight: 600; }
                .signatures { display: flex; justify-content: space-between; margin-top: 5rem; }
                .signature-box { border-top: 1px dotted #333; width: 40%; text-align: center; padding-top: 0.5rem; }
              </style>
            </head>
            <body>
              ${printContent.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      }
    }
  };

  return (
    <div>
        <div ref={printRef} className="printable-content">
             <div className="receipt-container">
                <h2 className="font-headline text-center text-xl mb-4">ফি আদায় রশিদ</h2>
                <div className="info-grid text-sm">
                    <dt>আবেদনকারীর নাম:</dt>
                    <dd>{application.applicant_name}</dd>
                    
                    <dt>আবেদন আইডি:</dt>
                    <dd className="font-mono">{application.id}</dd>
                    
                    <dt>সনদের ধরণ:</dt>
                    <dd>{application.certificate_type}</dd>
                    
                    <dt>ফি-এর পরিমাণ:</dt>
                    <dd>{fee} টাকা</dd>
                </div>
                 <div className="signatures">
                    <div className="signature-box">আদায়কারীর স্বাক্ষর</div>
                    <div className="signature-box">আবেদনকারীর স্বাক্ষর</div>
                </div>
            </div>
        </div>
      
        <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                রশিদ প্রিন্ট করুন
            </Button>
            <Button onClick={onSubmit}>বন্ধ করুন</Button>
        </div>
    </div>
  );
}
