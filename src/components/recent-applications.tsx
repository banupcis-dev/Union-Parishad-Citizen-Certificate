
"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const applications = [
  {
    name: "মোঃ রহমত আলী",
    email: "rahmat.ali@email.com",
    type: "নাগরিকত্ব সনদ",
    status: "অনুমোদিত",
    date: "২০২৩-১০-১৮",
  },
  {
    name: "ফাতেমা বেগম",
    email: "fatema.begum@email.com",
    type: "ওয়ারিশ সনদ",
    status: "অমীমাংসিত",
    date: "২০২৩-১০-২২",
  },
  {
    name: "আব্দুল করিম",
    email: "abdul.karim@email.com",
    type: "ট্রেড লাইসেন্স",
    status: "বাতিল",
    date: "২০২৩-১০-২৫",
  },
  {
    name: "সুমন আহমেদ",
    email: "sumon.ahmed@email.com",
    type: "নাগরিকত্ব সনদ",
    status: "অনুমোদিত",
    date: "২০২৩-১১-০১",
  },
  {
    name: "নাসরিন সুলতানা",
    email: "nasrin.sultana@email.com",
    type: "পারিবারিক সনদ",
    status: "অমীমাংসিত",
    date: "২০২৩-১১-০৫",
  },
];

export default function RecentApplications() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>আবেদনকারী</TableHead>
          <TableHead className="hidden sm:table-cell">আবেদনের ধরণ</TableHead>
          <TableHead className="hidden sm:table-cell">স্ট্যাটাস</TableHead>
          <TableHead className="text-right">তারিখ</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {applications.map((app, index) => (
          <TableRow key={index}>
            <TableCell>
              <div className="font-medium">{app.name}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {app.email}
              </div>
            </TableCell>
            <TableCell className="hidden sm:table-cell">{app.type}</TableCell>
            <TableCell className="hidden sm:table-cell">
              <Badge
                className="text-xs"
                variant={
                  app.status === "অনুমোদিত"
                    ? "default"
                    : app.status === "বাতিল"
                    ? "destructive"
                    : "secondary"
                }
              >
                {app.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{app.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
