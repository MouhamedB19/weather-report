function getColor(report) {
  if (!report || report.cod >= 400) 
    return "default";
  const icon_report = report.weather[0].icon;
  if (icon_report.endsWith("n")) 
    return "night";
  const main = report.weather[0].main;
  if (["Rain", "Drizzle", "Thunderstorm"].includes(main)) 
    return "rain";
  if (main === "Clear") 
    return "clear";
  else
    return "default";
}

export default getColor;