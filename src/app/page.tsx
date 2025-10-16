// app/page.tsx

"use client"; 

import React from 'react';
// FIX: Path adjusted to navigate to the sibling 'components' folder
import Gallery from '../components/Gallery'; 
import { CssBaseline, Box } from '@mui/material';

// Define the Page component as a React Functional Component
const HomePage: React.FC = () => {
  return (
    <Box>
      <CssBaseline />
      
      <main>
        {/* Our main component is the Gallery */}
        <Gallery />
      </main>
    </Box>
  );
}

export default HomePage;