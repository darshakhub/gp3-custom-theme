// @ts-nocheck
import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useEffect, useState} from 'preact/hooks';

const API_VERSION = '2026-10';

export default async () => {
  render(<ProfileSummary />, document.body);
};

function ProfileSummary() {
  const [profile, setProfile] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchProfile()
      .then(setProfile)
      .catch(() => setFailed(true));
  }, []);

  if (!profile && !failed) {
    return (
      <s-section heading="GP3 profile">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="inline" gap="base" alignItems="center">
            <s-spinner size="base" accessibilityLabel="Loading profile" />
            <s-text>Loading your profile…</s-text>
          </s-stack>
        </s-box>
      </s-section>
    );
  }

  if (failed) {
    return (
      <s-section heading="GP3 profile">
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <s-stack direction="block" gap="small-200">
            <s-heading>GP3 profile</s-heading>
            <s-text tone="neutral">Profile information is temporarily unavailable.</s-text>
            <s-link href="shopify:customer-account/profile">Open Shopify Profile</s-link>
          </s-stack>
        </s-box>
      </s-section>
    );
  }

  const displayName = profile.displayName || 'GP3 member';
  const email = profile.email || 'Not provided';
  const phone = profile.phone || 'Not provided';
  const orderLabel = profile.ordersHasNextPage ? `${profile.orderCount}+` : String(profile.orderCount);

  return (
    <s-section heading="GP3 profile">
      <s-box padding="base" background="subdued" border="base" borderRadius="base">
        <s-stack direction="block" gap="base">
          <s-stack direction="block" gap="small-100">
            <s-heading>{displayName}</s-heading>
            <s-text tone="neutral">{email}</s-text>
            <s-text tone="neutral">{phone}</s-text>
          </s-stack>
          <s-grid gridTemplateColumns="repeat(2, minmax(0, 1fr))" gap="base">
            <SummaryMetric label="Orders" value={orderLabel} />
            <SummaryMetric label="Saved addresses" value={String(profile.addressCount)} />
          </s-grid>
          <s-link href="extension:gp3-profile-center/" interestFor="external">Manage GP3 Profile</s-link>
        </s-stack>
      </s-box>
    </s-section>
  );
}

function SummaryMetric({label, value}) {
  return (
    <s-stack direction="block" gap="small-100">
      <s-text tone="neutral">{label}</s-text>
      <s-heading>{value}</s-heading>
    </s-stack>
  );
}

async function fetchProfile() {
  const response = await fetch(`shopify://customer-account/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({query: PROFILE_QUERY}),
  });
  const payload = await response.json();
  if (!response.ok || payload.errors?.length || !payload.data?.customer) {
    throw new Error('Profile unavailable');
  }
  const customer = payload.data.customer;
  const orders = customer.orders?.nodes || [];
  return {
    displayName: customer.displayName,
    email: customer.emailAddress?.emailAddress,
    phone: customer.phoneNumber?.phoneNumber,
    orderCount: orders.length,
    ordersHasNextPage: customer.orders?.pageInfo?.hasNextPage === true,
    addressCount: customer.addresses?.nodes?.length || 0,
  };
}

const PROFILE_QUERY = `
  query Gp3ProfileSummary {
    customer {
      displayName
      emailAddress { emailAddress }
      phoneNumber { phoneNumber }
      addresses(first: 100) {
        nodes { id }
      }
      orders(first: 100) {
        nodes { id }
        pageInfo { hasNextPage }
      }
    }
  }
`;
