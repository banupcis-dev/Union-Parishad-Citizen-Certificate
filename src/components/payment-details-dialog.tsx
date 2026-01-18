
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { ApplicationData } from "@/lib/types";
import { ReactNode, useState } from "react";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

interface PaymentDetailsDialogProps {
  applicationData: ApplicationData | null;
  onFeePaid: () => void;
  children?: ReactNode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const InfoRow = ({ label, value }: { label: string; value?: string }) => (
    <div className="flex justify-between py-2 text-sm">
        <span className="font-medium text-gray-600">{label}</span>
        <span className="text-gray-800">{value || 'N/A'}</span>
    </div>
);

export default function PaymentDetailsDialog({
  applicationData,
  onFeePaid,
  children,
  isOpen,
  setIsOpen,
}: PaymentDetailsDialogProps) {
  const [amount, setAmount] = useState("25");
  const [paymentMethod, setPaymentMethod] = useState("cash");

  if (!applicationData) return null;

  const { formData } = applicationData;

  const handlePayment = () => {
    onFeePaid();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">Payment Details</DialogTitle>
          <DialogDescription className="text-center">
            আবেদনকারীর তথ্য যাচাই করে ফি আদায় করুন।
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <InfoRow label="Name:" value={formData?.name_bn} />
            <InfoRow label="Date of Birth:" value={formData?.dob ? new Date(formData.dob).toLocaleDateString('bn-BD') : 'N/A'} />
            <InfoRow label="Father Name:" value={formData?.father_name_bn} />
            <InfoRow label="Mother Name:" value={formData?.mother_name_bn} />
            <Separator />

            <div className="flex justify-between items-center py-2">
                <Label htmlFor="amount" className="text-lg font-bold text-primary">Amount to be paid:</Label>
                <div className="flex items-center gap-2">
                    <Input id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-24 text-right font-bold text-lg" />
                    <span className="font-bold text-lg">BDT</span>
                </div>
            </div>

            <Separator />
            
            <div>
              <Label className="font-medium">পেমেন্টের মাধ্যম</Label>
              <RadioGroup defaultValue="cash" className="mt-2" onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash">নগদ</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="online" id="online" />
                  <Label htmlFor="online">অনলাইন</Label>
                </div>
              </RadioGroup>
            </div>
            
            <Separator />

            <div className="flex items-center space-x-2 mt-4">
                <Checkbox id="discount" />
                <Label htmlFor="discount">Discount given</Label>
            </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              বাতিল
            </Button>
          </DialogClose>
          <Button type="button" onClick={handlePayment}>
            ফি আদায় ও রশিদ প্রিন্ট করুন
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
