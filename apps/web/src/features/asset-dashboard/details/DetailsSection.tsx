import { PercentBar, PercentBarSegment } from "@moxie-design/react";
import type {
  IncomeStatement,
  Quote,
  Ratio,
} from "../../../hooks/useAssetDetails.js";
import { formatCompactNumber, formatNumTwoDecimals } from "../../../utils/index.js";
import IncomeStatementSection from "./IncomeStatementSection.js";

interface DetailsSectionProps {
  symbol: string | undefined;
  quote: Quote | null;
  averageVolume20Day: number | null;
  ratios: Ratio[];
  /** Quarterly statements, newest first. */
  incomeStatement: IncomeStatement[];
}

/** Side panel with volume, ratios, and the income statement. */
export default function DetailsSection({
  symbol,
  quote,
  averageVolume20Day,
  ratios,
  incomeStatement,
}: DetailsSectionProps) {
  return (
    <div className="forager-asset-dashboard__details">
      <div className="forager-asset-dashboard__details-content">
        {quote && averageVolume20Day !== null && (
          <section className="forager-asset-dashboard__volume">
            <h3>Volume</h3>
            <PercentBar showLabels>
              <PercentBarSegment
                label={`Volume: ${formatCompactNumber(quote.volume)}`}
                value={quote.volume}
                color="#0091EA"
              />
              <PercentBarSegment
                label={`Avg. Volume (20D): ${formatCompactNumber(averageVolume20Day)}`}
                value={averageVolume20Day}
                color="#80D8FF"
              />
            </PercentBar>
          </section>
        )}
        {ratios.length > 0 && (
          <section className="forager-asset-dashboard__ratios">
            <h3>Ratios</h3>
            <ul>
              <li>
                P/E Ratio (TTM){" "}
                <span>{formatNumTwoDecimals(ratios[0].priceToEarningsRatioTTM)}</span>
              </li>
              <li>
                P/B Ratio (TTM){" "}
                <span>{formatNumTwoDecimals(ratios[0].priceToBookRatioTTM)}</span>
              </li>
              <li>
                D/E Ratio (TTM){" "}
                <span>{formatNumTwoDecimals(ratios[0].debtToEquityRatioTTM)}</span>
              </li>
              <li>
                FCF Per Share{" "}
                <span>{formatNumTwoDecimals(ratios[0].freeCashFlowPerShareTTM)}</span>
              </li>
            </ul>
          </section>
        )}
        {symbol && incomeStatement.length > 0 && (
          <IncomeStatementSection
            key={symbol}
            symbol={symbol}
            quarterly={incomeStatement}
          />
        )}
      </div>
    </div>
  );
}
