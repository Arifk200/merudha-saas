/* Contact, sign in and create account. Nothing is sent or saved yet. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  $$('form').filter(f => f.matches('[data-preview],[data-sales]')).forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('input,textarea', form).filter(i => i.type !== 'radio' && !i.closest('[hidden]')).filter(i => !i.value.trim() || !i.checkValidity() || (i.minLength > 0 && i.value.length < i.minLength) || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    const again = $('[name=confirm]', form), match = !again || again.value === $('[name=password]', form).value;
    if (!match && !bad.includes(again)) bad.push(again);
    $$('input,textarea', form).forEach(i => i.classList.toggle('bad', bad.includes(i)));
    const note = $('[data-note]', form);
    note.classList.toggle('bad', !!bad.length);
    note.textContent = bad.length ? (!match && bad.length === 1 ? 'The two passwords do not match.' : 'Please check the highlighted boxes.')
      : form.dataset.preview ? 'This is a preview. ' + form.dataset.preview
      : 'Your email app will open with the message ready. Press send there, or write to hello@merudha.com.';
    if (!bad.length && form.matches('[data-sales]')) {
      const v = n => $(`[name=${n}]`, form).value.trim();
      location.href = `mailto:hello@merudha.com?subject=${encodeURIComponent('Message from ' + v('name'))}&body=${encodeURIComponent(v('msg') + '\n\n' + v('name') + '\n' + v('email'))}`;
    }
    bad[0]?.focus();
  }));
  document.addEventListener('input', e => e.target.classList?.remove('bad'));

  $$('[data-eye]').forEach(eye => eye.addEventListener('click', () => {
    const on = eye.getAttribute('aria-pressed') !== 'true';
    eye.setAttribute('aria-pressed', on);
    eye.setAttribute('aria-label', on ? 'Hide password' : 'Show password');
    eye.previousElementSibling.type = on ? 'text' : 'password';
  }));

  $$('[data-go]').forEach(b => b.addEventListener('click', () => {
    $$('[data-view]').forEach(v => { v.hidden = v.dataset.view !== b.dataset.go; });
    $(`[data-view="${b.dataset.go}"] input`).focus();
  }));
})();
