"use client";

import { useState } from "react";
import { ArrowRight, School, User, Mail, Phone, Lock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function SignupPage() {
  const [formData, setFormData] = useState({
    schoolName: "",
    adminName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleSignup = async (e) => {
  e.preventDefault();

  const { schoolName, adminName, email, phone, password, confirmPassword } = formData;

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  // STEP 1: Create Auth User
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: email,
    password: password,
  });

  if (authError) {
    setError(authError.message);
    return;
  }

  const userId = authData?.user?.id;

  // STEP 2: Store extra school data
  const { error: dbError } = await supabase.from("schools").insert({
    user_id: userId,
    school_name: schoolName,
    admin_name: adminName,
    phone: phone,
  });

  if (dbError) {
    setError(dbError.message);
    return;
  }

  router.push("/dashboard");
};



   

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
     
        <div className="text-center mb-8">
          <div className=" flex w-full justify-center items-center">
          <img src="images/rudit-logo.png"className="h-20 w-auto"/>
          </div>
          <h1 className="text-3xl font-bold mb-2">Create Your School Account</h1>
          <p className="text-slate-400">Get 1 academic term free trial</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          {/* School Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <School className="w-4 h-4" />
              School Name
            </label>
            <input
              type="text"
              value={formData.schoolName}
              onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
              placeholder="e.g., Greenfield Academy"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Admin Name */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Your Name (Admin)
            </label>
            <input
              type="text"
              value={formData.adminName}
              onChange={(e) => setFormData({...formData, adminName: e.target.value})}
              placeholder="e.g., Mr. Chinedu Okafor"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="school@example.com"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="0803 XXX XXXX"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Create a secure password"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
              minLength={6}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="Confirm your password"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Benefits List */}
          <div className="bg-slate-800/50 rounded-lg p-4 space-y-2">
            <p className="font-medium text-slate-300 mb-2">You'll get:</p>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>1 academic term free trial</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Professional school website</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Student & parent portals</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>10-minute setup</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
           
            className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
        Create School Account
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Login Link */}
          <p className="text-center text-slate-400 text-sm mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-cyan-400 hover:underline">
              Login here
            </Link>
          </p>
        </form>

        {/* Trust Badges */}
        <div className="mt-8 pt-6 border-t border-slate-700 text-center">
          <p className="text-sm text-slate-400">Secure and Encrypte, Nigerian-hosted</p>
        </div>
      </div>
    </div>
  );
}