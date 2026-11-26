const btn = document.getElementById('shareBtn');
const toast = document.getElementById('toast');

btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
  } catch {
    const input = document.createElement('input');
    input.value = window.location.href;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
