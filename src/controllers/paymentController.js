const {
  createOrder,
  initiatePayment,
  checkOrder,
  checkStatus,
  directPayout,
} = require("../services/addispayService");
const { generateUniqueId } = require("../utils/helpers");

const deposit = async (req, res) => {
  try {
    const paymentData = {
      data: {
        redirect_url: req.body.redirect_url || "https://addispay.et/",
        cancel_url: req.body.cancel_url || "https://example.com/cancel",
        success_url: req.body.success_url || "https://example.com/success",
        error_url: req.body.error_url || "https://example.com/error",
        order_reason: req.body.order_reason || "Deposit payment",
        currency: req.body.currency || "ETB",
        email: req.body.email || "test@gmail.com",
        first_name: req.body.first_name || "Abebe",
        last_name: req.body.last_name || "Kebede",
        nonce: `deposit_${generateUniqueId()}`,
        order_detail: {
          amount: req.body.amount || 100,
          description: req.body.description || "Deposit payment",
        },
        phone_number: req.body.phone_number || "251921309013",
        session_expired: req.body.session_expired || "5000",
        total_amount: req.body.amount.toString() || "100",
        tx_ref: `deposit_${generateUniqueId()}`,
      },
      message: req.body.message || "Deposit request",
    };

    const orderResponse = await createOrder(paymentData);
    if (!orderResponse || !orderResponse.uuid) {
      throw new Error("Invalid response from createOrder");
    }

    const orderData = await checkOrder(orderResponse.uuid);
    if (!orderData.data.data) {
      throw new Error("Order data validation failed");
    }

    const paymentPayload = {
      uuid: orderResponse.uuid,
      phone_number: orderData.data.data.phone_number,
      encrypted_total_amount: orderData.data.data.total_amount.toString(),
      merchant_name:
        req.body.merchant_name || orderData.data.data.merchant_name,
      selected_service: req.body.selected_service || "ussd",
      selected_bank: req.body.selected_bank || "telebirr",
    };

    const paymentResponse = await initiatePayment(paymentPayload);
    res.status(200).json({
      status: "success",
      checkout_url: `${orderResponse.checkout_url}/${orderResponse.uuid}`,
      payment: paymentResponse,
    });
  } catch (error) {
    res.status(500).json({ error: "Deposit failed", message: error.message });
  }
};

const withdraw = async (req, res) => {
  try {
    const payoutData = {
      data: {
        cancel_url: req.body.cancel_url || "https://example.com/cancel",
        success_url: req.body.success_url || "https://example.com/success",
        error_url: req.body.error_url || "https://example.com/error",
        order_reason: req.body.order_reason || "Withdrawal payment",
        currency: req.body.currency || "ETB",
        customer_name: req.body.customer_name || "John Doe",
        phone_number: req.body.phone_number || "251921309013",
        nonce: `payout_${generateUniqueId()}`,
        payment_method: req.body.payment_method || "telebirr",
        total_amount: req.body.amount.toString() || "1.00",
        tx_ref: `payout_${generateUniqueId()}`,
      },
      message: req.body.message || "Withdrawal request",
    };

    const payoutResponse = await directPayout(payoutData);
    res.status(200).json({
      status: "success",
      payout: payoutResponse,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Withdrawal failed", message: error.message });
  }
};

const getStatus = async (req, res) => {
  try {
    const { uuid } = req.query;
    if (!uuid) {
      throw new Error("UUID is required");
    }
    const statusResponse = await checkStatus(uuid);
    res.status(200).json({
      status: "success",
      data: statusResponse,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Status check failed", message: error.message });
  }
};

module.exports = {
  deposit,
  withdraw,
  getStatus,
};
