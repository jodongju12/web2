
import React from "react";
import "./AttendanceCardBook.css";

// 학생 사진 불러오기
import student1 from "./student_profile_images/student1.png";
import student2 from "./student_profile_images/student2.png";
import student3 from "./student_profile_images/student3.png";
import student4 from "./student_profile_images/student4.png";

// 학생 데이터
const students = [
    {
        id: 1,
        name: "박준혁",
        grade: 1,
        major: "컴공",
        image: student1,
    },
    {
        id: 2,
        name: "김신우",
        grade: 1,
        major: "스포츠과학",
        image: student2,
    },
    {
        id: 3,
        name: "김시형",
        grade: 0,
        major: "경영학과",
        image: student3,
    },
    {
        id: 4,
        name: "신승윤",
        grade: 1,
        major: "예체능",
        image: student4,
    },
];

function AttendanceBook() {

    // 출석 통계 계산
    const presentCount = students.filter(
        (student) => student.grade !== 0
    ).length;

    const absentCount = students.filter(
        (student) => student.grade === 0
    ).length;

    return (
        <div className="attendance-container">

            {/* 상단 제목 */}
            <header className="attendance-header">

                <span className="header-label">
                    STUDENT MANAGEMENT SYSTEM
                </span>

                <h1>학생 출석부</h1>

                <p>
                    학생들의 정보와 출석 현황을 확인하세요.
                </p>

            </header>

            {/* 출석 통계 */}
            <div className="attendance-summary">

                <div className="summary-box">
                    <span>전체 학생</span>
                    <strong>{students.length}</strong>
                </div>

                <div className="summary-box">
                    <span>출석</span>
                    <strong>{presentCount}</strong>
                </div>

                <div className="summary-box">
                    <span>미등록</span>
                    <strong>{absentCount}</strong>
                </div>

            </div>

            {/* 학생 카드 */}
            <div className="card-container">

                {students.map((student) => (

                    <div
                        className="student-card"
                        key={student.id}
                    >

                        {/* 카드 상단 */}
                        <div className="card-top">

                            <span className="student-number">
                                NO. {String(student.id).padStart(2, "0")}
                            </span>

                            <span
                                className={
                                    student.grade === 0
                                        ? "status absent"
                                        : "status present"
                                }
                            >
                                {student.grade === 0
                                    ? "미등록"
                                    : "출석"}
                            </span>

                        </div>

                        {/* 학생 프로필 사진 */}
                        <div className="profile-image-box">

                            <img
                                src={student.image}
                                alt={`${student.name} 프로필`}
                                className="profile-image"
                            />

                        </div>

                        {/* 학생 이름 */}
                        <h2>{student.name}</h2>

                        <p className="student-description">
                            STUDENT PROFILE
                        </p>

                        {/* 학생 상세 정보 */}
                        <div className="student-info">

                            <div>
                                <span>학번</span>
                                <strong>{student.id}</strong>
                            </div>

                            <div>
                                <span>학년</span>
                                <strong>{student.grade}</strong>
                            </div>

                            <div>
                                <span>전공</span>
                                <strong>{student.major}</strong>
                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* 하단 문구 */}
            <footer className="attendance-footer">
                STUDENT ATTENDANCE MANAGEMENT
            </footer>

        </div>
    );
}

export default AttendanceBook;
