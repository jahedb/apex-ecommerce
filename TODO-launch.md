# Launch Todo

## PayFast Account

- Create a PayFast business account: https://support.payfast.help/portal/en/kb/getting-started/verify-your-payfast-account
- Verify the account and upload required business documents.
- Retrieve live `merchant_id` and `merchant_key` from the PayFast dashboard: https://support.payfast.help/portal/en/kb/articles/where-is-my-merchant-id-and-key-20-9-2022
- Decide whether to use a PayFast passphrase and store it in `PAYFAST_PASSPHRASE`.
- Create a PayFast sandbox account or use sandbox test credentials while testing: https://support.payfast.help/portal/en/kb/articles/why-am-i-getting-a-merchant-id-merchant-key-error-20-9-2022
- Set production env vars:
  - `APP_URL`
  - `PAYFAST_MERCHANT_ID`
  - `PAYFAST_MERCHANT_KEY`
  - `PAYFAST_PASSPHRASE`
  - `PAYFAST_SANDBOX=false`
- Ensure `return_url`, `cancel_url`, and `notify_url` are public HTTPS URLs. PayFast rejects local URLs: https://support.payfast.help/portal/en/kb/articles/what-causes-the-error-the-supplied-variables-are-not-according-to-specification-20-9-2022
- Test payment redirect, successful payment, cancelled payment, and ITN callback end-to-end.
- Confirm admin order status moves from `pending_payment` to `paid`.

## Courier Accounts

- Create a The Courier Guy merchant/account manager contact and request API access: https://thecourierguy.co.za/api-docs/
- Confirm the exact live quote endpoint, authentication method, and booking endpoint for your account.
- Request sandbox or test credentials if available.
- Decide which services to expose to customers:
  - economy
  - overnight
  - collection point / locker
- Confirm volumetric weight and parcel dimension rules for steel products.
- Decide which products are courier-eligible versus collection-only.
- Add env vars once provided:
  - `COURIER_GUY_API_URL`
  - `COURIER_GUY_API_KEY`
- Test quotes for local, regional, and outlying SA addresses.
- Implement shipment booking and tracking number storage after payment.

## Store Ops

- Add transactional emails with Resend for:
  - order received
  - payment confirmed
  - ready for collection
  - shipped
- Add order status history table if you want a full ops audit trail.
- Add admin filters for status, date, and payment state.
- Add retry-payment action on admin orders.
- Decide how to handle cancelled and abandoned orders.

## Go Live

- Configure all env vars in Vercel.
- Run Supabase migrations in production.
- Verify RLS policies still expose only public catalogue data.
- Test one full real payment and one real courier quote before launch.
- Add domain-based `APP_URL` and confirm webhook reachability.
