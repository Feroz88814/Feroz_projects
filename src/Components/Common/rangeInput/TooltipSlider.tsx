import * as React from 'react'
import type { SliderProps } from 'rc-slider'
import Slider from 'rc-slider'
import Tooltip from 'rc-tooltip'
import 'rc-tooltip/assets/bootstrap.css'
import raf from 'rc-util/lib/raf'

interface HandleTooltipProps {
  value: number
  children: React.ReactElement
  visible: boolean
  // eslint-disable-next-line no-unused-vars
  tipFormatter?: (value: number) => React.ReactNode
}

const HandleTooltip: React.FC<HandleTooltipProps> = (props) => {
  const {
    value,
    children,
    visible,
    tipFormatter = (val) => `${val} %`,
    ...restProps
  } = props

  const tooltipRef = React.useRef<any>()
  const rafRef = React.useRef<number | null>(null)

  function cancelKeepAlign() {
    raf.cancel(rafRef.current!)
  }

  function keepAlign() {
    rafRef.current = raf(() => {
      tooltipRef.current?.forceAlign()
    })
  }

  React.useEffect(() => {
    if (visible) {
      keepAlign()
    } else {
      cancelKeepAlign()
    }

    return cancelKeepAlign
  }, [value, visible])

  return (
    <Tooltip
      placement="top"
      destroyTooltipOnHide={false}
      overlay={tipFormatter(value)}
      overlayInnerStyle={{ minHeight: 'auto', backgroundColor: '#336CDC' }}
      ref={tooltipRef}
      visible={visible}
      {...restProps}
    >
      {children}
    </Tooltip>
  )
}

export const handleRender: SliderProps['handleRender'] = (node, props) => (
  <HandleTooltip value={props.value} visible={props.dragging}>
    {node}
  </HandleTooltip>
)

interface TooltipSliderProps extends SliderProps {
  // eslint-disable-next-line no-unused-vars
  tipFormatter?: (value: number) => React.ReactNode
  tipProps?: any
  marks?: any
}

const TooltipSlider: React.FC<TooltipSliderProps> = ({
  tipFormatter,
  tipProps,
  marks,
  ...props
}) => {
  const tipHandleRender: SliderProps['handleRender'] = (node, handleProps) => (
    <HandleTooltip
      value={handleProps.value}
      visible={handleProps.dragging}
      tipFormatter={tipFormatter}
      {...tipProps}
    >
      {node}
    </HandleTooltip>
  )
  console.log(marks, 'marksmarks')
  return (
    <Slider
      {...props}
      handleRender={tipHandleRender}
      styles={{
        rail: {
          background: 'linear-gradient(180deg, #FFF 29.41%, #9FABC0 152%)',
          height: 12,
        },
        track: {
          background: '#336CDC',
          height: 12,
        },
        handle: {
          borderColor: 'transparent',
          height: 28,
          width: 28,
          marginLeft: 6,
          marginTop: -9,
          backgroundColor: 'black',
          opacity: 1,
        },
      }}
      marks={marks}
    />
  )
}

export default TooltipSlider
