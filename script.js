window.onload = function () {
    setTimeout(() => {
        document.getElementById("splash").style.display = "none";
        document.getElementById("landing").classList.remove("hidden");
    }, 3000);
};

function showRoles() {
    document.getElementById("landing").classList.add("hidden");
    document.getElementById("roles").classList.remove("hidden");
}

function openAuth(role) {
    document.getElementById("roles").classList.add("hidden");
    document.getElementById("auth").classList.remove("hidden");
    document.getElementById("roleTitle").innerText = role + " Login";
}

function login() {
    document.getElementById("auth").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    showHome();
}

function logout() {
    location.reload();
}

/* ================= HOME ================= */
function showHome() {
    document.getElementById("content").className = "home-bg";
    document.getElementById("content").innerHTML = `
        <div class="welcome-content">
            <h1>Welcome!</h1>
            <p>Select options from navbar.</p>
            <div class="quote">
                "Invest today for a financially free tomorrow."
            </div>
        </div>

        <div class="info-section">
            <h2>What Are Mutual Funds?</h2>
            <p>
                A mutual fund pools money from multiple investors and invests it in diversified assets 
                like stocks and bonds managed by professional fund managers.
            </p>
            <p>
                They provide diversification, reduce risk, and are ideal for long-term wealth creation.
            </p>
            <p>
                Whether through SIP or lump sum, mutual funds help investors achieve financial goals 
                with disciplined investing.
            </p>
        </div>
    `;
}

/* ================= FUNDS ================= */
function showFunds() {
    document.getElementById("content").className = "";
    document.getElementById("content").innerHTML = `
        <h2>Top Mutual Funds</h2>
        <div class="fund-container">
            ${allFunds().map(f => fundCard(f)).join("")}
        </div>
    `;
}

function fundCard(f) {
    return `
        <div class="fund-card">
            <h3>${f.name}</h3>
            <div class="returns">${f.returns}</div>
            <div class="risk">${f.risk} Risk</div>
            <button onclick="openInvestModal('${f.name}')">Invest Now</button>
        </div>
    `;
}

/* ================= INVEST MODAL ================= */
function openInvestModal(name) {
    const fund = allFunds().find(f => f.name === name);

    document.getElementById("investModal").style.display = "flex";
    document.getElementById("modalTitle").innerText = fund.name;
    document.getElementById("modalBody").innerHTML = `
        <p><strong>Returns:</strong> ${fund.returns}</p>
        <p><strong>Risk:</strong> ${fund.risk}</p>
        <p>${fund.description}</p>
    `;
}

function closeModal() {
    document.getElementById("investModal").style.display = "none";
}

/* ================= COMPARE ================= */
function showCompare() {
    document.getElementById("content").className = "";
    document.getElementById("content").innerHTML = `
        <h2>Fund Comparison</h2>
        <table class="compare-table">
            <tr>
                <th>Fund</th>
                <th>Returns</th>
                <th>Risk</th>
            </tr>
            ${allFunds().map(f => `
                <tr>
                    <td>${f.name}</td>
                    <td>${f.returns}</td>
                    <td>${f.risk}</td>
                </tr>
            `).join("")}
        </table>
    `;
}

function showProfile() {
    document.getElementById("content").className = "";
    document.getElementById("content").innerHTML = `
        <h2>Your Profile</h2>
        <p>Name: Investor</p>
        <p>Email: investor@email.com</p>
    `;
}

