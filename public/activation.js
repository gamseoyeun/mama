(()=>{
const root=document.querySelector('#activation-flow');
const providers=[['kakao','카카오'],['toss','토스'],['PASS','PASS'],['KB','KB국민'],['Shinhan','신한'],['NAVER','네이버']];
const selected=new Set();let stage=1,result='';
const option=(action,title,sub)=>`<button class="flow-option" data-action="${action}"><span><strong>${title}</strong><small>${sub}</small></span><b>›</b></button>`;
function show(){
const current=result?3:stage;
root.innerHTML=`<div class="flow-top"><span>${result==='esim'?'eSIM 개통':result?'맞춤 개통 안내':`개통 안내 · ${stage}단계`}</span><div class="flow-progress" aria-label="${current}/3 단계">${[1,2,3].map(i=>`<i class="${i<=current?'done':''}"></i>`).join('')}</div></div>`;
if(result){
const visit=['visit','foreign','extra'].includes(result);
let title,description,body;
if(visit){title=result==='foreign'?'외국인 방문 개통 안내':result==='extra'?'추가 회선 방문 개통 안내':'인증서 없이 방문으로 준비하세요';description=result==='foreign'?'외국인 개통은 방문 접수와 신분 확인 절차를 먼저 확인해 주세요.':result==='extra'?'기존 회선이 있다면 추가 개통 가능 여부와 방문 절차를 확인해 주세요.':'간편인증이 어려운 경우 방문 접수 가능 여부를 확인할 수 있어요.';body='<ol><li>방문 가능한 지점과 예약 방법 확인</li><li>신분증 준비 (외국인은 여권 등 필요 서류 사전 확인)</li><li>개통 가능 여부와 요금제를 확인한 뒤 접수</li></ol><button class="kakao-help button primary" data-modal="contact">방문 상담 안내 확인 →</button>'}
else if(result==='buy'){title='먼저, 통신망에 맞는 유심을 준비하세요';description='KT망과 LG망은 사용하는 유심이 달라요. 구매 전 호환 여부를 확인하세요.';body='<div class="flow-result-grid flow-sim-images"><img src="assets/activation-kt-usim.jpg" width="1024" height="760" alt="KT망 바로유심 구매처. CU, GS25, 이마트24에서 매장별 재고를 확인하세요."><img src="assets/activation-lg-usim.jpg" width="1024" height="760" alt="LG U+망 모두의 원칩 구매처. 배민B마트, 스토리웨이, 이마트24에서 판매 여부와 재고를 확인하세요."></div><p>판매처와 재고는 매장별로 다를 수 있어요.</p><a class="button primary" href="usim.html">유심 구매 안내 →</a>'}
else if(result==='esim'){
  title='유심 카드 없이 eSIM으로 신청하세요';
  description='편의점에 갈 필요 없이 발급받은 QR코드로 등록할 수 있어요. eSIM 개통은 LG U+망 개통 화면에서 진행되고, 쓰시는 폰이 eSIM을 지원해야 해요.';
  body='<div class="flow-esim-actions"><a class="ready-open ready-lg" href="https://www.n-telecom.co.kr/01027980604/view/open/lg/face_auth.aspx" target="_blank" rel="noopener noreferrer">LG망 eSIM 신청 화면 열기 →</a><a class="ready-kakao" href="http://pf.kakao.com/_pZKmX/chat" target="_blank" rel="noopener noreferrer">카카오톡으로 내 휴대폰 eSIM 지원 확인하기</a></div>';
}
else {const web=[...selected].some(i=>i!==5);if(web){root.querySelector('.flow-top>span').textContent='비대면 셀프개통';title='준비한 유심의 통신망에서 개통을 신청하세요';description='신청 화면에서 본인확인을 마친 뒤 요금제와 번호를 선택하세요.';body='<div class="activation-ready"><section class="ready-step"><h4><span>1</span> 유심과 같은 통신망으로 신청하기</h4><div class="ready-networks"><a class="ready-open ready-kt" href="https://www.n-telecom.co.kr/01027980604/view/open/kt/face_auth.aspx" target="_blank" rel="noopener noreferrer">KT망 개통하기</a><a class="ready-open ready-lg" href="https://www.n-telecom.co.kr/01027980604/view/open/lg/face_auth.aspx" target="_blank" rel="noopener noreferrer">LG망 개통하기</a></div></section><section class="ready-step"><h4><span>2</span> 신청이 어려우면 마마알뜰폰에 문의하세요</h4><a class="ready-kakao" href="http://pf.kakao.com/_pZKmX/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담 열기</a></section></div><div class="ready-help"><a href="selfopen.html">셀프개통 단계별 안내 →</a><a href="trouble.html">개통이 막히면? 해결 방법 보기 →</a></div>'}else{title='네이버 인증서는 멤버십 앱 안내를 확인하세요';description='네이버 인증서만 선택하셨습니다. 앱을 통한 개통 절차를 확인해 주세요.';body='<ol><li>공식 멤버십 앱과 마마알뜰폰 대리점 정보 확인</li><li>본인확인 후 요금제·번호 선택</li><li>신청 및 승인 확인</li></ol><a class="button primary" href="selfopen.html">멤버십 앱 개통 안내 →</a>'}}

root.innerHTML+=`<h3 tabindex="-1">${title}</h3><p>${description}</p>${body}`;
}else if(stage===1){root.innerHTML+='<h3 tabindex="-1">어떤 모바일 인증서를 사용할 수 있나요?</h3><p>본인 명의로 발급받은 인증서를 모두 골라주세요.</p><div class="certificate-grid" role="group" aria-label="보유 인증서 복수 선택">'+providers.map((p,i)=>`<button type="button" role="checkbox" aria-checked="${selected.has(i)}" aria-label="${p[1]} 인증서" class="certificate ${selected.has(i)?'selected':''}" data-cert="${i}"><span class="cert-mark mark-${i}">${p[0]}</span><span>${p[1]}</span><i aria-hidden="true">✓</i></button>`).join('')+'</div><button class="button primary flow-next" data-action="next" '+(selected.size?'':'disabled')+'>'+(selected.size?'선택 완료 · 다음 →':'가지고 있는 인증서를 선택해 주세요')+'</button><button class="flow-option center" data-action="visit">인증서가 없어요 → 방문 개통 안내</button><button class="flow-link" data-action="foreign">외국인이신가요? 여권으로 방문 개통해요 →</button><p class="flow-footnote">인증서는 각 앱에서 발급 가능 여부를 확인할 수 있어요.</p>'}
else if(stage===2){root.innerHTML+='<h3 tabindex="-1">현재 앤텔레콤 회선을 사용하고 있나요?</h3><p>본인 명의로 사용 중인 회선이 있는지 선택해 주세요.</p>'+option('new','아니요, 처음 이용해요','다음 단계에서 유심 준비 상태를 확인해요')+option('extra','네, 이미 사용 중이에요','추가 회선의 방문 개통 절차를 안내해요')}
else {root.innerHTML+='<h3 tabindex="-1">사용할 유심을 준비하셨나요?</h3><p>준비 상태에 따라 다음 절차를 안내해 드릴게요.</p>'+option('ready','네, 유심이 있어요','인증서에 맞는 개통 절차를 확인해요')+option('buy','아직 유심이 없어요','통신망별 유심 구매 방법을 확인해요')+option('esim','eSIM으로 사용하고 싶어요','지원 단말과 개통 준비 방법을 알아봐요')}
if(stage>1||result)root.innerHTML+='<div class="flow-navigation"><button data-action="back">← 이전 질문</button><button data-action="reset">↺ 처음부터 다시</button></div>';
}
root.onclick=e=>{const cert=e.target.closest('[data-cert]');if(cert){const i=+cert.dataset.cert;selected.has(i)?selected.delete(i):selected.add(i);show();root.querySelector(`[data-cert="${i}"]`).focus();return}const action=e.target.closest('[data-action]')?.dataset.action;if(!action)return;if(action==='next'){if(!selected.size)return;stage=2}else if(action==='new')stage=3;else if(action==='reset'){stage=1;result='';selected.clear()}else if(action==='back'){if(result)result='';else stage=Math.max(1,stage-1)}else result=action;show();root.querySelector('h3').focus({preventScroll:true})};show();
})();




