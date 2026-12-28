import { useMemo, useState } from "react";
import { useParams } from "react-router";
import { Loader } from "@moxie-design/react";
import AssetChart from "./chart/AssetChart.js";
import DetailsSection from "./details/DetailsSection.js";
import QuoteSection from "./quote/QuoteSection.js";
import { toWeekly, type ChartInterval } from "./chart/candles.js";
import useAssetDetails from "../../hooks/useAssetDetails.js";

export default function AssetDashboard() {
  const { symbol } = useParams<{ symbol: string }>();

  const {
    quote,
    ratios,
    history,
    averageVolume20Day,
    incomeStatement,
    loading,
    error,
  } = useAssetDetails(symbol);

  const [chartInterval, setChartInterval] = useState<ChartInterval>("daily");

  // AssetChart rebuilds the chart whenever its data changes identity.
  const candles = useMemo(
    () => (chartInterval === "weekly" ? toWeekly(history) : history),
    [history, chartInterval],
  );

  return (
    <main className="forager-app__main forager-asset-dashboard">
      {loading ? (
        <Loader size={70} centered={true} />
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <>
          <div className="forager-asset-dashboard__overview">
            {quote && (
              <QuoteSection
                quote={quote}
                chartInterval={chartInterval}
                onChartIntervalChange={setChartInterval}
              />
            )}
            {candles.length > 0 && <AssetChart data={candles} />}
          </div>

          <DetailsSection
            symbol={symbol}
            quote={quote}
            averageVolume20Day={averageVolume20Day}
            ratios={ratios}
            incomeStatement={incomeStatement}
          />
        </>
      )}
    </main>
  );
}
