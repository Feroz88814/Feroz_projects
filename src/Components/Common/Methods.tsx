import { useEffect } from 'react'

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
