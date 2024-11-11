import React, { useEffect, useState } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

// Importing styles
import '@amcharts/amcharts4/core'
import '@amcharts/amcharts4/charts'
import '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

function AnimatedGaugeChart({
  dataSet,
  containerId,
  min,
  max,
  errorLabel,
  title,
}: any) {
  const [hand, setHand] = useState<any>(null)
  //  const [isDesktop, setIsDesktop] = useState(true)

  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsDesktop(window.innerWidth >= 767)
  //   }

  //   // Initial check
  //   handleResize()

  //   window.addEventListener('resize', handleResize)
  //   return () => {
  //     window.removeEventListener('resize', handleResize)
  //   }
  // }, [])

  useEffect(() => {
    let chart: any = am4core.create(containerId, am4charts.GaugeChart)
    chart.logo.__disabled = true
    let axis = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )

    axis.min = min || 0
    axis.max = max || 100
    axis.strictMinMax = true
    axis.renderer.inside = true

    axis.renderer.radius = am4core.percent(92)
    if (window.innerWidth >= 767) {
      axis.renderer.innerRadius = 107
    } else {
      axis.renderer.radius = am4core.percent(92)
      axis.renderer.innerRadius = 82
    }

    axis.renderer.line.strokeOpacity = 0.1
    axis.renderer.line.strokeWidth = 2
    axis.renderer.labels.template.disabled = true
    axis.renderer.grid.template.disabled = false
    axis.renderer.inside = true
    // axis.renderer.line.strokeLinecap = 'round'
    let ds = new am4core.DropShadowFilter()
    ds.blur = 25
    ds.opacity = 0.8
    axis.filters.push(ds)
    chart.innerRadius = -10

    var gradient = new am4core.LinearGradient()
    gradient.stops.push({ color: am4core.color('#2C95FF') })
    gradient.stops.push({ color: am4core.color('#1F52B3') })
    gradient.stops.push({ color: am4core.color('#112C62') })

    let axis2 = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )
    axis2.min = min || 0
    axis2.max = max || 100
    if (window.innerWidth >= 767) {
      axis2.renderer.innerRadius = 150
    } else {
      axis2.renderer.innerRadius = 115
    }
    axis2.strictMinMax = true
    axis2.renderer.labels.template.disabled = true
    axis2.renderer.ticks.template.disabled = true
    axis2.renderer.grid.template.disabled = true

    const easingFunction = am4core.ease.cubicOut

    var range0 = axis2.axisRanges.create()
    range0.value = 0
    range0.endValue = 50
    range0.axisFill.fillOpacity = 1
    range0.axisFill.fill = gradient

    var range1 = axis2.axisRanges.create()
    range1.value = 50
    range1.endValue = 100
    range1.axisFill.fillOpacity = 1
    range1.axisFill.fill = am4core.color('#E4E4E5')
    // Add hand
    let hand: any = chart.hands.push(new am4charts.ClockHand())
    hand.value = 0
    // hand.pin.disabled = true;
    hand.fill = am4core.color('#FF5B5A')
    hand.stroke = am4core.color('#FF5B5A')
    hand.innerRadius = am4core.percent(3)
    hand.radius = am4core.percent(80)
    setHand(hand)
    // hand.startWidth = 15;

    hand.events.on('propertychanged', function (ev: any) {
      const newValue = ev.target.value
      range0.animate(
        { property: 'endValue', to: newValue },
        300, // duration
        easingFunction,
      )
      range1.animate(
        { property: 'value', to: newValue },
        300, // duration
        easingFunction,
      )
      axis2.invalidate()
    })
    var label0 = chart.radarContainer.createChild(am4core.Label)
    label0.isMeasured = false
    label0.y = 18
    label0.horizontalCenter = 'right'
    label0.verticalCenter = 'middle'
    label0.text = 'Bottom'
    if (window.innerWidth >= 767) {
      label0.fontSize = 18
    } else {
      label0.fontSize = 14
    }

    label0.adapter.add('x', function () {
      return -(
        axis.renderer.pixelInnerRadius +
        (axis.renderer.pixelRadius - axis.renderer.pixelInnerRadius) / 3
      )
    })

    var label1 = chart.radarContainer.createChild(am4core.Label)
    label1.isMeasured = false
    if (window.innerWidth >= 767) {
      label1.y = -175
    } else {
      label1.y = -135
    }
    label1.horizontalCenter = 'middle'
    label1.verticalCenter = 'top'
    label1.text = 'Median'
    if (window.innerWidth >= 767) {
      label1.fontSize = 18
    } else {
      label1.fontSize = 14
    }

    var label2 = chart.radarContainer.createChild(am4core.Label)
    label2.isMeasured = false
    label2.y = 18
    label2.horizontalCenter = 'left'
    label2.verticalCenter = 'middle'
    label2.text = 'Top'
    if (window.innerWidth >= 767) {
      label2.fontSize = 18
    } else {
      label2.fontSize = 14
    }

    label2.x = 0 // Set initial position

    if (window.innerWidth >= 767) {
      const translateXValue = 125
      label2.animate(
        { property: 'x', to: translateXValue },
        1000, // duration in milliseconds
        am4core.ease.cubicOut,
      )
    } else {
      const translateXValue = 95
      label2.animate(
        { property: 'x', to: translateXValue },
        1000, // duration in milliseconds
        am4core.ease.cubicOut,
      )
    }

    if (errorLabel && (dataSet === 0 || dataSet === undefined)) {
      const noDataMessagecontainer = chart.chartContainer.createChild(
        am4core.Container,
      )
      noDataMessagecontainer.align = 'center'
      noDataMessagecontainer.isMeasured = false
      noDataMessagecontainer.x = am4core.percent(50)
      noDataMessagecontainer.horizontalCenter = 'middle'
      noDataMessagecontainer.y = am4core.percent(50)
      noDataMessagecontainer.verticalCenter = 'middle'
      noDataMessagecontainer.layout = 'vertical'

      const messageLabel = noDataMessagecontainer.createChild(am4core.Label)
      messageLabel.text =
        title === 'Annual cash bonus'
          ? 'It maybe that many of your peers did not get any bonus this year'
          : 'Not enough results to compare'
      messageLabel.textAlign = 'middle'
      messageLabel.maxWidth = 300
      messageLabel.wrap = true
      messageLabel.fill = am4core.color('#326DE0')
      // Make "Not enough results to compare" clickable
      if (title !== 'Annual cash bonus') {
        messageLabel.events.on("hit", function () {
          window.location.href = "/executives#your-questions";
        });
        messageLabel.cursorOverStyle = am4core.MouseCursorStyle.pointer;
      }
    }
    return () => {
      chart.dispose()
    }
  }, [dataSet, containerId, errorLabel])

  useEffect(() => {
    if (hand) {
      if (dataSet > 0 || dataSet !== undefined) {
        hand.showValue(dataSet, 0)
      } else {
        hand.showValue(0, 0)
      }
    }
  }, [dataSet, hand])

  return (
    <div>
      <div
        className="act-anim-speedmeter mobile-center-spedometer"
        id={containerId}
        style={{ width: '360px', height: '300px' }}
      ></div>
    </div>
  )
}

export default AnimatedGaugeChart
