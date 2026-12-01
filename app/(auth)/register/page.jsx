"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import styles from "../login/login.module.css";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [ghanaCard, setGhanaCard] = useState("");
  const [dob, setDob] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [groupName, setGroupName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("daily_customer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!fullName || !phone || !email || !password) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    const metaData = {
      full_name: fullName,
      phone_number: phone,
      ghana_card_number: ghanaCard,
      date_of_birth: dob,
      role: role,
    };

    if (role === "susu_owner") metaData.company_name = companyName;
    if (role === "group_admin") metaData.group_name = groupName;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: metaData },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess("Registration successful! Please login.");
      setLoading(false);
      setTimeout(() => router.push("/login"), 2000);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create Account</h1>
        
        <form onSubmit={handleRegister} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Full Name *</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Date of Birth</label>
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={styles.input} />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Phone Number *</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Ghana Card Number</label>
            <input type="text" value={ghanaCard} onChange={(e) => setGhanaCard(e.target.value)} className={styles.input} placeholder="GHA-000000000-0" />
          </div>

          {role === "susu_owner" && (
            <div className={styles.inputGroup}>
              <label className={styles.label}>Susu Company Name *</label>
              <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={styles.input} required />
            </div>
          )}

          {role === "group_admin" && (
            <div className={styles.inputGroup}>
              <label className={styles.label}>Contribution Group Name *</label>
              <input type="text" value={groupName} onChange={(e) => setGroupName(e.target.value)} className={styles.input} required />
            </div>
          )}

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password *</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={styles.input} required />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Account Type *</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className={styles.input}>
              <option value="daily_customer">Daily Customer</option>
              <option value="susu_owner">Susu Owner</option>
              <option value="collector">Collector</option>
              <option value="group_admin">Group Admin</option>
              {/* Platform Owner is removed from here for security! */}
            </select>
          </div>

          {error && <p className={styles.error}>{error}</p>}
          {success && <p style={{color: 'green', textAlign: 'center'}}>{success}</p>}

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={{textAlign: 'center', marginTop: '1rem'}}>
          Already have an account? <a href="/login" style={{color: '#2563eb'}}>Login here</a>
        </p>
      </div>
    </div>
  );
}
