import axios from "axios";
import { createContext } from "react";
import useNavigate from "react-router-dom";
import { useState, useContext } from "react";

export const AuthContext = createContext({});

const client = axios.create({
    baseURL:"http://localhost:8000/api/v1/users"
});

export const AuthProvider = ({children}) => {
    const authContext = useContext(AuthContext);

    const[userData, setUserData] = useState(authContext);

    export const handleRegister = async (fullName, userName, password ) => {
        try{
            request = await client.post("/register", {
                name:fullName,
                username: userName,
                password: password
            });
            if (request.status === httpStatus.CREATED){
                return request.data.message;
            }
        }catch(err){
            throw err;
        }
    }

    export const handleLogin = async(userName, password) => {
        try{
            request = await client.post("/login", {
                username:userName,
                password:password
            });
            if(request.status === httpStatus.OK){
                localStorage.setItem("token", request.data.token);
            }
        }catch(err){
            throw err;
        }
    }

    const router = useNavigate();
    const data={
        userData, setUserData, handleRegister
    }

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider> 
    )
}

