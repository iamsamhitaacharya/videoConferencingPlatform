import React from "react";
import "../App.css";
export default function LandingPage(){
    return(
        <div className="landingPageContainer">
            <nav>
              <div className="navHeader"><h2>Horizon Video Connect</h2></div>
              <div className="navList">
                <p>Join as Guest</p>
                <a href="/auth">Register</a>
                <button><a href="/auth">Login</a></button>
              </div>
            </nav>

            <div className="landingMainContainer">
            <div>
                <h1><span style={{color:"#FF9839"}}>Connect</span> with your loved ones, <br></br><span>anywhere</span></h1>
                <p>Bridge every distance with a crystal clear video calls and instant chats</p>
                <button>Get Started</button>
            </div>
            <div><img src="/mobile.png"/></div>
            </div>
        </div>


    )
};