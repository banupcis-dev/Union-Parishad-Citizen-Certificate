
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Eye, Printer, FileText } from "lucide-react"
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import type { ApplicationData } from "@/lib/types"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import PaymentDetailsDialog from "@/components/payment-details-dialog";
import { useToast } from "@/hooks/use-toast";


const getStatusVariant = (status: string) => {
    switch (status) {
      case "Approved":
        return "default";
      case "Pending":
        return "secondary";
      case "Rejected":
        return "destructive";
      default:
        return "outline";
    }
};

const getBanglaStatus = (status: string) => {
    switch (status) {
      case "Approved":
        return "অনুমোদিত";
      case "Pending":
        return "অমীমাংসিত";
      case "Rejected":
        return "বাতিল";
      default:
        return status;
    }
};

const ActionCell = ({ row }: { row: any }) => {
    const router = useRouter();
    const { toast } = useToast();
    const application = row.original;
    const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

    const handlePrintCertificate = () => {
        const dataToStore = {
            ...application.formData,
            application_id: application.id,
        };
        sessionStorage.setItem('citizenInfoData', JSON.stringify(dataToStore));
        router.push('/citizen-info/preview');
    };

    const handleFeePayment = () => {
        toast({
            title: "ফি প্রদান সফল হয়েছে",
        });
    }

    return (
        <>
            <TooltipProvider>
                <div className="flex items-center justify-center gap-2">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link href={`/dashboard/citizen-applications/${application.id}`}>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <Eye className="h-5 w-5 text-yellow-500" />
                                </Button>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>বিস্তারিত প্রদর্শণ</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0" onClick={handlePrintCertificate}>
                                <Printer className="h-5 w-5 text-blue-500" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>সনদপত্র প্রিন্ট করুন</p>
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0" onClick={() => setIsPaymentDialogOpen(true)}>
                                <FileText className="h-5 w-5 text-green-500" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>রশিদ প্রিন্ট করুন</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>
            <PaymentDetailsDialog
                applicationData={application}
                onFeePaid={handleFeePayment}
                isOpen={isPaymentDialogOpen}
                setIsOpen={setIsPaymentDialogOpen}
            />
        </>
    )
}

export const columns: ColumnDef<ApplicationData>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "আবেদন আইডি",
  },
  {
    accessorKey: "submissionDate",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          জমাদানের তারিখ
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
    {
    accessorKey: "applicant_name_bn",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          আবেদনকারীর নাম
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
   {
    accessorKey: "formData.father_name_bn",
    header: "পিতার নাম",
  },
   {
    accessorKey: "formData.mother_name_bn",
    header: "মাতার নাম",
  },
  {
    accessorKey: "status",
    header: "অবস্থা",
    cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return <Badge variant={getStatusVariant(status)}>{getBanglaStatus(status)}</Badge>
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    id: "actions",
    header: () => <div className="text-center">কার্যক্রম</div>,
    cell: ActionCell
  },
]
