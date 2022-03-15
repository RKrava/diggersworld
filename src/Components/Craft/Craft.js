import './Craft.css';
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Craft(props) {
    return (
        <div className={props.active ? "modal-wrapper active" : "modal-wrapper"} onClick={() => props.setActive(false)}>
            <div className={props.active ? "modal-container active" : "modal-container"} onClick={e => e.stopPropagation()}>
                Craft
            </div>
        </div>
    )
}