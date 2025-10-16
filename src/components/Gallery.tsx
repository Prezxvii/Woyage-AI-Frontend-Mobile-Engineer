// components/Gallery.tsx

"use client";

import React, { useState } from 'react';
import { 
  Container, Grid, Box, Typography, CircularProgress, Paper, Divider // IMPORT Divider
} from '@mui/material';
import Image from 'next/image';

import useImages from '../hooks/useImages'; 
import SliderModal from './SliderModal';

import { Image as ImageType } from '../types/Image'; 

const Gallery: React.FC = () => {
  const { images, isLoading, error } = useImages();
  
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handleOpen = (index: number) => {
    setCurrentImageIndex(index);
    setModalOpen(true);
  };
  
  const handleNavigate = (newIndex: number) => {
      setCurrentImageIndex(newIndex);
  };

  // --- Loading and Error States (omitted for brevity) ---
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4, mt: 5 }}>
        <CircularProgress />
        <Typography variant="h6" ml={2}>Loading Gallery...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography color="error" variant="h5" align="center">
          Error: {error}
        </Typography>
        <Typography align="center" mt={1}>
            Could not fetch image data.
        </Typography>
      </Container>
    );
  }
  
  if (images.length === 0) {
    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h5" align="center">
                The API returned no images.
            </Typography>
        </Container>
    );
  }

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        mt: 6, 
        mb: 6,
        p: 4, 
        borderRadius: '20px', 
        boxShadow: '0 15px 30px rgba(0,0,0,0.05)', 
        backgroundColor: '#ffffff'
      }}
    >
      {/* --- HEADER (Glossy Look) --- */}
      <Typography 
        variant="h3" 
        component="h1" 
        gutterBottom 
        align="center"
        sx={{ 
          fontWeight: 900, 
          mb: 4,
          p: 2,
          borderRadius: '10px',
          color: '#000000', 
          background: 'linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(240,240,240,1) 100%)',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 0 rgba(0,0,0,0.1)',
          letterSpacing: '1px'
        }}
      >
        iMage gallery
      </Typography>

      {/* --- IMAGE GRID --- */}
      <Grid container spacing={4}> 
        {images.map((image: ImageType, index: number) => (
          <Grid 
            item 
            xs={12} sm={6} md={4} lg={3} 
            key={image.id}
          >
            <Paper 
              elevation={0} 
              onClick={() => handleOpen(index)}
              sx={{ 
                cursor: 'pointer',
                overflow: 'hidden', 
                height: '250px', 
                borderRadius: '12px', 
                transition: 'transform 0.3s, box-shadow 0.3s', 
                backgroundColor: '#f5f5f5', 
                
                '&:hover': { 
                  opacity: 0.95, 
                  transform: 'scale(1.02)', 
                  boxShadow: '0 8px 15px rgba(0, 0, 0, 0.15)', 
                } 
              }}
            >
              <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
                <Image
                  src={image.thumbnailUrl}
                  alt={image.title}
                  fill 
                  style={{ objectFit: 'cover' }}
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
      
      {/* --- FOOTER START --- */}
      <Divider sx={{ mt: 6, mb: 3 }} /> 
      <Box 
        component="footer" 
        sx={{ 
          py: 2, 
          textAlign: 'center', 
          backgroundColor: 'transparent',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Image Gallery Project | Built with Next.js and Material UI.
        </Typography>
        <Typography variant="caption" color="text.disabled" sx={{ mt: 0.5, display: 'block' }}>
          Images provided by Picsum Photos.
        </Typography>
      </Box>
      {/* --- FOOTER END --- */}

      {/* --- SLIDER MODAL --- */}
      <SliderModal 
        images={images}
        currentIndex={currentImageIndex}
        isOpen={modalOpen}
        onNavigate={handleNavigate}
        onClose={() => setModalOpen(false)}
      />
    </Container>
  );
};

export default Gallery;