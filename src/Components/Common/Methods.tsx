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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, handleResize, isClient])

  return { width }
}

export const currencyConverter = (number: any) => {
  if (number >= 1000000000) {
    return (number / 1000000000).toFixed(2) + ' Bn'
  } else if (number >= 1000000) {
    return (number / 1000000).toFixed(2) + ' Mn'
  } else if (number >= 1000) {
    return (number / 1000).toFixed(2) + ' k'
  } else {
    return number?.toString()
  }
}
export const currConvPointValues = (number: any) => {
  if (number >= 1000000000) {
    return (number / 1000000000).toFixed(2) + ' Bn'
  } else if (number >= 1000000) {
    return (number / 1000000).toFixed(2) + ' Mn'
  } else if (number >= 1000) {
    return (number / 1000).toFixed(2) + ' k'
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

export const showToast = (message: string, type = 'error', duration = 3000) => {
  const toast = document.createElement('div')
  toast.classList.add('toasted')
  toast.innerText = message
  setTimeout(() => {
    document.body.appendChild(toast)
    void toast.offsetWidth
    toast.classList.add('visible')
    toast.classList.add(type)
  }, 100)

  setTimeout(() => {
    toast.classList.add('hidden')
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, duration)
}

export const getRolesAverageValues = (param: any) => {
  switch (param) {
    case 'Chief Executive Officer (CEO)':
      return 7
    case 'Chief Financial Officer (CFO)':
      return 4.5
    case 'Chief Operating Officer (COO)':
      return 3.1
    case 'Chief Human Resources Officer (CHRO)':
      return 4.5
    case 'Chief Information Officer (CIO)':
      return 4.7
    case 'Chief Marketing Officer (CMO)':
      return 4.2
    case 'Chief Sustainability Officer (CSO)':
      return 3.7
    case 'Chief Legal Officer (CLO)':
      return 6.1
    case 'Chief Communications Officer (CCO)':
      return 5
    case 'Chief Inclusion And Diversity Officer (CIDO)':
      return 2.9
    case 'Chief Supply Chain Officer (CSCO)':
      return 5.1
    default:
      return 4.6
  }
}

export const formatDate = (date: string) => {
  const formattedDate = new Date(date)
  // Format the date using toLocaleDateString() method
  const options: any = { year: 'numeric', month: 'long', day: 'numeric' }
  return formattedDate.toLocaleDateString('en-US', options)
}
export const numberTodollars = (number: any) => {
  if (number >= 1000000000) {
    return number / 1000000000 + ' Bn'
  } else if (number >= 1000000) {
    return number / 1000000 + ' Mn'
  } else if (number >= 1000) {
    return number / 1000 + ' k'
  } else {
    return number?.toString()
  }
}

export const findRange = (number: any, options: any) => {
  for (let i = 0; i < options?.length; i++) {
    const range = options[i]
    const minValue = range.min
    const maxValue = range.max || Infinity // If max is not specified, set it to Infinity
    if (number >= minValue && number < maxValue) {
      return range
    }
  }
}

export function sortDate(date: any) {
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const yyyy = date.getFullYear()

  return `${mm}/${dd}/${yyyy}`
}

export const currencyFormat = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)

export const scrollTop = () => {
  let target = document.getElementById('scroll')
  document.getElementById('div')?.scroll({
    top: target?.offsetTop,
    behavior: 'smooth',
  })
}

export const CapitalizeFirstLetter = (str: any) => {
  return str?.length ? str?.charAt(0).toUpperCase() + str?.slice(1) : ''
}
export const removeUnderscore = (str: any) => str?.replaceAll('_', ' ')

export const numberOfDaysCalc = (date1: any, date2: any) => {
  let diff_In_Time = date2?.getTime() - date1?.getTime()
  let diff_In_Days = Math.round(diff_In_Time / (1000 * 3600 * 24))
  return diff_In_Days
}

export const ensureHttpUrl = (url: any) => {
  if (url.startsWith('http://')) {
    url = url.replace('http://', 'https://')
  }
  // Add https:// if the URL doesn't start with http:// or https://
  else if (!url.startsWith('https://')) {
    url = 'https://' + url
  }
  return url
}
