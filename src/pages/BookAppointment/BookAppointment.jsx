import React, { useState, useEffect } from "react";
import CustomCalender from "../../components/CustomCalender/CustomCalender";
import "./BookAppointment.css";
import Button from "react-bootstrap/Button";
import TextField from "@mui/material/TextField";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import Footer from '../../components/Footer/Footer';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { useLocation } from 'react-router-dom';
import { servicesPricingData } from '../../sections/PricingSection/PricingSection'; 
import AOS from "aos"; 
import "aos/dist/aos.css";
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const BookAppointment = () => {
  const location = useLocation();
  const { serviceTitle } = location.state || {};

  const timeSlots = [
    "10 PM (UTC+5)",
    "11 PM (UTC+5)",
    "12 AM (UTC+5)",
    "1 AM (UTC+5)",
    "2 AM (UTC+5)",
    "3 AM (UTC+5)",
  ];

  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableTimeSlots, setAvailableTimeSlots] = useState(timeSlots);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    note: "",
    serviceName: serviceTitle || "",
  });
  const [bookingStatus, setBookingStatus] = useState("");
  const [statusSeverity, setStatusSeverity] = useState("");
  const [isSnackbarOpen, setIsSnackbarOpen] = useState(false);

  useEffect(() => {
    AOS.init();
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    // Simulate available time slots filtering (optional)
    setAvailableTimeSlots(timeSlots);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.serviceName || !selectedDate || !selectedTime) {
      setBookingStatus("Please fill all required fields.");
      setStatusSeverity("warning"); 
      setIsSnackbarOpen(true);
      return;
    }

    // Simulate booking success
    setBookingStatus(`Appointment for ${formData.serviceName} on ${selectedDate.toLocaleDateString()} at ${selectedTime} booked successfully!`);
    setStatusSeverity("success");
    setIsSnackbarOpen(true);

    // Reset form (optional)
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      note: "",
      serviceName: serviceTitle || "",
    });
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleCloseSnackbar = () => {
    setIsSnackbarOpen(false);
  };

  const theme = createTheme({
    palette: {
      primary: { main: "rgb(199, 47, 72)" },
    },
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
          root: {
            color: 'whitesmoke',
            '&.Mui-focused': { color: 'rgb(199, 47, 72)' },
          },
        },
      },
    },
  });

  return (
    <>
      <div className="book-appointment-container" style={{color: "white"}}>
        <h3 data-aos="fade-down" data-aos-duration="1800" data-aos-easing="ease-out-back" className="2xl:text-6xl xl:text-5xl lg:text-4xl md:text-3xl text-2xl text-center font-semibold mt-4 mb-4 text-white">
          Book An <span style={{ color: "rgb(199,47,72)" }}>Appointment</span>
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-evenly column-gap-5 row-gap-3 flex-col-reverse lg:flex-row text-white pt-2" style={{marginTop:'75px'}}>
            <ThemeProvider theme={theme}>
              <div data-aos="fade-right" data-aos-duration="1800" data-aos-easing="ease-out-back" className="flex flex-col row-gap-2 text-white">
                <TextField label="Full Name" name="fullName" variant="outlined" value={formData.fullName} onChange={handleInputChange} className="w-[350px]" />
                <TextField label="Email" name="email" variant="outlined" value={formData.email} onChange={handleInputChange} className="w-[350px]" />
                <TextField label="Phone" name="phone" variant="outlined" value={formData.phone} onChange={handleInputChange} className="w-[350px]" />
                
                <TextField select label="Select Service" name="serviceName" variant="outlined" value={formData.serviceName} onChange={handleInputChange} SelectProps={{ native: true }} className="w-[350px]">
                  <option value=""></option>
                  {servicesPricingData.map((service, index) => (
                    <option key={index} value={service.title} style={{color:'white', backgroundColor: '#171820'}}>
                      {service.title}
                    </option>
                  ))}
                </TextField>

                <TextField label="Note" name="note" variant="outlined" value={formData.note} onChange={handleInputChange} className="w-[350px]"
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
              </div>
            </ThemeProvider>

            <div data-aos="fade-left" data-aos-duration="1800" data-aos-easing="ease-out-back" className="flex items-center justify-center flex-col md:flex-row row-gap-3">
              <CustomCalender onDateChange={handleDateChange} />
              <div className="time-buttons-container flex flex-col row-gap-2">
                <h4 className="text-lg text-center font-semibold text-[#C72F48]">Select Time</h4>
                {availableTimeSlots.map((time, index) => (
                  <Button key={index} className={`time-button ${selectedTime === time ? "selected" : ""}`} variant="outline-primary" onClick={() => handleTimeClick(time)}>
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-duration="1800" data-aos-easing="ease-out-back" className="flex justify-center mt-3">
            <Button className="mt-3 bn4 border-none hover:border-none w-[350px] py-2 text-base mb-4" variant="primary" type="submit">
              Submit
            </Button>
          </div>
        </form>

        <Snackbar open={isSnackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
          <Alert onClose={handleCloseSnackbar} severity={statusSeverity} sx={{ width: '100%' }}>
            {bookingStatus}
          </Alert>
        </Snackbar>
      </div>

      <Footer />
    </>
  );
};

export default BookAppointment;
