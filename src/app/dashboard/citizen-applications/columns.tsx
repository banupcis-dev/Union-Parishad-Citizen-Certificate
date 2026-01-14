
"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal, Eye, CheckCircle, XCircle, FileText, Receipt } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import type { ApplicationData } from "@/lib/types"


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
        return <Badge variant={getStatusVariant(status)}>{status}</Badge>
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    id: "actions",
    header: "কার্যক্রম",
    cell: ({ row }) => {
      const application = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>কার্যক্রম</DropdownMenuLabel>
            <DropdownMenuItem asChild>
                <Link href={`/dashboard/citizen-applications/${application.id}`}>
                    <Eye className="mr-2 h-4 w-4" />
                    বিস্তারিত প্রদর্শণ
                </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
                <CheckCircle className="mr-2 h-4 w-4" />
                আবেদন পত্র অনুমোদন
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
                 <XCircle className="mr-2 h-4 w-4" />
                আবেদন পত্র বাতিল
            </DropdownMenuItem>
             <DropdownMenuSeparator />
             <DropdownMenuItem>
                <FileText className="mr-2 h-4 w-4" />
                আবেদন পত্রের জন্য ফি প্রদান
            </DropdownMenuItem>
            <DropdownMenuItem>
                <Receipt className="mr-2 h-4 w-4" />
                ফি প্রদানের রশিদ
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
