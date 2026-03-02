import Link from "next/link";
import { RegisterForm } from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="font-display bg-[#f6f8f8] text-slate-900 min-h-screen transition-colors duration-300">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#38e0c4]/20 px-6 md:px-20 py-4 bg-[#f6f8f8]">
            <div className="flex items-center gap-3">
              <div className="size-8 text-[#38e0c4]">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fillRule="evenodd"></path>
                </svg>
              </div>
              <h2 className="text-xl font-black leading-tight tracking-tight">FiggyFun</h2>
            </div>
            <div className="flex flex-1 justify-end gap-6 items-center">
              <nav className="hidden md:flex items-center gap-8">
                <Link className="text-sm font-medium hover:text-[#38e0c4] transition-colors" href="/">Home</Link>
                <Link className="text-sm font-medium hover:text-[#38e0c4] transition-colors" href="/products">Shop</Link>
                <Link className="text-sm font-medium hover:text-[#38e0c4] transition-colors" href="/products">Gallery</Link>
                <Link className="text-sm font-medium hover:text-[#38e0c4] transition-colors" href="/">About</Link>
              </nav>
              <a href="/account/login" className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-full h-10 px-5 bg-[#38e0c4] text-slate-900 text-sm font-bold tracking-wide hover:opacity-90 transition-opacity">
                Log In
              </a>
            </div>
          </header>

          <main className="flex-1 flex flex-col md:flex-row">
            <div className="relative hidden md:flex w-1/2 flex-col justify-center items-center p-12 bg-[#38e0c4]/10 overflow-hidden">
              <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#38e0c4] blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-[#38e0c4] blur-3xl"></div>
              </div>
              <div className="z-10 text-center max-w-lg">
                <div className="mb-8 rounded-xl overflow-hidden shadow-2xl border-4 border-white">
                  <img alt="Join the Family" className="w-full h-auto object-cover" src="/images/signup-hero.png" />
                </div>
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                  <span className="material-symbols-outlined text-[#38e0c4] text-xl notranslate" translate="no">celebration</span>
                  <span className="text-sm font-bold uppercase tracking-wider text-[#38e0c4]">New Adventure Awaits</span>
                </div>
                <h1 className="text-5xl font-black leading-[1.1] mb-6 tracking-tight">
                  Join the <span className="text-[#38e0c4]">FiggyFun</span> Family!
                </h1>
                <p className="text-lg text-slate-600 font-medium">
                  Step into a world where your imagination comes to life in 3D. Create, collect, and customize!
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-20 bg-[#f6f8f8]">
              <div className="w-full max-w-md">
                <div className="mb-10 text-center md:text-left">
                  <h2 className="text-3xl font-black mb-2">Create Account</h2>
                  <p className="text-slate-500 font-medium">Start your journey today!</p>
                </div>
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-[#38e0c4]">Profile Setup</span>
                    <span className="text-xs font-bold bg-[#38e0c4]/20 text-[#38e0c4] px-2 py-0.5 rounded-full">25%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#38e0c4] rounded-full" style={{ width: "25%" }}></div>
                  </div>
                </div>

                <RegisterForm />
              </div>
            </div>
          </main>

          <footer className="p-8 flex flex-col md:flex-row justify-between items-center bg-[#f6f8f8] border-t border-[#38e0c4]/10 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-xs font-medium">� 2024 FiggyFun Inc. All rights reserved.</span>
            </div>
            <div className="flex gap-6">
              <Link className="text-slate-400 hover:text-[#38e0c4]" href="/"><span className="material-symbols-outlined notranslate" translate="no">brand_awareness</span></Link>
              <Link className="text-slate-400 hover:text-[#38e0c4]" href="/"><span className="material-symbols-outlined notranslate" translate="no">nest_eco_leaf</span></Link>
              <Link className="text-slate-400 hover:text-[#38e0c4]" href="/"><span className="material-symbols-outlined notranslate" translate="no">help_center</span></Link>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

