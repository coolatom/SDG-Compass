// worldBankConnector.js
export const worldBankAPI = {
  baseURL: 'https://api.worldbank.org/v2',
  async getIndicator(countryCode, indicatorCode, dateRange) {
    const url = `${this.baseURL}/country/${countryCode}/indicator/${indicatorCode}` +
      `?format=json&date=${dateRange}&per_page=10`;
    const res = await fetch(url);
    const [data] = await res.json();
    return data.map(d => ({ year: d.date, value: d.value, country: d.country.value }));
  },
  // SDG 1 - Poverty
  getPovertyRate: (country) => worldBankAPI.getIndicator(country, 'SI.POV.DDAY', '2018:2024'),
  // SDG 3 - Health
  getLifeExpectancy: (country) => worldBankAPI.getIndicator(country, 'SP.DYN.LE00.IN', '2018:2024'),
  // SDG 7 - Energy
  getRenewableShare: (country) => worldBankAPI.getIndicator(country, 'EG.FEC.RNEW.ZS', '2018:2024'),
};

// unSDGConnector.js
export const unSDGAPI = {
  baseURL: 'https://unstats.un.org/sdgapi/v1',
  async getGoalData(goal) {
    const res = await fetch(`${this.baseURL}/sdg/Goal/${goal}/GeoAreas`);
    return res.json();
  },
};