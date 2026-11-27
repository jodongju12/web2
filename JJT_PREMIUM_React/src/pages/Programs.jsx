import React from "react";
import { programs } from "../data";
import ProgramCard from "../components/ProgramCard";

export default function Programs({ onOpenTrial }) {
  return (
    <main className="programs-page">
      <section className="page-hero">
        <p className="eyebrow">TRAIN WITH PURPOSE</p>
        <h1>수련 프로그램<span>.</span></h1>
        <p>기초부터 실전 응용까지, 목표와 레벨에 맞춘 체계적인 커리큘럼</p>
        <div className="page-hero-line"><span>JJT PREMIUM ACADEMY</span><span>PROGRAM / 02</span></div>
      </section>
      <section className="content-section program-detail-section">
        <div className="section-heading">
          <div><p className="eyebrow">FIND YOUR SYSTEM</p><h2>나에게 맞는 수련을 선택하세요</h2></div>
          <p className="section-caption">카드를 선택하면 상세 커리큘럼을 확인할 수 있습니다.</p>
        </div>
        <div className="program-grid program-grid-page">
          {programs.map((program) => <ProgramCard key={program.id} program={program} onTrial={onOpenTrial} />)}
        </div>
      </section>
      <section className="program-cta">
        <div><p className="eyebrow">YOUR FIRST CLASS</p><h2>첫 수련은 가볍게,<br />성장은 꾸준하게.</h2></div>
        <button className="button button-primary" onClick={onOpenTrial}>무료 체험 신청 <span>↗</span></button>
      </section>
    </main>
  );
}