const { apiKey, baseUrl } = require("../config/config");

const createOrder = async (paymentData) => {
  const url = `${baseUrl}/create-order`;
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Auth: apiKey,
    },
    body: JSON.stringify(paymentData),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Order creation failed: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`Error creating order: ${error.message}`);
  }
};

const initiatePayment = async (paymentPayload) => {
  const url = `${baseUrl}/payment/initiate-payment`;
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(paymentPayload),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `Payment initiation failed: ${JSON.stringify(errorData)}`
      );
    }
    return await response.json();
  } catch (error) {
    throw new Error(`Error initiating payment: ${error.message}`);
  }
};

const checkOrder = async (uuid) => {
  const url = `${baseUrl}/get-order?uuid=${uuid}`;
  try {
    const response = await fetch(url, { method: "GET" });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch order for uuid: ${uuid} ${errorText}`);
    }
    const data = await response.json();
    return { data, uuid };
  } catch (error) {
    throw new Error(`Error checking order: ${error.message}`);
  }
};

const checkStatus = async (uuid) => {
  const url = `${baseUrl}/get-status?uuid=${uuid}`;
  try {
    const response = await fetch(url, { method: "GET" });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch status for uuid: ${uuid} ${errorText}`);
    }
    const data = await response.json();
    return { data, uuid };
  } catch (error) {
    throw new Error(`Error checking status: ${error.message}`);
  }
};

const directPayout = async (payoutData) => {
  const url = `${baseUrl}/payment/direct-b2c`;
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Auth: apiKey,
    },
    body: JSON.stringify(payoutData),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Payout creation failed: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`Error creating payout: ${error.message}`);
  }
};

module.exports = {
  createOrder,
  initiatePayment,
  checkOrder,
  checkStatus,
  directPayout,
};
