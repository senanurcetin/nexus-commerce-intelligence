# NEXUSENA Commerce — Power BI delivery

Run `python -m scripts.release_audit` to validate the actual distributed Power BI and website ZIPs. [Artifact readiness](../docs/RELEASE_READINESS.md) is separate from Desktop refresh/render and DAX execution. `--require-native` deliberately returns a failing exit code while those native gates remain unverified. `scripts.powerbi_acceptance` recognizes validated editable projects inside the shipped archives without upgrading native acceptance.

## Independent Olist research report

[NEXUSENA_Olist_Research.zip](NEXUSENA_Olist_Research.zip) contains `NEXUSENA_Olist_Research.pbip` and nine native pages: Value and Order Volume, Observed Cohorts (matrix), As-of Customer Policies, GMV Decomposition, Delivery/Reviews, Time to Another Purchase Day, Product Value Concentration, Comparable Delivery Experience and Temporal Forecasting Validation. The official NEXUSENA logo and source qualifications appear on every page. All five inspectable reports, their aggregate CSVs and figures accompany the project.

Sixteen disconnected aggregate tables embed the [public Olist research](../docs/advanced-analysis/REPORT.md) and [customer/portfolio extension](../docs/advanced-analysis/CUSTOMER_PORTFOLIO.md). They intentionally do not relate to the synthetic commerce model. Retention uses original cohort denominators and is blank when multiple period ages share a context. The delivery confidence cards describe the fixed overall post-delivery-answer sample; selecting a month does not recompute its bootstrap interval. Page context states this explicitly. GMV is in original price units, excluding freight; it is not net revenue or profit.

The Delivery/Reviews page now states directly that delivery and selected answers can follow the purchase cutoff: its figures are retrospective associations. [Independent raw replay](../docs/delivery-association-validation.json) reproduces the original full-sample interval and quantifies that boundary. The separately documented event-restricted sensitivity has a different selected sample and is not substituted into the native cards or presented as a real as-of backtest.

Repeat timing plots the estimate and both pointwise Greenwood limits. Multiple day contexts return blank instead of adding probabilities. Mature-horizon comparisons use different eligible populations. Product cards show fixed full-window portfolio totals; selecting a quarter does not recompute those totals. Quarter comparisons omit July's partial quarter. Category order counts are incidences and must not be added as distinct orders. Base and extension raw-file fingerprints must match before report generation.

The operations page compares January–July 2017 and 2018 independently of review response. Its fixed cards are full-window rates and an absolute change in percentage points, while the month chart shows both years on the same seven-month axis. State bars show observed late-order burden, not a service-quality league table. The bundled `DELIVERY_OPERATIONS.md` provides the full-sample bootstrap interval, common-support coverage, standardized rates, exact rate/mix reconciliation, investigation priorities and guardrails. Month/state selections do not recalculate the fixed overall cards. The operations raw snapshot and order-fact SQL fingerprint must match the base study.

The fourth companion report, [`REVIEW_SELECTION.md`](../docs/advanced-analysis/REVIEW_SELECTION.md), comes with its retrospective protocol, query, five aggregate CSVs and two figures. It is not a new native page. It uses a different mature delivered-order cohort; its missing-rating ranges must not be interpreted as confidence intervals for the existing Delivery/Reviews page or as causal effects. The exporter rejects mismatched source snapshots and changed protocol/query or aggregate hashes.

The forecasting page adds two disconnected tables: evaluation-only daily forecasts/observations/reference limits for all four methods, and fixed full-evaluation benchmark metrics. A single-method selector defaults to the past-MAE selector; its authored interactions target the forecast plot and three metric cards, while all four benchmark bars remain visible. Actual orders use a single-day maximum rather than summing duplicate observations across methods. All **placed** orders enter this target; it must not be substituted for delivered GMV/order measures. Date selections affect only the plotted window, without refitting models or recomputing the 210-day cards. The rolling band has no guaranteed temporal coverage. Method exploration does not promote a model; paired comparisons and block sensitivity remain in `FORECAST_VALIDATION.md`.

