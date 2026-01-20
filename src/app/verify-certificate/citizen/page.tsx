
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';
import { getApplicationById } from '@/lib/firebase/services';
import type { ApplicationData } from '@/lib/types';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const verificationSchema = z.object({
  certificateNumber: z.string().min(1, 'সিসিএন আবশ্যক'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

type VerificationResult = {
    status: 'success' | 'error';
    message: string;
    application?: ApplicationData;
};

export default function VerifyCitizenCertificatePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

  const form = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      certificateNumber: '',
      dob: '',
    },
  });

  const onSubmit = async (data: VerificationFormValues) => {
    setIsLoading(true);
    setVerificationResult(null);

    try {
        if (data.certificateNumber.length !== 17) {
             setVerificationResult({status: 'error', message: 'ব্যর্থ! সিসিএন নম্বরটি ১৭ ডিজিটের হতে হবে।' });
             setIsLoading(false);
             return;
        }

        const inputDob = new Date(data.dob);
        const inputYear = inputDob.getFullYear();

        if (isNaN(inputYear)) {
            setVerificationResult({status: 'error', message: 'অনুগ্রহ করে সঠিক জন্ম তারিখ দিন।'});
            setIsLoading(false);
            return;
        }

        const certYear = parseInt(data.certificateNumber.substring(0, 4), 10);

        if (inputYear !== certYear) {
            setVerificationResult({status: 'error', message: 'ব্যর্থ! জন্ম সাল এবং সিসিএন নম্বরের বছর মিলছে না।'});
            setIsLoading(false);
            return;
        }

        const fixedPart = "41954502";
        const expectedStart = `${inputYear}${fixedPart}`;

        if (!data.certificateNumber.startsWith(expectedStart)) {
             setVerificationResult({status: 'error', message: 'ব্যর্থ! সিসিএন নম্বর ফরম্যাট সঠিক নয়।'});
             setIsLoading(false);
             return;
        }

        const applicationId = data.certificateNumber.substring(expectedStart.length);

        if (!applicationId) {
             setVerificationResult({status: 'error', message: 'ব্যর্থ! সিসিএন নম্বর থেকে আবেদন আইডি পাওয়া যায়নি।'});
             setIsLoading(false);
             return;
        }

        const application = await getApplicationById(applicationId);

        if (!application || !application.formData) {
            setVerificationResult({status: 'error', message: 'ব্যর্থ! আবেদনপত্রটি খুঁজে পাওয়া যায়নি।'});
            setIsLoading(false);
            return;
        }

        if (application.formData.dob === data.dob) {
            setVerificationResult({
                status: 'success', 
                message: `সফল! সনদটি বৈধ।`,
                application: application
            });
        } else {
            setVerificationResult({status: 'error', message: 'ব্যর্থ! প্রদত্ত জন্ম তারিখ সনদের সাথে মেলেনি।'});
        }

    } catch (error) {
        console.error("Verification error:", error);
        setVerificationResult({status: 'error', message: 'ব্যর্থ! যাচাই করার সময় একটি সমস্যা হয়েছে।'});
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl font-bold text-primary">
              নাগরিক সনদ যাচাই
            </CardTitle>
            <CardDescription>
              আপনার নাগরিক সনদের সত্যতা যাচাই করতে অনুগ্রহ করে নিচের তথ্যগুলো পূরণ করুন।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="certificateNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>সিসিএন</FormLabel>
                      <FormControl>
                        <Input placeholder="সিসিএন এর সম্পূর্ণ নম্বরটি লিখুন" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>জন্ম তারিখ</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      যাচাই করা হচ্ছে...
                    </>
                  ) : (
                    'যাচাই করুন'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
          {verificationResult && (
            <CardFooter>
              {verificationResult.status === 'success' && verificationResult.application ? (
                <Alert variant="default" className="bg-green-100 border-green-200">
                    <AlertTitle className="text-green-800 font-bold">{verificationResult.message}</AlertTitle>
                    <AlertDescription className="text-green-700">
                        <p><strong>আবেদনকারী:</strong> {verificationResult.application.formData.name_bn}</p>
                        <p><strong>পিতার নাম:</strong> {verificationResult.application.formData.father_name_bn}</p>
                        <p><strong>গ্রাম:</strong> {verificationResult.application.formData.permanent_address.village}</p>
                         <p>
                          <Link href={`/dashboard/citizen-applications/${verificationResult.application.id}`} className="text-blue-600 hover:underline mt-2 inline-block">
                            বিস্তারিত দেখুন
                          </Link>
                        </p>
                    </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="destructive">
                  <AlertTitle>{verificationResult.message}</AlertTitle>
                </Alert>
              )}
            </CardFooter>
          )}
        </Card>
      </div>
    </main>
  );
}
