# Mama Care Intelligence
Independent extension of Mama Care Companion. Original project: https://github.com/ahmedzayan107/mama-care-companion

## Run
Serve the repository with `python3 -m http.server 8000` and open http://localhost:8000/intelligence.html. Bluetooth requires a compatible browser, secure context and BLE heart-rate device. To publish, enable GitHub Pages from main / root in repository settings.

## Research question
Can daily observations reveal exploratory within-person associations between lifestyle measures and reported symptoms?

The dashboard computes Spearman rank correlations with average ranks for ties, pairwise exclusion of missing values, a minimum of ten paired days and calendar-day lags of zero to three days. Constant variables produce no coefficient. Simulated observations are separate from personal records. No clinical conclusions can be drawn from synthetic data.

## Reproduce tests
Run `node tests/analytics.test.js` and `node tests/integrations.test.js` using Node 18 or newer. Tests cover known correlations, missing observations, lag alignment, bilingual extraction and BLE packet decoding. Physical sensor compatibility and clinical validity remain untested.

## Privacy and limitations
Research observations remain in browser local storage, which is not encrypted. Exports may contain sensitive information. Do not commit patient data to GitHub. The journal assistant is a rule-based prototype, not a trained model; review its output before saving. The Bluetooth reading is live, not a validated clinical measurement. Associations are exploratory and subject to confounding, autocorrelation, missingness and multiple comparisons. Do not use this software to diagnose disease or change treatment.

## Development provenance
This extension was developed with AI coding assistance. Contributors should review, test and understand the implementation before representing their individual contributions.
