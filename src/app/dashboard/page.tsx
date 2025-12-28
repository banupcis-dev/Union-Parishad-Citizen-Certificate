
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './dashboard.css';
import { AddressInfo } from '@/lib/types';

export default function DashboardPage() {
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  useEffect(() => {
    // Animate numbers
    function animateValue(id: string, start: number, end: number, duration: number) {
      let obj = document.getElementById(id);
      if (!obj) return;
      let range = end - start;
      if (range === 0) {
        obj.innerHTML = end.toString();
        return;
      }
      let min_step_time = 10;
      let step_count = Math.min(Math.floor(duration / min_step_time), Math.abs(range));
      if (step_count === 0) step_count = 1;
      let step_time = duration / step_count;
      let increment = range / step_count;
      let current = start;

      let timer = setInterval(function () {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
          current = end;
          obj.innerHTML = Math.floor(current).toString();
          clearInterval(timer);
        } else {
            obj.innerHTML = Math.floor(current).toString();
        }
      }, step_time);
    }

    animateValue('count1', 0, 12540, 1500);
    animateValue('count2', 0, 320, 1500);
    animateValue('count3', 0, 89, 1500);
    animateValue('count4', 0, 54, 1500);
    
    // Load union info from localStorage
    const storedUnionInfo = localStorage.getItem('selectedUnion');
    if (storedUnionInfo) {
      setUnionInfo(JSON.parse(storedUnionInfo));
    }

    // --- Event Listeners and Cleanup ---
    const toggleSidebar = () => {
        document.getElementById('sidebar')?.classList.toggle('collapsed');
    };

    const toggleCitizen = () => {
        const menu = document.getElementById('citizenMenu');
        if (menu) {
            menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
        }
    };
    
    const toggleProfileMenu = () => {
        const dropdown = document.getElementById('profileDropdown');
        if(dropdown) {
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        }
    };

    const toggleDarkMode = () => {
        document.body.classList.toggle('dark');
    };

    const handleWindowClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        if (!target.matches('.profile-photo')) {
            const dropdown = document.getElementById('profileDropdown');
            if (dropdown && dropdown.style.display === 'block') {
                dropdown.style.display = 'none';
            }
        }
    };

    // Attach event listeners
    const toggleBtn = document.querySelector('.toggle-btn');
    if (toggleBtn) (toggleBtn as HTMLElement).onclick = toggleSidebar;

    const citizenMenuToggle = document.querySelector('[data-citizen-toggle]');
    if(citizenMenuToggle) (citizenMenuToggle as HTMLElement).onclick = (e) => {
        e.preventDefault();
        toggleCitizen();
    };
    
    const profilePhoto = document.querySelector('.profile-photo');
    if (profilePhoto) (profilePhoto as HTMLElement).onclick = toggleProfileMenu;
    
    const darkModeBtn = document.querySelector('.dark-mode-btn');
    if (darkModeBtn) (darkModeBtn as HTMLElement).onclick = toggleDarkMode;

    window.addEventListener('click', handleWindowClick);

    // Cleanup
    return () => {
        if (toggleBtn) (toggleBtn as HTMLElement).onclick = null;
        if (citizenMenuToggle) (citizenMenuToggle as HTMLElement).onclick = null;
        if (profilePhoto) (profilePhoto as HTMLElement).onclick = null;
        if (darkModeBtn) (darkModeBtn as HTMLElement).onclick = null;
        window.removeEventListener('click', handleWindowClick);
    };

  }, []);

  return (
    <div>
      <div className="full-header" style={{ background: 'green', color: 'black' }}>
        <div className="topbar">
          <span className="system-name">
            {unionInfo ? `${unionInfo.union_bn}, ${unionInfo.upazila}, ${unionInfo.district}` : 'Welcome to Banupcis'}
          </span>
          <button className="toggle-btn">☰</button>
          <span className="info-text">
            তথ্য দেখতে সমস্যা হলে কী বোর্ডের Ctrl + Shift + R চাপুন
            <br /> অথবা ব্রাউজারের হিস্ট্রি এবং ক্যাশ সম্পূর্ণরূপে ক্লিয়ার করুন
          </span>
          <div className="logout-box">
            <span className="logout-icon">🔒</span>
            <a href="#" className="logout-text">Logout</a>
          </div>
          <div className="user-info">
            <span className="user-name">ব্যবহারকারী</span>
            <span className="user-role">ইউপি প্রশাসনিক কর্মকর্তা</span>
          </div>
          <div className="profile-menu">
            <Image src="/profile.jpg" alt="Profile" width={40} height={40} className="profile-photo" />
            <div className="profile-dropdown" id="profileDropdown">
              <label className="upload-photo-btn">
                প্রোফাইল ছবি আপলোড করুন
                <input type="file" style={{ display: 'none' }} />
              </label>
              <a href="#">পাসওয়ার্ড পরিবর্তন</a>
              <a href="#">টাইম লাইন</a>
              <a href="#">নতুন নটিফিকেশন</a>
              <a href="#">লগ আউট</a>
            </div>
          </div>
        </div>
      </div>

      <div className="wrapper">
        <div className="sidebar" id="sidebar">
          <h2>
             {unionInfo ? `${unionInfo.union_bn}` : 'Banupcis'}
          </h2>
          <Link href="/dashboard">ড্যাশবোর্ড</Link>
          <a href="#" data-citizen-toggle>নাগরিক সেবা</a>
          <div id="citizenMenu" style={{ display: 'none', marginLeft: '15px' }}>
            <Link href="/citizen-info">নাগরিক সনদ</Link>
            <Link href="/character-certificate">চারিত্রিক সনদ</Link>
            <Link href="/application/heir-certificate">ওয়ারিশ সনদ</Link>
            <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link>
            <Link href="/married-certificate">বিবাহিত সনদ</Link>
            <Link href="/unmarried-certificate">অবিবাহিত সনদ</Link>
            <Link href="/single-married-certificate">একমাত্র বিবাহিত সনদ</Link>
            <Link href="/trade-license">ট্রেড লাইসেন্স</Link>
            <Link href="/same-name-certificate">একই নামের সনদ</Link>
            <Link href="#">নাগরিক তথ্য</Link>
          </div>
          <Link href="#">রেজিষ্টার</Link>
          <Link href="#">প্রতিবেদন</Link>
          <Link href="#">Settings</Link>
          <Link href="#">Logout</Link>
        </div>

        <div className="main">
          <div className="topbar" style={{color: 'initial'}}>
            <span>
                {unionInfo ? `Welcome to ${unionInfo.union} Dashboard` : 'Welcome to Banupcis Dashboard'}
            </span>
            <button className="dark-mode-btn">🌙</button>
          </div>

          <div className="cards">
            <div className="card">
              <h3>Total Citizens</h3>
              <p id="count1">0</p>
            </div>
            <div className="card">
              <h3>New Applications</h3>
              <p id="count2">0</p>
            </div>
            <div className="card">
              <h3>Approved Today</h3>
              <p id="count3">0</p>
            </div>
            <div className="card">
              <h3>Pending Requests</h3>
              <p id="count4">0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
