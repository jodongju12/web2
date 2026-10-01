import React from "react";

import Notification from "./Notification";

import "./Notification.css";

const reservedNotifications = [

    {

        id: 1,

        message: "chama no chama"

    },

    {

        id: 2,

        message: "L을 가져가"

    },

    {

        id: 3,

        message: "크리스 크로스"

    },

    {

        id: 4,

        message: "크림치즈허니"

    },

    {

        id: 5,

        message: "측면대 측면"

    }

];

class NotificationList extends React.Component {

    constructor(props) {

        super(props);

        this.state = {

            notifications: []

        };

    }

    componentDidMount() {

        this.timer = setInterval(() => {

            const { notifications } = this.state;

            if (notifications.length < reservedNotifications.length) {

                const index = notifications.length;

                this.setState({

                    notifications: [

                        ...notifications,

                        reservedNotifications[index]

                    ]

                });

            } else {

                clearInterval(this.timer);

            }

        }, 3000);

    }

    componentWillUnmount() {

        if (this.timer) {

            clearInterval(this.timer);

        }

    }

    render() {

        return (
            <div className="battle-container">
                <div className="battle-screen">
                    <div className="battle-header">
                        <div className="battle-top-text">전투 지역</div>
                        <h1 className="battle-main-title">고대 전장</h1>
                        <p className="battle-sub-text">용사의 상태창 / 전투 메시지</p>
                    </div>

                    <div className="status-panel">
                        <div className="status-box">
                            <span className="status-label">LV</span>
                            <span className="status-value">15</span>
                        </div>

                        <div className="status-box hp-box">
                            <span className="status-label">HP</span>
                            <div className="hp-bar">
                                <div className="hp-fill"></div>
                            </div>
                        </div>

                        <div className="status-box mp-box">
                            <span className="status-label">MP</span>
                            <div className="mp-bar">
                                <div className="mp-fill"></div>
                            </div>
                        </div>
                    </div>

                    <div className="log-panel">
                        <div className="log-title">[ 시스템 메시지 / 전투 로그 ]</div>

                        <div className="notification-list">

                            {this.state.notifications.map((notification) => {

                                return (
                                    <Notification

                                        key={notification.id}

                                        id={notification.id}

                                        message={notification.message}

                                    />

                                );

                            })}
                        </div>
                    </div>
                </div>
            </div>

        );

    }

}

export default NotificationList;
