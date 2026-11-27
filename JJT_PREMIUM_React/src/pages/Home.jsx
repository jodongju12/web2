import React from "react";
import { programs } from "../data";
import ProgramCard from "../components/ProgramCard";

export default function Home({ onNavigate, onOpenTrial }) {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">JIU-JITSU · DISCIPLINE · PRECISION</p>
            <h1>강함은 증명하는 것이 아니라<br /><span>인내</span>하는 것입니다.</h1>
            <p className="hero-copy">70kg의 정교한 기술로 100kg의 중량을 압도하는<br className="desktop-break" /> 최상위 주짓수 시스템을 경험하세요.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={onOpenTrial}>프리미엄 체험 신청 <span>↗</span></button>
              <button className="button button-ghost" onClick={() => onNavigate("programs")}>프로그램 살펴보기</button>
            </div>
          </div>
          <div className="hero-index"><span>01</span> / 02</div>
          <div className="hero-side-label">JJT PREMIUM ACADEMY</div>
        </section>

        <section className="intro-strip">
          <span>BUILT THROUGH PATIENCE</span>
          <p>기술은 정교하게, 태도는 단단하게.</p>
          <span>EST. 2026</span>
        </section>

        <section className="content-section home-programs">
          <div className="section-heading">
            <div><p className="eyebrow">OUR CURRICULUM</p><h2>수련 프로그램</h2></div>
            <button className="text-link" onClick={() => onNavigate("programs")}>전체 프로그램 보기 <span>↗</span></button>
          </div>
          <div className="program-grid">
            {programs.map((program) => <ProgramCard key={program.id} program={program} onTrial={onOpenTrial} />)}
          </div>
        </section>

        <section className="statement-section">
          <p className="eyebrow">MORE THAN A MARTIAL ART</p>
          <h2>한계를 마주하고,<br /><span>한 단계 더 나아가다.</span></h2>
          <p>JJT PREMIUM은 반복되는 수련 속에서 자신만의 해답을 찾아가는 과정을 중요하게 생각합니다.</p>
          <button className="button button-primary" onClick={onOpenTrial}>나의 첫 수련 시작하기 <span>↗</span></button>
        </section>
      </main>
    </>
  );
}