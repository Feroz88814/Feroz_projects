import { useCallback, useEffect, useState } from 'react'

export const isuserLoggedIn = () => {
  if (typeof window === 'undefined') {
    return false
  }
  const token = localStorage.getItem('actu_token')
  return !!token
}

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
  width: number
}

export const useWindowSize = (): WindowSize => {
  const isClient = typeof window === 'object' // Check if the code is running on the client side
  const [width, setWidth] = useState(isClient ? window.innerWidth : 0)

  const handleResize = useCallback(() => {
    if (isClient) {
      setWidth(window.innerWidth)
    }
  }, [isClient])

  useEffect(() => {
    const handleResizeCallback = () => handleResize()

    if (isClient) {
      window.addEventListener('resize', handleResizeCallback)
      return () => window.removeEventListener('resize', handleResizeCallback)
    }
  }, [isClient, handleResize])

  return { width }
}

export const currencyConverter = (number: any) => {
  if (number >= 1000000) {
    return (number / 1000000).toFixed() + 'M'
  } else if (number >= 1000) {
    return (number / 1000).toFixed() + 'k'
  } else {
    return number?.toString()
  }
}

export const convertToNumber = (str: string) => {
  const suffixes: { [key: string]: number } = {
    K: 1000,
    M: 1000000,
    B: 1000000000,
  }

  const regex: RegExp = /^(\d*\.?\d+)([KMB])$/
  const match: RegExpMatchArray | null = str.match(regex)

  if (!match) {
    return parseFloat(str)
  }

  const [, number, suffix] = match
  const multiplier: number = suffixes[suffix]

  return parseFloat(number) * multiplier
}

export const calculatePercentages = (values: number, percentage: number) => {
  return (values * percentage) / 100
}

export const showToast = (message: string, duration = 2000) => {
  const toast = document.createElement('div')
  toast.classList.add('toasted')
  toast.innerText = message
  document.body.appendChild(toast)

  setTimeout(() => {
    toast.classList.add('hidden')
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, duration)
}
// const messageElement = document.createElement('span');
//   messageElement.innerText = message;
  
//   const iconElement = document.createElement('span');
//   iconElement.classList.add('icon');
//   iconElement.innerHTML = error ? "<img src='error_icon.png' alt='Error'>" : "<img src='success_icon.png' alt='Success'>";
  
//   toast.appendChild(iconElement);
//   toast.appendChild(messageElement);
  
//   document.body.appendChild(toast);