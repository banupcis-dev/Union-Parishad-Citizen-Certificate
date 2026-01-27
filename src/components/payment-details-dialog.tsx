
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
import type { ApplicationData, TransactionData, AddressInfo } from "@/lib/types";
import { ReactNode, useState, useEffect } from "react";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { saveTransaction } from "@/lib/firebase/services";
import { serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";


interface PaymentDetailsDialogProps {
  applicationData: ApplicationData | null;
  onFeePaid: () => void;
  children?: ReactNode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const InfoRow = ({ label, value }: { label: string; value?: string | null }) => (
    <div className="flex justify-between text-sm py-1">
        <span className="font-medium text-gray-600">{label}</span>
        <span className="text-right text-gray-800">{value || 'N/A'}</span>
    </div>
);

const ReceiptCopy = ({ title, applicationData, amount }: { title: string; applicationData: ApplicationData; amount: string }) => {
    if (!applicationData || !applicationData.formData) {
        return null;
    }
    const { formData, id } = applicationData;
    return (
        <div className="rounded-lg border border-dashed p-4 space-y-2">
            <h3 className="mb-2 text-center font-bold text-primary">{title}</h3>
            <div className="text-xs">
                <p>আবেদন আইডি: {id}</p>
                <p>তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
            </div>
            <Separator/>
            <InfoRow label="নাম:" value={formData.name_bn} />
            <InfoRow label="জন্ম নিবন্ধন নম্বর:" value={formData.nid} />
            <InfoRow label="পিতার নাম:" value={formData.father_name_bn} />
            <InfoRow label="মাতার নাম:" value={formData.mother_name_bn} />
            <Separator/>
            <InfoRow label="জমাকৃত অর্থ:" value={`${amount} টাকা`} />
            <div className="pt-8">
              <p className="border-t-2 border-dashed border-primary/50 pt-2 text-center text-xs">
                    আদায়কারীর স্বাক্ষর
              </p>
            </div>
        </div>
    );
};


export default function PaymentDetailsDialog({
  applicationData,
  onFeePaid,
  children,
  isOpen,
  setIsOpen,
}: PaymentDetailsDialogProps) {
  const { toast } = useToast();
  const [amount, setAmount] = useState("25");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [discount, setDiscount] = useState(false);
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  useEffect(() => {
    const storedUnionInfo = localStorage.getItem('selectedUnion');
    if (storedUnionInfo) {
      setUnionInfo(JSON.parse(storedUnionInfo));
    }
  }, []);

  const handlePaymentAndPrint = async () => {
    if (!applicationData) return;
    
    const transactionData: TransactionData = {
      applicationId: applicationData.id,
      amount: Number(amount),
      paymentMethod: paymentMethod as 'cash' | 'online',
      discountGiven: discount,
      transactionDate: serverTimestamp(),
      unionInfo: unionInfo
    };

    try {
        await saveTransaction(transactionData);
        onFeePaid();
        toast({
            title: "ফি সফলভাবে জমা হয়েছে",
            description: "লেনদেনটি সফলভাবে ডেটাবেজে সংরক্ষণ করা হয়েছে।",
        });
        setTimeout(() => {
            window.print();
        }, 100);
        setIsOpen(false);
    } catch (error) {
        toast({
            variant: "destructive",
            title: "ফি প্রদান ব্যর্থ হয়েছে",
            description: "লেনদেনটি সংরক্ষণ করা সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
        });
    }
  };
  
  if (!applicationData || !applicationData.formData) {
    return null;
  }
   const { formData, id } = applicationData;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">রশিদ</DialogTitle>
          <DialogDescription className="text-center no-print">
            আবেদনকারীর তথ্য যাচাই করে ফি আদায় করুন এবং রশিদ প্রিন্ট করুন।
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[70vh] overflow-y-auto p-1">
            <div id="printable-area">
                <div className="grid grid-cols-2 gap-4 py-4">
                    <ReceiptCopy title="অফিস কপি" applicationData={applicationData} amount={amount} />
                    <ReceiptCopy title="গ্রাহক কপি" applicationData={applicationData} amount={amount} />
                </div>
            </div>

            <div className="grid gap-4 py-4 no-print">
                <Separator />
                <div className="flex justify-between items-center">
                    <Label htmlFor="amount" className="text-lg font-bold text-primary">টাকার পরিমাণ:</Label>
                    <div className="flex items-center gap-2">
                        <Input id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-24 text-right font-bold text-lg" />
                        <span className="font-bold text-lg">টাকা</span>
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
                    <Checkbox id="discount" checked={discount} onCheckedChange={(checked) => setDiscount(checked as boolean)} />
                    <Label htmlFor="discount">ডিসকাউন্ট দেওয়া হয়েছে</Label>
                </div>
            </div>
        </div>
        <DialogFooter className="no-print">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              বাতিল
            </Button>
          </DialogClose>
          <Button type="button" onClick={handlePaymentAndPrint}>
            ফি জমা ও প্রিন্ট করুন
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
