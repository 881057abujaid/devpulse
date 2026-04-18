// Login.jsx - DevPulse Redesigned for Desktop & Mobile
import { Link } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Zap } from "lucide-react";


const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    const res = await login({ email, password });

    if (res.success) {
      toast.success("Login successful");
      navigate("/");
    } else {
      toast.error(res.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-bg-secondary via-white to-primary/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "32px 32px",
            color: "var(--color-primary)",
          }}
        ></div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full mb-12">
        <div className="w-full max-w-[1000px] bg-white rounded-3xl shadow-2xl border border-border overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col md:flex-row items-stretch divide-y md:divide-y-0 md:divide-x divide-border/50">
            {/* Left Column: Form Header (Mobile Friendly) */}
            <div className="md:w-[32%] bg-gradient-to-br from-primary to-accent-green p-10 flex flex-col justify-center text-center text-white relative">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-md"></div>
              <div className="relative z-10 text-center flex flex-col items-center">
                <Link to="/" className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-8 shadow-2xl border border-white/30 p-2.5 transition-transform hover:rotate-3 overflow-hidden">
                    <img src="/logo.png" alt="DevPulse" className="w-full h-full object-contain scale-300" />
                </Link>
                <h1 className="text-4xl font-black tracking-tight mb-3">DevPulse</h1>
                <p className="text-white/90 text-sm leading-relaxed font-medium max-w-xs">System-wide activity monitoring and bug tracking tool for modern teams.</p>
              </div>



              <div className="relative z-10 hidden lg:block">
                 <div className="flex items-center gap-3 opacity-60">
                    <Zap className="w-8 h-8 opacity-20 animate-pulse" />
                    <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-white">Efficiency Redefined</p>
                 </div>
              </div>
            </div>


            {/* Right Section: Form with 2-Column Desktop Grid */}
            <div className="flex-1 p-8 md:p-12 xl:p-16">
              <div className="mb-10 text-left">
                <h2 className="text-2xl font-bold text-text-primary mb-2 tracking-tight">Welcome Back!</h2>
                <p className="text-text-muted text-sm font-medium">Log in to manage your active projects and track system health.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Inputs Grid: 2 Columns on Desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-start">

                  {/* Email Input */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-widest pl-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-primary" />
                      <input
                        type="email"
                        placeholder="you@domain.com"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-secondary border border-border text-text-primary text-sm font-medium
                                 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary
                                 transition-all duration-300 shadow-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-widest pl-1">Current Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-primary" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-bg-secondary border border-border text-text-primary text-sm font-medium
                                 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary
                                 transition-all duration-300 shadow-sm"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors p-1"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Additional Access Controls */}
                <div className="flex items-center justify-between px-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                        <input type="checkbox" className="peer w-4 h-4 appearance-none text-primary border-2 border-border rounded transition-all checked:bg-primary checked:border-primary" />
                        <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-sm text-text-secondary font-medium group-hover:text-primary transition-colors">Keep me signed in</span>
                  </label>
                  <Link to="/forgot-password" onClick={(e) => { e.preventDefault(); toast.error("Not implemented yet!"); }} className="text-xs font-bold text-primary hover:text-primary-dark transition-all uppercase tracking-wider">Forgot?</Link>

                </div>

                <div className="pt-4 space-y-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-primary to-accent-green hover:shadow-xl hover:shadow-primary/20 
                             text-white py-4 rounded-xl font-bold transition-all duration-300
                             flex items-center justify-center gap-3 group active:scale-95
                             disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Sign into Account</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>


                  <div className="text-center">
                    <p className="text-sm text-text-secondary font-medium">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-primary hover:underline font-bold decoration-2 underline-offset-4 decoration-primary/30">Create One Now</Link>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;