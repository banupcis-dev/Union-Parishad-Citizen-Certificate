
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Eye, Printer, FileText } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import type { TransactionData } from "@/lib/types"

const getPaymentMethodBangla = (method: string) => {
    switch (method) {
        case "cash":
            return "নগদ";
        case "online":
            return "অনলাইন";
        default:
            return method;
    }
};

export const columns: ColumnDef<TransactionData & { id: string }>[] = [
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
    accessorKey: "transactionDate",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          লেনদেনের তারিখ
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
     cell: ({ row }) => {
      const date = row.getValue("transactionDate") as string;
      return <span>{new Date(date).toLocaleDateString('bn-BD')}</span>;
    }
  },
  {
    accessorKey: "applicationId",
    header: "আবেদন আইডি",
  },
  {
    accessorKey: "amount",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          পরিমাণ (টাকা)
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
        const amount = parseFloat(row.getValue("amount"))
        const formatted = new Intl.NumberFormat("bn-BD", {
            style: "currency",
            currency: "BDT",
        }).format(amount)

        return <div className="text-right font-medium">{formatted}</div>
    }
  },
   {
    accessorKey: "paymentMethod",
    header: "মাধ্যম",
    cell: ({ row }) => {
        const method = row.getValue("paymentMethod") as string;
        return <Badge variant="outline">{getPaymentMethodBangla(method)}</Badge>
    }
  },
  {
    accessorKey: "discountGiven",
    header: "ডিসকাউন্ট",
    cell: ({ row }) => {
        const discountGiven = row.getValue("discountGiven") as boolean;
        return discountGiven ? "হ্যাঁ" : "না";
    }
  },
  {
    accessorKey: "unionInfo.union_bn",
    header: "ইউনিয়ন",
  },
]
