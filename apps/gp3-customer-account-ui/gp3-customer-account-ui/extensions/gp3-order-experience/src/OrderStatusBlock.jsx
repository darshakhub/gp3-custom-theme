// @ts-nocheck
import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default async () => {
  render(<OrderStatus />, document.body);
};

function OrderStatus() {
  const order = shopify.order?.value;
  const cost = shopify.cost;
  const lines = shopify.lines?.value || [];

  if (!order) return null;

  const subtotal = cost?.subtotalAmount?.value;
  const shipping = cost?.totalShippingAmount?.value;
  const tax = cost?.totalTaxAmount?.value;
  const total = cost?.totalAmount?.value;
  return (
    <s-section heading={`GP3 order ${order.name || ''}`}>
      <s-stack direction="block" gap="base">
        <s-stack direction="inline" gap="small-200">
          <s-badge tone={order.cancelledAt ? 'critical' : 'neutral'}>
            {order.cancelledAt ? 'Cancelled' : order.processedAt ? 'Order placed' : 'Processing'}
          </s-badge>
          {order.confirmationNumber && <s-badge tone="neutral">Confirmation {order.confirmationNumber}</s-badge>}
        </s-stack>
        <s-stack direction="block" gap="small-200">
          <s-heading>Order summary</s-heading>
          <SummaryRow label="Items" value={String(lines.length)} />
          {subtotal && <SummaryRow label="Subtotal" value={formatMoney(subtotal)} />}
          {shipping && <SummaryRow label="Shipping" value={formatMoney(shipping)} />}
          {tax && <SummaryRow label="Tax" value={formatMoney(tax)} />}
          {total && <SummaryRow label="Total" value={formatMoney(total)} strong />}
        </s-stack>
        <s-stack direction="inline" gap="base">
          <s-button href="mailto:sales@gevrx.com">Contact support</s-button>
          <s-button href="shopify:customer-account/orders">View all orders</s-button>
        </s-stack>
      </s-stack>
    </s-section>
  );
}

function SummaryRow({label, value, strong = false}) {
  return (
    <s-stack direction="inline" gap="base" justifyContent="space-between">
      <s-text type={strong ? 'strong' : undefined}>{label}</s-text>
      <s-text type={strong ? 'strong' : undefined}>{value}</s-text>
    </s-stack>
  );
}

function formatMoney(amount) {
  return `${amount.amount} ${amount.currencyCode}`;
}
