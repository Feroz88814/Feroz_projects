import { useCallback, useEffect, useState } from 'react'

export const formatNumber = (number: number) => {
  if (number && typeof number === 'number') {
    return number.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      useGrouping: true,
    })
  } else return number
}

//custom hook for removing border
export const useRemoveBodyBorder = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])
}


interface WindowSize {
  width: number;
}

export const useWindowSize = (): WindowSize => {
  const isClient = typeof window === 'object'; // Check if the code is running on the client side
  const [width, setWidth] = useState(isClient ? window.innerWidth : 0);

  const handleResize = useCallback(() => {
    if (isClient) {
      setWidth(window.innerWidth);
    }
  }, [isClient]);

  useEffect(() => {
    const handleResizeCallback = () => handleResize();

    if (isClient) {
      window.addEventListener('resize', handleResizeCallback);
      return () => window.removeEventListener('resize', handleResizeCallback);
    }
  }, [isClient, handleResize]);

  return { width };
};

