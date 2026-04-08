async function loadSP() {

    const proxy = "https://cors-anywhere.herokuapp.com/";
    const url = proxy + "https://query1.finance.yahoo.com/v8/finance/chart/^GSPC?interval=1d&range=12mo";

    const response = await fetch(url);

    const data = await response.json();

    const result = data.chart.result[0];

    const timestamp = result.timestamp;

    const prices = result.indicators.quote[0].close;

    const labels = timestamp.map(t => new Date(t*1000).toLocaleDateString());
    
    drawSP(labels, prices);

}

function drawSP(labels, prices){
    
    const ctx = document.getElementById('chartSP');
    
      new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'S&P 500',
            data: prices,
            borderWidth: 2
          }]
        },
        options: {
          tension: 0.5,
          pointRadius:0
        }
      });

}

async function loadBTC() {

    const proxy = "https://cors-anywhere.herokuapp.com/";
    const url = proxy + "https://query1.finance.yahoo.com/v8/finance/chart/BTC-USD?interval=1d&range=12mo";

    const response = await fetch(url);

    const data = await response.json();

    const result = data.chart.result[0];

    const timestamp = result.timestamp;

    const prices = result.indicators.quote[0].close;

    const labels = timestamp.map(t => new Date(t*1000).toLocaleDateString());
    
    drawBTC(labels, prices);

}

function drawBTC(labels, prices){
    
    const ctx = document.getElementById('chartBTC');
    
      new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'BTC-USD',
            data: prices,
            borderWidth: 2
          }]
        },
        options: {
          tension: 0.5,
          pointRadius:0
        }
      });

}






loadSP();
loadBTC();






