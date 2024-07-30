import React from 'react'
import Image from 'next/image'
import dashboardIcon from '../../../public/images/dashboard/search_Logo.png'
import Link from 'next/link'

const NewSearch = () => {
  return (
    <div>
      <div className="search-content p-3">
        <div className={`d-flex justify-content-center m-5`}>
          <Image
            src={dashboardIcon}
            alt="dashboardIcon"
            width={174}
            height={174}
          />
        </div>
        <span className={`d-flex justify-content-center fw-medium fs-24`}>
          No active searches
        </span>
        <div className={`d-flex justify-content-center mt-3`}>
          <Link href="/companieslite/executive?modal=true">
            {' '}
            <button
              type="submit"
              className="act-btn act-btn-primary "
              // onClick={handleStartSearch}
            >
              Start New Search
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NewSearch
