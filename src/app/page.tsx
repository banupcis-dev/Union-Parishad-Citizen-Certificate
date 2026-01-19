
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Languages, LogIn, Menu } from 'lucide-react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal
} from "@/components/ui/dropdown-menu"
import { BanupcisLogo } from "@/components/banupcis-logo";

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <Link href={href} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
    {children}
  </Link>
);

const ImportantLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <Link href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
        {children}
    </Link>
)

export default function Home() {
    const govtLogo = PlaceHolderImages.find(p => p.id === 'govt-logo');
    
  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2 border-b">
             <div className="flex items-center gap-2">
                <BanupcisLogo className="h-20 w-20" />
                <div className="text-sm text-gray-500">
                    গণপ্রজাতন্ত্রী বাংলাদেশ স্থানীয় সরকার
                </div>
            </div>
            <div className="flex items-center gap-4">
               <Button asChild variant="outline" size="sm">
                    <Link href="/banupcis">
                    <LogIn className="mr-2 h-4 w-4" />
                    লগইন
                    </Link>
              </Button>
               <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Languages className="mr-2 h-4 w-4" />
                      ভাষা
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>বাংলা</DropdownMenuItem>
                    <DropdownMenuItem>English</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </div>
          <div className="flex justify-between items-center py-4">
             <nav className="hidden md:flex items-center gap-6">
                <NavLink href="/">হোম</NavLink>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors focus:outline-none">
                    নাগরিক সেবা
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild><Link href="/citizen-info">নাগরিক সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/character-certificate">চারিত্রিক সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/family-certificate">পারিবারিক সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/married-certificate">বিবাহিত সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/single-married-certificate">একমাত্র বিবাহিত সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/unmarried-certificate">অবিবাহিত সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/heir-certificate">ওয়ারিশ সনদ</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/trade-license">ট্রেড লাইসেন্স</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/same-name-certificate">একই নামের প্রত্যয়ন পত্র</Link></DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors focus:outline-none">
                        সনদ যাচাই
                        <ChevronDown className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem asChild><Link href="/verify-certificate/citizen">নাগরিক সনদ</Link></DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors focus:outline-none">
                    সরকারী অফিসসমূহ
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>প্রাথমিক বিদ্যালয়</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem asChild><Link href="#">মনিপুর-১ সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">মনিপুর-২ সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">নারায়নপুর সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">ফতেরকান্দি সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">ঘারমোড়া সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">মিরশ্বীকারী সরকারী প্রাথমিক বিদ্যালয়</Link></DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>কমিউনিটি ক্লিনিক</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem asChild><Link href="#">মনিপুর কমিউনিটি ক্লিনিক(ইউনিয়ন স্বাস্থ্য সেবাকেন্দ্র)</Link></DropdownMenuItem>
                                <DropdownMenuItem asChild><Link href="#">ফতেরকান্দি কমিউনিটি ক্লিনিক</Link></DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                    <DropdownMenuItem asChild><Link href="#">ভূমি অফিস</Link></DropdownMenuItem>
                     <DropdownMenuSub>
                        <DropdownMenuSubTrigger>কৃষি অফিস</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem asChild><Link href="#">জনাব মোক্তা আক্তার</Link></DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                  </DropdownMenuContent>
                </DropdownMenu>
                 <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors focus:outline-none">
                    বেসরকারী অফিসসমূহ
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                     <DropdownMenuItem asChild><Link href="#">Coming Soon</Link></DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                 <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors focus:outline-none">
                    ধর্মীয় প্রতিষ্ঠান
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                     <DropdownMenuItem asChild><Link href="#">Coming Soon</Link></DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <NavLink href="#">নৈতিক শিক্ষা</NavLink>
                <NavLink href="#">অভিযোগ</NavLink>
                <NavLink href="#">মন্তব্য</NavLink>
            </nav>
             <div className="md:hidden">
                <Button variant="ghost" size="icon">
                    <Menu />
                </Button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <section className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-primary border-b pb-2 mb-4">গুরুত্বপূর্ণ লিংক</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ImportantLink href="https://bangladesh.gov.bd">বাংলাদেশ জাতীয় তথ্য বাতায়ন</ImportantLink>
                <ImportantLink href="https://mopa.gov.bd">জনপ্রশাসন মন্ত্রণালয়</ImportantLink>
                <ImportantLink href="https://lgd.gov.bd">স্থানীয় সরকার বিভাগ</ImportantLink>
                <ImportantLink href="http://www.ecs.gov.bd">বাংলাদেশ নির্বাচন কমিশন</ImportantLink>
            </div>
        </section>

        {/* This is where you can add other content later */}
        <div className="mt-8 text-center text-gray-500">
          <p>মূল কন্টেন্ট এখানে যোগ করা হবে।</p>
        </div>

      </main>
    </div>
  );
}
