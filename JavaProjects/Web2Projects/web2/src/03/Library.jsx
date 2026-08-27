import React from "react";
import Book from "./Book";


function Library() {
    return(
        <div>
            <Book name="처음 만난 Java" num0fPage={300}/>
            <Book name="난생 처음 자바" num0fPage={200}/>
            <Book name="처음 보는 React" num0fPage={500}/>
        </div>


    );
}

export default Library;