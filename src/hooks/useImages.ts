// hooks/useImages.ts

import { useState, useEffect } from 'react';
import { Image } from '../types/Image'; 

// Use the Picsum API list endpoint to fetch 30 items
const API_URL = 'https://picsum.photos/v2/list?limit=30';

/**
 * Custom hook for fetching image data directly from the Picsum API.
 */
const useImages = () => {
  const [images, setImages] = useState<Image[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      setIsLoading(true); 
      setError(null);    

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: any[] = await response.json();

        // Data Transformation: Map Picsum data to our Image interface
        const cleanedImages: Image[] = data.map((item) => {
            // Picsum uses a specific URL construction for serving images by ID
            const imageId = item.id;
            const authorName = item.author;

            return {
                id: parseInt(imageId),
                // Using the author's name as a title for display
                title: `Photo by ${authorName}`, 
                // Thumbnail: Using the default domain with specific dimensions (150px)
                thumbnailUrl: `https://picsum.photos/id/${imageId}/150/150`, 
                // Full Image: Using the default domain with larger dimensions (800x600)
                fullImageUrl: `https://picsum.photos/id/${imageId}/800/600`,
            };
        });
        
        setImages(cleanedImages);

      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
        console.error("Could not fetch images:", e);
        setError(`Failed to fetch images. Please check your network connection. (${errorMessage})`);
        setImages([]);

      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, []);

  return { images, isLoading, error };
};

export default useImages;