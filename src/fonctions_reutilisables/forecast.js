function toForecast({ list, city }) {
  const local = (dt) => new Date((dt + city.timezone) * 1000).toISOString();

  const hours = list.slice(0, 5).map((s) => ({
    time: local(s.dt).slice(11, 16),
    temp: Math.round(s.main.temp),
    icon: s.weather[0].icon,
  }));

  const days = {};
  for (const s of list) {
    const date = local(s.dt).slice(0, 10);
    days[date] ??= { date, min: Infinity, max: -Infinity, icon: s.weather[0].icon };
    const d = days[date];
    d.min = Math.min(d.min, s.main.temp_min);
    d.max = Math.max(d.max, s.main.temp_max);

    const h = Number(local(s.dt).slice(11, 13));
    if (h >= 11 && h <= 13) 
      d.icon = s.weather[0].icon;
  }
  const res = { hours, days: Object.values(days).slice(0, 5) };
  console.log(res);
  return res;
}

export default toForecast;