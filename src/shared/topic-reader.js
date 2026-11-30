(() => {
  const choices = document.querySelector('.reading-choices');
  const buttons = Array.from(choices.querySelectorAll('button[aria-controls]'));
  const entries = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));

  function selectEntry(activeButton) {
    buttons.forEach((button, index) => {
      const selected = button === activeButton;
      button.setAttribute('aria-pressed', String(selected));
      entries[index].hidden = !selected;
    });
  }

  choices.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) selectEntry(button);
  });
  selectEntry(buttons[0]);
  choices.hidden = false;
})();
