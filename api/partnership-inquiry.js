const fields = [
  ['성함', 60, true],
  ['연락처', 30, true],
  ['관심 방식', 30, true],
  ['현재 상황', 30, true],
  ['업체·매장명', 80, false],
  ['지역', 60, false],
  ['회신 이메일', 150, false],
  ['문의 내용', 1000, true]
];

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: '지원하지 않는 요청입니다.' });
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    return res.status(415).json({ message: '문의 양식에서 다시 보낼 수 있습니다.' });
  }

  const data = req.body;
  if (!data || typeof data !== 'object' || data['개인정보 이용 동의'] !== '동의') {
    return res.status(400).json({ message: '개인정보 이용 동의가 필요합니다.' });
  }

  const lines = [];
  for (const [label, limit, required] of fields) {
    const value = data[label];
    const text = typeof value === 'string' ? value.trim() : '';
    if ((required && !text) || text.length > limit) {
      return res.status(400).json({ message: label + ' 항목을 확인해야 합니다.' });
    }
    if (text) lines.push(label + ': ' + text);
  }

  const { RESEND_API_KEY, PARTNERSHIP_FROM_EMAIL } = process.env;
  const failure = { message: '지금은 메일을 보낼 수 없습니다. 잠시 후 다시 시도하거나 카카오톡으로 문의할 수 있습니다.' };
  if (!RESEND_API_KEY || !PARTNERSHIP_FROM_EMAIL) return res.status(503).json(failure);

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: PARTNERSHIP_FROM_EMAIL,
        to: ['dlxodn3333@gmail.com'],
        subject: '마마알뜰폰 창업·제휴 문의',
        text: lines.join('\n') + '\n개인정보 이용 동의: 동의'
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!sent.ok) return res.status(502).json(failure);
    return res.status(200).json({ message: '문의가 접수되었습니다.' });
  } catch {
    return res.status(502).json(failure);
  }
};
