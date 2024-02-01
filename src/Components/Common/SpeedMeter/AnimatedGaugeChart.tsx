import React, { useEffect } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

// Importing styles
import '@amcharts/amcharts4/core'
import '@amcharts/amcharts4/charts'
import '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated);

const AnimatedGaugeChart: React.FC = () => {
  useEffect(() => {
    // Set theme

    // Create chart
    let chart = am4core.create('chartdiv', am4charts.GaugeChart)

    // Create axis
    let axis = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )
    axis.min = 0
    axis.max = 100
    axis.strictMinMax = true
    axis.renderer.inside = true
    axis.renderer.radius = am4core.percent(90)
    axis.renderer.innerRadius = 105
    axis.renderer.line.strokeOpacity = 0.3
    axis.renderer.line.strokeWidth = 2
    axis.renderer.labels.template.disabled = true
    axis.renderer.grid.template.disabled = false
    axis.renderer.inside = true

    // Set inner radius
    chart.innerRadius = -10

    var gradient = new am4core.LinearGradient()
    gradient.stops.push({ color: am4core.color('#2C95FF') })
    gradient.stops.push({ color: am4core.color('#1F52B3') })
    gradient.stops.push({ color: am4core.color('#112C62') })

    let axis2 = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )
    axis2.min = 0
    axis2.max = 100
    axis2.renderer.innerRadius = 150
    axis2.strictMinMax = true
    // axis.renderer.line.stroke = gradient
    // axis.renderer.line.strokeWidth = 25
    // axis.renderer.line.strokeLinecap = 'round'
    // axis.renderer.line.strokeOpacity = .5
    axis2.renderer.labels.template.disabled = true
    axis2.renderer.ticks.template.disabled = true
    axis2.renderer.grid.template.disabled = true

    // Add ranges
    // let range = axis.axisRanges.create();
    // range.value = 0;
    // range.endValue = 100;
    // range.axisFill.fillOpacity = 1;
    // range.axisFill.fill = am4core.color('#88AB75');
    // range.axisFill.zIndex = -1;
    // range.axisBreak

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
    let hand = chart.hands.push(new am4charts.ClockHand())
    hand.value = 50
    // hand.pin.disabled = true;
    hand.fill = am4core.color('#FF5B5A')
    hand.stroke = am4core.color('#FF5B5A')
    hand.innerRadius = am4core.percent(3)
    hand.radius = am4core.percent(80)
    // hand.startWidth = 15;

    hand.events.on('propertychanged', function (ev) {
      range0.endValue = ev.target.value
      range1.value = ev.target.value
      axis2.invalidate()
    })

    // Animate
    const interval = setInterval(() => {
      // hand.showValue(Math.random() * 100, 1000, am4core.ease.cubicOut);
      //   hand2.showValue(Math.random() * 100, 1000, am4core.ease.cubicOut);
    }, 2000)

    // Axis labels
    var label0 = chart.radarContainer.createChild(am4core.Label)
    label0.isMeasured = false
    label0.y = 10
    label0.horizontalCenter = 'middle'
    label0.verticalCenter = 'top'
    label0.text = 'Bottom'

    label0.adapter.add('x', function () {
      return -(
        axis.renderer.pixelInnerRadius +
        (axis.renderer.pixelRadius - axis.renderer.pixelInnerRadius) / 3
      )
    })

    var label1 = chart.radarContainer.createChild(am4core.Label)
    label1.isMeasured = false
    label1.y = -175
    label1.horizontalCenter = 'middle'
    label1.verticalCenter = 'top'
    label1.text = 'Median'

    var label2 = chart.radarContainer.createChild(am4core.Label)
    label2.isMeasured = false
    label2.y = 10
    label2.horizontalCenter = 'middle'
    label2.verticalCenter = 'top'
    label2.text = 'Top'

    label2.adapter.add('x', function () {
      return (
        axis.renderer.pixelInnerRadius +
        (axis.renderer.pixelRadius - axis.renderer.pixelInnerRadius) / 3
      )
    })

    // Cleanup function to dispose of the chart and interval when the component is unmounted
    return () => {
      clearInterval(interval)
      chart.dispose()
    }
  }, []) // Empty dependency array ensures this effect runs once when the component mounts

  return <div id="chartdiv" style={{ width: '100%', height: '300px' }}></div>
}

export default AnimatedGaugeChart
