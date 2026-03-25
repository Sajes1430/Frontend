
import { Box, Button, Container, InputLabel, Stack, Typography,Link as MUILink } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import axios from 'axios';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import {Link} from "react-router-dom";
import '../App.css';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

  const defaultFormData = 
  {
    FirstName: '',
    LastName: '',
    Email: '',
    Gender:'',
    Remarks:'',
    Photo:''
  };

  export default function AppForm() 
  {
    const [formData, setFormData] = useState({FirstName: '',LastName: '',Email: '',Gender: '',Remarks:'',Photo:'',})
    const [error, setError] = useState('');
    const [success, setSuccess] = useState ('');//creates state and the initial value which is empty string
    const [preview,setPreview]=useState(null);

  const handleChange = (e) =>
   {
    const { name, value } = e.target;
    
    if ((name === "FirstName" || name === "LastName") && value.length > 15 ) 
    {
      setError("Shouldn't exceed 15 characters");
      setTimeout(()=>setError(''), 2000);
      setFormData(defaultFormData);
      return;
    }
    if((name==="Remarks") && value.length > 255)
    {
      setError("Shouldn't exceed 255 characters");
      setTimeout(()=>setError(''),2000);
      setFormData(defaultFormData);
      return;
    }
     setFormData({ ...formData, [e.target.name]: e.target.value });//spread operator copies the fields in the formdata and update the field that was changed
   };

   const handleImage=(e)=>{
    const file=e.target.files[0];
    if(file)
    {
      const ValidTypes=['image/jpeg','image/png','image/jpg']
      if(!ValidTypes.includes(file.type)){
        setError("Only jpeg,jpg and png allowed");
        setTimeout(()=>setError(''), 2000);
        setFormData(defaultFormData);
        return;
      }
     setFormData((prev)=>({...prev, Photo:file}));
    }
    setPreview(URL.createObjectURL(file));
   };

  const handleSubmit = async (e) => 
  {
    e.preventDefault();

    const data=new FormData();
    data.append('file',formData.Photo); 

    data.append('jsonData',JSON.stringify({
            FirstName:formData.FirstName,
            LastName:formData.LastName,
            Email:formData.Email,
            Gender:formData.Gender,
            Remarks:formData.Remarks,
    }));

      try
        {
            const response = await axios.post(    
            'http://localhost:5213/api/Inform/users',   
            data,     
            { headers: { 'Content-Type': 'multipart/form-data' } }                      
          );                                                        
            console.log('Form submitted!', response.data); 
            setSuccess('Submitted Successfully');
            setFormData(defaultFormData);                 
            setTimeout(() => setSuccess(''), 2000);    

        } 
      catch (err) 
      {
        console.error('Error submitting form:', err);
        setError('Error Submitting');
        setTimeout(() => setError(''), 2000);
      }
  };

  return (
    <Box sx={{minHeight:'90vh',width:'90%',mt:4, mx:'auto',border:'1px solid black'}}>
    <Container maxWidth='lg'> 
     <Stack direction="row">
       <Box 
        sx={{
          margin: 4,
          backgroundColor: '#97997634',
          mt:7,
          p: 4,
          boxShadow: 3,
          width: { xs: '100%', sm: '80%', md: 500 }
        }}
      >
        <Stack align='center' marginTop={3}>
          <Typography
            variant="h4"
            align='center'
            justifyContent='center'
            sx={{ p: 4, display: 'inline-block',fontFamily:"cursive", fontStyle:'italic'}}>
            <strong>Information Area</strong>            
          </Typography>
          </Stack>
          <form onSubmit={handleSubmit}> 
            <Stack spacing={4}>
              <Stack direction="row" spacing={5} paddingLeft={4}>      
                 <TextField required
                  name="FirstName"
                  id="outlined-firstname"
                  label="Firstname"
                  value={formData.FirstName}
                  onChange={handleChange}
                  variant="outlined"
                  type="text"
                  sx={{ width:200, mr:3 }}
                />
                <TextField required 
                  name="LastName"
                  id="outlined-lastname"
                  label="Lastname"
                  value={formData.LastName}
                  onChange={handleChange}
                  variant="outlined"
                  type="text"
                  sx={{ width: 200}}
                />
              </Stack>
                <Stack direction="row" spacing={5}paddingLeft={4}>      
                  <TextField required
                    name="Email"
                    id="outlined-email"
                    label="Email"
                    value={formData.Email}
                    onChange={handleChange} 
                    variant="outlined"
                    type="email"
                    slotProps={{ 
                      htmlInput:{
                        style: { textTransform: 'none' } }}}
                    sx={{ width:200}}
                  
                  />
                  <FormControl required variant="outlined" sx={{ width: 200}}>
                    <InputLabel id="outlined-gender">Gender</InputLabel>
                    <Select 
                      name="Gender"
                      labelId="outlined-gender"
                      id="outlined-gender-select"
                      label="Gender"
                      value={formData.Gender}
                      onChange={handleChange}
                      sx={{fontSize: '13px'}}
                    >
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                      <MenuItem value="Others">Others</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
                <Stack direction="row" justifyContent="center" spacing={2} alignItems="center">
                <Button variant="contained" component="label">
                  Upload Photo
                  <input
                    type="file"
                    accept="image/jpeg, image/png"
                    hidden
                    onChange={handleImage}
                  />
                </Button>

                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    style={{
                      width: 100,
                      height: 100,
                      objectFit: "cover",
                      borderRadius: 8,
                      border: "1px solid #ccc",
                    }}
                  />
                )}
              </Stack>
                  <Stack align='center' >
                   <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{ display: 'block', mx: 'auto',width: 80, height:35, fontSize:'13px' }}
                  >
                    Submit
                  </Button>   
                  </Stack>   
                  
                       
                 {success && (
                   <Typography color="success.main" sx={{ mt: 1, textAlign: 'center',fontSize: '13px',}}>
                      {success}
                    </Typography>
                  )} 
                    {error&& (
                    <Typography color="error" sx={{ mt: 1, textAlign: 'center',fontSize: '13px',}}>
                      {error} 
                    </Typography>
                  )}
                    
                </Stack>       
          </form> 
         </Box>   
         <Box width='450px' height='71vh'backgroundColor='#97997634' sx={{mt:7,borderRadius:'5px', boxShadow:3}}>
         <Stack sx={{mt:5, p: 4}}>
          <Typography sx={{ width:'35%',border:'1px dotted blue', ml:'auto',display:"flex", justifyContent:'flex-end',borderRadius:1}}> 
          <MUILink component={Link} to="/ViewHistory" underline='hover' fontSize="15px" sx={{mr: '2.5i' }}>
          View History <ArrowForwardIcon fontSize='xs'/>
          </MUILink>
         </Typography>
          <Typography variant='h6' mt={5} textAlign={'center'} sx={{fontFamily:'cursive'}}>
          <strong> Remarks </strong> 
          </Typography>
          <TextField  multiline rows={7}
            name="Remarks"
            id="outlined-remarks"
            value={formData.Remarks}
            onChange={handleChange}
            fullWidth placeholder='Type here'
            variant='outlined'
            type='text'
            sx={{mt:2,minHeight:300,}}
          >
          </TextField>
         </Stack>
         </Box>
     </Stack> 
   </Container> 
   </Box>

  );
}
