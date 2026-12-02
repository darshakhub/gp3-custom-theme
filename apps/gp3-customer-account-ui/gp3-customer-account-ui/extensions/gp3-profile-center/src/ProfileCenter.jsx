// @ts-nocheck
import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useEffect, useMemo, useState} from 'preact/hooks';

const API_VERSION = '2026-10';

export default async () => {
  render(<ProfileCenter />, document.body);
};

function ProfileCenter() {
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    fetchProfile()
      .then((data) => {
        setProfile(data);
        setFirstName(data.firstName || '');
        setLastName(data.lastName || '');
      })
      .catch(() => setLoadError(true));
  }, []);

  const completion = useMemo(() => {
    if (!profile) return 0;
    const completed = [
      profile.firstName,
      profile.lastName,
      profile.email,
      profile.phone,
      profile.addresses.length > 0,
    ].filter(Boolean).length;
    return Math.round((completed / 5) * 100);
  }, [profile]);

  if (!profile && !loadError) {
    return (
      <s-page heading="My GP3 Profile">
        <s-section>
          <s-box padding="large" background="subdued" border="base" borderRadius="base">
            <s-stack direction="inline" gap="base" alignItems="center">
              <s-spinner size="base" accessibilityLabel="Loading profile" />
              <s-text>Loading your GP3 profile…</s-text>
            </s-stack>
          </s-box>
        </s-section>
      </s-page>
    );
  }

  if (loadError) {
    return (
      <s-page heading="My GP3 Profile">
        <s-section>
          <s-box padding="large" background="subdued" border="base" borderRadius="base">
            <s-stack direction="block" gap="base">
              <s-heading>We couldn’t load your profile.</s-heading>
              <s-text tone="neutral">Please try again later or open your Shopify Profile.</s-text>
              <s-button href="shopify:customer-account/profile">Open Shopify Profile</s-button>
            </s-stack>
          </s-box>
        </s-section>
      </s-page>
    );
  }

  const displayName = profile.displayName || 'GP3 member';
  const initials = getInitials(displayName);
  const orderLabel = profile.ordersHasNextPage ? `${profile.orderCount}+` : String(profile.orderCount);

  async function saveProfile(event) {
    event.preventDefault();
    setSaving(true);
    setSaveMessage('');
    setSaveError('');
    try {
      const updated = await updateProfile(firstName, lastName);
      setProfile((current) => ({
        ...current,
        firstName: updated.firstName || '',
        lastName: updated.lastName || '',
        displayName: updated.displayName || 'GP3 member',
      }));
      setSaveMessage('Profile updated.');
    } catch {
      setSaveError('We couldn’t save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <s-page heading="My GP3 Profile">
      <s-stack direction="block" gap="large">
        <s-section>
          <s-stack direction="inline" gap="base" alignItems="center">
            <s-avatar initials={initials} accessibilityLabel={displayName} />
            <s-stack direction="block" gap="small-100">
              <s-heading>{displayName}</s-heading>
              <s-text tone="neutral">{profile.email || 'Email not provided'}</s-text>
            </s-stack>
          </s-stack>
        </s-section>

        <s-section heading="Account summary">
          <s-grid gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="base">
            <SummaryCard label="Profile complete" value={`${completion}%`} />
            <SummaryCard label="Orders" value={orderLabel} />
            <SummaryCard label="Saved addresses" value={String(profile.addresses.length)} />
          </s-grid>
        </s-section>

        <s-grid gridTemplateColumns="repeat(2, minmax(0, 1fr))" gap="large">
          <s-section heading="Personal details">
            <s-form onSubmit={saveProfile}>
              <s-stack direction="block" gap="base">
                <s-text-field label="First name" value={firstName} onInput={(event) => setFirstName(event.currentTarget.value)} />
                <s-text-field label="Last name" value={lastName} onInput={(event) => setLastName(event.currentTarget.value)} />
                <s-button variant="primary" type="submit" loading={saving}>Save Profile</s-button>
                {saveMessage && <s-text tone="success">{saveMessage}</s-text>}
                {saveError && <s-text tone="critical">{saveError}</s-text>}
              </s-stack>
            </s-form>
          </s-section>

          <s-section heading="Contact information">
            <s-stack direction="block" gap="base">
              <s-stack direction="block" gap="small-100">
                <s-text tone="neutral">Email</s-text>
                <s-text>{profile.email || 'Not provided'}</s-text>
              </s-stack>
              <s-stack direction="block" gap="small-100">
                <s-text tone="neutral">Phone</s-text>
                <s-text>{profile.phone || 'Not provided'}</s-text>
              </s-stack>
              <s-text tone="neutral">Email and phone changes are managed by Shopify.</s-text>
            </s-stack>
          </s-section>
        </s-grid>

        <s-section heading="Saved addresses">
          {profile.addresses.length ? (
            <s-grid gridTemplateColumns="repeat(2, minmax(0, 1fr))" gap="base">
              {profile.addresses.map((address) => <AddressCard key={address.id} address={address} />)}
            </s-grid>
          ) : (
            <s-box padding="base" background="subdued" border="base" borderRadius="base">
              <s-text tone="neutral">No saved addresses yet.</s-text>
            </s-box>
          )}
          <s-link href="shopify:customer-account/profile">Manage addresses in Shopify Profile</s-link>
        </s-section>

        <s-section heading="Account shortcuts">
          <s-stack direction="inline" gap="base">
            <s-button href="shopify:customer-account/orders">View Orders</s-button>
            <s-button href="shopify:customer-account/profile">Shopify Profile</s-button>
          </s-stack>
        </s-section>
      </s-stack>
    </s-page>
  );
}

function SummaryCard({label, value}) {
  return (
    <s-box padding="base" background="subdued" border="base" borderRadius="base">
      <s-stack direction="block" gap="small-100">
        <s-text tone="neutral">{label}</s-text>
        <s-heading>{value}</s-heading>
      </s-stack>
    </s-box>
  );
}

function AddressCard({address}) {
  const lines = [
    [address.firstName, address.lastName].filter(Boolean).join(' '),
    address.address1,
    address.address2,
    [address.city, address.zoneCode, address.zip].filter(Boolean).join(', '),
    address.country,
    address.phoneNumber,
  ].filter(Boolean);
  return (
    <s-box padding="base" border="base" borderRadius="base">
      <s-stack direction="block" gap="small-100">
        {lines.map((line, index) => <s-text key={`${address.id}-${index}`} tone={index === 0 ? 'base' : 'neutral'}>{line}</s-text>)}
      </s-stack>
    </s-box>
  );
}

async function fetchProfile() {
  const response = await fetch(`shopify://customer-account/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({query: PROFILE_QUERY}),
  });
  const payload = await response.json();
  if (!response.ok || payload.errors?.length || !payload.data?.customer) throw new Error('Profile unavailable');
  const customer = payload.data.customer;
  return {
    displayName: customer.displayName,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.emailAddress?.emailAddress,
    phone: customer.phoneNumber?.phoneNumber,
    addresses: customer.addresses?.nodes || [],
    orderCount: customer.orders?.nodes?.length || 0,
    ordersHasNextPage: customer.orders?.pageInfo?.hasNextPage === true,
  };
}

async function updateProfile(firstName, lastName) {
  const response = await fetch(`shopify://customer-account/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      query: UPDATE_QUERY,
      variables: {input: {firstName: firstName.trim(), lastName: lastName.trim()}},
    }),
  });
  const payload = await response.json();
  const result = payload.data?.customerUpdate;
  if (!response.ok || payload.errors?.length || !result?.customer || result.userErrors?.length) throw new Error('Profile update failed');
  return result.customer;
}

function getInitials(value) {
  return value.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'GP';
}

const PROFILE_QUERY = `
  query Gp3ProfileCenter {
    customer {
      id
      displayName
      firstName
      lastName
      emailAddress { emailAddress }
      phoneNumber { phoneNumber }
      addresses(first: 100) {
        nodes {
          id
          firstName
          lastName
          address1
          address2
          city
          zoneCode
          zip
          country
          phoneNumber
        }
      }
      orders(first: 100) {
        nodes { id }
        pageInfo { hasNextPage }
      }
    }
  }
`;

const UPDATE_QUERY = `
  mutation Gp3CustomerUpdate($input: CustomerUpdateInput!) {
    customerUpdate(input: $input) {
      customer { id displayName firstName lastName }
      userErrors { field message code }
    }
  }
`;
