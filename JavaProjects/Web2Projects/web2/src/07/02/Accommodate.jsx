import React, { useState } from "react";
import "./Accommodate.css"; // CSS 파일 이름에 맞게 수정하세요

function CapacityCounter() {
    const [count, setCount] = useState(9);

    return (
        <div className="app-container">
            <div className="status-card">
                <h1 className="status-text">
                    현재 총 <span className="count">{count}</span>명 수용중입니다.
                </h1>
                <div className="button-group">
                    <button
                        className="btn btn-enter"
                        onClick={() => setCount(Math.max(10, count + 1))}
                    >
                        수용시설에 입장
                    </button>
                    <button
                        className="btn btn-exit"
                        onClick={() => setCount(Math.max(0, count - 1))}
                    >
                        수용시설에서 퇴장
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CapacityCounter;