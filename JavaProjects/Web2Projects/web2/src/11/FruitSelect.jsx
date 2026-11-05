
import React, { useState } from "react";
import "./FruitSelect.css";

function FruitSelect() {
    const [value, setValue] = useState("");

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (value === "") {
            alert("과일을 선택해주세요!");
            return;
        }

        alert("선택한 과일: " + value);
    };

    return (
        <div className="fruit-container">

            <div className="fruit-card">

                <div className="fruit-icon">
                    🍉
                </div>

                <h1>Fruit Select</h1>

                <p className="fruit-subtitle">
                    나만의 과일을 선택해 보세요!
                </p>

                <form onSubmit={handleSubmit}>

                    <label className="fruit-label">
                        과일을 선택하세요.
                    </label>

                    <select
                        value={value}
                        onChange={handleChange}
                        className="fruit-select"
                    >
                        <option value="">과일 선택하기</option>
                        <option value="apple">🍎 사과</option>
                        <option value="banana">🍌 바나나</option>
                        <option value="grapes">🍇 포도</option>
                        <option value="melon">🍈 참외</option>
                    </select>

                    <div className="selected-fruit">
                        {value === "apple" && "🍎 사과를 선택했습니다!"}
                        {value === "banana" && "🍌 바나나를 선택했습니다!"}
                        {value === "grapes" && "🍇 포도를 선택했습니다!"}
                        {value === "melon" && "🍈 참외를 선택했습니다!"}
                        {value === "" && "아직 선택된 과일이 없습니다."}
                    </div>

                    <button
                        type="submit"
                        className="fruit-button"
                    >
                        과일 선택 완료
                    </button>

                </form>

                <div className="fruit-footer">
                    MY FAVORITE FRUIT
                </div>

            </div>

        </div>
    );
}

export default FruitSelect;
