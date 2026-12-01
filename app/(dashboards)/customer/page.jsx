"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import styles from "@/app/(auth)/login/login.module.css";

export default function CustomerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
      } else {
        // Fetch profile to get their name
        const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).single();
        if (profile) {
          setUser({ ...user, full_name: profile.full_name });
        } else {
          setUser(user);
        }
        setLoading(false);
      }
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) return <div className={styles.container}><p>Loading your dashboard...</p></div>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Welcome, {user?.full_name || "Customer"}!</h1>
        <p style={{textAlign: 'center', marginBottom: '2rem', color: '#4b5563'}}>Here is your Susu savings overview.</p>

        <div style={{display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}}>
          <div style={{background: '#f3f4f6', padding: '1rem', borderRadius: '0.5rem'}}>
            <h3 style={{margin: 0, color: '#6b7280', fontSize: '0.9rem'}}>Total Saved</h3>
            <p style={{margin: '0.5rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981'}}>GHS 0.00</p>
          </div>
          <div style={{background: '#f3f4f6', padding: '1rem', borderRadius: '0.5rem'}}>
            <h3 style={{margin: 0, color: '#6b7280', fontSize: '0.9rem'}}>Next Payment</h3>
            <p style={{margin: '0.5rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b'}}>Tomorrow</p>
          </div>
          <div style={{background: '#f3f4f6', padding: '1rem', borderRadius: '0.5rem'}}>
            <h3 style={{margin: 0, color: '#6b7280', fontSize: '0.9rem'}}>Status</h3>
            <p style={{margin: '0.5rem 0 0 0', fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb'}}>Active</p>
          </div>
        </div>

        <div style={{marginTop: '2rem', background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3 style={{margin: '0 0 1rem 0', color: '#374151'}}>Recent Activity</h3>
          <p style={{color: '#6b7280', fontSize: '0.9rem'}}>No recent transactions. Make your first payment to get started!</p>
        </div>

        <button onClick={handleLogout} className={styles.button} style={{marginTop: '2rem', backgroundColor: '#ef4444'}}>
          Logout
        </button>
      </div>
    </div>
  );
}
