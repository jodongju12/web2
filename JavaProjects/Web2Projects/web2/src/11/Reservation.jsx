
import React, { useState } from "react";
import "./Reservation.css";

function Reservation() {
    const [haveBreakfast, setHaveBreakfast] = useState(true);
    const [numberOfGuest, setNumberOfGuest] = useState(1);

    const handleSubmit = (event) => {
        event.preventDefault();

        alert(
            `아침 식사 여부: ${haveBreakfast ? "신청" : "미신청"}, 방문객 수: ${numberOfGuest}명`
        );
    };

    return (
        <div className="reservation-container">

            <div className="reservation-card">

                {/* 상단 아이콘 */}
                <div className="reservation-icon">
                    🏨
                </div>

                {/* 제목 */}
                <div className="reservation-header">
                    <span>HOTEL MANAGEMENT SYSTEM</span>
                    <h1>예약 신청</h1>
                    <p>편안한 여행을 위한 예약 정보를 입력하세요.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* 아침 식사 */}
                    <div className="reservation-section">

                        <label className="section-title">
                            아침 식사 여부
                        </label>

                        <div className="breakfast-box">

                            <div className="breakfast-info">
                                <span className="breakfast-icon">
                                    🍳
                                </span>

                                <div>
                                    <strong>조식 서비스</strong>
                                    <p>아침 식사를 신청하시겠습니까?</p>
                                </div>
                            </div>

                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={haveBreakfast}
                                    onChange={(event) => {
                                        setHaveBreakfast(
                                            event.target.checked
                                        );
                                    }}
                                />

                                <span className="slider"></span>
                            </label>

                        </div>

                        <p className="choice-text">
                            현재 상태: {haveBreakfast ? "조식 신청" : "조식 미신청"}
                        </p>

                    </div>

                    {/* 방문객 수 */}
                    <div className="reservation-section">

                        <label className="section-title">
                            방문객 수
                        </label>

                        <div className="guest-box">

                            <span className="guest-icon">
                                👥
                            </span>

                            <input
                                type="number"
                                min="1"
                                max="20"
                                value={numberOfGuest}
                                onChange={(event) => {
                                    setNumberOfGuest(
                                        event.target.value
                                    );
                                }}
                                required
                            />

                            <span className="guest-unit">
                                명
                            </span>

                        </div>

                        <p className="help-text">
                            예약할 방문객 인원을 입력하세요.
                        </p>

                    </div>

                    {/* 예약 정보 요약 */}
                    <div className="reservation-summary">

                        <h3>예약 정보 확인</h3>

                        <div>
                            <span>아침 식사</span>
                            <strong>
                                {haveBreakfast ? "신청" : "미신청"}
                            </strong>
                        </div>

                        <div>
                            <span>방문객 수</span>
                            <strong>
                                {numberOfGuest || 0}명
                            </strong>
                        </div>

                    </div>

                    {/* 제출 버튼 */}
                    <button
                        type="submit"
                        className="reservation-button"
                    >
                        예약 신청하기 →
                    </button>

                </form>

                <div className="reservation-footer">
                    THANK YOU FOR CHOOSING OUR HOTEL
                </div>

            </div>

        </div>
    );
}

export default Reservation;
