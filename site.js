/* Introshirts — shared form helpers (order + subscribe forms) */
var IntroForms = (function () {
  var EMAIL = 'ritchie.ramdass@outlook.com';
  var ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;

  function collect(f) {
    var data = {};
    new FormData(f).forEach(function (v, k) { if (k !== '_honey') data[k] = v; });
    return data;
  }

  // Sends a form by AJAX; on failure shows a pre-filled mailto link.
  function send(f, msg, okText, mailSubject, onDone) {
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.querySelector('.honey').value) return;
      var data = collect(f);
      var btn = f.querySelector('button[type="submit"]');
      btn.disabled = true; msg.textContent = 'Sending…';
      function fail() {
        var lines = Object.keys(data).filter(function (k) { return k.charAt(0) !== '_'; })
          .map(function (k) { return k + ': ' + data[k]; }).join('\n');
        var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(lines);
        msg.innerHTML = 'Sorry, that didn’t send. Please email us instead: <a href="' + href + '">' + EMAIL + '</a>';
        btn.disabled = false;
      }
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && String(j.success) === 'true') {
          msg.textContent = okText; f.reset(); btn.disabled = false;
          if (onDone) onDone();
        } else fail();
      }).catch(fail);
    });
  }

  // Subscribe form, if this page has one
  document.addEventListener('DOMContentLoaded', function () {
    send(document.getElementById('signup'), document.getElementById('signup-msg'),
      'You’re subscribed. Thank you!', 'IntrosHIrts subscribe');
  });

  return { send: send };
})();
