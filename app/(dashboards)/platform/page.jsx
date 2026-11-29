"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import styles from "@/app/(auth)/login/login.module.css";

export default function PlatformDashboard() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) router.push("/login");
      else setLoading(false);
    };
    checkUser();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) return <div className={styles.container}><p>Loading Dashboard...</p></div>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Platform Owner Dashboard</h1>
        <p style={{ textAlign: "center", marginBottom: "2rem", color: "#4b5563" }}>Welcome, Boss! Here is your SaaS overview.</p>
        <div style={{ display: "grid", gap: "1rem" }}>
          <div style={{ background: "#f3f4f6", padding: "1rem", borderRadius: "0.5rem" }}>
            <h3 style={{ margin: 0, color: "#6b7280" }}>Total Platform Profit</h3>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "1.5rem", fontWeight: "bold", color: "#2563eb" }}>0.00 GHS</p>
          </div>
          <div style={{ background: "#f3f4f6", padding: "1rem", borderRadius: "0.5rem" }}>
            <h3 style={{ margin: 0, color: "#6b7280" }}>Total Susu Companies</h3>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "1.5rem", fontWeight: "bold", color: "#10b981" }}>0</p>
          </div>
          <div style={{ background: "#f3f4f6", padding: "1rem", borderRadius: "0.5rem" }}>
            <h3 style={{ margin: 0, color: "#6b7280" }}>Total Users</h3>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "1.5rem", fontWeight: "bold", color: "#f59e0b" }}>1</p>
          </div>
        </div>
        <button onClick={handleLogout} className={styles.button} style={{ marginTop: "2rem", backgroundColor: "#ef4444" }}>Logout</button>
      </div>
    </div>
  );
}
