import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, InputAdornment, IconButton, Grid, FormControlLabel, Checkbox, Stack } from '@mui/material';
import { CheckBox, Visibility, VisibilityOff } from '@mui/icons-material';
import FacebookIcon from '@mui/icons-material/Facebook';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import { Formik } from 'formik';
import * as Yup from 'yup';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const validationSchema = {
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
  }

  return (
    <Paper elevation={3} sx={{ padding: 4, maxWidth: 500, margin: 'auto', mt: 5 }}>
      <Typography variant="h5" >Login</Typography>
      <Formik
        enableReinitialize={true}
        initialValues={{
          email: '',
          password: '',
        }}
        validationSchema={validationSchema}
        onSubmit={
          (values) => {
            console.log('form submitted', values);
          }
        }

      >
        {({ errors, touched, values, setFieldValue, handleSubmit, handleChange }) => {
          return (
            <form onSubmit={handleSubmit} noValidate>
              <TextField
                fullWidth
                id='email'
                name='email'
                label="Email"
                margin="normal"
                size='small'
                value={values?.email}
                onChange={handleChange}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />
              <TextField
                fullWidth
                id='password'
                name='password'
                label="Password"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                size="small"
                value={values?.password}
                required
                onChange={handleChange}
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
              <Stack direction='row' spacing={2} pt={1}>
                <Button variant="contained">
                  <FacebookIcon></FacebookIcon>
                </Button>
                <Button variant="outlined">
                  <GoogleIcon></GoogleIcon>
                </Button>
                <Button variant="outlined" color="black">
                  <AppleIcon></AppleIcon>
                </Button>
              </Stack>

              <Grid mt={1}>
                <FormControlLabel control={<Checkbox />} label="Stay signed in" />
              </Grid>

              <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
                Login
              </Button>
            </form>
          )
        }

        }
      </Formik>
    </Paper>
  );
};

export default LoginForm;
