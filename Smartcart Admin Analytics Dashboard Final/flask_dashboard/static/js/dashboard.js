// Client-side state manager for the AI operations sandbox
let activeSubTab = 'insights_trends';
let simulationChart = null;

// Sandbox slider settings
let state = {
    marketingMultiplier: 1.2,
    pricingDiscount: 10,
    seasonalSurge: false,
    festiveSurge: false
};

// Map of tab IDs to titles/descriptions for highlighting active state
const TAB_DESCRIPTIONS = {
    insights_trends: { title: '🧠 Strategic Insights & Trends', desc: 'Real-time anomalies & search interest' },
    sales_growth: { title: '📈 Sales & Growth Projections', desc: 'Interactive simulation & actual vs forecasted' },
    demand_inventory: { title: '📋 Demand & Stock Forecast', desc: 'Category demand index & depletion velocities' },
    recommendation_engine: { title: '🔌 Smart Recommendation Engine', desc: 'Association rules & bundle builder' }
};

document.addEventListener('DOMContentLoaded', () => {
    // Initialize standard charts and pull initial simulation parameters
    initChart();
    runSimulation();
});

/**
 * Switch subtab panels smoothly and render changes
 * @param {string} tabId 
 */
function switchSubTab(tabId) {
    activeSubTab = tabId;
    
    // Toggle active state classes on buttons
    document.querySelectorAll('.subtab-btn').forEach(btn => {
        const id = btn.id.replace('tab-btn-', '');
        if (id === tabId) {
            btn.className = "subtab-btn flex-1 text-left px-4 py-3 rounded-sm transition-all cursor-pointer border-none min-w-[200px] bg-slate-50 border-b-2 border-b-blue-600 shadow-xs";
            const p1 = btn.querySelector('p:first-child');
            p1.className = "text-xs font-black text-blue-600";
        } else {
            btn.className = "subtab-btn flex-1 text-left px-4 py-3 rounded-sm transition-all cursor-pointer border-none min-w-[200px] hover:bg-slate-50/50";
            const p1 = btn.querySelector('p:first-child');
            p1.className = "text-xs font-black text-slate-800";
        }
    });

    // Toggle panels visibility
    document.querySelectorAll('.subtab-panel').forEach(panel => {
        const id = panel.id.replace('panel-', '');
        if (id === tabId) {
            panel.classList.remove('hidden');
        } else {
            panel.classList.add('hidden');
        }
    });

    // Force chart sizing adjustments if switching to chart view
    if (tabId === 'sales_growth' && simulationChart) {
        setTimeout(() => {
            simulationChart.resize();
        }, 50);
    }
}

/**
 * Toggles seasonality state elements and triggers re-simulation
 * @param {string} surgeType 
 */
function toggleSeasonality(surgeType) {
    state[surgeType] = !state[surgeType];
    
    const element = document.getElementById(`btn-${surgeType}`);
    const dot = element.querySelector('div');
    
    if (state[surgeType]) {
        if (surgeType === 'seasonalSurge') {
            element.className = "p-2.5 rounded-sm border text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all bg-blue-50 border-blue-600 text-blue-600";
            dot.className = "w-2.5 h-2.5 rounded-full bg-blue-600";
        } else {
            element.className = "p-2.5 rounded-sm border text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all bg-emerald-50 border-emerald-500 text-emerald-600";
            dot.className = "w-2.5 h-2.5 rounded-full bg-emerald-500";
        }
    } else {
        element.className = "p-2.5 rounded-sm border text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all bg-slate-50 border-slate-200 text-slate-500";
        dot.className = "w-2.5 h-2.5 rounded-full bg-slate-300";
    }

    runSimulation();
}

/**
 * Initializes the Chart.js Area/Line forecast visualizer
 */
