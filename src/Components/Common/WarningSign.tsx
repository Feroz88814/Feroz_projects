import React from "react"
import Image, { StaticImageData } from "next/image"
import warningIcon from "../../../public/images/SalaryComparison/Danger_Circle.png"
import { OverlayTrigger, Tooltip } from "react-bootstrap"

interface WarningSignProps {
  message: string
  iconSrc?: string | StaticImageData
  placement?:any
}

const WarningSign: React.FC<WarningSignProps> = ({
  message,
  iconSrc = warningIcon, 
  placement
}) => {
  return (
    <OverlayTrigger
      placement={placement}
      delay={{ show: 250, hide: 250 }}
      overlay={(props) => (
        <Tooltip {...props} className="comparisonTooltip">
          {message}
        </Tooltip>
      )}
    >
      <span>
        <Image
          src={iconSrc}
          alt="warning"
          width={20}
          height={20}
          className="cursor-pointer"
        />
      </span>
    </OverlayTrigger>
  )
}

export default WarningSign
