// FiledPermit landing — signup form wired to Web3Forms (free tier).
// Submissions are delivered by email to the FiledPermit inbox. The success
// state is shown ONLY after the endpoint confirms receipt; a failed send
// shows the error state and keeps the form visible so nothing is lost.
(function () {
  var form = document.getElementById('signup-form');
  var success = document.getElementById('form-success');
  var errorBox = document.getElementById('form-error');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var button = form.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; button.textContent = 'Sending…'; }
    if (errorBox) errorBox.hidden = true;

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.success) {
          form.hidden = true;
          success.hidden = false;
          success.setAttribute('tabindex', '-1');
          success.focus();
        } else {
          throw new Error('rejected');
        }
      })
      .catch(function () {
        if (button) { button.disabled = false; button.textContent = 'Get my free list'; }
        if (errorBox) errorBox.hidden = false;
      });
  });
})();
