import React from "react";
import LockOpenIcon from '@mui/icons-material/LockOpen';
import Avatar from '@mui/material/Avatar';
import { pink } from '@mui/material/colors';
import Button from '@mui/material/Button';
import { useState } from "react";
import TextField from '@mui/material/TextField';
import {useContext} from "react";
import Alert from '@mui/material/Alert';
import { AuthContext } from "../contexts/AuthContext.jsx";
import Snackbar from '@mui/material/Snackbar';
                
const purpleFieldSx = {
  '& label.Mui-focused': {
    color: '#69399e',
  },
  '& .MuiOutlinedInput-root': {
    '&.Mui-focused fieldset': {
      borderColor: '#69399e',
    },
  },
};
export default function Authentication(){

    const [formState, setFormState] = useState(0);
    const [fullName, setFullName] = useState("");
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState();
    const [message, setMessage] = useState();

    const {handleRegister, handleLogin} = useContext(AuthContext);

    let handleAuth = async () => {
        setError("");
        try{
            if(formState === 0){
                let result = await handleLogin(userName, password);
            }else if(formState === 1){
                let result = await handleRegister(fullName, userName, password);
                setMessage(result);
                console.log(result);
                setError("");
                setFormState(0);
                setPassword("");
            }
        }catch(err){
            let message = err.response.data.message;
            setError(message);
            // setTimeout(() => setError(""), 2000); //to use only alert instead of snackbar
        }
    }
    return ( 
            <div className="authenticationContainer">
                
                <div className="imageContainer"></div>

                <div className="formContainer">

                    <div className="Avatar">
                    <Avatar sx={{ bgcolor:"#69399e" }}>
                            <LockOpenIcon />
                    </Avatar></div>

                    <div className="buttonGroup">

                        <Button  variant={formState===0 ? "contained": ""} 
                        onClick = {()=>{setFormState(0)}} 
                        sx={{bgcolor:formState === 0?"#69399e": ""}}>Sign In</Button>

                        <Button variant={formState===1? "contained": ""} 
                        onClick={()=>{setFormState(1)}}  
                        sx={{bgcolor:formState===1?"#69399e": ""}}>Sign Up</Button>
                    
                    </div>

                    {formState==1?<div className="inputField">
                        <TextField id="outlined-basic" name="fullname" value={fullName}
                        label="Full Name" variant="outlined" onChange={(e)=>setFullName(e.target.value)} 
                        required fullWidth sx={purpleFieldSx} />
                    </div>:""}

                    <div className="inputField">
                        <TextField  name="username" value={userName}
                        label="Username" variant="outlined" onChange={(e)=>setUserName(e.target.value)}
                        required fullWidth sx={purpleFieldSx} />
                    </div>

                    <div className="inputField">
                        <TextField  name="password" value={password}
                        label="Password" variant="outlined" onChange={(e)=>setPassword(e.target.value)}
                        required fullWidth sx={purpleFieldSx} />
                    </div>

                     <Snackbar open={Boolean(error)}
                         autoHideDuration={4000}
                            onClose={() => setError("")}>
                            <Alert severity="error" onClose={() => setError("")}>
                                        {error}
                            </Alert>
                    </Snackbar>
                    <Snackbar open={Boolean(message)}
                         autoHideDuration={4000}
                            onClose={() => setMessage("")}>
                            <Alert severity="success" onClose={()=> setMessage("")}>
                                        {message}
                            </Alert>
                    </Snackbar>

                    <div className="submitButton">
                        <Button variant="contained" sx={{bgcolor:"#69399e"}} fullWidth onClick={handleAuth}>
                            {formState===0?<p>Login</p>:<p>Register</p>}</Button>
                    </div>
                     
                </div>
            </div>
    )
};