/* ================= ALL 40 FUNDS ================= */
function allFunds() {
    return [
        {name:"Axis Bluechip Fund", returns:"14.8%", risk:"Moderate", description:"Large-cap fund investing in stable bluechip companies."},
        {name:"SBI Small Cap Fund", returns:"18.2%", risk:"High", description:"Small-cap growth focused fund with higher volatility."},
        {name:"HDFC Midcap Opportunities", returns:"16.4%", risk:"Moderate", description:"Mid-cap fund targeting expansion-stage companies."},
        {name:"ICICI Prudential Technology", returns:"19.5%", risk:"High", description:"Technology sector-focused equity fund."},
        {name:"Mirae Asset Large Cap", returns:"15.2%", risk:"Moderate", description:"Diversified large-cap portfolio."},
        {name:"Kotak Emerging Equity", returns:"17.1%", risk:"High", description:"Emerging mid-cap companies with strong growth."},
        {name:"Nippon India Growth", returns:"16.9%", risk:"Moderate", description:"Growth-oriented diversified equity fund."},
        {name:"Aditya Birla Flexi Cap", returns:"14.3%", risk:"Moderate", description:"Flexible allocation across market caps."},
        {name:"UTI Nifty Index Fund", returns:"12.7%", risk:"Low", description:"Index fund tracking Nifty 50."},
        {name:"Tata Digital India Fund", returns:"20.4%", risk:"High", description:"Digital and tech-driven companies fund."},
        {name:"DSP Tax Saver Fund", returns:"13.9%", risk:"Moderate", description:"ELSS fund with tax-saving benefits."},
        {name:"Franklin India Prima", returns:"15.8%", risk:"Moderate", description:"Mid-cap growth strategy."},
        {name:"Canara Robeco Bluechip", returns:"14.1%", risk:"Low", description:"Stable large-cap equity fund."},
        {name:"L&T Midcap Fund", returns:"17.6%", risk:"High", description:"Aggressive mid-cap portfolio."},
        {name:"Sundaram Small Cap", returns:"18.9%", risk:"High", description:"High-growth small-cap investments."},
        {name:"Edelweiss Balanced Advantage", returns:"11.5%", risk:"Low", description:"Hybrid equity-debt allocation fund."},
        {name:"HSBC Multi Cap Fund", returns:"13.4%", risk:"Moderate", description:"Diversified multi-cap exposure."},
        {name:"Invesco India Contra", returns:"16.2%", risk:"Moderate", description:"Contrarian investment strategy fund."},
        {name:"Quant Small Cap Fund", returns:"21.3%", risk:"High", description:"Aggressive small-cap growth fund."},
        {name:"Parag Parikh Flexi Cap", returns:"15.9%", risk:"Moderate", description:"Flexi-cap with global exposure."},
        {name:"Motilal Oswal Nasdaq 100", returns:"18.7%", risk:"High", description:"US Nasdaq 100 exposure fund."},
        {name:"PGIM India Midcap", returns:"17.4%", risk:"High", description:"Mid-cap focused growth strategy."},
        {name:"Baroda BNP Paribas Large Cap", returns:"13.6%", risk:"Low", description:"Stable large-cap equity fund."},
        {name:"Union Flexi Cap Fund", returns:"14.9%", risk:"Moderate", description:"Dynamic multi-cap allocation."},
        {name:"IDFC Sterling Value", returns:"16.7%", risk:"Moderate", description:"Value investing strategy fund."},
        {name:"JM Flexicap Fund", returns:"15.5%", risk:"Moderate", description:"Diversified flexicap portfolio."},
        {name:"LIC MF Large Cap", returns:"13.2%", risk:"Low", description:"Conservative large-cap strategy."},
        {name:"Mahindra Manulife Small Cap", returns:"19.8%", risk:"High", description:"High-growth small-cap fund."},
        {name:"SBI Focused Equity Fund", returns:"16.1%", risk:"Moderate", description:"Concentrated high-conviction stocks."},
        {name:"HDFC Balanced Advantage", returns:"12.4%", risk:"Low", description:"Dynamic equity-debt allocation."},
        {name:"ICICI Equity & Debt Fund", returns:"13.8%", risk:"Moderate", description:"Balanced hybrid fund."},
        {name:"Mirae Asset Hybrid Equity", returns:"14.6%", risk:"Moderate", description:"Hybrid growth-income fund."},
        {name:"Kotak Flexicap Fund", returns:"15.3%", risk:"Moderate", description:"Flexible equity exposure."},
        {name:"Tata Large & Midcap", returns:"16.8%", risk:"High", description:"Blend of large & mid-cap stocks."},
        {name:"Nippon India Small Cap", returns:"20.1%", risk:"High", description:"Small-cap growth oriented fund."},
        {name:"Aditya Birla Sun Life Equity", returns:"15.7%", risk:"Moderate", description:"Long-term wealth creation fund."},
        {name:"DSP Midcap Fund", returns:"17.9%", risk:"High", description:"Mid-cap expansion strategy."},
        {name:"UTI Flexi Cap Fund", returns:"14.4%", risk:"Moderate", description:"Flexible multi-cap investment."}
    ];
}