The nine research pages contain fourteen native slicers, with explicit interaction rules and visible filter-scope notes. Delivery contrasts use percentage points; rate columns use percentages; source monetary units have no invented currency symbol. The decomposition page includes a native stacked contribution chart and exact lookup. Repeat timing uses a step curve, dotted pointwise limits, an at-risk tooltip and a mature-horizon denominator table. The four synthetic pages contain four additional source/date slicers. See the [visual design and verification contract](../docs/POWER_BI_VISUAL_QA.md) for page-level behavior and acceptance boundaries.

```powershell
python -m scripts.build_olist_powerbi
python -m scripts.validate_powerbi_schema --project target/powerbi-olist/project
dotnet run --project scripts/powerbi-model-check/PowerBiModelCheck.csproj -- target/powerbi-olist/project/NEXUSENA_Olist_Research.SemanticModel/definition
```

For a complete rebuild from six local source CSVs: `python -m scripts.build_research --schemas`. This writes all analytical reports, CSVs, figures, a success receipt and native BI under `target/research/`.

The source-export hashes are checked before native generation. Raw identifiers, review text, cloud credentials and local CSV paths are excluded. Package provenance is in [olist-package-manifest.json](olist-package-manifest.json). Desktop rendering, refresh and DAX engine execution remain unverified.

## Synthetic portable portfolio report

Download [NEXUSENA_Commerce_Demo.zip](NEXUSENA_Commerce_Demo.zip), extract the complete folder and open `NEXUSENA_Commerce.pbip` in a current Power BI Desktop installation with PBIP/PBIR support. The report has four pages:

1. Source Assurance
2. Historical E-Commerce
3. E-Commerce Sessions
4. Greenweez Finance

The TMDL semantic model embeds source-scoped synthetic aggregates as Power Query `#table` expressions. No cloud sign-in, absolute CSV path, service credential or paid workspace is needed to supply its data. Every page identifies the data as synthetic demonstration data. Daily distinct order counts are labelled order-days.

Official NEXUSENA imagery is bundled under `StaticResources/RegisteredResources`. The theme uses midnight surfaces and cyan/lavender accents. The report uses a right-aligned date filter, a single label per KPI, and separate space for the main trend and secondary chart. Source Assurance pairs a compact registry with a reading guide. The release check covers visual bounds and spacing in the delivered package.

## Commerce layout gallery

The images use the delivered PBIR layout, synthetic demo aggregates and the canonical NEXUSENA logo. They are static reconstructions. Desktop rendering, DAX, refresh and interactions are tracked separately in [visual QA](../docs/POWER_BI_VISUAL_QA.md).

| E-Commerce orders | E-Commerce sessions | Greenweez finance |
| --- | --- | --- |
| [![Orders layout preview](previews/ecommerce-orders.png)](previews/ecommerce-orders.png) | [![Sessions layout preview](previews/ecommerce-sessions.png)](previews/ecommerce-sessions.png) | [![Finance layout preview](previews/greenweez-finance.png)](previews/greenweez-finance.png) |

## Rebuild

```powershell
python -m scripts.build_demo --deps
python -m scripts.build_public_powerbi
python -m scripts.validate_powerbi_schema
```

Output: `target/powerbi-public/project/`. Copy that entire directory when moving the project. The public builder rejects external/unverified snapshots before export and excludes GA4, source import audits and unrelated private data.

For an additional native parser check (.NET 9 SDK required):

```powershell
dotnet run --project scripts/powerbi-model-check/PowerBiModelCheck.csproj -- target/powerbi-public/project/NEXUSENA_Commerce.SemanticModel/definition
```

This uses Microsoft's pinned Analysis Services NuGet package and does not open Desktop or execute DAX.

## Private-source report

`python -m scripts.build_powerbi` generates the separate seven-page workspace report under `target/powerbi/`. It uses source-qualified local CSV inputs and preserves missing/invalid source states. See [PBIP pipeline](PBIP_PIPELINE.md) for its operational contract.

## Acceptance boundary

Microsoft's published JSON schemas validate the public report files. Microsoft TOM also deserializes both TMDL semantic models successfully. Local tests check field bindings, source separation, portability, visible provenance, page bounds and absence of overlapping visual rectangles.

**Not verified:** Power BI Desktop rendering, DAX engine execution, refresh, mobile layout or service publication. The gallery contains static layout previews. [Visual QA](../docs/POWER_BI_VISUAL_QA.md) remains a separate future acceptance step.

The [analytical figures](../docs/analysis/REPORT.md) in the README are generated directly from the SQL results and are not Power BI screenshots.
