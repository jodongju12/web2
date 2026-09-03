import React from "react";
import Book from "./Book";


function Library(props) {
    return(
        <div className={"Library-container"}>
            <Book name="처음 만난 Java" numOfPage={300} imgUrl="https://cdn-prod.hanbit.co.kr/books/0d5bc993-3eb4-4c78-a5d4-11b4a80c9af4.png"/>
            <Book name="난생 처음 자바" numOfPage={200} imgUrl="https://cdn-prod.hanbit.co.kr/books/9c90b325-57dd-491b-9579-5a8cbffe3bd1.png"/>
            <Book name="처음 보는 React" numOfPage={500} imgUrl="https://cdn-prod.hanbit.co.kr/books/773fa80e-6c93-43d1-af4e-1a9847410ecf.png"/>
            <Book name="처음 만난 자바스크립트" numOfPage={500} imgUrl="https://cdn-prod.hanbit.co.kr/books/9f40d522-142d-4623-b356-b58138f50eba.png"/>
            <Book name="처음 만난 HTML/CSS" numOfPage={500} imgUrl="https://cdn-prod.hanbit.co.kr/books/9a4f2e5e-8d7c-44ae-aa29-74b9aa3c29d0.png"/>
        </div>


    );
}

export default Library;