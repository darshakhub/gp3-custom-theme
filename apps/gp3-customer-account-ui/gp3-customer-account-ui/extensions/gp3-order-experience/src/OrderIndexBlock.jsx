// @ts-nocheck
import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useEffect, useState} from 'preact/hooks';

const API_VERSION = '2026-10';

export default async () => {
  render(<OrdersIndex />, document.body);
};

function OrdersIndex() {
  const [orders, setOrders] = useState(undefined);

  useEffect(() => {
    fetch(`shopify://customer-account/api/${API_VERSION}/graphql.json`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        query: `query RecentOrders { customer { orders(first: 20) { edges { node { id name createdAt totalPrice { amount currencyCode } financialStatus fulfillmentStatus lineItems(first: 3) { nodes { title quantity } } } } } } }`,
      }),
    })
      .then((response) => response.json())
      .then(({data, errors}) => {
        if (errors?.length || !data?.customer) {
          setOrders([]);
          return;
        }
        setOrders((data.customer.orders.edges || []).map(({node}) => ({
          ...node,
          lineItems: {nodes: node.lineItems?.nodes || []},
        })));
      })
      .catch(() => setOrders([]));
  }, []);

  if (!orders) {
    return (
      <s-section heading="Your orders">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="inline" gap="base" alignItems="center">
            <s-spinner size="base" accessibilityLabel="Loading orders" />
            <s-text>Loading your orders…</s-text>
          </s-stack>
        </s-box>
      </s-section>
    );
  }

  if (!orders.length) {
    return (
      <s-section heading="Your orders">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="block" gap="base">
            <s-heading>No orders yet</s-heading>
            <s-text tone="neutral">Your GP3 orders will appear here after checkout.</s-text>
            <s-button variant="primary" href="shopify:customer-account/orders">Shop GP3</s-button>
          </s-stack>
        </s-box>
      </s-section>
    );
  }

  return (
    <s-section heading="Your orders">
      <s-stack direction="block" gap="base">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="block" gap="small-200">
            <s-heading>Order history</s-heading>
            <s-text tone="neutral">View your GP3 purchases, fulfillment status, and totals.</s-text>
          </s-stack>
        </s-box>
        <OrderTable orders={orders} />
      </s-stack>
    </s-section>
  );
}

function OrderTable({orders}) {
  return (
    <s-box border="base" borderRadius="base" background="base">
      <s-grid gridTemplateColumns="1.15fr 1.1fr 1.25fr 0.9fr 1fr" gap="base" padding="base">
        <TableHeading>Order</TableHeading>
        <TableHeading>Date</TableHeading>
        <TableHeading>Status</TableHeading>
        <TableHeading>Total</TableHeading>
        <TableHeading>Action</TableHeading>
      </s-grid>
      <s-divider direction="inline" />
      <s-stack direction="block" gap="none">
        {orders.map((order, index) => <OrderRow key={order.name} order={order} last={index === orders.length - 1} />)}
      </s-stack>
    </s-box>
  );
}

function OrderRow({order, last}) {
  const items = order.lineItems?.nodes || [];
  const firstItem = items[0];
  const moreItems = Math.max(0, items.length - 1);
  const orderId = order.id?.split('/').pop();
  const detailsHref = `extension:gp3-order-details/customer-account.order.page.render/${orderId}`;
  const detailsNavigationHref = `${detailsHref}/`;

  return (
    <s-stack direction="block" gap="small-200">
      <s-grid gridTemplateColumns="1.15fr 1.1fr 1.25fr 0.9fr 1fr" gap="base" padding="base" alignItems="center">
        <s-stack direction="block" gap="small-100">
          <s-text type="strong">{order.name}</s-text>
          {firstItem && <s-text tone="neutral">{firstItem.title} · Qty {firstItem.quantity}</s-text>}
          {moreItems > 0 && <s-text tone="neutral">+ {moreItems} more item{moreItems === 1 ? '' : 's'}</s-text>}
        </s-stack>
        <s-text tone="neutral">{formatDate(order.createdAt)}</s-text>
        <s-stack direction="inline" gap="small-100">
          {order.financialStatus && <s-badge tone={financialTone(order.financialStatus)}>{formatStatus(order.financialStatus)}</s-badge>}
          {order.fulfillmentStatus && <s-badge tone={fulfillmentTone(order.fulfillmentStatus)}>{formatStatus(order.fulfillmentStatus)}</s-badge>}
        </s-stack>
        <s-text type="strong">{formatMoney(order.totalPrice)}</s-text>
        <s-link
          href={detailsHref}
          onClick={(event) => {
            event.preventDefault();
            shopify.navigation.navigate(detailsNavigationHref);
          }}
        >
          View details
        </s-link>
      </s-grid>
      {!last && <s-divider direction="inline" />}
    </s-stack>
  );
}

function TableHeading({children}) {
  return <s-text type="strong" tone="neutral">{children}</s-text>;
}

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat(undefined, {dateStyle: 'medium'}).format(new Date(value));
}

function formatMoney(value) {
  return `${value.amount} ${value.currencyCode}`;
}

function formatStatus(value) {
  return value.toLowerCase().replaceAll('_', ' ');
}

function financialTone(value) {
  return value === 'REFUNDED' || value === 'VOIDED' ? 'critical' : 'auto';
}

function fulfillmentTone(value) {
  return value === 'RESTOCKED' ? 'critical' : 'auto';
}
