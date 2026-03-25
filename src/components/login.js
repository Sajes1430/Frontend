import { Alert, Box,Button ,TextField,Typography, Link as MUILink} from '@mui/material';
import axios from 'axios';
import React, { useState } from 'react';
import {  Stack } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';
import './ForgotPassword.js';


function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess]=useState({});
  const navigate = useNavigate();


  const Api_url=  'http://localhost:5213/api/Inform/login'
  const loginUser = async (email, password) => {
    const response = await axios.post(Api_url, {
      Email: email,
      Password: password
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
    return response.data;
  };

   const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
    } else {
      setErrors({});
      try{
        await loginUser(email,password);
        setSuccess({form:'Success!Log in Successfully.'})
        setTimeout(() => setSuccess({}), 2000); 
        setErrors({});
        navigate('/AppForm');
      }
      catch(error)
      {
        console.error(error.response?.data);
        setErrors({form:'Log in failed. Please try again'});
        setTimeout(() => setErrors({}), 2000); 
        setErrors({});
      }
    }
  };

  return (
  <div className='bg'>
    <Box align='center' backgroundColor="#ffffff60"sx={{height:'100%',width:'100%',p:3}}>
        <Box  sx={{mt:15,boxShadow:'4',borderRadius:2, outline:'px solid gray', backgroundColor:'#fff', width:'450px', height:'400px', p:2,display:'flex',flexDirection:'column',justifyContent:'center'}}>
          <Typography variant='h4'align='center'sx={{mb:2,fontFamily:"Roboto"}}>
            Login
            </Typography>
              <Box component="form" onSubmit={handleSubmit}>
                  <Stack align='center'/>
                    <TextField required
                      margin="normal"
                      label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={!!errors.email}
                        helperText={errors.email}
                        sx={{mt:1}}
                      />
                
                    <Stack align='center'>
                      <TextField 
                      label="Password"
                      margin='normal'
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={!!errors.password}
                        required
                        helperText={errors.password}
                        sx={{mt:2,marginBottom:'10'}}
                      />
                    </Stack>

                    <Stack align='left'>
                      <Typography fontSize={'13px'} sx={{paddingLeft:'1.25in'}}>
                        Forgot Password?
                         <MUILink component={Link} to={'/ForgotPassword'} underline='hover'>Click here</MUILink>
                      </Typography>
                      <></>
                    </Stack>
                    <Box align="center"sx={{mt:3}}>
                        <Button
                          type="submit"
                          variant="contained"
                          sx={{ display: 'block', mx: 'auto',width: 80, height:35, fontSize:'13px',mt:3 }}
                        >
                          Login
                        </Button>   
                        </Box> 
                
                    {errors.form && (<Alert severity="error" sx={{mt:2}}>
                      {errors.form}
                      </Alert>)}

                      {success.form && (<Alert severity="success"sx={{mt:2}}>
                        {success.form}
                        </Alert>)}
                </Box>   
            </Box>
          </Box>
        </div>
  );
}

export default Login;
