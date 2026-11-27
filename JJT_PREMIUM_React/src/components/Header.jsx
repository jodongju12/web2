import React from "react";
export default function Header({ page, onNavigate, onOpenTrial }) {
  return (
    <header className="site-header">
      <button className="logo" onClick={() => onNavigate("home")} aria-label="JJT 홈">
        JJT <span>PREMIUM</span>
      </button>
      <nav className="main-nav" aria-label="주 메뉴">
        <button className={page === "home" ? "active" : ""} onClick={() => onNavigate("home")}>홈</button>
        <button className={page === "programs" ? "active" : ""} onClick={() => onNavigate("programs")}>프로그램</button>
        <button onClick={onOpenTrial}>체험 신청</button>
      </nav>
      <button className="mobile-trial" onClick={onOpenTrial}>체험 신청</button>
    </header>
  );
}