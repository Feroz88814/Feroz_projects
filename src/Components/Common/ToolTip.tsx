import React from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
interface props {
  title: string
  children: any
}
const ToolTip: React.FC<props> = ({ title, children }) => {
  return (
    <OverlayTrigger placement="top" overlay={<Tooltip>{title}</Tooltip>}>
      {children}
    </OverlayTrigger>
  )
}

export default ToolTip
