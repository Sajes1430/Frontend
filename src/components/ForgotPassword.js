import { Box, Button,TextField, Typography } from "@mui/material";
import React from "react";
import '../App.css'

export default function ForgotPassword() {
return(
     <Box align='center' sx={{width:'100%',height:'670px',overflow:'hidden',backgroundColor:'#131111ff'}}>
            <div className="forgot">
                <Box 
                sx={{align:'center',
                mt:20,
                boxShadow:'4',
                borderRadius:2,
                backgroundColor:'#f1e7e7b4', 
                width:'450px',
                height:'250px', 
                p:3,
                display:'flex',
                flexDirection:'column',
                justifyContent:'flex-start',
                alignItems: 'center', 
                }}>
                
                <Typography variant="h4" sx={{mb:2,mt:2}}>
                    Forgot Password</Typography>
                <Box sx={{ width: '100%' }}> 
                <Typography sx={{ fontSize: '18px', textAlign: 'left',mb:1 }}>
                    Enter your Email
                </Typography>
                </Box>
                <TextField
                fullWidth
                required
                label='Email'
                type="email"
                placeholder="Type email"/>

                <Button fullWidth
                type="submit"
                variant="contained"
                sx={{mt:2}}>
                    Continue
                </Button>

                </Box>
            </div>
        </Box>
    );

}
