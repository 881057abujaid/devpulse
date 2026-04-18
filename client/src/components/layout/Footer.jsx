import { Link } from "react-router-dom";
import { Globe, MessageSquare, Briefcase, Heart } from "lucide-react";




const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-white/50 backdrop-blur-sm border-t border-border py-8 px-6 mt-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Branding & Logo */}
                <div className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-border transition-transform group-hover:scale-105 overflow-hidden p-1.5">
                        <img src="/logo.png" alt="DevPulse" className="w-full h-full object-contain scale-300" />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-text-primary tracking-tight">
                            Dev<span className="text-primary italic">Pulse</span>
                        </h2>
                        <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest">Efficiency Redefined</p>
                    </div>
                </div>

                {/* Quick Links */}
                <nav className="flex items-center gap-8 text-sm font-medium text-text-secondary">
                    <Link to="/" className="hover:text-primary transition-colors">Dashboard</Link>
                    <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
                    <Link to="/tickets" className="hover:text-primary transition-colors">Tickets</Link>
                    <Link to="/activity" className="hover:text-primary transition-colors">Activity</Link>
                </nav>

                {/* Social & Legal */}
                <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
                    <div className="flex items-center gap-4 text-text-muted">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            <Globe className="w-5 h-5" />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            <MessageSquare className="w-5 h-5" />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            <Briefcase className="w-5 h-5" />
                        </a>
                    </div>

                    <p className="text-[11px] text-text-muted flex items-center gap-1.5 font-medium">
                        © {currentYear} DevPulse. Made with <Heart className="w-3 h-3 text-red-400 fill-current" /> by Abujaid Raja.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
