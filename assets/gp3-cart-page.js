document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('[data-gp3-shipping-form]');
  if (!form) return;

  var country = form.querySelector('[data-gp3-shipping-country]');
  var zip = form.querySelector('[data-gp3-shipping-zip]');
  var results = form.querySelector('[data-gp3-shipping-results]');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    var countryValue = country.value.trim();
    var zipValue = zip.value.trim();

    if (!countryValue || !zipValue) {
      results.innerHTML = '<p class="gp3-shipping-calculator__status gp3-shipping-calculator__status--error">Please select a country and enter a postal/ZIP code.</p>';
      return;
    }

    results.innerHTML = '<p class="gp3-shipping-calculator__status">Calculating shipping rates…</p>';

    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
    var params = new URLSearchParams();
    params.set('shipping_address[country]', countryValue);
    params.set('shipping_address[zip]', zipValue);

    try {
      var response = await fetch(root + 'cart/shipping_rates.json?' + params.toString(), {
        headers: { 'Accept': 'application/json' }
      });
      var data = await response.json();

      if (!response.ok) {
        throw new Error((data && data.message) || 'Unable to calculate shipping for this address.');
      }

      var rates = data.shipping_rates || [];
      if (!rates.length) {
        results.innerHTML = '<p class="gp3-shipping-calculator__status">No shipping rates were found for this destination.</p>';
        return;
      }

      results.innerHTML = rates.map(function (rate) {
        var title = rate.name || rate.presentment_name || 'Shipping';
        var currency = rate.currency || (window.Shopify && window.Shopify.currency && window.Shopify.currency.active) || '';
        var price = rate.price || '0.00';
        return '<div class="gp3-shipping-rate"><span>' + escapeHtml(title) + '</span><strong>' + escapeHtml(price + (currency ? ' ' + currency : '')) + '</strong></div>';
      }).join('');
    } catch (error) {
      results.innerHTML = '<p class="gp3-shipping-calculator__status gp3-shipping-calculator__status--error">' + escapeHtml(error.message || 'Unable to calculate shipping right now.') + '</p>';
    }
  });

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'})[char];
    });
  }
});
