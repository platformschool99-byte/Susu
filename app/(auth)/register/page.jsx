"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import styles from "../login/login.module.css"; // Reusing your CSS!

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("daily_customer"); // Default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 1. Sign up the user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone_number: phone,
          role: role,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess("Registration successful! Please check your email to confirm, or login.");
      setLoading(false);
      // Redirect to login after 2 seconds
      setTimeout(() => router.push("/"), 2000); 
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create Account</h1>
        
        <form onSubmit={handleRegister} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Full Name</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Phone Number</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Account Type</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className={styles.input}>
              <option value="daily_customer">Daily Customer</option>
              <option value="susu_owner">Susu Owner</option>
              <option value="collector">Collector</option>
              <option value="group_admin">Group Admin</option>
              <option value="platform_owner">Platform Owner (You)</option>
            </select>
          </div>

          {error && <p className={styles.error}>{error}</p>}
          {success && <p style={{color: 'green', textAlign: 'center'}}>{success}</p>}

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '1rem'}}>
          Already have an account? <a href="/" style={{color: '#2563eb'}}>Login here</a>
        </p>
      </div>
    </div>
  );
}