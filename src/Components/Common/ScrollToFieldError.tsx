import { useEffect } from 'react'
import { useFormikContext } from 'formik'

type DotNotationResult = string[]

const getFieldErrorNames = (formikErrors: any) => {
  const transformObjectToDotNotation: any = (
    obj: any,
    prefix = '',
    result: DotNotationResult = [],
  ) => {
    Object.keys(obj).forEach((key) => {
      const value = obj[key]
      if (!value) return

      const nextKey = prefix ? `${prefix}.${key}` : key
      if (typeof value === 'object') {
        transformObjectToDotNotation(value, nextKey, result)
      } else {
        result.push(nextKey)
      }
    })
    return result
  }
  return transformObjectToDotNotation(formikErrors)
}

export const ScrollToFieldError = ({
  scrollBehavior = { behavior: 'smooth', block: 'center' },
}: any) => {
  const { submitCount, isValid, errors } = useFormikContext()

  useEffect(() => {
    if (isValid) return
    const fieldErrorNames = getFieldErrorNames(errors)
    if (fieldErrorNames.length <= 0) return
    const element = document.querySelector(
      `input[name='${fieldErrorNames[0]}'], textarea[name='${fieldErrorNames[0]}'], select[name='${fieldErrorNames[0]}']`,
    )
    if (!element) return
    // Scroll to first known error into view
    element.scrollIntoView(scrollBehavior)
  }, [submitCount, errors, isValid, scrollBehavior])

  return null
}

export default ScrollToFieldError
