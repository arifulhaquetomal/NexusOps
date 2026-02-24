# Lumière Studio — Voiceflow Conversation Flows
## 5 Core Flows to Build

---

## FLOW 1: Order Tracking
**Trigger phrases:** "where is my order", "track my order", "hasn't arrived", "delivery update"

1. Bot: "I can look that up for you. What's your order number? (It starts with LUM-)"
2. User inputs order number → match against orders.csv
3. Branch on `status`:
   - **Processing:** "Your order is being prepared and will be dispatched soon. You'll receive a tracking email within 24 hours of dispatch."
   - **In Transit:** "Your order is on its way! Tracking number: [tracking_number]. UK standard delivery takes 3–5 business days."
   - **Delivered:** "Our records show this was delivered. If you haven't received it, reply below and I'll flag it for the team."
4. ESCALATE IF: Delivered but customer says not received + more than 5 days since order date.

---

## FLOW 2: Returns
**Trigger phrases:** "return", "send back", "don't want it", "wrong size", "doesn't fit"

1. Bot: "I can help with that. A couple of quick questions — what's your order number?"
2. Match order → check `notes` for "Sale item"
3. Branch:
   - **Regular item:** "You have 30 days from delivery to return. Items must be unworn with tags attached. UK returns are free via Royal Mail — reply with your email and I'll send the return label link."
   - **Sale item:** "Sale items are eligible for exchange only, not a refund. Would you like to exchange for a different size or item?"
   - **Sale item + customer pushes back on refund:** → ESCALATE (collect name, order number, issue summary)
4. EU customer (`notes` contains EU): "EU returns cost £12 for the return label. Refunds process in 5–7 business days once we receive the item."

---

## FLOW 3: Exchanges
**Trigger phrases:** "exchange", "swap", "different size", "wrong size"

1. Bot: "Happy to help with an exchange. What's your order number?"
2. Check delivery date — within 30 days?
   - **Yes:** "Great — you're within our 30-day window. What size or item would you like instead?"
   - Check catalogue.csv for stock of requested size
     - **In stock:** "We have that available. UK returns are free — send the item back unworn with tags, and we'll dispatch the new size once received."
     - **Out of stock:** "That size isn't available right now. I can note your interest, or you could choose an alternative — want me to suggest similar items?"
   - **No (outside 30 days):** → ESCALATE
3. Faulty item claim → ESCALATE immediately (full refund including shipping applies per policy)

---

## FLOW 4: Payment & Klarna
**Trigger phrases:** "payment", "Klarna", "instalment", "charge", "cancel order", "billing"

1. Bot: "I can help with payment questions. What's the issue?"
2. Branch by intent:
   - **Klarna — cancel before dispatch:** "If your order hasn't been dispatched yet, cancelling it will automatically cancel your Klarna instalment plan. Want me to check your order status?"
     - Match order → if `status` = Processing: "Your order is still processing — our team can cancel it. Shall I flag this for you?"
     - → Collect name + order number → "I've flagged this for our team — you'll hear back within 24 hours."
   - **Klarna — general instalment question:** "Klarna splits your payment into 3 instalments at 0% interest. Your plan is managed directly through the Klarna app."
   - **Payment failure / dispute / chargeback threat:** → ESCALATE immediately
   - **Other payment methods:** "We accept Visa, Mastercard, Amex, PayPal, Apple Pay, and Klarna."

---

## FLOW 5: Product Questions
**Trigger phrases:** "do you have", "is this in stock", "what sizes", "fabric", "material", "fits"

1. Bot: "I can check that for you. Which product are you asking about?"
2. Match against catalogue.csv by product name or SKU
3. Return: product description, available sizes, price, stock level
   - **In stock:** "Yes, we have [product] in [sizes] — priced at £[price]."
   - **Out of stock (Variant Inventory Qty = 0):** "That size is currently out of stock. I can let the team know you're interested — would you like me to do that?"
4. Fabric/material questions → pull from product Body (HTML) field in catalogue

---

## ESCALATION FLOW (shared across all flows)
**Triggers:** Damaged item, sale refund pushback, 5+ days late no tracking, chargeback threat, bot can't answer

1. Bot: "I want to make sure this gets properly resolved. Can I take a few details?"
2. Collect: Full name → Order number → One sentence describing the issue
3. Bot: "I've flagged this for our team — you'll hear back within 24 hours."
4. End conversation gracefully: "Is there anything else I can help with in the meantime?"

---

## VOICEFLOW BUILD NOTES
- Set each flow as a separate **Topic** in Voiceflow
- Use **Intent** recognition for trigger phrases above
- Use **Variables** to store: `order_id`, `customer_name`, `order_status`, `tracking_number`, `is_sale_item`, `is_eu_customer`
- For CSV lookup: use Voiceflow's **API step** pointing to a hosted version of orders.csv (or use Airtable free tier as a quick host)
- Knowledge Base upload: use `knowledge_base.md` — attach as a single doc in Voiceflow KB settings
- Fallback (anything unmatched): "I want to make sure you get the right help — let me connect you with the team." → trigger ESCALATION FLOW
