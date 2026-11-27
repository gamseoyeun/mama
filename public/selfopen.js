const modal=document.querySelector('#modal'),content=document.querySelector('#modal-content');
function openModal(html){content.innerHTML=html;modal.showModal()}
document.querySelector('#close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-open-network],[data-modal]');if(!b)return;const network=b.dataset.openNetwork;if(network){if(b.tagName!=='A')window.open(network==='KT'?'https://www.n-telecom.co.kr/01027980604/view/open/kt/face_auth.aspx':'https://www.n-telecom.co.kr/01027980604/view/open/lg/face_auth.aspx','_blank','noopener,noreferrer');return}const type=b.dataset.modal;if(type==='contact'){openModal('<h2>마마알뜰폰 상담 안내</h2><p>공식 전화번호와 카카오톡 상담 채널은 등록 준비 중입니다.</p>')}else if(type==='esim'){openModal('<h2>eSIM 개통 준비</h2><p>휴대폰의 eSIM 지원 여부와 통신사 가입 가능 여부를 확인하세요. 발급 및 등록은 정식 개통 채널에서 진행합니다.</p>')}else if(type==='sim'){openModal('<h2>유심 구매 안내</h2><p>KT망 또는 LG망에 맞는 호환 유심을 준비하세요. 구매 전 해당 매장의 판매 여부와 통신망 호환성을 확인해 주세요.</p>')}else location.href='index.html#plans'});


