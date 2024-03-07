import React from 'react'

const HeadingComponent = ({ title, subTitle, crole }: any) => {
  // const lines = title.split('\n')
  return (
    <>
      {subTitle ? (
        <>
          <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
          <p>{subTitle}</p>
        </>
      ) : (
        <div className="d-flex">
          <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
          {crole && (
            <h6
              className="fs-16  mx-4 bg-success-subtle p-2 text-primary-emphasis"
              style={{ borderRadius: '10px' }}
            >
              {crole}
            </h6>
          )}
        </div>
      )}
    </>
  )
}

export default HeadingComponent
