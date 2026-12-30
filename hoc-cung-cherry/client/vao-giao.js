/* ---------- Mở app vào thẳng bài thầy giao (thầy yêu cầu 30/12/2026) ----------
   File này ghép vào public/moi.js (scripts/gv-nguon.mjs moiNguon). Chỉ học sinh; thầy mở app vẫn về Trang chủ.
   Gọi giaoVao() ở: enter() (mở app, đăng nhập, bấm link app), bấm thông báo (?bai=<mã bài> hoặc tin nhắn từ public/sw.js),
   và khi mở lại app đã để nền từ 30 phút mà đang ở trang chủ.
   Còn bài giao chưa xong (hwLeft) thì vào thẳng câu hỏi của màn chưa làm kế tiếp; hết bài giao thì như cũ (vaoHoc).
   Nhiều bài: bài còn hạn, hạn gần nhất trước; rồi bài không hạn; bài quá hạn sau cùng (quá hạn 14 ngày thì thôi, lib/bai-giao.js). */
const giaoXep=(A,now)=>{const g=a=>!a.due?1:Date.parse(a.due)>=now?0:2;
  return [...A].sort((a,b)=>g(a)-g(b)||(g(a)===2?-1:1)*String(a.due||a.created||'').localeCompare(String(b.due||b.created||'')))};
const giaoTopic=a=>TOPICS.find(t=>t.id===a.topicId);
const giaoCon=()=>giaoXep(hwLeft().filter(a=>{const t=giaoTopic(a);return t&&visible(t)&&hasQ(t)&&(t.khoi!==CHUYEN_TOAN||canOpenSpecial())}),Date.now());
// Bài được chỉ đích danh trong link /?bai=<mã bài> (thông báo "Thầy giao bài mới"); chỉ dùng một lần
let GIAO_BAI=new URLSearchParams(location.search).get('bai');
function giaoVao(){
  if(!ACC||ACC.teacher||DAU_MOI||$('#ovl').classList.contains('on'))return false; // có lời mời Đấu 1–1 thì để sảnh đấu mở
  if(GIAO_BAI&&/[?&]bai=/.test(location.search))history.replaceState(history.state,'',location.pathname);
  const A=giaoCon(),a=A.find(x=>x.topicId===GIAO_BAI)||A[0];GIAO_BAI=null;if(!a)return false;
  try{giaoMo(giaoTopic(a))}catch(e){console.error(e);return false}
  toast(`Thầy giao · ${esc(giaoTopic(a).title)} · ${dueLabel(a,asgStatus(a,myPt))}`);return true}
// Vào thẳng chỗ cần làm của một bài giao. Mở trang chủ đúng môn trước, để thoát ra là về đúng chỗ.
function giaoMo(t){window.MON_ANH=isAnh(t)?1:0;if(isAnh(t))window.ANH_K=t.khoi;curK=t.khoi;curT=t;
  if(isDe(t)||isAnh(t)&&anhDeSo(t)){onTap();return isTL(t)?tlDe(t,t.title):startDe(t)}
  journey();const n=nMan(t);let i=0;while(i<n-1&&myPt(key(t,i)))i++; // trạm chưa qua đầu tiên, tính như asgStatus
  const MN=hasTram(t)&&chiaMan(t.trams[i]);
  if(MN){const r=bmtRec(t,i),j=MN.findIndex((_,x)=>!r[x]);return startLevel(i,undefined,Math.max(0,j))}
  if(hasTram(t))return startTram(t,i);if(hasTheory(t)&&!thDone(t))return lessonPick(t);startLevel(i)}
// Đang rảnh ở trang chủ (không làm bài, không có bảng nào mở) thì mới được chuyển màn
const giaoRanh=()=>!!ACC&&!ACC.teacher&&['subj','journey','anhu'].includes(($('.scr.on')||{}).id)&&!$('#ovl').classList.contains('on')&&!$('.tc-hop');
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(!e.data||!e.data.giao||!giaoRanh())return;
  GIAO_BAI=e.data.bai||null;loadAll().catch(()=>{}).then(()=>giaoRanh()&&giaoVao())}); // tải bài vừa giao rồi mới vào
let giaoAn=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){giaoAn=Date.now();return}
  if(!giaoAn||Date.now()-giaoAn<18e5||!giaoRanh())return;giaoAn=0;loadAll().catch(()=>{}).then(()=>giaoRanh()&&giaoVao())});
