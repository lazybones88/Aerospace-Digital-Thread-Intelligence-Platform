# Public Test Documents

This repository includes a synthetic public test corpus in [data/sample-documents.json](../data/sample-documents.json). The records are fictional and safe to publish. They are designed to demonstrate how the Aerospace Digital Thread Intelligence Platform could connect engineering, supplier quality, maintenance, software, telemetry, and certification signals.

## Test Corpus

### Supplier Quality Alert SQA-2025-118

Synthetic scenario: hydraulic actuator seal variance is detected in supplier batch `HVA-77-B`. The affected component is `HYD-ACT-19`, installed on aircraft `ADT-1047`.

Expected platform behavior:

- Extract supplier batch, component, aircraft, and quality alert entities.
- Link supplier quality evidence to maintenance return-to-service risk.
- Surface affected aircraft and recommended inspection action.

### Fleet Vibration Trend Note FVTN-2025-041

Synthetic scenario: elevated nacelle vibration events are observed on aircraft produced after Q3 2025 and running flight control build `FC-22.8`.

Expected platform behavior:

- Extract software version, aircraft, vibration sensor, and event trend entities.
- Correlate operational telemetry with software revision and production timing.
- Flag the relationship for engineering review.

### Engineering Change EC-25-184

Synthetic scenario: a landing gear brace tolerance adjustment affects `LG-BR-442`, manufacturing work instruction `MWI-LG-19`, supplier certificate `SC-90014`, and maintenance inspection task `MIT-32-08`.

Expected platform behavior:

- Extract engineering change, component, supplier certification, manufacturing instruction, and maintenance task entities.
- Trace downstream impact across manufacturing, supplier quality, maintenance, and certification records.
- Identify evidence that requires review before change closure.

## Demo Queries

Use the local demo to test questions like:

- Which supplier quality issues are tied to hydraulic failures?
- Show software revisions correlated with vibration events after Q3 2025.
- Which records are affected by the landing gear tolerance change?

## Expanding the Corpus

Add more synthetic records to `data/sample-documents.json` using the same structure:

- `entities` for aircraft, components, suppliers, software, and future entity types.
- `relationships` for graph links.
- `documents` for source evidence.
- `risks` for lifecycle intelligence signals.

The current demo is intentionally lightweight, but the corpus structure can evolve into a real ingestion test harness.
