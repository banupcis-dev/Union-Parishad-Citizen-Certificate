
export default function BorderStylesPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold text-primary">
          বর্ডারের নমুনা
        </h1>
        <p className="mt-2 text-muted-foreground">
          আপনার পছন্দের নকশাটি নির্বাচন করুন এবং আমাকে তার নম্বরটি বলুন।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Style 1 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ১</h2>
          <div className="w-full max-w-md h-64 border-style-1">
            <div className="w-full h-full border-style-1-inner flex items-center justify-center">
              <span className="text-muted-foreground">ডাবল বর্ডার</span>
            </div>
          </div>
        </div>

        {/* Style 2 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ২</h2>
          <div className="w-full max-w-md h-64 border-style-2 flex items-center justify-center">
            <span className="text-muted-foreground">স্তরযুক্ত বর্ডার</span>
          </div>
        </div>

        {/* Style 3 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৩</h2>
           <div className="w-full max-w-md h-64 border-style-3 flex items-center justify-center">
             <span className="text-muted-foreground">আলংকারিক বর্ডার</span>
           </div>
        </div>

        {/* Style 4 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৪</h2>
          <div className="w-full max-w-md h-64 border-style-4">
             <div className="border-style-4-inner w-full h-full flex items-center justify-center">
                <span className="text-muted-foreground">গ্রেডিয়েন্ট গ্লো বর্ডার</span>
             </div>
           </div>
        </div>

        {/* Style 5 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৫</h2>
          <div className="w-full max-w-md h-64 border-style-5 flex items-center justify-center">
            <span className="text-muted-foreground">আলংকারিক ইমেজ বর্ডার</span>
          </div>
        </div>
        
        {/* Style 6 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৬</h2>
          <div className="w-full max-w-md h-64 border-style-6 flex items-center justify-center">
             <div className="border-style-6-inner w-full h-full flex items-center justify-center">
                <span className="text-muted-foreground">ঐতিহ্যবাহী সনদ বর্ডার</span>
             </div>
           </div>
        </div>
        
        {/* Style 7 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৭</h2>
          <div className="w-full max-w-md h-64 border-style-7 flex items-center justify-center">
            <span className="text-muted-foreground">ডটেড বর্ডার</span>
          </div>
        </div>

        {/* Style 8 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৮</h2>
          <div className="w-full max-w-md h-64 border-style-8 flex items-center justify-center">
            <span className="text-muted-foreground">গ্রুভ বর্ডার</span>
          </div>
        </div>
        
        {/* Style 9 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ৯</h2>
          <div className="w-full max-w-md h-64 border-style-9 flex items-center justify-center">
            <span className="text-muted-foreground">কালো আলংকারিক বর্ডার</span>
          </div>
        </div>

        {/* Style 10 */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-4">নকশা ১০</h2>
          <div className="w-full max-w-md h-64 border-style-10 flex items-center justify-center">
            <span className="text-muted-foreground">ঐতিহ্যবাহী লাল-সোনালী বর্ডার</span>
          </div>
        </div>

      </div>
    </main>
  );
}
