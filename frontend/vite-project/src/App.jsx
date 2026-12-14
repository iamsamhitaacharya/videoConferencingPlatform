import "./App.css";
import {Route, BrowserRouter as Router, Routes} from "react-router-dom";
import LandingPage from "./pages/Landing.jsx";
import AuthenticationPage from "./pages/Authentication.jsx";
import {AuthProvider} from "./contexts/AuthContext.jsx";


export default function App(){
    return (
        <div className="App">
            <Router>
                <AuthProvider>
                    <Routes>
                        <Route path = "/" element = {<LandingPage/>}/>
                        <Route path = "/auth" element = {<AuthenticationPage/>}/>
                    </Routes>
                </AuthProvider>
            </Router>
        </div>
    )
};