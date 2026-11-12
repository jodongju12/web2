
import React, { useState } from "react";
import "./Calculator.css";

// 물의 끓는점 판정 컴포넌트
function BoilingVerdict(props) {
    const celsius = props.celsius;

    if (celsius === "") {
        return <span>온도를 입력해 주세요.</span>;
    }

    if (isNaN(celsius)) {
        return <span>올바른 온도를 입력해 주세요.</span>;
    }

    if (celsius >= 100) {
        return (
            <span>
                🔥 물이 끓습니다!
            </span>
        );
    }

    return (
        <span>
            ❄️ 아직 물이 끓지 않습니다.
        </span>
    );
}

// 메인 계산기 컴포넌트
function Calculator(props) {

    const [temperature, setTemperature] = useState("");

    // 입력값 변경
    const handleChange = (event) => {
        setTemperature(event.target.value);
    };

    // 입력값 초기화
    const handleReset = () => {
        setTemperature("");
    };

    // 숫자 변환
    const numericTemperature =
        temperature.trim() === ""
            ? ""
            : Number(temperature);

    return (
        <div className="calculator-container">

            <h1 className="calculator-title">
                🌡️ Temperature Calculator
            </h1>

            <p className="calculator-description">
                섭씨 온도를 입력하고 물의 끓는점을 확인하세요.
            </p>

            <fieldset className="temperature-field">

                <legend>섭씨 온도를 입력하세요</legend>

                <input
                    className="temperature-input"
                    type="number"
                    value={temperature}
                    onChange={handleChange}
                    placeholder="온도 입력 (℃)"
                    step="any"
                />

                <p className="temperature-unit">
                    Celsius (℃)
                </p>

                <div className="verdict-box">
                    <BoilingVerdict
                        celsius={numericTemperature}
                    />
                </div>

                <button
                    className="reset-button"
                    onClick={handleReset}
                >
                    ↻ 초기화
                </button>

            </fieldset>

            <div className="temperature-info">

                <div className="info-card">
                    <span>🌡️</span>
                    <p>현재 입력 온도</p>
                    <strong>
                        {temperature === ""
                            ? "--"
                            : `${temperature} ℃`}
                    </strong>
                </div>

                <div className="info-card">
                    <span>💧</span>
                    <p>물의 끓는점</p>
                    <strong>100 ℃</strong>
                </div>

            </div>

            <p className="calculator-footer">
                Temperature Checker | React Project
            </p>

        </div>
    );
}

export default Calculator;
