import { createCalculatorLayout, animateReveal } from './utils.js';

// Shared area conversion units — single source of truth
const AREA_UNITS = {
  sq_m: { label: "Square Meter (m²)", shortLabel: "m²", factor: 1 },
  sq_ft: { label: "Square Foot (ft²)", shortLabel: "ft²", factor: 0.09290304 },
  sq_in: { label: "Square Inch (in²)", shortLabel: "in²", factor: 0.00064516 },
  sq_yd: { label: "Square Yard (yd²)", shortLabel: "yd²", factor: 0.83612736 },
  sq_mi: { label: "Square Mile (mi²)", shortLabel: "mi²", factor: 2589988.110336 },
  acre: { label: "Acre (ac)", shortLabel: "ac", factor: 4046.8564224 },
  are: { label: "Are (a)", shortLabel: "a", factor: 100 },
  hectare: { label: "Hectare (ha)", shortLabel: "ha", factor: 10000 },
  decare: { label: "Decare (da)", shortLabel: "da", factor: 1000 },
  sq_km: { label: "Square Kilometer (km²)", shortLabel: "km²", factor: 1e6 },
  sq_cm: { label: "Square Centimeter (cm²)", shortLabel: "cm²", factor: 1e-4 },
  sq_dm: { label: "Square Decimeter (dm²)", shortLabel: "dm²", factor: 1e-2 },
  sq_mm: { label: "Square Millimeter (mm²)", shortLabel: "mm²", factor: 1e-6 },
  sq_um: { label: "Square Micrometer (µm²)", shortLabel: "µm²", factor: 1e-12 },
  sq_nm: { label: "Square Nanometer (nm²)", shortLabel: "nm²", factor: 1e-18 },
  sq_pm: { label: "Square Picometer (pm²)", shortLabel: "pm²", factor: 1e-24 },
  sq_angstrom: { label: "Square Ångström (Å²)", shortLabel: "Å²", factor: 1e-20 },
  sq_mil: { label: "Square Mil (mil²)", shortLabel: "mil²", factor: 6.4516e-10 },
  cmil: { label: "Circular Mil (cmil)", shortLabel: "cmil", factor: 5.06707479e-10 },
  kcmil: { label: "Kilo Circular Mil (kcmil)", shortLabel: "kcmil", factor: 5.06707479e-7 },
  soccer_field: { label: "Soccer Field", shortLabel: "Soccer Fields", factor: 7140 },
};

export const convertersCalculators = {
  icon: "icon-converter",
  label: "Converters",
  subcategories: {
    area: [
      {
        id: "area-converter",
        name: "Area Converter",
        description: "Convert between various metric and imperial area units.",
        educationalHTML: `
            <div class="qa-section" style="font-size: 0.9rem; color: var(--text-secondary);">
                <h4 style="color: var(--text-main); margin-bottom: 0.5rem;">Common Conversions & FAQ</h4>
                <ul style="list-style: none; padding: 0;">
                    <li style="margin-bottom: 1rem;">
                        <strong>What is the difference between are and acre?</strong><br>
                        One <strong>are</strong> is equal to \\( 100 \\, \\text{m}^2 \\) (\\( 10\\text{m} \\times 10\\text{m} \\)), while one <strong>acre</strong> equals approx. \\( 4,047 \\, \\text{m}^2 \\). <br>
                        To convert acres to ares, multiply by \\( 40.4686 \\). <br>
                        <em>e.g., \\( 6 \\text{ acres} \\approx 242.81 \\text{ ares} \\).</em>
                    </li>
                    <li style="margin-bottom: 1rem;">
                        <strong>How many square feet are in an acre?</strong><br>
                        One acre is \\( 43,560 \\, \\text{ft}^2 \\).<br>
                        <em>e.g., \\( 0.25 \\text{ acres} = 10,890 \\, \\text{ft}^2 \\).</em>
                    </li>
                    <li style="margin-bottom: 1rem;">
                        <strong>How many square miles are in an acre?</strong><br>
                        There are \\( 0.0015625 \\, \\text{mi}^2 \\) in 1 acre.<br>
                        <em>e.g., \\( 8 \\text{ acres} = 0.0125 \\, \\text{mi}^2 \\).</em>
                    </li>
                    <li style="margin-bottom: 1rem;">
                        <strong>What is 50 m² in yd²?</strong><br>
                        Multiply \\( \\text{m}^2 \\) by \\( 1.19599 \\).<br>
                        <em>e.g., \\( 50 \\, \\text{m}^2 \\approx 59.8 \\, \\text{yd}^2 \\).</em>
                    </li>
                </ul>
            </div>
        `,
        generateHTML: function () {
          // Generate options from shared units
          let options = "";
          for (const [key, unit] of Object.entries(AREA_UNITS)) {
            options += `<option value="${key}">${unit.label}</option>`;
          }

          const inputs = `
                        <div class="form-group">
                            <label for="area-value">Value:</label>
                            <input type="number" id="area-value" placeholder="Enter area value">
                        </div>
                        <div class="form-group">
                            <label for="from-unit">From:</label>
                            <select id="from-unit">${options}</select>
                        </div>
                        <div class="form-group">
                            <label for="to-unit">To:</label>
                            <select id="to-unit">${options.replace(
            'value="sq_m"',
            'value="sq_m" selected'
          )}</select>
                        </div>
                        <button id="calculate-area" class="calculate-btn">Convert</button>
                    `;

          return createCalculatorLayout(
            this.name,
            this.description,
            inputs,
            "area-result",
            true // Enable "What is this?" button
          );
        },
        attachEvents: function () {
          // Attach "What is this?" event
          const whatIsThisBtn = document.getElementById("what-is-this-btn");
          if (whatIsThisBtn && this.educationalHTML) {
            whatIsThisBtn.addEventListener("click", () => {
              const container = document.getElementById("educational-content-container");
              animateReveal(this.educationalHTML, container);
            });
          }

          const calculate = () => {
            const value = parseFloat(
              document.getElementById("area-value").value
            );
            const fromUnit = document.getElementById("from-unit").value;
            const toUnit = document.getElementById("to-unit").value;
            const resultDiv = document.getElementById("area-result");

            if (isNaN(value)) {
              resultDiv.innerHTML = '<span style="opacity: 0.5;">Enter value...</span>';
              return;
            }

            // Convert to base (m²) then to target — using shared AREA_UNITS
            const valueInM2 = value * AREA_UNITS[fromUnit].factor;
            const result = valueInM2 / AREA_UNITS[toUnit].factor;

            // Format logic: high precision for small numbers, normal for others
            let formattedResult;
            if (Math.abs(result) < 0.0001 && result !== 0) {
              formattedResult = result.toExponential(6);
            } else if (Math.abs(result) > 1e9) {
              formattedResult = result.toExponential(6);
            } else {
              formattedResult = result.toLocaleString(undefined, { maximumFractionDigits: 6 });
            }

            resultDiv.innerHTML = `
                  <div style="font-size: 0.9em; opacity: 0.7;">${value} ${AREA_UNITS[fromUnit].shortLabel} =</div>
                  <strong>${formattedResult} ${AREA_UNITS[toUnit].shortLabel}</strong>
              `;
          };

          document.getElementById("calculate-area").addEventListener("click", calculate);
          document.getElementById("area-value").addEventListener("input", calculate);
          document.getElementById("from-unit").addEventListener("change", calculate);
          document.getElementById("to-unit").addEventListener("change", calculate);
        },
      },
    ],
  },
};
