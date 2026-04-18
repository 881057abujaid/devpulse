// Register.jsx - DevPulse Redesigned for Desktop & Mobile
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, CheckCircle2, ShieldCheck } from "lucide-react";


const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password strength checker
  const getPasswordStrength = (pass) => {
    if (!pass) return { strength: 0, label: "", color: "" };
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^a-zA-Z0-9]/.test(pass)) strength++;

    const levels = [
      { strength: 1, label: "Weak", color: "bg-red-500" },
      { strength: 2, label: "Fair", color: "bg-orange-500" },
      { strength: 3, label: "Good", color: "bg-primary" },
      { strength: 4, label: "Strong", color: "bg-green-500" },
    ];

    return levels.find((l) => l.strength === strength) || levels[0];
  };

  const passwordStrength = getPasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name || !email || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    const res = await register({ name, email, password });

    if (res.success) {
      toast.success("Registration successful");
      navigate("/");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-bg-secondary via-white to-primary/5 relative overflow-hidden py-8 px-4">
      {/* Background Decor */}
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
              <div className="absolute inset-0 bg-white/5 backdrop-blur-md"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-8 shadow-2xl p-2.5 border border-white/20 transition-transform hover:rotate-3 overflow-hidden">
                  <img src="/logo.png" alt="DevPulse" className="w-full h-full object-contain scale-300" />
                </div>
                <h1 className="text-4xl font-black mb-3 tracking-tight">DevPulse</h1>
                <p className="text-white/90 text-sm leading-relaxed font-medium">System-wide activity monitoring and bug tracking tool for modern teams.</p>

                
                <div className="mt-12 hidden md:flex items-center justify-center gap-3 opacity-60">
                    <ShieldCheck className="w-5 h-5 text-white/50" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-white">Secure Enrollment</span>
                </div>
              </div>
            </div>



            {/* Right Column: 2-Column Desktop Grid for Inputs */}
            <div className="flex-1 p-8 md:p-12 xl:p-16">
              <div className="mb-10 text-left">
                <h2 className="text-2xl font-bold text-text-primary mb-2 tracking-tight">Create Account</h2>
                <p className="text-text-muted text-sm font-medium">Sign up to monitor your development flow and system alerts.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                  {/* Name Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
                      <input
                        type="text"
                        placeholder="John Developer"
                        className="w-full pl-11 pr-4 py-3 bg-bg-secondary border border-border rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest ml-1">Working Email</label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
                      <input
                        type="email"
                        placeholder="john@dev.com"
                        className="w-full pl-11 pr-4 py-3 bg-bg-secondary border border-border rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest ml-1">New Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full pl-11 pr-12 py-3 bg-bg-secondary border border-border rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Compact Strength Bar */}
                    {password && (
                      <div className="flex gap-1 mt-2 mb-1 px-1">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              level <= passwordStrength.strength ? passwordStrength.color : "bg-border/50"
                            }`}
                          ></div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest ml-1">Verify Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-primary transition-colors" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className={`w-full pl-11 pr-12 py-3 bg-bg-secondary border rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm
                                 ${confirmPassword && password !== confirmPassword ? "border-red-400" : "border-border"}`}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terms of Service Section */}
                <div className="p-4 bg-bg-secondary/50 border border-border/50 rounded-2xl flex items-start gap-4">
                  <div className="relative flex items-center justify-center mt-1">
                      <input type="checkbox" required className="peer w-5 h-5 appearance-none border-2 border-border rounded-lg transition-all checked:bg-primary checked:border-primary cursor-pointer active:scale-90" />
                      <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <label className="text-[11px] leading-relaxed text-text-secondary font-medium">
                    I acknowledge and agree to the <Link to="/terms" className="text-primary font-bold hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary font-bold hover:underline">Privacy Policy</Link> regarding data handling and monitoring.
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-primary to-accent-green hover:shadow-xl hover:shadow-primary/20 
                             text-white py-4 rounded-xl font-bold transition-all duration-300
                             flex items-center justify-center gap-2 group active:scale-[0.98]
                             disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-xs"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Initialize Linkup Account</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <div className="text-center mt-6">
                    <p className="text-sm text-text-muted font-medium">
                      Already have an account?{" "}
                      <Link to="/login" className="text-primary font-bold hover:text-primary-dark transition-colors border-b border-primary/20 hover:border-primary-dark shadow-sm">Sign in instead</Link>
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

export default Register;