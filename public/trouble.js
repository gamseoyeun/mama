(()=>{const items=[
['명의도용방지 가입제한','가입제한 대상 고객입니다 가입제한 대상자입니다 명의도용방지','가입제한 설정으로 신규 신청이 차단됐을 수 있어요.','PASS·카카오뱅크 또는 엠세이퍼에서 본인의 설정을 확인하세요.|신청을 허용할지 직접 결정한 뒤 다시 진행하세요.|완료 후 보호 설정을 다시 확인하세요.','https://www.msafer.or.kr','엠세이퍼 확인'],
['최근 회선 개통에 따른 제한','회선 수 초과 추가 개통 불가 다회선 가입 제한 회선','최근 개통 내역에 따른 회선 수 제한을 확인해야 해요.','엠세이퍼에서 명의 회선과 개통 내역을 조회하세요.|추가 신청 가능 시점은 통신사에서 확인하세요.','https://www.msafer.or.kr','회선 조회 안내'],
['기존 앤텔레콤 회선 보유','이미 사용 중인 회선 추가 회선 앤텔레콤 회선 보유','기존 회선이 있으면 온라인 추가 신청이 제한될 수 있어요.','기존 명의 회선 보유 여부를 확인하세요.|방문 접수와 준비물을 상담받으세요.','index.html#visit','방문 개통 안내'],
['신분증 정보 확인 실패','발급일자 진위확인 실패 신분증 정보가 일치하지 않습니다 실명인증 실패','발급일자·번호의 오타나 이전 신분증 사용 여부를 확인하세요.','현재 신분증 실물의 정보를 대조하세요.|주민등록증은 정부24, 운전면허증은 교통민원24에서 진위확인 안내를 확인하세요.','https://www.gov.kr','정부24'],
['신분증 확인 잠김','잠김 신분증 잠금 입력 횟수 초과','입력 오류가 누적되어 확인 절차가 잠겼을 수 있어요.','추측한 정보로 반복 입력하지 마세요.|정부24나 주민센터에서 본인 확인 및 잠김 해제를 문의하세요.','https://www.gov.kr','정부24 안내'],
['안면인증 실패','안면인증 실패 얼굴 확인 안면인식','촬영 환경 때문에 본인 확인이 어려울 수 있어요.','밝고 균일한 조명에서 정면으로 촬영하세요.|얼굴을 가리는 물건과 카메라 오염을 확인하세요.|실패가 반복되면 방문 절차를 확인하세요.','index.html#visit','방문 개통 안내'],
['미납·연체·직권해지','미납 연체 직권해지 번호이동 불가','현재 회선 및 단말 상태로 신청이 제한될 수 있어요.','현재 통신사에 제한 사유를 확인하세요.|번호이동과 새 번호 신청의 가능 여부를 각각 상담받으세요.','index.html#finder','개통 방법 확인'],
['가입 기간에 따른 번호이동 제한','3개월 미만 번호이동 제한 90일','최근 가입 후 재이동은 별도 절차가 필요할 수 있어요.','기존 회선의 가입일을 확인하세요.|번호이동관리센터에 제한 해제 가능 여부를 문의하세요.','ars.html','번호이동 안내'],
['번호이동 사전동의 문자 미수신','사전동의 동의 문자 동의 링크','문자 도착이 지연되거나 링크 접속이 어려운 상황이에요.','신청 상태를 확인하고 잠시 기다려 보세요.|기존 통신사의 사전동의 ARS를 확인하세요.','ars.html','통신사별 ARS 번호'],
['유심 정보 오류','이미 사용된 유심 유심번호 오류 유심 정보 불일치','유심 번호·통신망·사용 이력을 확인해야 해요.','카드에 기재된 번호를 정확히 대조하세요.|유심용 통신망과 신청 통신망을 확인하세요.|재사용 가능한 유심인지는 개통 채널에 문의하세요.','selfopen.html','셀프개통 안내'],
['간편인증서 인증 실패','인증서 오류 간편인증 실패 네이버 인증서','인증서 명의와 해당 채널의 지원 여부를 확인하세요.','본인 명의의 유효한 인증서인지 확인하세요.|네이버 인증서는 멤버십 앱 절차를 확인하세요.|인증이 어렵다면 방문 개통을 알아보세요.','selfopen.html','인증서별 개통 안내']];
const root=document.querySelector('#trouble-list'),input=document.querySelector('#trouble-search');function draw(){const q=input.value.trim().toLowerCase();const list=items.filter(x=>x.slice(0,3).join(' ').toLowerCase().includes(q));root.innerHTML=list.map((x,i)=>`<details class="trouble-item" ${q?'open':''}><summary>${x[0]}</summary><div class="error-tags">${x[1].split(' ').slice(0,8).map(t=>`<span>${t}</span>`).join('')}</div><h3>확인할 점</h3><p>${x[2]}</p><h3>해결 순서</h3><ol>${x[3].split('|').map(t=>`<li>${t}</li>`).join('')}</ol><a class="trouble-link" href="${x[4]}">${x[5]} →</a></details>`).join('');document.querySelector('#trouble-status').textContent=`${list.length}개 안내 항목`;document.querySelector('#trouble-empty').hidden=list.length>0}const shortcutLabels=['명의도용방지 가입제한이 걸려 있어요','최근에 개통한 회선이 많아요','이미 앤텔레콤 회선을 쓰고 있어요','신분증 확인에 실패했어요','주민등록증 확인이 잠겼어요','안면인증이 계속 실패해요','미납·직권해지 이력이 있어요','지금 통신사에 가입한 지 3개월이 안 됐어요','번호이동 사전동의 문자가 안 와요','유심 오류가 떠요','간편인증서로 인증이 안 돼요'];
const shortcuts=document.querySelector('#trouble-shortcuts');
shortcuts.innerHTML=shortcutLabels.map((label,i)=>`<button type="button" data-shortcut="${i}" aria-pressed="false">${label}</button>`).join('');
shortcuts.onclick=e=>{const b=e.target.closest('[data-shortcut]');if(!b)return;const wasSelected=b.getAttribute('aria-pressed')==='true';shortcuts.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));input.value=wasSelected?'':items[+b.dataset.shortcut][0];b.setAttribute('aria-pressed',String(!wasSelected));draw()};
input.oninput=()=>{shortcuts.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));draw()};draw()})();



