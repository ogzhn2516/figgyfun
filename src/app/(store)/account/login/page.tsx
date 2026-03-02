import Link from "next/link";
import { LoginForm } from "@/components/LoginForm";

type Props = {
  searchParams: Promise<{ callbackUrl?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const callbackUrl = params.callbackUrl || "/account/orders";

  return (
    <div className="bg-background-light text-slate-900 min-h-screen flex flex-col font-display antialiased">
      <header className="flex items-center justify-between px-6 py-4 lg:px-20 border-b border-primary/10 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-3xl notranslate" translate="no">toys</span>
          </div>
          <h1 className="text-xl font-black tracking-tight text-primary">FiggyFun</h1>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/products">Shop</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/create">Create</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/products">Gallery</Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link className="hidden sm:block text-sm font-bold text-primary px-4 py-2" href="/account/login">Log In</Link>
          <Link className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all" href="/account/register">Sign Up</Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 lg:p-10">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-xl overflow-hidden shadow-2xl shadow-primary/10">
          <div className="relative hidden lg:flex flex-col justify-center items-center p-12 bg-primary/10 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary rounded-full blur-3xl"></div>
              <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-primary rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10 text-center space-y-8">
              <div className="aspect-square w-80 mx-auto rounded-xl bg-white/60 backdrop-blur-sm p-4 shadow-xl border border-white/40 group">
                <div className="w-full h-full rounded-lg bg-cover bg-center transition-transform group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwQk104E61mTi9Fl26Tbrqkydj8P2WyPwz0u6B3IHsPVle7msRswKAczt63tJGBfyV_lRtoF2BbdMnCAFLc7JboelFR-cZqPd54A-pXYwRGuYmSMrgDlu5Hl9tQmX3J73XzJgqiVYf6zcw5FUloD6rAu4jwBraq0enKfIJ2l26TZnxrYW_qtjonJ75FhfBgtBptnIjhRdyDcHEqCeOQL53nkhvpusZ-Xw8pVBvsVxhaXFWpAfgPSoDudP2A-vK2W70sJITM8y1ioF6')" }}></div>
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-black text-slate-900 leading-tight">
                  Welcome Back <br /><span className="text-primary">to the Fun!</span>
                </h2>
                <p className="text-lg text-slate-600 max-w-sm mx-auto">
                  Your shelf of digital collectibles is waiting for you. Log in to keep creating magic.
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-16 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto space-y-8">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold text-slate-900">Login to FiggyFun</h2>
                <p className="text-slate-500 mt-2">Enter your details below to continue the magic.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors" type="button">
                  <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYiVTgqnFrEGazZtE8QYxhIQkG0ZGmpahDTTMt06G59oTACy78kNtA2y1zfZ5eh3ZGssBZHV895rSkVteQjRKnU_NWui6plkFv85muA_Wv4n_LpuntnHZZPvV9p6fpKdfGzKKB9wTwvUDQokIjD_pozLdJflELUUrIjb25q0iuqElyeyUfw9OHbJzJuQdSXkxwXYrhROtWHEbG0SM58EDYUxMePOUukE92qR0uZvk0IUnnFWFarNYhHzplFsI_davUpHnNQoTdbC6b" />
                  <span className="text-sm font-semibold">Google</span>
                </button>
                <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors" type="button">
                  <img alt="Facebook" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8uQweGG095eSS7beP8HcNbUQ8G5Usl6nsIYqobGexX0JSllZcUYm_2t7b93OE3fXIHXjySSJsnip_iGZjITPgylVEF5gzhwuCVrab0SehAmtnUpTr_bh5v2W_t8H7J8Nncx99aL3gOm7Qy004j4fX-WJsQniuk9LMSHMCOGWpyX3s0E7oGpQaM4SzwSO2lxn-IWk3otaaT-mkUy1iuXqFB3xAnm95V5P0aF7iCtjoViIPQABmDEiuwTTc-v6PyNK6uzEmgav5vUMq" />
                  <span className="text-sm font-semibold">Facebook</span>
                </button>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-slate-200"></div>
                <span className="absolute bg-white px-4 text-sm text-slate-400">or use email</span>
              </div>

              <LoginForm callbackUrl={callbackUrl} mode="user" />

              <p className="text-center text-slate-600">
                Don&apos;t have an account? <Link className="text-primary font-bold hover:underline" href="/account/register">Sign up now</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="px-6 py-8 lg:px-20 bg-white/50 border-t border-primary/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">� 2024 FiggyFun Toys. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <Link className="hover:text-primary transition-colors" href="/">Privacy Policy</Link>
            <Link className="hover:text-primary transition-colors" href="/">Terms of Service</Link>
            <Link className="hover:text-primary transition-colors" href="/">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

