import {  Link } from 'react-router-dom';
import '../App.css';
import { Box,Button, Typography ,Link as MUILink} from '@mui/material';

export default function Front() {
    return(
        <div className="front">
            <Box sx={{height:'100%',width:'100%',p:2}}>
                <Box sx={{display:'flex',gap:2,paddingRight:5,justifyContent:'flex-end'}}>
                        <MUILink component={Link} to={'/Login'}>
                          <Button variant='contained' sx={{ backgroundColor:'#ccd2eec7',color:'black'}}> 
                            Login
                         </Button>
                        </MUILink>
                        <MUILink component={Link} to={'/Register'} >
                          <Button variant='contained'sx={{backgroundColor:'#ccd2eec7',color:'black'}}> 
                            Register
                       </Button>
                        </MUILink>
                </Box>
                <Typography align='center' variant='h2'sx={{padding:30,color:'red'}} >
                   NNNGGGEEEE
                </Typography>
            </Box>
            
        </div>
    );
}