import React, { useEffect } from 'react'
import * as am4core from '@amcharts/amcharts4/core'
import * as am4charts from '@amcharts/amcharts4/charts'
import am4themes_animated from '@amcharts/amcharts4/themes/animated'

// Importing styles
import '@amcharts/amcharts4/core'
import '@amcharts/amcharts4/charts'
import '@amcharts/amcharts4/themes/animated'

am4core.useTheme(am4themes_animated)

const GaugeAngularChart: React.FC = () => {
    useEffect(() => {
        let chart = am4core.create('chartdiv', am4charts.GaugeChart);
        chart.logo.__disabled = true;
    
        let axis = chart.xAxes.push(new am4charts.ValueAxis<am4charts.AxisRendererCircular>());
    
        var gradient12 = new am4core.LinearGradient();
        gradient12.stops.push({ color: am4core.color('green') });
        gradient12.stops.push({ color: am4core.color('yellow') });
        gradient12.stops.push({ color: am4core.color('red') });
    
        axis.min = 0;
        axis.max = 100;
        axis.strictMinMax = true;
        axis.renderer.inside = true;
        axis.renderer.radius = am4core.percent(92);
        axis.renderer.innerRadius = 90;
        axis.renderer.labels.template.disabled = true;
        axis.renderer.grid.template.disabled = true;
        axis.renderer.inside = true;
    
        var gradient = new am4core.LinearGradient();
        gradient.stops.push({ color: am4core.color('#2C95FF') });
        gradient.stops.push({ color: am4core.color('#1F52B3') });
        gradient.stops.push({ color: am4core.color('#112C62') });
    
        // Create a range for the 0-20 segment
        var range0 = axis.axisRanges.create();
        range0.value = 0;
        range0.endValue = 20;
        range0.axisFill.fillOpacity = 1;
        range0.axisFill.fill = gradient;

        range0.axisFill.fill = am4core.color('url(#range0Pattern)');
        range0.axisFill.fillOpacity = 1;
    
        // Customize the appearance of the line within range0
        if (range0.axisFill.stroke) {
          range0.axisFill.stroke = am4core.color('blue');
          range0.axisFill.strokeWidth = 4;
        }
    
        // Create a range for the 20-80 segment
        var range1 = axis.axisRanges.create();
        range1.value = 20;
        range1.endValue = 80;
        range1.axisFill.fillOpacity = 1;
        range1.axisFill.fill = am4core.color('green');
        range1.axisFill.zIndex = -1;
    
        // Customize the appearance of the line within range1
        if (range1.axisFill.stroke) {
          range1.axisFill.stroke = am4core.color('yellow');
          range1.axisFill.strokeWidth = 3;
        }
    
        // Create a range for the 80-100 segment
        var range2 = axis.axisRanges.create();
        range2.value = 80;
        range2.endValue = 100;
        range2.axisFill.fillOpacity = 1;
        range2.axisFill.fill = am4core.color('black');
        range2.axisFill.zIndex = -1;

        axis.renderer.line.strokeLinecap = 'round';
        
        // var bullet = columnTemplate.createChild(am4charts.CircleBullet);
bullet.circle.radius = 30;
bullet.valign = "bottom";
bullet.align = "center";
bullet.isMeasured = true;
bullet.mouseEnabled = false;
bullet.verticalCenter = "bottom";
        
    
        // Uncomment the following section for labels
        var label1 = chart.radarContainer.createChild(am4core.Label);
        label1.isMeasured = false;
        label1.y = -175;
        label1.horizontalCenter = 'middle';
        label1.verticalCenter = 'top';
        label1.text = 'Median';
        label1.fontSize = 18;
    
        return () => {
          chart.dispose();
        };
      }, []);// Empty dependency array ensures this effect runs once when the component mounts

  return <div id="chartdiv" style={{ width: '350px', height: '300px' }}></div>
}

export default GaugeAngularChart
