module.exports = {
  apiKey: process.env.ADDISPAY_API_KEY,
  baseUrl:
    process.env.ADDISPAY_BASE_URL ||
    "https://uat.api.addispay.et/checkout-api/v1",
  merchantName: process.env.ADDISPAY_MERCHANT_NAME,
};
