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
  const [chartSize, setChartSize] = useState({ width: 350, height: 270 })

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width >= 1200) {
        // Desktop
        setChartSize({ width: 320, height: 250 })
      } else if (width >= 768) {
        // Tablet
        setChartSize({ width: 350, height: 270 })
      } else {
        // Mobile
        setChartSize({ width: 350, height: 270 })
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    let chart: any = am4core.create(containerId, am4charts.GaugeChart)
    chart.logo.__disabled = true
    
    // // Set chart dimensions based on screen size
    // chart.width = am4core.percent(100)
    // chart.height = am4core.percent(100)
    
    let axis = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )

    axis.min = min || 0
    axis.max = max || 100
    axis.strictMinMax = true
    axis.renderer.inside = true

    // Responsive radius calculations
    const width = window.innerWidth
    if (width >= 1200) {
      axis.renderer.radius = am4core.percent(85)
      axis.renderer.innerRadius = 90
    } else if (width >= 767) {
      axis.renderer.radius = am4core.percent(80)
      axis.renderer.innerRadius = 70
    } else {
      axis.renderer.radius = am4core.percent(80)
      axis.renderer.innerRadius = 75
    }

    axis.renderer.line.strokeOpacity = 0.1
    axis.renderer.line.strokeWidth = 2
    axis.renderer.labels.template.disabled = true
    axis.renderer.grid.template.disabled = false
    axis.renderer.inside = true
    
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
    
    // Responsive inner radius for second axis
    if (width >= 1200) {
      axis2.renderer.innerRadius = 130
    } else if (width >= 768) {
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
    hand.fill = am4core.color('#FF5B5A')
    hand.stroke = am4core.color('#FF5B5A')
    hand.innerRadius = am4core.percent(3)
    hand.radius = am4core.percent(80) // Reduced for better fit
    setHand(hand)

    hand.events.on('propertychanged', function (ev: any) {
      const newValue = ev.target.value
      range0.animate(
        { property: 'endValue', to: newValue },
        300,
        easingFunction,
      )
      range1.animate(
        { property: 'value', to: newValue },
        300,
        easingFunction,
      )
      axis2.invalidate()
    })

    // Responsive label positioning
    var label0 = chart.radarContainer.createChild(am4core.Label)
    label0.isMeasured = false
    label0.y = 15
    label0.horizontalCenter = 'right'
    label0.verticalCenter = 'middle'
    label0.text = 'Bottom'
    label0.fontSize = width >= 768 ? 14 : 12

    label0.x = 0
      const bottomTranslateXValue = width >= 768 ? -85 : -85
      label0.animate(
        { property: 'x', to: bottomTranslateXValue },
        1000,
        am4core.ease.cubicOut,
      )

    var label1 = chart.radarContainer.createChild(am4core.Label)
    label1.isMeasured = false
    if (window.innerWidth >= 767) {
      label1.y = -150
    } else {
      label1.y = -150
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

    label2.x = 0

    const translateXValue = width >= 768 ? 100 : 85
    label2.animate(
      { property: 'x', to: translateXValue },
      1000,
      am4core.ease.cubicOut,
    )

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
          : 'The value you entered is below the 5th percentile.'
      messageLabel.textAlign = 'middle'
      messageLabel.maxWidth = 250
      messageLabel.wrap = true
      messageLabel.fill = am4core.color('#326DE0')
      messageLabel.fontSize = width >= 768 ? 12 : 10
      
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
  }, [dataSet, containerId, errorLabel, chartSize])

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
        className="mobile-center-spedometer"
        id={containerId}
        style={{ 
          width: `${chartSize.width}px`, 
          height: `${chartSize.height}px`,
          margin: '0 auto'
        }}
      ></div>
    </div>
  )
}

export default AnimatedGaugeChart