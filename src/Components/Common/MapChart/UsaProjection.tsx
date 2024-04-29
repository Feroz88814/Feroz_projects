import React, { useEffect } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4maps from '@amcharts/amcharts4/maps'
import am4geodata_usaLow from '@amcharts/amcharts4-geodata/usaLow'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

const USAProjection = (props: any) => {
  useEffect(() => {
    let chart = am4core.create('chartdiv', am4maps.MapChart)
    chart.logo.__disabled = true
    // Set map definition
    chart.geodata = am4geodata_usaLow

    // Set projection
    chart.projection = new am4maps.projections.AlbersUsa()
    chart.maxZoomLevel = 1

    // Create map polygon series
    var polygonSeries = chart.series.push(new am4maps.MapPolygonSeries())
    polygonSeries.useGeodata = true
    polygonSeries.calculateVisualCenter = true

    //polygonSeries.exclude = ['US-AK', 'US-HI']
    const data = props.chartData?.map((item: any) => ({
      ...item,
      fill: '#5C5CFF',
    }))
    polygonSeries.data = data || []

    let labelSeries = chart.series.push(new am4maps.MapImageSeries())
    let labelTemplate = labelSeries.mapImages.template.createChild(
      am4core.Label,
    )
    labelTemplate.horizontalCenter = 'middle'
    labelTemplate.verticalCenter = 'middle'
    labelTemplate.fontSize = 10
    labelTemplate.nonScaling = false
    labelTemplate.interactionsEnabled = false
    labelTemplate.padding(5, 5, 5, 5)

    // Create a background for each label
    labelTemplate.background = new am4core.RoundedRectangle() as any
    let lableTemp = labelTemplate.background as any

    lableTemp.stroke = am4core.color('#FFFFFF') // Border color
    lableTemp.strokeWidth = 2
    lableTemp.cornerRadius(10, 10, 10, 10) // Border radius
    lableTemp.strokeDasharray = '3 3'

    polygonSeries.events.on('inited', function () {
      polygonSeries.mapPolygons.each(function (polygon) {
        const ctx = polygon.dataItem.dataContext as any
        if (ctx.value !== null && ctx.value !== undefined) {
          let label = labelSeries.mapImages.create()
          label.latitude = polygon.visualLatitude
          label.longitude = polygon.visualLongitude
          let textValue = label.children.getIndex(0) as any
          textValue.text = ctx.value.toString()
        }
      })
    })

    // Configure series
    var polygonTemplate = polygonSeries.mapPolygons.template
    polygonTemplate.tooltipText = '{name}'
    polygonTemplate.fill = am4core.color('#DEE3FB')
    polygonTemplate.stroke = am4core.color('#111113')
    polygonTemplate.strokeWidth = 0.3
    polygonTemplate.propertyFields.fill = 'fill'
  }, [props.chartData])

  return <div id="chartdiv" className={props.className} />
}

export default USAProjection
