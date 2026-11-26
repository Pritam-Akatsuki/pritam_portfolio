import { personalInfo } from '../data/data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© 2023 All rights reserved · Designed with ♥️ by 2FT Wizards [Er. Lambade Pritam] v9.0</p>
        <ul className="footer-links">
          <li><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={personalInfo.hackerrank} target="_blank" rel="noreferrer">HackerRank</a></li>
          <li><a href={personalInfo.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href="#top">Back to top ↑</a></li>
        </ul>
      </div>
    </footer>
  );
}
