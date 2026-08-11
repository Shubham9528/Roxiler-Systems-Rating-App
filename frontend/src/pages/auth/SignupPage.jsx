import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  MapPin,
  Eye,
  EyeOff,
  Store,
  ArrowRight,
  Home,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
} from "../../utils/validators";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  // Password strength calculation
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: "", color: "bg-slate-200" };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length <= 16) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[!@#$%^&*(),.?":{}|<>\-_+=/\\[\]~]/.test(pwd)) score++;

    if (score <= 2) return { score: 33, label: "Weak", color: "bg-rose-500" };
    if (score === 3)
      return { score: 66, label: "Medium", color: "bg-amber-500" };
    return { score: 100, label: "Strong", color: "bg-emerald-500" };
  };

  const pwdStrength = getPasswordStrength(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateName(formData.name);
    const emailErr = validateEmail(formData.email);
    const addressErr = validateAddress(formData.address);
    const passwordErr = validatePassword(formData.password);

    if (nameErr || emailErr || addressErr || passwordErr) {
      setErrors({
        name: nameErr,
        email: emailErr,
        address: addressErr,
        password: passwordErr,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await signup(
        formData.name,
        formData.email,
        formData.password,
        formData.address,
      );
      toast.success(`Account created! Welcome, ${user.name}.`);
      navigate("/user/stores");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Failed to sign up. Email might already be registered.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-300/30 rounded-full blur-3xl pointer-events-none" />

      {/* Home Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors z-20"
      >
        <Home size={20} />
        <span className="font-medium text-sm hidden sm:inline">Home</span>
      </Link>

      <div className="w-full max-w-lg bg-white/80 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-200/50 relative z-10">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3 group">
            <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl shadow-md group-hover:scale-105 transition-transform">
              <Store size={22} className="text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Roxiler Rating
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Create an Account</h1>
          <p className="text-slate-500 text-sm mt-1">
            Join to rate and review stores
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Full Name
              </label>
              <span
                className={`text-xs ${
                  formData.name.length > 60
                    ? "text-rose-600 font-semibold"
                    : "text-emerald-600 font-medium"
                }`}
              >
                {formData.name.length}/60 chars (min 20)
              </span>
            </div>
            <div className="relative">
              <User
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                name="name"
                placeholder="John Doe Smith Example Name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-slate-50/80 border ${
                  formData.name.length > 60
                    ? "border-rose-500 focus:ring-rose-500 text-rose-600"
                    : errors.name
                    ? "border-rose-500 focus:ring-rose-500 text-slate-900"
                    : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 text-slate-900"
                } rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-all`}
              />
            </div>
            {errors.name && (
              <p className="text-rose-600 text-xs mt-1.5 font-medium">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-slate-50/80 border ${
                  errors.email
                    ? "border-rose-500 focus:ring-rose-500 text-rose-900"
                    : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 text-slate-900"
                } rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-all`}
              />
            </div>
            {errors.email && (
              <p className="text-rose-600 text-xs mt-1.5 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Address
              </label>
              <span
                className={`text-xs ${formData.address.length > 400 ? "text-rose-600 font-semibold" : "text-slate-400"}`}
              >
                {formData.address.length}/400 max
              </span>
            </div>
            <div className="relative">
              <MapPin
                className="absolute left-3.5 top-3.5 text-slate-400"
                size={18}
              />
              <textarea
                name="address"
                rows={2}
                placeholder="123 Main Street, Suite 400, City, State"
                value={formData.address}
                onChange={handleChange}
                className={`w-full bg-slate-50/80 border ${
                  errors.address || formData.address.length > 400
                    ? "border-rose-500 focus:ring-rose-500 text-rose-900"
                    : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 text-slate-900"
                } rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-all resize-none`}
              />
            </div>
            {errors.address && (
              <p className="text-rose-600 text-xs mt-1.5 font-medium">
                {errors.address}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className={`w-full bg-slate-50/80 border ${
                  errors.password || formData.password.length > 16
                    ? "border-rose-500 focus:ring-rose-500 text-rose-900"
                    : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 text-slate-900"
                } rounded-xl pl-11 pr-11 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Password Strength Meter */}
            {formData.password && (
              <div className="mt-2.5 space-y-1">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>
                    Strength:{" "}
                    <strong className="text-slate-800">
                      {pwdStrength.label}
                    </strong>
                  </span>
                  <span
                    className={
                      formData.password.length > 16
                        ? "text-rose-600 font-semibold"
                        : ""
                    }
                  >
                    8–16 chars, 1 uppercase, 1 special char
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${pwdStrength.color} transition-all duration-300`}
                    style={{ width: `${pwdStrength.score}%` }}
                  />
                </div>
              </div>
            )}

            {errors.password && (
              <p className="text-rose-600 text-xs mt-1.5 font-medium">
                {errors.password}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3.5 px-4 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="inline-block animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5" />
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Footer link */}
        <div className="mt-8 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
