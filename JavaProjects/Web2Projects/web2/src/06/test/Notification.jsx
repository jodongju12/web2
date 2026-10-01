import React from "react";
import "./Notification.css";

function Notification(props) {
    return (
        <div className="battle-log-card">
            <div className="battle-icon">⚔</div>

            <div className="battle-content">
                <div className="battle-title">
                    전투 로그 #{props.id}
                </div>

                <div className="battle-message">
                    {props.message}
                </div>
            </div>
        </div>
    );
}

export default Notification;