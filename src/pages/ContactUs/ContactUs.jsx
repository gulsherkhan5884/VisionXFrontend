import React, { useState, useEffect } from 'react';
import "./ContactUs.css";
import Footer from '../../components/Footer/Footer';
import Button from "react-bootstrap/Button";
import TextField from "@mui/material/TextField";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import AOS from "aos"; 
import "aos/dist/aos.css";
import MapSection from "../../sections/Map/MapSection";

const ContactUs = () => {
  // State for form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceName: '',
    message: '',
  });

  // Sample servicesPricingData (frontend-only)
  const servicesPricingData = [
    { title: 'Service 1', price: 100 },
    { title: 'Service 2', price: 200 },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill all required fields.");
      return;
    }

    // Simulate successful form submission
    alert(`Thank you, ${formData.fullName}! Your message has been received.`);
    
    // Reset form fields
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      serviceName: '',
      message: '',
    });
  };

  const theme = createTheme({
    palette: { primary: { main: "rgb(199, 47, 72)" } },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#b1b1b1' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgb(199, 47, 72)' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'rgb(199, 47, 72)' },
            color: 'whitesmoke',
            backgroundColor: 'rgb(23, 24, 32) !important',
          },
          input: {
            '&:-webkit-autofill': {
              WebkitBoxShadow: '0 0 0 100px rgb(23, 24, 32) inset !important',
              WebkitTextFillColor: 'whitesmoke !important',
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: { color: 'whitesmoke', '&.Mui-focused': { color: 'rgb(199, 47, 72)' } },
        },
      },
    },
  });

  return (
    <>
      <div className='contact-us-container' style={{ color: "whitesmoke" }}>
        <h3 data-aos="fade-down" data-aos-duration="1800" data-aos-easing="ease-out-back" className="2xl:text-6xl xl:text-5xl lg:text-4xl text-3xl font-semibold text-center mt-16">
          <span style={{ color: "rgb(230,47,72)" }}>Contact Us</span>
        </h3>

        <div className='flex flex-col md:flex-row justify-between mt-16 xl:gap-x-68 md:gap-x-28 lg:gap-x-40 gap-y-10'>
          <div data-aos="fade-right" data-aos-duration="1800" data-aos-easing="ease-out-back" className='w-full'>
            <h6 className='2xl:text-4xl xl:text-3xl lg:text-2xl md:text-xl text-lg' style={{ color: "rgb(230,47,72)" }}>Let's get in touch!</h6>
            <p className='2xl:text-2xl xl:text-xl lg:text-lg md:text-base text-sm mt-2 font-light'>Feel free to ask.</p>
            <div className='h-[1px] bg-[#b1b1b1] mt-5 mb-4'></div>
            <div>
              <div className='my-2'><i className="fa-solid fa-envelope mr-1" style={{color: "rgb(199, 47, 72)"}}></i> contact@visionx-ss.com</div>
              <div className='my-2'><i className="fa-solid fa-phone mr-1" style={{color: "rgb(199, 47, 72)"}}></i> +92 318 9226269</div>
              <div className='my-2'><i className="fa-brands fa-linkedin mr-1" style={{color: "rgb(199, 47, 72)"}}></i> <a style={{color:"white"}} href="www.linkedin.com/company">VisionX-SS</a></div>
            </div>
            <div className='h-[1px] bg-[#b1b1b1] mt-4'></div>
          </div>

          <form onSubmit={handleSubmit}>
            <div data-aos="fade-left" data-aos-duration="1800" data-aos-easing="ease-out-back" className="flex items-center justify-center column-gap-5 row-gap-3 flex-col-reverse lg:flex-row">
              <ThemeProvider theme={theme}>
                <div className="flex flex-col row-gap-3">
                  <TextField label="Full Name" name="fullName" variant="outlined" value={formData.fullName} onChange={handleInputChange} className="w-[350px] lg:w-[500px]" />
                  <TextField label="Email" name="email" variant="outlined" value={formData.email} onChange={handleInputChange} className="w-[350px] lg:w-[500px]" />
                  <TextField label="Phone" name="phone" variant="outlined" value={formData.phone} onChange={handleInputChange} className="w-[350px] lg:w-[500px]" />
                  <TextField select label="Select Service" name="serviceName" variant="outlined" value={formData.serviceName} onChange={handleInputChange} SelectProps={{ native: true }} className="w-[350px] lg:w-[500px]">
                    <option value=""></option>
                    {servicesPricingData.map((service, index) => (
                      <option key={index} value={service.title} style={{color:'white', backgroundColor:'#171820'}}>{service.title}</option>
                    ))}
                  </TextField>
                  <TextField label="Message" name="message" variant="outlined" multiline maxRows={4} value={formData.message} onChange={handleInputChange} className="w-[350px] lg:w-[500px]"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Tooltip title="Notes To Help Us Prepare For The Meeting?" arrow>
                            <FontAwesomeIcon icon={faCircleInfo} style={{ color: "rgb(199, 47, 72)", cursor: "pointer" }} />
                          </Tooltip>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <div className="flex justify-center mt-1">
                    <Button className='bn4 border-none hover:border-none w-[350px] lg:w-[500px] py-2 text-base' variant="primary" type="submit">
                      Submit
                    </Button>
                  </div>
                </div>
              </ThemeProvider>
            </div>
          </form>
        </div>

        <MapSection/>
      </div>
      <Footer/>
    </>
  );
};

export default ContactUs;
