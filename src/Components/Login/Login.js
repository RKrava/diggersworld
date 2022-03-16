import './Login.css';
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from "react-bootstrap";
import LoginChoose from '../LoginChoose/LoginChoose';
import mainlogoimg from '../../img/diggersworld-logo.png'

export default function Login(props) {
    let [showLoginChoose, setShowLoginChoose] = React.useState(false);

    if(!props.show){
        return null;
    }
    
    return (
        <>
            <div className='login-container'>
                <div className='login-button-container'>
                    <img className="main-logo-img" src={mainlogoimg} alt="diggersworld-logo"/>
                    <Button className='login-button' variant="primary" onClick={() => setShowLoginChoose(!showLoginChoose)}>Login</Button>
                </div>
            </div>
            <LoginChoose
                onLogin={props.onLogin}
                active={showLoginChoose}
                setActive={setShowLoginChoose}
                wax={props.wax}
                anchorLink={props.anchorLink}
                setWaitingActive={props.setWaitingActive}/>
        </>
    )
}
