import DashboardLayout from "../components/layout/DashboardLayout";
import useAuth from "../hooks/useAuth";
import { User, Mail, Shield, Calendar, Settings, Bell, Lock, X, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { updateProfileAPI, updatePasswordAPI } from "../services/authServices";
import toast from "react-hot-toast";

const Profile = () => {
    const { user, updateUser } = useAuth();
    
    // UI States
    const [isEditing, setIsEditing] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Form States
    const [name, setName] = useState(user?.name || "");
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        if (name === user.name) {
            setIsEditing(false);
            return;
        }

        setIsLoading(true);
        try {
            const data = await updateProfileAPI({ name });
            if (data.id) {
                updateUser({ name: data.name });
                toast.success("Profile updated successfully");
                setIsEditing(false);
            } else {
                toast.error(data.message || "Update failed");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setIsLoading(true);
        try {
            const data = await updatePasswordAPI({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            
            if (data.message === "Password updated successfully") {
                toast.success("Password changed successfully");
                setIsPasswordModalOpen(false);
                setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
            } else {
                toast.error(data.message || "Failed to update password");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-text-primary">User Profile</h1>
                        <p className="text-text-muted mt-1">Manage your personal information and account security.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column - Profile Card */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
                            <div className="h-24 bg-gradient-to-r from-primary to-accent-green"></div>
                            <div className="px-6 pb-6">
                                <div className="relative -mt-12 mb-4">
                                    <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg mx-auto">
                                        <div className="w-full h-full rounded-xl bg-primary-lighter flex items-center justify-center text-3xl font-bold text-primary border border-primary/20">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                                
                                {isEditing ? (
                                    <form onSubmit={handleUpdateProfile} className="space-y-3">
                                        <input 
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-3 py-2 bg-bg-secondary border border-primary/20 rounded-lg text-sm text-center font-bold focus:ring-2 focus:ring-primary/20 outline-none"
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <button 
                                                type="submit"
                                                disabled={isLoading}
                                                className="flex-1 bg-primary text-white py-1.5 rounded-lg text-xs font-bold hover:bg-primary-dark transition-all flex items-center justify-center gap-1"
                                            >
                                                {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                                                Save
                                            </button>
                                            <button 
                                                type="button"
                                                onClick={() => { setIsEditing(false); setName(user.name); }}
                                                className="flex-1 bg-bg-secondary text-text-muted py-1.5 rounded-lg text-xs font-bold hover:bg-border transition-all flex items-center justify-center gap-1"
                                            >
                                                <X className="w-3 h-3" />
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="text-center space-y-1">
                                        <h2 className="text-xl font-bold text-text-primary">{user?.name}</h2>
                                        <p className="text-sm text-text-muted font-medium">Software Developer</p>
                                    </div>
                                )}
                                
                                <div className="mt-6 pt-6 border-t border-border space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-text-secondary">
                                        <Mail className="w-4 h-4 text-text-muted" />
                                        <span className="truncate">{user?.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-text-secondary">
                                        <Shield className="w-4 h-4 text-text-muted" />
                                        <span>Administrator Account</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-text-secondary">
                                        <Calendar className="w-4 h-4 text-text-muted" />
                                        <span>Joined April 2024</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {!isEditing && (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="w-full py-3 px-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-md flex items-center justify-center gap-2 group"
                            >
                                <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    {/* Right Column - Settings & Stats */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Account Settings */}
                        <div className="bg-white rounded-3xl border border-border shadow-sm p-6 space-y-6 hover:shadow-md transition-shadow">
                            <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                                <Lock className="w-5 h-5 text-primary" />
                                Account Security
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div 
                                    onClick={() => setIsPasswordModalOpen(true)}
                                    className="p-4 rounded-2xl bg-bg-secondary border border-border group hover:border-primary/30 transition-all cursor-pointer"
                                >
                                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Password</p>
                                    <p className="text-sm font-medium text-text-primary">Click to change password</p>
                                    <p className="text-xs text-primary mt-2 flex items-center gap-1 font-bold">Change Password</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-bg-secondary border border-border opacity-60 cursor-not-allowed">
                                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Two-Factor Auth</p>
                                    <p className="text-sm font-medium text-text-primary">Currently Disabled</p>
                                    <p className="text-xs text-text-muted mt-2 flex items-center gap-1 font-bold">Enable (Coming Soon)</p>
                                </div>
                            </div>
                        </div>

                        {/* Preferences - Still mock for now as backend doesn't support preferences yet */}
                        <div className="bg-white rounded-3xl border border-border shadow-sm p-6 space-y-6">
                            <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
                                <Bell className="w-5 h-5 text-primary" />
                                Notification Settings
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-secondary/50 border border-border/50 hover:bg-bg-secondary transition-colors">
                                    <div className="space-y-0.5">
                                        <p className="text-sm font-bold text-text-primary">Email Notifications</p>
                                        <p className="text-xs text-text-muted">Receive updates about your assigned tickets</p>
                                    </div>
                                    <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-secondary/50 border border-border/50 hover:bg-bg-secondary transition-colors">
                                    <div className="space-y-0.5">
                                        <p className="text-sm font-bold text-text-primary">Project Activity</p>
                                        <p className="text-xs text-text-muted">Get notified when team members comment</p>
                                    </div>
                                    <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Password Modal */}
                {isPasswordModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsPasswordModalOpen(false)}></div>
                        <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
                            <div className="p-6 border-b border-border bg-bg-secondary/30 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-text-primary">Change Password</h2>
                                <button onClick={() => setIsPasswordModalOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                                    <X className="w-5 h-5 text-text-muted" />
                                </button>
                            </div>
                            <form onSubmit={handleUpdatePassword} className="p-6 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Current Password</label>
                                    <input 
                                        type="password"
                                        required
                                        value={passwordData.currentPassword}
                                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                                        className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">New Password</label>
                                    <input 
                                        type="password"
                                        required
                                        value={passwordData.newPassword}
                                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                                        className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Confirm New Password</label>
                                    <input 
                                        type="password"
                                        required
                                        value={passwordData.confirmPassword}
                                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                                        className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button 
                                        type="submit"
                                        disabled={isLoading}
                                        className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                                        Update Password
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setIsPasswordModalOpen(false)}
                                        className="px-6 py-3 bg-bg-secondary text-text-muted rounded-xl font-bold hover:bg-border transition-all"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Profile;
