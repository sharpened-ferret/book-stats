d3.json("/api/books/country").then(function (bookdata) {
  // set the dimensions and margins of the graph
  const margin = { top: 10, right: 30, bottom: 40, left: 30 },
      width = 600 - margin.left - margin.right,
      height = 450 - margin.top - margin.bottom;

  const svg = d3.select("#book_map")
    .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom - 100)

  const projection = d3.geoMercator()
    .scale(85)
    .center([5, 20])
    .translate([width / 2, height / 2]);

  // Data and color scale
  const data = new Map();
  bookdata.forEach(function (d) {
    data.set(d.country, d.count)
  });
  const colorScale = d3.scaleThreshold()
    .domain([0, 1, 3, 5, 10])
    .range(d3.schemePuRd[7]);

  // Load geo data
  Promise.all([
    d3.json("/static/world.geojson")
  ]).then(function (loadData) {
      let topo = loadData[0]

      const tooltip = d3.select("#book_map")
        .append("div")
        .style("opacity", 0)
        .attr("class", "tooltip")
        .style("background-color", "--background")
        .style("border", "solid")
        .style("border-width", "1px")
        .style("border-radius", "5px")
        .style("padding", "10px")
        .style("width", "460px")
        .attr("margin", "auto")


      let mouseOver = function (event, d) {
        d3.selectAll(".Country")
          .transition()
          .duration(200)
          .style("opacity", .5)
        d3.select(this)
          .transition()
          .duration(200)
          .style("opacity", 1)
        tooltip
          .style("opacity", 1)
      }

      let mousemove = function(event, d) {
        tooltip
          .html(`${d.properties.name}, ${d.count} books`)
      }

      let mouseLeave = function (event,d) {
        d3.selectAll(".Country")
          .style("opacity", .8)
        tooltip
          .style("opacity", 0)
      }

      svg.append("g")
        .selectAll("path")
        .data(topo.features)
        .enter()
        .append("path")
        .attr("d", d3.geoPath()
          .projection(projection)
        )
        .attr("fill", function (d) {
          d.count = data.get(d.id) || 0;
          return colorScale(d.count);
        })
        .style("stroke", "transparent")
        .attr("class", function (d) { return "Country" })
        .style("opacity", .8)
        .on("mouseover", mouseOver)
        .on("mouseleave", mouseLeave)
        .on("mousemove", mousemove)

    });
  })