function initChart() {
    const ctx = document.getElementById('salesForecastChart').getContext('2d');
    
    const blueGradient = ctx.createLinearGradient(0, 0, 0, 300);
    blueGradient.addColorStop(0, 'rgba(40, 116, 240, 0.12)');
    blueGradient.addColorStop(1, 'rgba(40, 116, 240, 0)');

    const indigoGradient = ctx.createLinearGradient(0, 0, 0, 300);
    indigoGradient.addColorStop(0, 'rgba(99, 102, 241, 0.12)');
    indigoGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

    simulationChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026'],
            datasets: [
                {
                    label: 'Historical Sales (Actual)',
                    data: [1200000, 1450000, 1350000, 1680000, 1820000, 1950000, null, null, null],
                    borderColor: '#2874F0',
                    backgroundColor: blueGradient,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.3,
                    spanGaps: true
                },
                {
                    label: 'AI Predicted Sales',
                    data: [null, null, null, null, null, 1950000, 2100000, 2300000, 2550000],
                    borderColor: '#6366f1',
                    backgroundColor: indigoGradient,
                    borderWidth: 2.5,
                    borderDash: [5, 5],
                    fill: true,
                    tension: 0.3,
                    spanGaps: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { size: 10, weight: 'bold', family: 'Inter' }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 9, family: 'Inter' } }
                },
                y: {
                    grid: { color: '#f1f3f6' },
                    ticks: {
                        font: { size: 9, family: 'Inter' },
                        callback: function(value) {
                            return '₹' + (value / 100000).toFixed(0) + 'L';
                        }
                    }
                }
            }
        }
    });
}

/**
 * Live Simulation calculation and chart rendering pipeline
 */
function runSimulation() {
    // Pull control values directly from UI
    const multiplierInput = document.getElementById('input-marketingMultiplier');
    const discountInput = document.getElementById('input-pricingDiscount');

    if (multiplierInput) state.marketingMultiplier = parseFloat(multiplierInput.value);
    if (discountInput) state.pricingDiscount = parseInt(discountInput.value);

    // Update active visual tags
    const labelMultiplier = document.getElementById('label-marketingMultiplier');
    const labelDiscount = document.getElementById('label-pricingDiscount');

    if (labelMultiplier) labelMultiplier.innerText = `${state.marketingMultiplier}x budget`;
    if (labelDiscount) labelDiscount.innerText = `${state.pricingDiscount}% Off`;

    // Fetch dynamic parameters from Flask simulation service
    fetch('/api/simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            const proj = data.projections;
            const metrics = data.metrics;

            // Update chart projections dynamically
            if (simulationChart) {
                simulationChart.data.datasets[1].data = [null, null, null, null, null, 1950000, proj.July, proj.August, proj.September];
                simulationChart.update();
            }

            // Update UI KPI counters
            const grossMarginEl = document.getElementById('metric-grossMargin');
            const ltvEl = document.getElementById('metric-ltv');
            const roiEl = document.getElementById('metric-roi');
            const aovEl = document.getElementById('metric-aov');

            if (grossMarginEl) grossMarginEl.innerText = metrics.gross_margin;
            if (ltvEl) ltvEl.innerText = metrics.ltv;
            if (roiEl) roiEl.innerText = metrics.roi;
            if (aovEl) aovEl.innerText = metrics.aov;
        }
    })
    .catch(err => {
        console.warn('Simulation API deferred (or offline mode fallback activated):', err);
        
        // Dynamic client-side local fallback computation if server endpoints are sleeping
        const base_jul = 2100000;
        const base_aug = 2300000;
        const base_sep = 2550000;

        const seasonality = state.seasonalSurge ? 1.15 : 1.0;
        const festive = state.festiveSurge ? 1.30 : 1.0;
        const elasticity = 1.0 + (state.pricingDiscount / 100) * 0.4;

        const jul = Math.round(base_jul * state.marketingMultiplier * elasticity * seasonality * festive);
        const aug = Math.round(base_aug * state.marketingMultiplier * elasticity * seasonality * festive);
        const sep = Math.round(base_sep * state.marketingMultiplier * elasticity * seasonality * festive);

        if (simulationChart) {
            simulationChart.data.datasets[1].data = [null, null, null, null, null, 1950000, jul, aug, sep];
            simulationChart.update();
        }

        const aggregateRevenue = jul + aug + sep;
        document.getElementById('metric-grossMargin').innerText = '₹' + Math.round(aggregateRevenue * 0.35).toLocaleString('en-IN');
        document.getElementById('metric-ltv').innerText = '₹' + Math.round(48200 * state.marketingMultiplier).toLocaleString('en-IN');
        document.getElementById('metric-roi').innerText = (4.8 * state.marketingMultiplier).toFixed(1) + 'x';
        document.getElementById('metric-aov').innerText = '₹' + Math.round(8450 * (1.0 - (state.pricingDiscount/200))).toLocaleString('en-IN');
    });
}

/**
 * Confirms setting deployment objectives
 */
function saveSimulationTargets() {
    alert(`Calibrated parameters have been saved. Budget multi: ${state.marketingMultiplier}x. Target discount: ${state.pricingDiscount}%. Ready for live logistics triggers!`);
}
