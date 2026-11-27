const inquiryForm = document.querySelector('.partner-inquiry-form');
const inquiryStatus = document.querySelector('#partner-mail-status');
const inquiryButton = inquiryForm.querySelector('button[type="submit"]');

inquiryForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (inquiryButton.disabled) return;
  if (window.location.protocol === 'file:') {
    inquiryStatus.textContent = '메일 접수는 배포된 홈페이지에서 이용할 수 있습니다.';
    return;
  }

  inquiryButton.disabled = true;
  inquiryStatus.textContent = '문의를 보내는 중입니다.';
  try {
    const response = await fetch(inquiryForm.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(inquiryForm)))
    });
    const result = await response.json();
    inquiryStatus.textContent = result.message;
    if (response.ok) inquiryForm.reset();
  } catch {
    inquiryStatus.textContent = '문의를 보내지 못했습니다. 다시 시도하거나 카카오톡으로 문의할 수 있습니다.';
  } finally {
    inquiryButton.disabled = false;
  }
});
