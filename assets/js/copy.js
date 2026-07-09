
(function () {
  function fallback(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    if (!ok) throw new Error('execCommand copy failed');
  }

  document.querySelectorAll('.prompt-wrap').forEach((wrap) => {
    if (wrap.querySelector('.copy-btn')) return;
    const block = wrap.querySelector('.prompt-block, pre');
    if (!block) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = '复制';
    btn.addEventListener('click', async () => {
      const text = block.innerText;
      try {
        if (navigator.clipboard && (window.isSecureContext || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
          try {
            await navigator.clipboard.writeText(text);
          } catch (error) {
            fallback(text);
          }
        } else {
          fallback(text);
        }
        btn.textContent = '已复制';
        setTimeout(() => { btn.textContent = '复制'; }, 2000);
      } catch (error) {
        btn.textContent = '复制失败';
        setTimeout(() => { btn.textContent = '复制'; }, 2000);
      }
    });
    wrap.appendChild(btn);
  });
})();
