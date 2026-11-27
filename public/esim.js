(()=>{const box=document.querySelector('#esim-device'),tabs=[...document.querySelectorAll('[data-device]')];const content={ios:{title:'아이폰 모델 정보 확인',steps:[['설정에서 기기 정보 열기','설정 → 일반 → 정보로 이동하세요.'],['모델 번호 확인','모델 번호 항목을 눌러 표시되는 식별번호를 확인하세요. 제품 이름과 모델 번호를 혼동하지 마세요.'],['저장 용량과 식별정보 확인','저장 용량, EID와 IMEI 등 신청 채널에서 요청하는 항목을 확인하세요. 공개 게시판에 올리지 마세요.']],install:'설정 → 셀룰러 → eSIM 추가',note:'신청 화면에서 단말 유형별 코드나 별도 입력 형식을 요청할 수 있습니다. 임의의 예시 값을 복사하지 말고 본인 기기 정보와 최신 등록 기준을 사용하세요.'},android:{title:'갤럭시 모델 정보 확인',steps:[['휴대전화 정보 열기','설정 → 휴대전화 정보로 이동하세요. 제조사·버전에 따라 메뉴 이름이 다를 수 있습니다.'],['모델명과 모델번호 확인','휴대전화 정보 화면에서 모델명과 모델번호를 각각 확인하세요.'],['용량과 eSIM 지원 확인','설정의 저장공간 메뉴에서 용량을, 연결 → SIM 관리자에서 eSIM 추가 메뉴를 확인하세요. EID·IMEI는 신청 화면이 요청하는 항목만 입력하세요.']],install:'설정 → 연결 → SIM 관리자 → eSIM 추가',note:'일부 접수 채널은 OMD 등 별도 등록 형식을 사용합니다. 하이픈과 용량 표기까지 신청 화면의 안내를 따르고 단말 지원 여부를 먼저 확인하세요.'}};function draw(device){const d=content[device];tabs.forEach(t=>t.setAttribute('aria-selected',String(t.dataset.device===device)));box.setAttribute('aria-labelledby',device==='ios'?'ios-tab':'android-tab');box.innerHTML=`<h2>${d.title}</h2><div class="device-steps">${d.steps.map((s,i)=>`<article><b>0${i+1}</b><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('')}</div><div class="device-path"><small>eSIM 설치 메뉴</small><strong>${d.install}</strong></div><p class="device-note">${d.note}</p>`}tabs.forEach(t=>{t.onclick=()=>draw(t.dataset.device);t.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const next=tabs.find(x=>x!==t);next.focus();draw(next.dataset.device)}}});draw('ios')})();



// Reference model identifiers for the eSIM lookup.
const esimModels = {
  iphone: [
    {"name":"아이폰 11","code":"A2221","series":"iPhone"},
    {"name":"아이폰 11 프로","code":"A2215","series":"iPhone"},
    {"name":"아이폰 11 프로 맥스","code":"A2218","series":"iPhone"},
    {"name":"아이폰 12 미니","code":"A2399","series":"iPhone"},
    {"name":"아이폰 12","code":"A2403","series":"iPhone"},
    {"name":"아이폰 12 프로","code":"A2407","series":"iPhone"},
    {"name":"아이폰 12 프로 맥스","code":"A2411","series":"iPhone"},
    {"name":"아이폰 13 미니","code":"A2628","series":"iPhone"},
    {"name":"아이폰 13","code":"A2633","series":"iPhone"},
    {"name":"아이폰 13 프로","code":"A2638","series":"iPhone"},
    {"name":"아이폰 13 프로 맥스","code":"A2643","series":"iPhone"},
    {"name":"아이폰 14","code":"A2882","series":"iPhone"},
    {"name":"아이폰 14 플러스","code":"A2886","series":"iPhone"},
    {"name":"아이폰 14 프로","code":"A2890","series":"iPhone"},
    {"name":"아이폰 14 프로 맥스","code":"A2894","series":"iPhone"},
    {"name":"아이폰 15","code":"A3090","series":"iPhone"},
    {"name":"아이폰 15 플러스","code":"A3094","series":"iPhone"},
    {"name":"아이폰 15 프로","code":"A3102","series":"iPhone"},
    {"name":"아이폰 15 프로 맥스","code":"A3106","series":"iPhone"},
    {"name":"아이폰 16","code":"UIP16","series":"iPhone"},
    {"name":"아이폰 16 플러스","code":"UIP16PL","series":"iPhone"},
    {"name":"아이폰 16 프로","code":"UIP16PR","series":"iPhone"},
    {"name":"아이폰 16 프로 맥스","code":"UIP16PM","series":"iPhone"},
    {"name":"아이폰 17","code":"UIP17","series":"iPhone"},
    {"name":"아이폰 에어","code":"UIPA","series":"iPhone"},
    {"name":"아이폰 17 프로","code":"UIP17PR","series":"iPhone"},
    {"name":"아이폰 17 프로 맥스","code":"UIP17PM","series":"iPhone"},
    {"name":"아이폰 17e","code":"UIP17E","series":"iPhone"}
  ],
  galaxy: [
    {"name":"갤럭시 S23","code":"SM-S911N","series":"S시리즈"},
    {"name":"갤럭시 S23 플러스","code":"SM-S916N","series":"S시리즈"},
    {"name":"갤럭시 S23 울트라","code":"SM-S918N","series":"S시리즈"},
    {"name":"갤럭시 S24","code":"SM-S921N","series":"S시리즈"},
    {"name":"갤럭시 S24 플러스","code":"SM-S926N","series":"S시리즈"},
    {"name":"갤럭시 S24 울트라","code":"SM-S928N","series":"S시리즈"},
    {"name":"갤럭시 S25","code":"SM-S931N","series":"S시리즈"},
    {"name":"갤럭시 S25 플러스","code":"SM-S936N","series":"S시리즈"},
    {"name":"갤럭시 S25 울트라","code":"SM-S938N","series":"S시리즈"},
    {"name":"갤럭시 S26","code":"SM-S942N","series":"S시리즈"},
    {"name":"갤럭시 S26 플러스","code":"SM-S947N","series":"S시리즈"},
    {"name":"갤럭시 S26 울트라","code":"SM-S948N","series":"S시리즈"},
    {"name":"갤럭시 Z 폴드4","code":"SM-F936N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 폴드5","code":"SM-F946N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 폴드6","code":"SM-F956N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 폴드7","code":"SM-F966N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 폴드8","code":"SM-F971N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 폴드8 울트라","code":"SM-F976N","series":"Z 폴드시리즈"},
    {"name":"갤럭시 Z 플립4","code":"SM-F721N","series":"Z 플립시리즈"},
    {"name":"갤럭시 Z 플립5","code":"SM-F731N","series":"Z 플립시리즈"},
    {"name":"갤럭시 Z 플립6","code":"SM-F741N","series":"Z 플립시리즈"},
    {"name":"갤럭시 Z 플립7","code":"SM-F766N","series":"Z 플립시리즈"},
    {"name":"갤럭시 Z 플립8","code":"SM-F776N","series":"Z 플립시리즈"}
  ]
};

(() => {
  const lookup = document.querySelector('#esim-model');
  if (!lookup) return;
  const tabs = [...lookup.querySelectorAll('[data-model-maker]')];
  const search = lookup.querySelector('#esim-model-search');
  const list = lookup.querySelector('.esim-model-list');
  const count = lookup.querySelector('.esim-model-count');
  const manual = lookup.querySelector('.esim-model-manual');
  const manualCode = lookup.querySelector('#esim-manual-code');
  const result = lookup.querySelector('.esim-model-result');
  const capacity = lookup.querySelector('#esim-model-capacity');
  const output = lookup.querySelector('#esim-model-output');
  const copy = lookup.querySelector('.esim-model-copy button');
  const status = lookup.querySelector('.esim-model-status');
  let maker = 'iphone';
  let selected = null;

  const normalize = value => value.toLowerCase().replace(/\+/g, '플러스').replace(/[^a-z0-9가-힣]/g, '');

  function updateCode() {
    const size = capacity.value.trim().toUpperCase().replace(/\s+/g, '');
    const gb = size.match(/^([1-9]\d{0,3})(?:GB|G)?$/);
    const tb = size.match(/^([1-9]\d?)T(?:B)?$/);
    const suffix = gb ? gb[1] : tb ? tb[1] + 'T' : '';
    output.value = selected && suffix
      ? (maker === 'iphone' ? 'ULK-' + selected.code + '-' + suffix : 'OMD-' + selected.code + suffix)
      : '';
    copy.disabled = !output.value;
    status.textContent = '';
  }

  function choose(model) {
    selected = model;
    result.hidden = !model;
    lookup.querySelector('.esim-model-name').textContent = model?.name || '';
    lookup.querySelector('.esim-model-base').textContent = model?.code || '';
    updateCode();
    list.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.code === model?.code));
    });
  }

  function render() {
    const query = normalize(search.value);
    const matches = esimModels[maker].filter(model =>
      normalize(model.name).includes(query) || normalize(model.code).includes(query));
    list.innerHTML = matches.map(model =>
      '<li><button type="button" data-code="' + model.code + '" aria-pressed="' + (selected?.code === model.code)
      + '"><span><strong>' + model.name + '</strong><small>' + model.series
      + '</small></span><span aria-hidden="true">선택 ›</span></button></li>'
    ).join('');
    count.textContent = matches.length ? matches.length + '개 모델 · 스크롤하거나 모델명을 검색해 주세요.' : '검색 결과가 없습니다.';
  }

  tabs.forEach(tab => tab.addEventListener('click', () => {
    maker = tab.dataset.modelMaker;
    tabs.forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    search.value = '';
    manualCode.value = '';
    manual.open = false;
    manual.hidden = maker !== 'galaxy';
    choose(null);
    render();
  }));
  search.addEventListener('input', render);
  list.addEventListener('click', event => {
    const button = event.target.closest('button[data-code]');
    if (!button) return;
    manualCode.value = '';
    choose(esimModels[maker].find(model => model.code === button.dataset.code));
    capacity.focus();
  });
  manualCode.addEventListener('input', () => {
    const code = manualCode.value.trim().toUpperCase();
    choose(/^SM-[A-Z0-9]{4,12}$/.test(code) ? {name: '직접 입력한 모델', code} : null);
  });
  capacity.addEventListener('input', updateCode);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = '코드를 복사했습니다.';
    } catch {
      output.focus();
      output.select();
      status.textContent = '선택된 코드를 직접 복사해 주세요.';
    }
  });
  render();
})();
