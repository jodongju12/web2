import React from "react";
import Card from "./Card";

function ProfileCard() {
    const profiles = [
        {
            title: "Inje Lee",
            backgroundColor: "#4ea04e",
            messages: [
                "안녕하세요, 소플입니다.",
                "저는 리액트를 사용해서 개발하고 있습니다."
            ]
        },
        {
            title: "Kim",
            backgroundColor: "#4e80a0",
            messages: [
                "안녕하세요, 김철수입니다.",
                "저는 컴퓨터공학을 공부하고 있습니다."
            ]
        },
        {
            title: "Park",
            backgroundColor: "#a04e80",
            messages: [
                "안녕하세요, 박영희입니다.",
                "저는 웹 개발에 관심이 있습니다."
            ]
        }
    ];

    return (
        <div>
            {profiles.map((profile, index) => (
                <Card
                    key={index}
                    title={profile.title}
                    backgroundColor={profile.backgroundColor}
                >
                    {profile.messages.map((message, i) => (
                        <p key={i}>{message}</p>
                    ))}
                </Card>
            ))}
        </div>
    );
}

export default ProfileCard;