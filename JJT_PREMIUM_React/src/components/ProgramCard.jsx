import React, { useState } from "react";

export default function ProgramCard({ program, onTrial }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={`program-card ${expanded ? "expanded" : ""}`}>
      <button className="card-main" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
        <span className="card-number">{program.number} / PROGRAM</span>
        <span className="card-title">{program.title}</span>
        <span className="card-english">{program.english}</span>
        <span className="card-description">{program.description}</span>
        <span className="card-more">{expanded ? "상세 정보 닫기 −" : "커리큘럼 자세히 보기 +"}</span>
      </button>
      {expanded && (
        <div className="card-detail">
          <p><strong>대상</strong>{program.target}</p>
          <p><strong>주요 내용</strong>{program.contents}</p>
          <button className="text-link" onClick={onTrial}>이 프로그램 체험 신청 <span>↗</span></button>
        </div>
      )}
    </article>
  );
}