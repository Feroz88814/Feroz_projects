import React, { useEffect } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

// Importing styles
import '@amcharts/amcharts4/core'
import '@amcharts/amcharts4/charts'
import '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

const AnimatedGaugeChart: React.FC = () => {
  useEffect(() => {
    // Set theme

    // Create chart
    let chart = am4core.create('chartdiv', am4charts.GaugeChart)
    chart.logo.__disabled = true

    // Create axis
    let axis = chart.xAxes.push(
      new am4charts.ValueAxis<am4charts.AxisRendererCircular>(),
    )
    axis.min = 0
    axis.max = 100
    axis.strictMinMax = true
    axis.renderer.inside = true
    axis.renderer.radius = am4core.percent(92)
    axis.renderer.innerRadius = 107
    axis.renderer.line.strokeOpacity = 0.1
    axis.renderer.line.strokeWidth = 2
    axis.renderer.labels.template.disabled = true
    axis.renderer.grid.template.disabled = false
    axis.renderer.inside = true

    let ds = new am4core.DropShadowFilter()
    ds.blur = 25
    ds.opacity = 0.8
    axis.filters.push(ds)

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

    const easingFunction = am4core.ease.cubicOut;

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
        const newValue = ev.target.value;
        range0.animate(
            { property: 'endValue', to: newValue },
            300, // duration
            easingFunction
        );
        range1.animate(
            { property: 'value', to: newValue },
            300, // duration
            easingFunction
        );
        axis2.invalidate();
    })

    // Animate
    const interval = setInterval(() => {
        hand.showValue(Math.random() * 100, 100);
    }, 2000)

    // const interval = setInterval(() => {
    //     // hand.showValue(Math.random() * 100, 100);
    //     var value = Math.round(Math.random() * 100);

    //     var animation = new am4core.Animation(hand, {
    //         property: "value",
    //         to: value
    //     }, 1000, am4core.ease.cubicOut);

    //     animation.start();
    // }, 2000)

    // Axis labels
    var label0 = chart.radarContainer.createChild(am4core.Label)
    label0.isMeasured = false
    label0.y = 18
    label0.horizontalCenter = 'right'
    label0.verticalCenter = 'middle'
    label0.text = 'Bottom'
    label0.fontSize = 18;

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
    label1.fontSize = 18;

    var label2 = chart.radarContainer.createChild(am4core.Label)
    label2.isMeasured = false
    label2.y = 18
    label2.horizontalCenter = 'left'
    label2.verticalCenter = 'middle'
    label2.text = 'Top'
    label2.fontSize = 18;


    label2.x = 0;  // Set initial position

    // Apply translateX transformation using animation
    const translateXValue = 125;
    label2.animate(
        { property: 'x', to: translateXValue },
        1000, // duration in milliseconds
        am4core.ease.cubicOut
    );

    // Cleanup function to dispose of the chart and interval when the component is unmounted
    return () => {
      clearInterval(interval)
      chart.dispose()
    }
  }, []) // Empty dependency array ensures this effect runs once when the component mounts

  return <div id="chartdiv" style={{ width: '100%', height: '300px' }}></div>
}

export default AnimatedGaugeChart
