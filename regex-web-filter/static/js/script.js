// script.js — live preview, copy, theme toggle
(() => {
  const regexInput = document.getElementById('regex');
  const textInput = document.getElementById('text');
  const previewBox = document.getElementById('previewBox');
  const liveStatus = document.getElementById('liveStatus');
  const copyBtn = document.getElementById('copyMatches');
  const clearBtn = document.getElementById('clearBtn');
  const themeToggle = document.getElementById('themeToggle');
  const downloadServer = document.getElementById('downloadServer');

  function updatePreview() {
    const pattern = regexInput.value;
    const text = textInput.value;
    if (!pattern) {
      liveStatus.textContent = "No pattern";
      previewBox.innerHTML = '<p class="muted">Type a pattern and text to see matches here in real time.</p>';
      return;
    }

    try {
      // create a global regex with g flag for multiple matches
      const flags = pattern.includes('(?i)') ? 'gi' : 'g';
      // Attempt to create RegExp — JS syntax differs from Python for some escapes
      const safePat = pattern.replace(/\\b\?/g, '\\b'); // mild sanitization; keep simple
      const re = new RegExp(pattern, flags);
      const matches = [...text.matchAll(re)].map(m => m[0]).filter(Boolean);

      liveStatus.textContent = matches.length ? `${matches.length} match(es)` : 'No matches';
      previewBox.innerHTML = matches.length ? matches.map(m => `<span class="chip">${escapeHtml(m)}</span>`).join(' ') : '<p class="muted">No matches</p>';
    } catch (e) {
      liveStatus.textContent = 'Invalid pattern';
      previewBox.innerHTML = `<p class="server-error">Invalid regex: ${escapeHtml(e.message)}</p>`;
    }
  }

  function escapeHtml(s) {
    return (s+'').replace(/[&<>"'`]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'})[c] || c);
  }

  regexInput?.addEventListener('input', () => updatePreview());
  textInput?.addEventListener('input', () => updatePreview());

  copyBtn?.addEventListener('click', () => {
    const chips = previewBox.querySelectorAll('.chip');
    if (!chips.length) return alert('No matches to copy');
    const text = Array.from(chips).map(c => c.textContent).join('\n');
    navigator.clipboard.writeText(text).then(()=> alert('Matches copied to clipboard'));
  });

  clearBtn?.addEventListener('click', () => {
    regexInput.value = '';
    textInput.value = '';
    updatePreview();
  });

  themeToggle?.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');
    themeToggle.textContent = document.documentElement.classList.contains('light-theme') ? '☀️' : '🌙';
  });

  // optionally prepare download link if server output present
  if (downloadServer) {
    const matchesChips = document.querySelectorAll('.matches-list .chip');
    if (matchesChips.length) {
      const all = Array.from(matchesChips).map(s=>s.textContent).join('\n');
      const blob = new Blob([all], {type:'text/plain'});
      downloadServer.href = URL.createObjectURL(blob);
    } else {
      downloadServer.style.display = 'none';
    }
  }

  // initialize
  updatePreview();
})();
