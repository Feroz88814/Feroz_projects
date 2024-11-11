import React, { useEffect, useRef } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

function BarChart({
  containerId,
  value,
  min,
  max,
  units,
  errorLabel,
  errorText,
}: any) {
  const unitsvalue = units === undefined ? '' : units
  const chartRef = useRef<any>(null)
  useEffect(() => {
    let chart = am4core.create(containerId, am4charts.XYChart)
    chart.logo.__disabled = true
    chart.data = [
      {
        category: 'Median',
        value: value?.median ? value?.median : 0,
      },
      {
        category: 'Yours',
        value: value?.Yours ? (value?.Yours).toFixed(2) : 0,
      },
      {
        category: '90th',
        value: value?.['90th_Percentile'] ? value?.['90th_Percentile'] : 0,
        // value: parseInt(max) - 10,
      },
    ]

    let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis())
    categoryAxis.dataFields.category = 'category'
    categoryAxis.renderer.grid.template.location = 0
    categoryAxis.renderer.minGridDistance = 30
    categoryAxis.renderer.grid.template.stroke = am4core.color('E4E4E5')
    categoryAxis.renderer.grid.template.strokeDasharray = '5,3'

    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis())
    valueAxis.min = parseInt(min)
    valueAxis.max = parseInt(max)
    valueAxis.renderer.labels.template.adapter.add('text', function (text) {
      return text + unitsvalue
    })
    valueAxis.renderer.grid.template.stroke = am4core.color('E4E4E5')
    valueAxis.renderer.grid.template.strokeDasharray = '5,3'

    categoryAxis.renderer.grid.template.strokeWidth = 0
    let leftBorder = chart.plotContainer.createChild(am4core.Line)
    leftBorder.stroke = am4core.color('#4E4E54')
    leftBorder.strokeWidth = 1
    leftBorder.strokeOpacity = 1
    leftBorder.y1 = 0
    leftBorder.y2 = chart.plotContainer.pixelHeight // Set the height of the border line
    leftBorder.adapter.add('y2', function () {
      return chart.plotContainer.pixelHeight
    })
    // let bottomBorder = chart.plotContainer.createChild(am4core.Line);
    // bottomBorder.stroke = am4core.color('#000');
    // bottomBorder.strokeWidth = 1;
    // bottomBorder.strokeOpacity = 1;
    // bottomBorder.strokeDasharray = '5,3'; // Adjust the dash pattern as needed

    // // Set the width of the bottom border line dynamically based on the chart content
    // bottomBorder.adapter.add('x2', function(x2, target) {
    //   return chart.plotContainer.pixelWidth;
    // });

    // // Position the bottom border line below the chart content
    // bottomBorder.y = chart.plotContainer.pixelY + chart.plotContainer.pixelHeight;

    //end
    let series = chart.series.push(new am4charts.ColumnSeries())
    series.dataFields.valueY = 'value'
    series.dataFields.categoryX = 'category'
    series.name = 'Value'
    //series.columns.template.tooltipText = '{categoryX}: [bold]{valueY}[/]'
    series.columns.template.tooltipText = '[bold]{valueY}[/]'
    series.columns.template.fillOpacity = 1
    series.columns.template.adapter.add('fill', function (fill, target: any) {
      let gradient1 = new am4core.LinearGradient()
      gradient1.rotation = 90
      gradient1.stops.push({ color: am4core.color('#DEE3FB') })
      gradient1.stops.push({ color: am4core.color('#C2CCFF') })
      let gradient2 = new am4core.LinearGradient()
      gradient2.rotation = 90
      gradient2.stops.push({ color: am4core.color('#214B9C') })
      gradient2.stops.push({ color: am4core.color('#15387D') })
      let category = target.dataItem?.categoryX
      if (category == 'Median') {
        return gradient1
      } else if (category == 'Yours') {
        return am4core.color('#336CDC')
      } else if (category == '90th') {
        return gradient2
      } else {
        return fill
      }
    })
    series.columns.template.column.cornerRadiusTopLeft = 10
    series.columns.template.column.cornerRadiusTopRight = 10
    let columnTemplate = series.columns.template
    columnTemplate.strokeWidth = 0
    columnTemplate.strokeOpacity = 1

    let range = valueAxis.axisRanges.create()
    range.value = value
    range.grid.stroke = am4core.color('#214B9C')
    range.grid.strokeWidth = 1.5
    range.grid.strokeDasharray = '7,8'
    range.grid.strokeOpacity = 1
    range.label.inside = false
    range.label.text = value
    range.label.fill = range.grid.stroke
    range.label.fontSize = 14
    range.label.fill = am4core.color('white')
    range.label.background.fill = am4core.color('#336CDC')
    range.label.padding(10, 10, 5, 10)
    range.label.margin(0, 10, 0, 0)
    chartRef.current = chart

    if (errorLabel && (value?.Yours === 0 || value?.Yours === undefined)) {
      const noDataMessagecontainer = chart.chartContainer.createChild(
        am4core.Container,
      )

      noDataMessagecontainer.align = 'center'
      noDataMessagecontainer.isMeasured = false
      noDataMessagecontainer.x = am4core.percent(50)
      noDataMessagecontainer.horizontalCenter = 'middle'
      noDataMessagecontainer.y = am4core.percent(50)
      noDataMessagecontainer.verticalCenter = 'middle'
      //noDataMessagecontainer.layout = 'vertical'
      const messageLabel = noDataMessagecontainer.createChild(am4core.Label)
      messageLabel.text = errorText
        ? errorText
        : 'Not enough results to compare'
      messageLabel.padding(50, 80, 50, 80)
      //messageLabel.textAlign = 'middle'
      messageLabel.wrap = true
      //messageLabel.background.fill = am4core.color('white')
      //messageLabel.padding(10, 10, 5, 10)
      messageLabel.fill = am4core.color('#326DE0')
      // Make "Not enough results to compare" clickable
      if (errorText !== 'Annual cash bonus') {
        messageLabel.events.on("hit", function () {
          window.location.href = "/executives#your-questions";
        });
        messageLabel.cursorOverStyle = am4core.MouseCursorStyle.pointer;
      }
    }

    //   return () => {
    //     chart.dispose()
    //   }
    // }, [containerId, value, min, max, errorLabel])

    // useEffect(() => {
    if (chartRef.current) {
      let chart = chartRef.current

      //chart.data[1].value = value?.Yours || 0 // i don't have any idea i did this as per chatGpt
      // chart.data[1].value = value;

      chart.invalidateRawData()

      let range = chart.yAxes.getIndex(0).axisRanges.getIndex(0)
      range.value = value?.Yours
      range.label.text = value?.Yours
        ? (value?.Yours).toFixed(0) // replaced fixed(2) to 0
        : // + unitsvalue
          0

      range.axis?.invalidate()
    }
  }, [value, min, max, unitsvalue])

  return <div id={containerId} style={{ width: '100%', height: '300px' }}></div>
}

export default BarChart
