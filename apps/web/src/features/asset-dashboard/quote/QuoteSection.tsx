import { Segment, SegmentedControl } from "@moxie-design/react";
import type { Quote } from "../../../hooks/useAssetDetails.js";
import { formatNumTwoDecimals, getNumberColorClass } from "../../../utils/index.js";
import type { ChartInterval } from "../chart/candles.js";

interface QuoteSectionProps {
  quote: Quote;
  chartInterval: ChartInterval;
  onChartIntervalChange: (interval: ChartInterval) => void;
}

/** Company name and latest price, with the daily/weekly toggle for the chart. */
export default function QuoteSection({
  quote,
  chartInterval,
  onChartIntervalChange,
}: QuoteSectionProps) {
  return (
    <section className="forager-asset-dashboard__overview-quote">
      <img
        src={`https://financialmodelingprep.com/image-stock/${quote.symbol}.png`}
        alt={`${quote.symbol} logo`}
      />
      <div className="forager-asset-dashboard__overview-quote-info">
        <h2>{`${quote.name} (${quote.symbol})`}</h2>
        <h3>
          ${formatNumTwoDecimals(quote.price)}
          <span className={getNumberColorClass(quote.change)}>
            {formatNumTwoDecimals(quote.change)}
          </span>
          <span className={getNumberColorClass(quote.changePercentage)}>
            {formatNumTwoDecimals(quote.changePercentage)}%
          </span>
        </h3>
      </div>
      <SegmentedControl
        label="Chart interval"
        value={chartInterval}
        onChange={(value: string) =>
          onChartIntervalChange(value as ChartInterval)
        }
      >
        <Segment value="daily">Daily</Segment>
        <Segment value="weekly">Weekly</Segment>
      </SegmentedControl>
    </section>
  );
}
