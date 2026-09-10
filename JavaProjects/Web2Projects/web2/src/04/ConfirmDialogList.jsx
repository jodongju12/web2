import React from "react";
import ConfirmDialog from "./ConfirmDialog";

function ConfirmDialogList() {
    return(
        <div className={'div-bg-ivory'}>
            <p>{props.children}을 확인한 후 버튼을 눌러주세요.</p>
            <ConfirmDialog>내용</ConfirmDialog><br/><br/>
            <ConfirmDialog>방송</ConfirmDialog><br/><br/>
            <ConfirmDialog>게시글</ConfirmDialog><br/><br/>
        </div>
    );

}

export default ConfirmDialogList;