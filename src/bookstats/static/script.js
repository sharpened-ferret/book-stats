var bodyStyles = window.getComputedStyle(document.body);
var colors = ["--linecolor", "--backgroundcolor"];
var colorValues = []
for (var i = 0; i < colors.length; i++) { 
  colorValues[colors[i]] = bodyStyles.getPropertyValue(colors[i])
}
console.log(colorValues)

d3.json("/api/gender").then(function (data) {
  const width = 450,
      height = 450,
      margin = 40;
  
  const radius = Math.min(width, height) / 2 - margin
  
  const svg = d3.select("#gender_chart")
    .append("svg")
      .attr("width", width)
      .attr("height", height)
    .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);
  
  const color = d3.scaleOrdinal().range(d3.schemeSet1);

  const pie = d3.pie()
    .value(function(d) {return d[1]})
  const data_ready = pie(Object.entries(data))
  
  const arcGenerator = d3.arc()
    .innerRadius(0)
    .outerRadius(radius)
  
  svg
    .selectAll('slices')
    .data(data_ready)
    .join('path')
      .attr('d', arcGenerator)
      .attr('fill', function(d){ return(color(d.data[0])) })
      .attr("stroke", colorValues["--linecolor"])
      .style("stroke-width", "2px")
      .style("opacity", 0.7)
  
  svg
    .selectAll('slices')
    .data(data_ready)
    .join('text')
    .text(function(d){ return d.data[0]})
    .attr("transform", function(d) { return `translate(${arcGenerator.centroid(d)})`})
    .style("text-anchor", "middle")
    .style("font-size", 17)
    .style("fill", colorValues["--linecolor"])
});
