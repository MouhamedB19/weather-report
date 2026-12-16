function formatTime(unixTime, timezone = 0) {
  if (!unixTime) return "--:--";

  return new Date((unixTime + timezone) * 1000).toLocaleTimeString(
    "fr-FR",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

export default formatTime;