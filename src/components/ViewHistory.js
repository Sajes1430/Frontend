// Filename - pages/about.js

import { Typography,Box, Link as MUILink} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import {  Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import ArrowBackwardIcon from '@mui/icons-material/ArrowBack';

export default function ViewHistory() {
    const tdStyle={padding: '8px', border:'1px solid black'};
    const [submittedData,setSubmittedData]=useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5213/api/Inform/users")
        .then(res=>{setSubmittedData(res.data)})
        .catch(err=>console.error(err));
    },[]);

    return (
    <Container sx={{maxWidth:"sm"}}  >
      <Box sx={{mt:5 , p:3, borderRadius: 2}}>
        <Typography variant="h3" align="center"fontFamily='serif'fontStyle='oblique'>
          Data History 
        </Typography>
        <Box sx={{ mt:2, mb:2, width:'9%',paddingLeft:'4px',marginLeft:'1.5in', border:'1px dotted blue',borderRadius:1}}>
            <MUILink component={Link} to="/AppForm" underline='hover'fontSize='15px' sx={{ml: 0 }}>
                <ArrowBackwardIcon fontSize="lg"/>View App Form
            </MUILink>
        </Box>
        <table style={{width:'80%',margin:"0 auto",borderCollapse:'separate',border:'1px solid black', borderRadius:'8px',backgroundColor:'#e6e9d898'}}>
            <thead>
                <tr>
                    <th style={tdStyle}>FirstName</th>
                    <th style={tdStyle}>LastName</th>
                    <th style={tdStyle}>Email</th>
                    <th style={tdStyle}>Gender</th>
                    <th style={tdStyle}>Remarks</th>
                    <th style={tdStyle}>Photo</th>
                </tr>
            </thead>

            <tbody>
                {submittedData.map((entry, index)=>(
                    <tr key={index}>
                        <td style={tdStyle}>{entry.FirstName}</td>
                        <td style={tdStyle}>{entry.LastName}</td>
                        <td style={tdStyle}>{entry.Email}</td>
                        <td style={tdStyle}>{entry.Gender}</td>
                        <td style={tdStyle}>{entry.Remarks}</td>
                        <td style={tdStyle}>{entry.Photo}</td>
                    </tr>
                ))}
            </tbody>
        </table>

      </Box>
     </Container>
    );
}

