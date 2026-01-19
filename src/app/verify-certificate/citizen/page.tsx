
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

const verificationSchema = z.object({
  certificateNumber: z.string().min(1, 'সনদ নম্বর আবশ্যক'),
  dob: z.string().min(1, 'জন্ম তারিখ আবশ্যক'),
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

export default function VerifyCitizenCertificatePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [verificationResult, setVerificationResult] = useState<string | null>(null);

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
    console.log('Verifying certificate:', data);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Placeholder logic
    if (data.certificateNumber === '12345' && data.dob === '2000-01-01') {
      setVerificationResult('সফল! সনদটি বৈধ।');
    } else {
      setVerificationResult('ব্যর্থ! প্রদত্ত তথ্যের সাথে সনদ মেলেনি।');
    }

    setIsLoading(false);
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
                      <FormLabel>সনদ নম্বর</FormLabel>
                      <FormControl>
                        <Input placeholder="সনদের সম্পূর্ণ নম্বরটি লিখুন" {...field} />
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
              <div className={`w-full text-center p-4 rounded-md ${verificationResult.startsWith('সফল') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {verificationResult}
              </div>
            </CardFooter>
          )}
        </Card>
      </div>
    </main>
  );
}
