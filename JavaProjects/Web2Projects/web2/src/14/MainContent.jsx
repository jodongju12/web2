import { useContext } from "react";
import ThemeContext from "./ThemeContext";
import "./MainContent.css";

function MainContent(props) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isLight = theme === "light";

    const projects = [
        {
            tag: "Java / Swing / JDBC",
            title: "도서관리 시스템",
            desc: "도서 검색, 신규 등록, 정보 수정 및 삭제 기능을 갖춘 데스크톱 관리 애플리케이션입니다.",
        },
        {
            tag: "Database / ERD",
            title: "주짓수 도장 관리 DB",
            desc: "회원, 사범, 수업 등록, 출결, 결제 및 승급 이력을 체계화한 관계형 데이터베이스 설계 프로젝트입니다.",
        },
        {
            tag: "React / Context API",
            title: "다크모드 지원 웹 포트폴리오",
            desc: "React Context를 활용해 전역 테마 상태를 관리하고 부드러운 UI 전환을 구현한 웹사이트입니다.",
        },
    ];

    const skills = ["Java", "Spring Boot", "MySQL", "React", "JavaScript", "HTML/CSS", "Git"];

    return (
        <div className={`page-wrapper ${theme}`}>
            {/* 상단 내비게이션 바 */}
            <header className="navbar">
                <div className="logo">DEV.PORTFOLIO</div>
                <nav className="nav-links">
                    <a href="#about">소개</a>
                    <a href="#projects">프로젝트</a>
                    <a href="#skills">기술 스택</a>
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        {isLight ? "🌙 다크 모드" : "☀️ 라이트 모드"}
                    </button>
                </nav>
            </header>

            {/* 메인 컨테이너 */}
            <main className="main-container">
                {/* 히어로(소개) 섹션 */}
                <section id="about" className="hero-section">
                    <span className="status-badge">
                        {isLight ? "☀️ LIGHT THEME ACTIVE" : "🌙 DARK THEME ACTIVE"}
                    </span>
                    <h1 className="hero-title">
                        문제를 구조화하고 해결하는<br />
                        <span className="highlight">풀스택 개발자</span>입니다.
                    </h1>
                    <p className="hero-subtitle">
                        탄탄한 데이터베이스 설계와 직관적인 사용자 인터페이스를 결합하여
                        실사용자에게 가치 있는 소프트웨어를 만듭니다.
                    </p>
                    <div className="hero-actions">
                        <a href="#projects" className="primary-btn">프로젝트 둘러보기</a>
                        <button className="secondary-btn" onClick={toggleTheme}>
                            테마 전환하기
                        </button>
                    </div>
                </section>

                {/* 프로젝트 섹션 */}
                <section id="projects" className="section">
                    <h2 className="section-title">주요 프로젝트</h2>
                    <div className="project-grid">
                        {projects.map((item, idx) => (
                            <div className="project-card" key={idx}>
                                <span className="project-tag">{item.tag}</span>
                                <h3 className="project-title">{item.title}</h3>
                                <p className="project-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 기술 스택 섹션 */}
                <section id="skills" className="section">
                    <h2 className="section-title">기술 스택</h2>
                    <div className="skill-list">
                        {skills.map((skill, idx) => (
                            <span className="skill-chip" key={idx}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            </main>

            {/* 하단 푸터 */}
            <footer className="footer">
                <p>© 2026 DEV.PORTFOLIO. Built with React & ThemeContext.</p>
            </footer>
        </div>
    );
}

export default MainContent;