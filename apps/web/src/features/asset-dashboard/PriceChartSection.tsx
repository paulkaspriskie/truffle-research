import { useMemo, useState } from "react";
import { Segment, SegmentedControl } from "@moxie-design/react";
import type { HistoricalPrice } from "../../hooks/useAssetDetails.js";
import AssetChart from "./AssetChart.js";
import { toWeekly } from "./candles.js";

type Interval = "daily" | "weekly";

interface PriceChartSectionProps {
  /** Daily prices, loaded with the rest of the page. */
  daily: HistoricalPrice[];
}

/**
 * Candlestick chart with a daily/weekly toggle.
 *
 * Weekly candles are built from the daily prices, so switching makes no
 * request.
 */
export default function PriceChartSection({ daily }: PriceChartSectionProps) {
  const [interval, setInterval] = useState<Interval>("daily");

  // AssetChart rebuilds the chart whenever its data changes identity.
  const candles = useMemo(
    () => (interval === "weekly" ? toWeekly(daily) : daily),
    [daily, interval],
  );

  return (
    <>
      <SegmentedControl
        label="Chart interval"
        value={interval}
        onChange={(value: string) => setInterval(value as Interval)}
      >
        <Segment value="daily">Daily</Segment>
        <Segment value="weekly">Weekly</Segment>
      </SegmentedControl>
      <AssetChart data={candles} />
    </>
  );
}
