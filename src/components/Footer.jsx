import React from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { scrollToTarget } from '../lib/smooth';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">MANIDEEP</div>
      <div className="container footer-row">
        <p>Designed &amp; built by Manideep Reddy Sripathi</p>
        <button onClick={() => scrollToTarget('#hero')} className="to-top">
          Back to top <FaArrowUp />
        </button>
        <p>&copy; {new Date().getFullYear()} All rights reserved</p>
      </div>
    </footer>
  );
}
