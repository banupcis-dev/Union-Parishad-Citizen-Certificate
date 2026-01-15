
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import type { ApplicationData } from "@/lib/types";
import { ReactNode } from "react";

interface PaymentDetailsDialogProps {
  applicationData: ApplicationData | null;
  onFeePaid: () => void;
  children: ReactNode;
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

  if (!applicationData) return null;

  const { formData } = applicationData;

  const handlePayment = () => {
    onFeePaid();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">Payment Details</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <InfoRow label="Name:" value={formData.name_bn} />
            <InfoRow label="Date of Birth:" value={new Date(formData.dob).toLocaleDateString('bn-BD')} />
            <InfoRow label="Father Name:" value={formData.father_name_bn} />
            <InfoRow label="Mother Name:" value={formData.mother_name_bn} />
            <Separator />
            <div className="flex justify-between items-center py-2 text-lg font-bold text-primary">
                <span>Amount to be paid:</span>
                <span>25 BDT</span>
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
            ফি আদায়
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
