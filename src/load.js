// GenRank.com 자료를 받아 게임을 시작한다. 느리거나, 비었거나, 받지 못하면 화면에 알리고 다시 불러올 수 있게 한다.
// 안내를 직접 보려면 작품 주소 뒤에 붙인다: ?test=slow (느린 응답), ?test=empty (빈 결과), ?test=error (오류)
const SLOW = 3000, LIMIT = 10000;  // 3초가 지나면 느리다고 알리고, 10초가 지나면 멈춘다
const NOTICE = {
  slow: ['AI의 답을 받고 있습니다', '평소보다 오래 걸립니다. 조금만 기다려 주세요.'],
  timeout: ['AI의 답이 오지 않습니다', '10초를 기다렸지만 받지 못했습니다. 인터넷 연결을 확인하고 다시 불러와 주세요.'],
  empty: ['이번 주 AI의 답이 비어 있습니다', 'GenRank.com에서 받은 답이 없어 게임을 시작할 수 없습니다. 잠시 뒤 다시 불러와 주세요.'],
  offline: ['인터넷이 끊겨 있습니다', '연결한 뒤 다시 불러와 주세요.'],
  error: ['AI의 답을 불러오지 못했습니다', '잠시 뒤 다시 불러와 주세요.'],
};
const box = document.getElementById('app'), TEST = new URLSearchParams(location.search).get('test');

function notice(kind) {
  document.getElementById('notice')?.remove();
  const [title, body] = NOTICE[kind], wait = kind === 'slow';
  box.classList.toggle('failed', !wait);  // 시작할 수 없을 때는 눌러도 소용없는 시작 버튼을 숨긴다
  box.insertAdjacentHTML('afterbegin', `<div class="fail" id="notice" role="${wait ? 'status' : 'alert'}"><h2>${title}</h2><p>${body}</p>
    ${wait ? '' : '<button class="go" id="retry">다시 불러오기</button><p>기다리는 동안 <a href="item/light/">손전등</a>, <a href="item/water/">물</a> 같은 물건별 안내는 읽을 수 있습니다.</p>'}
    ${TEST ? '<p class="note">안내를 확인하는 주소라서 일부러 띄웠습니다. 실제 오류가 아닙니다. <a href="./">작품 열기</a></p>' : ''}</div>`);
  document.getElementById('retry')?.addEventListener('click', () => location.reload());
}

async function getData(signal) {
  if (TEST === 'slow') await new Promise((_, no) => signal.addEventListener('abort', () => no(signal.reason)));
  const r = await fetch(TEST === 'error' ? 'data/no-such-file.json' : 'data/genrank.json', {signal, cache: 'no-cache'});
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const d = await r.json();
  if (TEST === 'empty') d.bags = [];
  if (!d.bags?.length) throw new Error('empty');
  return d;
}

async function start() {
  const stop = new AbortController(), late = setTimeout(() => notice('slow'), SLOW), end = setTimeout(() => stop.abort(), LIMIT);
  box.setAttribute('aria-busy', 'true');
  try {
    const data = await getData(stop.signal);
    clearTimeout(late);
    play(data);  // src/game.js
  } catch (e) {
    clearTimeout(late);
    console.error(e);
    notice(stop.signal.aborted ? 'timeout' : e.message === 'empty' ? 'empty' : navigator.onLine === false ? 'offline' : 'error');
  } finally {
    clearTimeout(end);
    box.removeAttribute('aria-busy');
  }
}
addEventListener('DOMContentLoaded', start);
