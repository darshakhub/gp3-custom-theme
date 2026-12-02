// @ts-nocheck
import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default async () => {
  render(<OrderDetailsPage />, document.body);
};

function OrderDetailsPage() {
  const order = shopify.order?.value;
  const cost = shopify.cost;
  const lines = shopify.lines?.value || [];

  if (!order) {
    return (
      <s-page heading="Order details">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="block" gap="base">
            <s-heading>We couldn’t load this order.</s-heading>
            <s-text tone="neutral">Please return to your order history and try again.</s-text>
            <s-button variant="secondary" href="shopify:customer-account/orders">Back to orders</s-button>
          </s-stack>
        </s-box>
      </s-page>
    );
  }

  const subtotal = cost?.subtotalAmount?.value;
  const shipping = cost?.totalShippingAmount?.value;
  const tax = cost?.totalTaxAmount?.value;
  const total = cost?.totalAmount?.value;

  return (
    <s-page heading={`Order ${order.name || ''}`}>
      <s-grid gridTemplateColumns="minmax(auto, 640px)" justifyContent="center">
        <s-stack direction="block" gap="base">
          <s-box padding="base" background="subdued" border="base" borderRadius="base">
            <s-stack direction="block" gap="small-200">
              <s-stack direction="inline" gap="small-200" alignItems="center">
                <s-heading>Order details</s-heading>
                <s-badge tone={order.cancelledAt ? 'critical' : 'auto'}>
                  {order.cancelledAt ? 'Cancelled' : order.processedAt ? 'Order placed' : 'Processing'}
                </s-badge>
              </s-stack>
              {order.confirmationNumber && <s-text tone="neutral">Confirmation {order.confirmationNumber}</s-text>}
            </s-stack>
          </s-box>
          <s-section heading="Items">
            <s-box border="base" borderRadius="base">
              <s-stack direction="block" gap="none">
                {lines.map((line, index) => (
                  <s-stack key={`${line.id || line.title}-${index}`} direction="block" gap="small-100" padding="base">
                    <s-text type="strong">{line.title || line.name}</s-text>
                    <s-text tone="neutral">Quantity: {line.quantity}</s-text>
                    {index < lines.length - 1 && <s-divider direction="inline" />}
                  </s-stack>
                ))}
              </s-stack>
            </s-box>
          </s-section>
          <s-section heading="Payment summary">
            <s-box padding="base" border="base" borderRadius="base">
              <s-stack direction="block" gap="small-200">
                {subtotal && <SummaryRow label="Subtotal" value={formatMoney(subtotal)} />}
                {shipping && <SummaryRow label="Shipping" value={formatMoney(shipping)} />}
                {tax && <SummaryRow label="Tax" value={formatMoney(tax)} />}
                {total && <SummaryRow label="Total" value={formatMoney(total)} strong />}
              </s-stack>
            </s-box>
          </s-section>
          <s-button-group>
            <s-button variant="secondary" href="shopify:customer-account/orders">Back to orders</s-button>
            <s-button variant="primary" href="mailto:sales@gevrx.com">Contact support</s-button>
          </s-button-group>
        </s-stack>
      </s-grid>
    </s-page>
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
