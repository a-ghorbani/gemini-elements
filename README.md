# Gemini Elements

Explore six Gemini models on a rotatable 3D periodic table. Switch the column height between benchmark score, input price and output price. Choose **Compare** to put the models side by side.

## Open the chart

Open `index.html` in a recent browser with the other files in the same folder. The app runs locally without a build, API key or network connection. External source links require internet access.

## Controls

- Drag to rotate. Right-drag to pan. Scroll or pinch to zoom.
- Hover over any element or tap it for a chemistry fact. Tap away to dismiss.
- Select a model to see prices, results, chemistry and sources.
- Open the benchmark selector to choose a metric. An outlined tile indicates an unavailable score.
- Use the arrow keys to rotate, + and − to zoom, and R to reset the camera.

## Data

This snapshot is dated 19 December 2026. Prices are in USD per million text tokens. Argon is historical and Titanium uses partner pricing. Some models lack comparable scores. The chart keeps those entries empty.

The 12 benchmarks include five from [Artificial Analysis](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1). They cover general capability, professional work, software engineering, terminal tasks and expert reasoning. Select a metric and open **Data & sources** for the relevant links, scale and evaluation settings.

- `benchmarks.js` contains the results, definitions and source links.
- `app.js` contains model identifiers, prices, interactions and the 3D renderer.
- `elements.js` contains the periodic table and element facts. Average atomic masses use [CIAAW abridged weights](https://ciaaw.org/abridged-atomic-weights.htm). When no standard atomic weight exists, the card names a representative isotope. States refer to 20 °C at atmospheric pressure. See the [Royal Society of Chemistry](https://periodic-table.rsc.org/) for more detail.
- `index.html` and `style.css` define the layout and appearance.

## Credits

This independent visualization has no affiliation with Google or Artificial Analysis. Benchmark scores and model names are credited to their respective sources. See the [Artificial Analysis citation guidelines](https://artificialanalysis.ai/brand-kit/) for reuse of its figures. DM Sans is included under the SIL Open Font License 1.1 in [fonts/LICENSE.txt](fonts/LICENSE.txt).
