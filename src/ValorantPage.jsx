import React from 'react';
import { Typography, Box, Paper, Grid, Button } from '@mui/material';
import bgImage from '../src/assets/imgi_87_msix25-kv-rg-home-web.jpg';
import Updater from './Updater';


const ValorantPage = () => {
  return (

    <Grid container
      xs={12}
      sx={{ height: "100vh" }}
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
    >
      <Grid item>
        <Button variant='contained'>Submit</Button>
      </Grid>
      <Grid item mt={2}>
        <Button variant='outlined'>Submit</Button>
      </Grid>
      {/* <Grid item>
        <RecipeReviewCard />
      </Grid> */}
    </Grid>

    


  );
};

export default ValorantPage;
