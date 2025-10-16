// components/SliderModal.tsx

import React, { useEffect } from 'react';
import { Modal, Box, IconButton, Typography, styled } from '@mui/material';
import { ArrowBackIosNew, ArrowForwardIos, Close } from '@mui/icons-material';
import Image from 'next/image';
import { Image as ImageType } from '../types/Image'; 

// Define the shape of the component's props - UPDATED
interface SliderModalProps {
  images: ImageType[];
  currentIndex: number;
  isOpen: boolean;
  onNavigate: (newIndex: number) => void; // NEW PROP for navigation
  onClose: () => void;                    // UPDATED PROP for closing
}

// --- Styled Components for the Modal Layout ---
const ModalContent = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90vw', 
  maxWidth: 900, 
  maxHeight: '90vh', 
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[24],
  padding: theme.spacing(2), 
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  borderRadius: '16px', 
  outline: 'none', 
}));

const ImageContainer = styled(Box)({
  position: 'relative',
  width: '100%',
  height: '75vh', 
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '8px',
});

// --- Component Definition ---

const SliderModal: React.FC<SliderModalProps> = ({ 
  images, 
  currentIndex, 
  isOpen, 
  onNavigate, // Use new prop
  onClose     // Use updated prop
}) => {
  const totalImages = images.length;
  
  // UPDATED: handlePrev now uses onNavigate
  const handlePrev = () => {
    const newIndex: number = (currentIndex - 1 + totalImages) % totalImages; 
    onNavigate(newIndex); 
  };

  // UPDATED: handleNext now uses onNavigate
  const handleNext = () => {
    const newIndex: number = (currentIndex + 1) % totalImages;
    onNavigate(newIndex); 
  };
  
  // UPDATED: handleModalClose now simply calls onClose
  const handleModalClose = () => {
      onClose(); 
  }

  // Keyboard Navigation Effect - UPDATED dependencies
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'Escape') {
        handleModalClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };

  }, [isOpen, currentIndex, totalImages, onNavigate, onClose]); 


  if (!isOpen || totalImages === 0) {
    return null;
  }
  
  const currentImage = images[currentIndex];


  return (
    <Modal
      open={isOpen}
      onClose={handleModalClose}
      aria-labelledby="image-slider-title"
      BackdropProps={{ style: { backgroundColor: 'rgba(0, 0, 0, 0.8)' } }} 
    >
      <ModalContent>
        {/* --- Close Button --- */}
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton 
            onClick={handleModalClose} 
            sx={{ color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' } }}
            aria-label="close image slider"
          >
            <Close />
          </IconButton>
        </Box>

        {/* --- Image and Navigation Controls --- */}
        <ImageContainer>
          {/* Previous Button - uses handlePrev */}
          <IconButton
            onClick={handlePrev} 
            aria-label="previous image"
            sx={{ position: 'absolute', left: 0, zIndex: 10, color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', m: 1, '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' } }}
          >
            <ArrowBackIosNew />
          </IconButton>

          {/* Next.js Image Component for the Full Image */}
          <Image
            src={currentImage.fullImageUrl}
            alt={currentImage.title}
            fill
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 900px) 90vw, 850px"
          />

          {/* Next Button - uses handleNext */}
          <IconButton
            onClick={handleNext} 
            aria-label="next image"
            sx={{ position: 'absolute', right: 0, zIndex: 10, color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', m: 1, '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' } }}
          >
            <ArrowForwardIos />
          </IconButton>
        </ImageContainer>
        
        {/* --- Image Information and Counter --- */}
        <Typography 
            variant="subtitle1" 
            align="center" 
            sx={{ color: 'text.primary', fontWeight: 600, pt: 1 }}
        >
          {currentImage.title}
        </Typography>
        <Typography 
            variant="caption" 
            align="center" 
            sx={{ color: 'text.secondary' }}
        >
          {`${currentIndex + 1} of ${totalImages}`}
        </Typography>
      </ModalContent>
    </Modal>
  );
};

export default SliderModal;