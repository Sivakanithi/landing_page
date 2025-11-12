'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './Header.module.css'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Image src="/assets/amigos-logo.png" alt="Amigos IAS" width={280} height={50} className={styles.logoImage} />
        </div>
        
        <nav className={styles.nav}>
          <a href="#home" className={styles.active}>Home</a>
          <a href="#about">About Us</a>
          <a href="#courses">Courses</a>
          <a href="#current-affairs">Current Affairs</a>
          <a href="#resources">Resources & Blog</a>
          <a href="#results">Results</a>
          <a href="#admissions">Admissions</a>
          <a href="#contact">Contact Us</a>
        </nav>

        <div className={styles.headerActions}>
          <button className={styles.btnJoin}>Join Now</button>
          <button className={styles.btnEnquire}>Enquire Now</button>
        </div>

        <button 
          className={styles.menuToggle}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuContent}>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#courses">Courses</a>
            <a href="#current-affairs">Current Affairs</a>
            <a href="#resources">Resources & Blog</a>
            <a href="#results">Results</a>
            <a href="#admissions">Admissions</a>
            <a href="#contact">Contact Us</a>
            <div className={styles.mobileActions}>
              <button className={styles.btnJoin}>Join Now</button>
              <button className={styles.btnEnquire}>Enquire</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
