import { Box, Container,Button, TextField, Link as MUILink} from "@mui/material";
import {Typography} from "@mui/material";
import React, { useState } from "react";
import { Stack } from "react-bootstrap";
import axios from "axios";
import { Link ,useNavigate} from "react-router-dom";
import '../App.css'

export default function Register()
{
    const[confirmPassword, setConfirmPassword]=useState("");
    const [errors, setErrors] = useState({});
    const [success, setSuccess]=useState({});
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        email:"",
        password:""
    });

    const handleSubmit= async (event) =>{
        event.preventDefault();

        if (formData.password !== confirmPassword){
        setErrors("Password do not match");
        return;
        }

        try{
            const response=await axios.post("http://localhost:5213/api/Inform/Register",{
            email: formData.email,
            password:formData.password,
            });

            setSuccess({form:response.data.message ||'Registered Successfully'});
            setTimeout(() => setSuccess(''), 2000); 
            setFormData({email:"",password:""});
            setConfirmPassword("");
            setErrors({});
            navigate("/Login")
        }
        catch (error)
        {
            const serverMsg = error.response?.data || "Registration failed";
            setErrors ({ form: typeof serverMsg === "string" ? serverMsg : "Registration failed" });
            setTimeout(() => setErrors(''), 2000); 
        }
    };

    return (
        <div className="signup">
            <Box backgroundColor='#e2dede7c' sx={{height:'100%',width:'100%',p:3}}>
                <Container maxWidth="lg" align="center">
                    <Stack direction="row">
                        <Box sx={{margin:'0.5in',width:'400px',outline:'1px  black',backgroundColor:'#ffff',borderRadius:3,boxShadow:4, height:'400px',p:3,mt:8}}>
                            <Typography variant='h4' align='center' sx={{mb:4}}>
                                Sign Up
                            </Typography>
                        
                                <Box component="form" onSubmit={handleSubmit}>
                                <TextField 
                                required
                                label="Email"
                                placeholder="Type email"
                                value={formData.email}
                                onChange={(e)=>setFormData({...formData,email:e.target.value})}
                                error={!!errors.email}
                                helperText={errors.email}
                                sx={{mb:3}}/>
                            

                                <TextField required
                                direction
                                type="password"
                                label="Password"
                                placeholder="Type Password"
                                value={formData.password}
                                onChange={(e)=>setFormData({...formData,password:e.target.value})}
                                error={!!errors.password}
                                helperText={errors.password}
                                sx={{mb:2}}/> 

                                <TextField required
                                direction
                                label="Confirm Password"
                                type="password"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e)=>setConfirmPassword(e.target.value)}
                                sx={{mb:2}}/>

                                <Stack align="center" >
                                <Button  type="submit" variant="contained"  >
                                Sign Up
                                </Button>
                                </Stack>
                                
                                {errors.form &&(<Typography color="error" sx={{mt:3}}>
                                    {errors.form}
                                </Typography>)}

                                {success.form &&(<Typography color="success" sx={{mt:3}}>
                                    {success.form}
                                </Typography>)}

                            
                                <Typography align="center" sx={{mt:2}}>
                                    Already have an account? {" "}
                                    <MUILink component={Link} to="/login" underline="hover">
                                    Login
                                    </MUILink>
                                </Typography>
                            </Box>
                        </Box>
                    </Stack>
                </Container>
            </Box>
        </div>
    );
}

