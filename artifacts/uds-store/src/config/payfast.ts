export const PAYFAST_CONFIG = {
  merchant_id: "REPLACE_WITH_MERCHANT_ID",
  merchant_key: "REPLACE_WITH_MERCHANT_KEY",
  url: "https://sandbox.payfast.co.za/eng/process",
  return_url: `${window.location.origin}/order-success`,
  cancel_url: `${window.location.origin}/cart`,
  notify_url: "",
};
