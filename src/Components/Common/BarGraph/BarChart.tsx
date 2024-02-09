import React, { useEffect, useRef } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

function BarChart({ value, min, max }: any) {
  const chartRef = useRef<any>(null)

  useEffect(() => {
    let chart = am4core.create('chartdiv', am4charts.XYChart)
    chart.logo.__disabled = true
    chart.data = [
      {
        category: 'Median',
        value: 5,
      },
      {
        category: 'Yours',
        value: value,
      },
      {
        category: '90th',
        value: parseInt(max) - 10,
      },
    ]

    let categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis())
    categoryAxis.dataFields.category = 'category'
    categoryAxis.renderer.grid.template.location = 0
    categoryAxis.renderer.minGridDistance = 30

    let valueAxis = chart.yAxes.push(new am4charts.ValueAxis())
    valueAxis.min = parseInt(min)
    valueAxis.max = parseInt(max)
    valueAxis.renderer.labels.template.adapter.add('text', function (text) {
      return text
    })

    let series = chart.series.push(new am4charts.ColumnSeries())
    series.dataFields.valueY = 'value'
    series.dataFields.categoryX = 'category'
    series.name = 'Value'
    series.columns.template.tooltipText = '{categoryX}: [bold]{valueY}[/]'
    series.columns.template.fillOpacity = 0.8
    series.columns.template.adapter.add('fill', function (fill, target: any) {
      let category = target.dataItem?.categoryX
      if (category == 'Median') {
        return am4core.color('#DEE3FB')
      } else if (category == 'Yours') {
        return am4core.color('#336CDC')
      } else if (category == '90th') {
        return am4core.color('#15387D')
      } else {
        return fill
      }
    })
    series.columns.template.column.cornerRadiusTopLeft = 10
    series.columns.template.column.cornerRadiusTopRight = 10

    let columnTemplate = series.columns.template
    columnTemplate.strokeWidth = 2
    columnTemplate.strokeOpacity = 1

    let range = valueAxis.axisRanges.create()
    range.value = value
    range.grid.stroke = am4core.color('#214B9C')
    range.grid.strokeWidth = 1
    range.grid.strokeDasharray = '5,3'
    range.grid.strokeOpacity = 1
    range.label.inside = false
    range.label.text = value + '%'
    range.label.fill = range.grid.stroke
    range.label.fontSize = 14
    range.label.fill = am4core.color('white')
    range.label.background.fill = am4core.color('#336CDC')
    range.label.padding(10, 10, 5, 10)
    range.label.margin(0, 10, 0, 0)
    chartRef.current = chart

    return () => {
      chart.dispose()
    }
  }, [])

  useEffect(() => {
    if (chartRef.current) {
      let chart = chartRef.current

      chart.data[1].value = value

      chart.invalidateRawData()

      let range = chart.yAxes.getIndex(0).axisRanges.getIndex(0)
      range.value = value
      range.label.text = value + '%'

      range.axis?.invalidate()
    }
  }, [value])

  return <div id="chartdiv" style={{ width: '100%', height: '300px' }}></div>
}

export default BarChart
