import { useState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import { validatePassword } from "../../../utils/validators";

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for the field being typed in
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }

    // If typing in confirm password, check match immediately
    if (name === "confirmPassword" && value !== formData.newPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: "Passwords do not match.",
      }));
    } else if (name === "confirmPassword" && value === formData.newPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.oldPassword)
      newErrors.oldPassword = "Current password is required.";

    const passwordError = validatePassword(formData.newPassword);
    if (passwordError) newErrors.newPassword = passwordError;

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.put("/auth/password", {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });

      toast.success("Password updated successfully");

      // Reset form
      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6 animate-in fade-in duration-300 pt-8">
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-500/20 text-indigo-400 mb-2">
          <KeyRound size={32} />
        </div>
        <h1 className="text-2xl font-bold text-white">Change Password</h1>
        <p className="text-slate-400 text-sm">
          Update your account security credentials.
        </p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 md:p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Current Password
            </label>
            <input
              type="password"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              className={`w-full bg-slate-900 border ${errors.oldPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-1 transition-colors`}
              placeholder="Enter current password"
            />
            {errors.oldPassword && (
              <p className="text-red-400 text-xs mt-1.5">
                {errors.oldPassword}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className={`w-full bg-slate-900 border ${errors.newPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-1 transition-colors`}
              placeholder="8-16 chars, uppercase, special char"
            />
            {errors.newPassword && (
              <p className="text-red-400 text-xs mt-1.5">
                {errors.newPassword}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full bg-slate-900 border ${errors.confirmPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-1 transition-colors`}
              placeholder="Re-enter new password"
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-xs mt-1.5">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors mt-4"
          >
            {submitting ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
