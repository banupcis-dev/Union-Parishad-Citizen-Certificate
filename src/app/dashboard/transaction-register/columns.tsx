
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import type { EnrichedTransaction } from "./page"

export const columns: ColumnDef<EnrichedTransaction>[] = [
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
    id: "serial_no",
    header: "ক্রমিক নং",
    cell: ({ row }) => row.index + 1,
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
    accessorKey: "applicant_name_bn",
    header: "ফি প্রদানকারীর নাম",
  },
  {
    accessorKey: "father_name_bn",
    header: "পিতার নাম",
  },
  {
    accessorKey: "mother_name_bn",
    header: "মাতার নাম",
  },
  {
    accessorKey: "amount",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          টাকার পরিমাণ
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
]
