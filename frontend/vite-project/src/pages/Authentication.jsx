import React from "react";
import LockOpenIcon from '@mui/icons-material/LockOpen';
import Avatar from '@mui/material/Avatar';
import { pink } from '@mui/material/colors';
import Button from '@mui/material/Button';
import { useState } from "react";
import TextField from '@mui/material/TextField';
                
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
    const [error, setError] = useState(0);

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
                        <TextField id="outlined-basic" name="fullname"
                        label="Full Name" variant="outlined" onChange={(e)=>setFullName(e.target.value)} 
                        required fullWidth sx={purpleFieldSx} />
                    </div>:""}

                    <div className="inputField">
                        <TextField id="outlined-basic" name="username"
                        label="Username" variant="outlined" onChange={(e)=>setUserName(e.target.value)}
                        required fullWidth sx={purpleFieldSx} />
                    </div>

                    <div className="inputField">
                        <TextField id="outlined-basic" name="password"
                        label="Password" variant="outlined" onChange={(e)=>setPassword(e.target.value)}
                        required fullWidth sx={purpleFieldSx} />
                    </div>

                    <div className="submitButton">
                        <Button variant="contained" sx={{bgcolor:"#69399e"}} fullWidth>
                            {formState===0?<p>SignIn</p>:<p>SignUp</p>}</Button>
                    </div>
                     
                </div>
            </div>
    )
};