import React, { useState } from "react";
import { programs } from "../data";

export default function TrialModal({ open, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState("fundamentals");

  if (!open) return null;

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      window.alert("모든 필수 항목을 입력해 주세요.");
      return;
    }
    const selected = programs.find((item) => item.id === program);
    window.alert(
      `프리미엄 체험 예약 신청이 접수되었습니다.\\n\\n신청자: ${name.trim()}님\\n선택 프로그램: ${selected.title} (${selected.english})\\n연락처: ${phone.trim()}\\n\\n※ 실제 예약 전송 기능은 연결되어 있지 않은 데모입니다.`
    );
    setName("");
    setPhone("");
    setProgram("fundamentals");
    onClose();
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="trial-modal" role="dialog" aria-modal="true" aria-labelledby="trial-title">
        <button className="modal-close" onClick={onClose} aria-label="모달 닫기">×</button>
        <p className="eyebrow">START YOUR JOURNEY</p>
        <h2 id="trial-title">PREMIUM <span>체험 신청</span></h2>
        <p className="modal-description">정보를 입력하시면 체험 신청 내용을 확인할 수 있습니다.</p>
        <form onSubmit={handleSubmit}>
          <label className="form-field">
            <span>성명</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름을 입력하세요" required />
          </label>
          <label className="form-field">
            <span>연락처</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="연락처를 입력하세요" required />
          </label>
          <label className="form-field">
            <span>희망 프로그램</span>
            <select value={program} onChange={(e) => setProgram(e.target.value)}>
              {programs.map((item) => <option key={item.id} value={item.id}>{item.title} ({item.english})</option>)}
            </select>
          </label>
          <button className="button button-primary submit-button" type="submit">무료 체험 세션 예약하기 <span>↗</span></button>
        </form>
      </section>
    </div>
  );
}