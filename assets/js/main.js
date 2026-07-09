document.documentElement.classList.add('js-ready');

(function () {
  const warmLines = [
    '今天先翻一页就好。',
    '别急，我们从最简单的开始。',
    '你不需要一下子学完整个网站。',
    '看不懂也没关系，我们慢慢来。',
    '先学会一个能用的，就已经很棒了。',
    '如果不知道从哪开始，可以先看快速开始。',
    '今天解决一个小问题，就算往前走了一步。',
    'AI 不用一次学透，先用起来就好。',
    '这本小手册会陪你慢慢翻。',
    '遇到复杂的地方，先跳过去也没关系。',
    '先找你现在最需要的那一页。',
    '不要被工具吓到，它们只是帮你省力。',
    '慢慢来，你已经开始了。',
    '今天的目标不用很大，能用上一点就够了。',
    '如果卡住了，就换个关键词搜搜看。',
    '你可以把这里当成一个安静的 AI 小书架。',
    '先别焦虑，我们一步一步来。',
    '找到适合自己的工具，比学完所有工具更重要。',
    '这一页看不完也没关系，之后还能回来。',
    '能开始，就是很好的进度。'
  ];

  function setupDialogue(container) {
    const text = container.querySelector('.bird-dialogue');
    const bubble = container.querySelector('.comic-bubble');
    const nextButton = container.querySelector('[data-bird-next]');
    if (!text || !bubble) return;

    let index = Math.max(0, warmLines.indexOf(text.textContent.trim()));
    let timer;
    let paused = false;
    let changeTimer;
    let peckTimer;

    function setLine(nextIndex) {
      index = (nextIndex + warmLines.length) % warmLines.length;
      window.clearTimeout(changeTimer);
      bubble.classList.add('is-changing');
      changeTimer = window.setTimeout(() => {
        text.textContent = warmLines[index];
        bubble.classList.remove('is-changing');
      }, 180);
    }

    function nextLine() {
      setLine(index + 1);
    }

    function restart() {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (!paused) nextLine();
      }, 6200);
    }

    function peck() {
      window.clearTimeout(peckTimer);
      container.classList.add('is-pecking');
      peckTimer = window.setTimeout(() => {
        container.classList.remove('is-pecking');
      }, 420);
    }

    container.addEventListener('pointerenter', () => {
      paused = true;
      container.classList.add('is-hovering');
    });

    container.addEventListener('pointerleave', () => {
      paused = false;
      container.classList.remove('is-hovering');
    });

    if (nextButton) {
      nextButton.addEventListener('click', (event) => {
        event.preventDefault();
        nextLine();
        peck();
        restart();
      });
    }

    restart();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-bird-dialogue]').forEach(setupDialogue);
  });
})();
