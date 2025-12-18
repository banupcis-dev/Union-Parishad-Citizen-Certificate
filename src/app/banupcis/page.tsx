
"use client";

import React from 'react';
import styles from './login.module.css';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className={styles.loginBody}>
      <div className={styles.container}>
        {/* Left Info Panel */}
        <div className={styles.left}>
          <h1>Banupcis</h1>
          <p>পৃথিবীর সকল মানুষের সাথে যোগাযোগ ও স্থায়ী বাসিন্দা পরিচয় বহন করে।  
          আপনার তথ্য নিরাপদ ও সহজে অ্যাক্সেসযোগ্য।</p>
        </div>

        {/* Right Login Form */}
        <div className={styles.right}>
          <h2>Login to Banupcis</h2>
          <form>
            <div className={styles.inputGroup}>
              <label htmlFor="userid">User ID</label>
              <input type="text" id="userid" name="userid" required />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" required />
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
