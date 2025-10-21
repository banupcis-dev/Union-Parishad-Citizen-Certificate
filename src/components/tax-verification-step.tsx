"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

interface TaxVerificationStepProps {
  onSuccess: () => void;
}

export default function TaxVerificationStep({
  onSuccess,
}: TaxVerificationStepProps) {
  const [isResident, setIsResident] = useState(false);
  const [taxSerial, setTaxSerial] = useState("");
  const [taxReceipt, setTaxReceipt] = useState<File | null>(null);
  const { toast } = useToast();

  const handleProceed = () => {
    if (isResident) {
      if (taxSerial.trim() && taxReceipt) {
        onSuccess();
      } else {
        toast({
          variant: "destructive",
          title: "তথ্য প্রয়োজন",
          description:
            "টেক্স ক্রমিক নং এবং টেক্স এর রশিদ উভয়ই আপলোড করতে হবে।",
        });
      }
    } else {
      toast({
        variant: "destructive",
        title: "আবেদন সম্ভব নয়",
        description: "প্রথমে ইউনিয়ন পরিষদের টেক্স পরিশোধ করুন অতপর আবেদন করুন।",
      });
    }
  };

  return (
    <div className="flex justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="space-y-2 text-center">
            <h2 className="text-xl font-bold font-headline">আবাসিক যাচাইকরণ</h2>
            <p className="text-muted-foreground">আবেদন করার আগে অনুগ্রহ করে আপনার আবাসিক অবস্থা যাচাই করুন।</p>
        </div>
        <div className="flex items-center space-x-2 rounded-md border p-4 shadow-sm">
          <Checkbox
            id="is-resident"
            checked={isResident}
            onCheckedChange={(checked) => setIsResident(Boolean(checked))}
          />
          <Label htmlFor="is-resident" className="text-base">
            আপনি কী ঘারমোড়া ইউনিয়ন পরিষদের স্থায়ী বাসিন্দা?
          </Label>
        </div>

        {isResident && (
          <div className="space-y-4 rounded-md border bg-card p-4 shadow-sm transition-all animate-in fade-in-50">
            <div className="space-y-2">
              <Label htmlFor="tax-serial">টেক্স ক্রমিক নং</Label>
              <Input
                id="tax-serial"
                placeholder="আপনার টেক্স ক্রমিক নং লিখুন"
                value={taxSerial}
                onChange={(e) => setTaxSerial(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tax-receipt">টেক্স এর রশিদ আপলোড করুন</Label>
              <Input
                id="tax-receipt"
                type="file"
                onChange={(e) =>
                  setTaxReceipt(e.target.files ? e.target.files[0] : null)
                }
                accept="image/*,application/pdf"
              />
               <p className="text-xs text-muted-foreground">
                Accepted formats: PDF, JPG, PNG.
              </p>
            </div>
          </div>
        )}

        {!isResident && (
             <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>দৃষ্টি আকর্ষণ</AlertTitle>
                <AlertDescription>
                স্থায়ী বাসিন্দা না হলে, প্রথমে ইউনিয়ন পরিষদের টেক্স পরিশোধ করে বাসিন্দা হিসেবে নিবন্ধিত হতে হবে।
                </AlertDescription>
            </Alert>
        )}

        <div className="flex justify-end">
          <Button onClick={handleProceed}>
            এগিয়ে যান <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
