"use client";

import Snowfall from "react-snowfall";

export default function SnowEffect() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <Snowfall
        snowflakeCount={150}
        color="#ffffff"
      />
    </div>
  );
}