
"use client";

import React, { useState } from 'react';
import styles from './login.module.css';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BanupcisLogo } from '@/components/banupcis-logo';

export default function LoginPage() {
  const router = useRouter();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real application, you'd validate credentials against a backend.
    // For now, we'll just redirect to the dashboard on any submission.
    console.log('Logging in with:', { userId, password });
    router.push('/dashboard');
  };

  return (
    <div className={styles.loginBody}>
      <div className={styles.container}>
        {/* Left Info Panel */}
        <div className={styles.left}>
          <BanupcisLogo className="h-20 w-20 mb-4 mx-auto" />
          <h1>Banupcis</h1>
          <p>পৃথিবীর সকল মানুষের সাথে যোগাযোগ ও স্থায়ী বাসিন্দা পরিচয় বহন করে।  
          আপনার তথ্য নিরাপদ ও সহজে অ্যাক্সেসযোগ্য।</p>
        </div>

        {/* Right Login Form */}
        <div className={styles.right}>
          <h2>Login to Banupcis</h2>
          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="userid">User ID</label>
              <input 
                type="text" 
                id="userid" 
                name="userid" 
                required 
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit">Login</button>

            {/* Forgot Password */}
            <div style={{ marginTop: '15px', textAlign: 'center' }}>
              <Link href="#" style={{ color: '#1e90ff', textDecoration: 'none', fontSize: '15px' }}>
                Forgot Password?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
