import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Grid,
  IconButton,
  InputAdornment,
  Autocomplete,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { subYears } from 'date-fns';
import dayjs from 'dayjs';



const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const navigate = useNavigate();

  const options = [
    {
      id: 1,
      label: 'male'
    },
    {
      id: 2,
      label: 'female'
    },
    {
      id: 3,
      label: 'other'
    }

  ];

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .trim()
      .required('Name of the user is required')
      .matches(/^[a-zA-Z\s.'-]{2,100}$/, 'Only letters, spaces, dots, apostrophes, and hyphens are allowed (2–100 characters)'),

    email: Yup.string()
      .required('Email is required')
      .matches(
        /^(?![.])[a-zA-Z0-9._%+-]+(?<!\.)@(?![.])[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Enter a valid email address'
      ),

    password: Yup.string()
      .required('Password is required')
      .min(8, 'Password must be at least 8 characters long')
      .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
      .matches(/\d/, 'Password must contain at least one number')
      .matches(/[@$!%*?&]/, 'Password must contain at least one special character'),

    gender: Yup.object().required('Gender is required'),

    dateOfBirth: Yup.string()
      .required('Date of birth is required')
  });

  return (

    <Paper elevation={3} sx={{ padding: 4, maxWidth: 500, margin: 'auto', mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Register
      </Typography>

      <Formik
        enableReinitialize={true}
        initialValues={{
          username: '',
          email: '',
          password: '',
          gender: '',
          dateOfBirth: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log('Form Submitted', values);
          const payload = {
            ...values,
            gender: values?.gender?.label
          }
          console.log(payload)
          navigate('/login');
        }}
      >
        {({ errors, touched, values, setFieldValue, handleSubmit, handleChange }) => {

          return (
            <form onSubmit={handleSubmit} noValidate>
              <Grid container spacing={1}>
                <Grid item size={{ xs: 12, lg: 12 }}>
                  <TextField
                    fullWidth
                    id='username'
                    name='username'
                    label='username'
                    margin="normal"
                    value={values?.username}
                    required
                    type="text"
                    size="small"
                    onChange={handleChange}
                    error={touched.username && Boolean(errors.username)}
                    helperText={touched.username && errors.username}

                  />
                </Grid>

                <Grid item size={{ xs: 12, lg: 12 }} >
                  <TextField
                    fullWidth
                    id='email'
                    name='email'
                    label="Email"
                    margin="normal"
                    value={values?.email}
                    type="email"
                    required
                    size="small"
                    onChange={handleChange}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}

                  />
                </Grid>

                <Grid item size={{ xs: 12, lg: 12 }}>
                  <TextField
                    fullWidth
                    id='password'
                    name='password'
                    label="Password"
                    required
                    type={showPassword ? 'text' : 'password'}
                    margin="normal"
                    size="small"
                    onChange={handleChange}
                    value={values?.password}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password && errors.password}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={handleTogglePassword}
                              edge="end"
                              aria-label="toggle password visibility"
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid item size={{ xs: 12, lg: 12 }}>
                  <Autocomplete
                    options={options || []}
                    value={values?.gender || null}
                    fullWidth
                    getOptionLabel={(option) => (option?.label ? option.label : '')}
                    isOptionEqualToValue={(option, value) => option.id === value?.id}
                    onChange={(event, newValue) => {
                      setFieldValue('gender', newValue);
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        id='gender'
                        name='gender'
                        label="Gender"
                        margin="normal"
                        required
                        size="small"
                        error={touched.gender && Boolean(errors.gender)}
                        helperText={touched.gender && errors.gender}
                      />
                    )}

                  />
                </Grid>

                <Grid item size={{ xs: 12, lg: 12 }}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Date of Birth"
                      id='dateOfBirth'
                      name='dateOfBirth'
                      value={values?.dateOfBirth}
                      onChange={(newValue) => {
                        setFieldValue('dateOfBirth', newValue);
                      }}
                      maxDate={subYears(new Date(), 18)}
                      format="dd/MM/yyyy"
                      error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                      helperText={touched.dateOfBirth && errors.dateOfBirth}
                      renderInput={(params) => (
                        <TextField {...params} fullWidth size="small" />
                      )}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "small",
                          margin: "normal",
                          required: true,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth sx={{ mt: 1 }}
                    disabled={!values.username || !values.email || !values?.password || !values?.gender || !values?.dateOfBirth}
                  >
                    Register
                  </Button>
                </Grid>
              </Grid>
            </form>
          )
        }}
      </Formik>

    </Paper>
  );
};

export default RegisterForm;
