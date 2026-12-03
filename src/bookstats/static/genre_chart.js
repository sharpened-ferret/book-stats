d3.json("/api/books/genre").then(function (data) {
  var margin = {top: 20, right: 30, bottom: 40, left: 90},
      width = 460 - margin.left - margin.right,
    height = 400 - margin.top - margin.bottom;

  var max_count = data[0].count;
  console.log(max_count);

  var svg = d3.select("#genre_chart")
    .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
    .append("g")
      .attr("transform",
        "translate(" + margin.left + "," + margin.top + ")");

  var x = d3.scaleLinear()
    .domain([0, max_count])
    .range([ 0, width]);
  svg.append("g")
    .attr("transform", "translate(0," + height + ")")
    .call(d3.axisBottom(x))
    .selectAll("text")
      .attr("transform", "translate(-10,0)rotate(-45)")
    .style("text-anchor", "end");


  var y = d3.scaleBand()
    .range([ 0, height ])
    .domain(data.map(function(d) { return d.name; }))
    .padding(0.5);
  svg.append("g")
    .call(d3.axisLeft(y))

  svg.selectAll("rect")
      .data(data)
      .enter()
      .append("rect")
      .attr("x", x(0) )
      .attr("y", function(d) { return y(d.name); })
      .attr("width", function(d) { return x(d.count); })
      .attr("height", "2rem" )
      .attr("fill", "#886CA4")
})
