/* ---------- Lý thuyết bậc thang (thầy chốt 06/12/2026, PR #134; bản mẫu docs/tram-mau/tap-hop.html, PR #131) ----------
   Mỗi ý đi ba bậc: ① Cherry làm mẫu → ② làm cùng → ③ tự làm. Sai thì xuống bậc: gợi ý, Cherry soi giúp, câu dễ hơn ngay sau.
   Nội dung KHÔNG viết bằng LaTeX: mỗi bài một file dữ liệu hoc-cung-cherry/ly-thuyet/<mã bài>.js (cú pháp: docs/ly-thuyet-bac-thang/cu-phap.md).
   File này không gói vào app.html: build thành public/bac-thang.js, client/tram.js (batLy) tải khi em vào trạm có lý thuyết kiểu mới.
   Chạy trong phạm vi mã app (eval trực tiếp): dùng thIcon, sfx, ACC, GV của app; thiếu thì vẫn chạy (kiểm thử).
   Học xong phần lý thuyết: gọi o.onXong() để vào câu lấy sao của trạm như cũ (client/chat.js, startAtSao). */
const BT_ESC=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BT_QUA=/:(tao|dau|cherry|chuoi|cam|nho|le|dua):/g;
const btIc=k=>typeof thIcon==='function'?thIcon(k,'bt-ic'):`<i class="bt-ic">${k}</i>`;
/* Chữ trong file lý thuyết: $…$ là chữ toán (chữ cái đứng riêng thì nghiêng), :tao: là biểu tượng quả, **…** in đậm,
   ‾ab‾ trong chữ toán là số có gạch trên (số $\overline{ab}$), tên điểm, đoạn, góc (AB, ABC, xOy) nghiêng từng chữ, ∠BAD là góc có mũ trên như SGK,
   [[…]] là phần vừa thêm (bật lên, dùng trong các bước làm mẫu), @ten là tên em. Mọi dấu < > & khác hiện đúng như gõ. */
function btF(s,ten){s=BT_ESC(s).replace(/@ten/g,BT_ESC(ten||'cậu'));
  s=s.replace(/\$([^$]+)\$/g,(_,x)=>'<span class="bt-m">'+x.replace(/(^|[^\p{L}])([A-Za-z])(?!\p{L})/gu,'$1<i>$2</i>').replace(/(^|[^\p{L}<\/])([A-Za-z]{2,4})(?!\p{L})/gu,(t,a,w)=>/[A-Z]/.test(w)?a+w.replace(/./g,'<i>$&</i>'):t).replace(/ℕ\*/g,'ℕ<sup>∗</sup>').replace(/‾([^‾]+)‾/g,(_,y)=>'<span class="bt-ol">'+y.replace(/<i>[^<]*<\/i>|<[^>]+>|([A-Za-z])/g,(t,c)=>c?'<i>'+c+'</i>':t)+'</span>').replace(/∠((?:<i>[A-Za-z]<\/i>){1,3})/g,'<span class="bt-hat">$1</span>')+'</span>');
  return s.replace(/\[\[([\s\S]*?)\]\]/g,'<span class="bt-nw">$1</span>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(BT_QUA,(_,k)=>btIc(k))}
const btTxt=s=>String(s||'').replace(BT_QUA,'$1').replace(/[$*[\]]/g,''); // chữ trơn (độ dài lời, nhãn đọc màn hình)
const BT_BAC={1:['① Cherry làm mẫu','bt-b1'],2:['② Làm cùng Cherry','bt-b2'],3:['③ Cậu tự làm','bt-b3']};
const BT_CSS=`
.bt{--bg:#fbf6ec;--ink:#14323a;--mu:#5b7077;--line:#ebe1cd;--night:#123c46;--red:#e0394c;--redd:#b82536;--yel:#ffd23f;--yeld:#d9a800;
 --grn:#0e7a5a;--grnbg:#e6f5ee;--badbg:#fff1e8;--vio:#5b3fa8;--viobg:#f0ebfb;--blu:#2f7de1;--blubg:#e8f1fd;
 position:relative;height:100%;min-height:0;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);overflow:hidden;
 font:400 19px/1.45 var(--nd-phong,system-ui),system-ui,sans-serif}
.bt *{box-sizing:border-box;min-width:0}
.bt button{font-family:inherit;-webkit-tap-highlight-color:transparent}
.bt b{font-weight:700}
.bt-ol{text-decoration:overline;text-decoration-thickness:1.5px;text-underline-offset:0}
.bt-top{background:var(--night);color:#fff;padding:8px 10px 9px}
.bt-tr{display:flex;align-items:center;gap:6px}
.bt-top h1{flex:1;margin:0;font:800 15.5px/1.2 Nunito,system-ui,sans-serif}
.bt-top h1 small{display:block;font-weight:700;opacity:.65;font-size:12.5px}
.bt-tb{display:flex;align-items:center;gap:5px;border:0;border-radius:13px;padding:6px 9px;min-height:44px;min-width:44px;justify-content:center;background:#ffffff1c;color:#fff;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}
.bt-tb svg{width:20px;height:20px}
.bt-tb b{min-width:20px;height:20px;border-radius:10px;background:var(--yel);color:#3f3200;font-size:12px;display:grid;place-items:center}
.bt-tb[aria-pressed=true]{background:#d9ccff;color:var(--vio)}
.bt-tb.bt-bump{animation:bt-bump .5s}
.bt-ph{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px;margin-top:8px}
.bt-ph div{font:800 11.5px/1 Nunito,system-ui,sans-serif;color:#ffffff80;text-align:center;white-space:nowrap;overflow:hidden}
.bt-ph div::before{content:"";display:block;height:6px;border-radius:9px;background:#ffffff26;margin-bottom:5px;transition:background .4s}
.bt-ph .on{color:#fff}.bt-ph .on::before{background:var(--yel)}.bt-ph .xong::before{background:#ffd23fa0}
.bt-ph.lu .on::before{background:linear-gradient(90deg,var(--yel) var(--p,6%),#ffffff40 var(--p,6%));transition:none}
.bt-mung{text-align:left}.bt-lu{display:flex;flex-direction:column;gap:7px}
.bt-lu div{display:flex;align-items:center;gap:10px;font:800 16.5px/1.2 Nunito,system-ui,sans-serif;color:var(--mu)}
.bt-lu b{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#eee6d6;color:var(--mu);font-size:15px}
.bt-lu .ok{color:var(--grn)}.bt-lu .ok b{background:var(--grn);color:#fff}.bt-lu .ok.moi b{animation:bt-pop .5s both}
.bt-lu .next{color:var(--ink)}.bt-lu .next b{background:var(--yel);color:#3f3200}
.bt-lu.gon{flex-direction:row;justify-content:center;gap:10px}.bt-lu.gon span{display:none}
.bt-mung .bt-lu.gon+.bt-xp{margin-top:4px;font-size:19px}
.bt-xp{margin:10px 0 0;text-align:center;font:900 24px Nunito,system-ui,sans-serif;color:#b88400;animation:bt-pop .5s .2s both}
.bt-strip{display:grid;grid-auto-flow:column;gap:6px;margin:7px 12px 0;transition:all .4s;max-height:80px;overflow:hidden}
.bt-strip.off{max-height:0;opacity:0;margin-top:0}
.bt-strip div{background:#e3eef1;border-radius:13px;padding:5px 4px;text-align:center;font:800 12px/1.2 Nunito,system-ui,sans-serif;color:var(--mu)}
.bt-strip div b{display:flex;justify-content:center;align-items:center;gap:1px;font:400 17px/1 "NewCM Toan","STIX Two Math","Cambria Math",serif;color:var(--ink);margin-top:3px;min-height:22px;white-space:nowrap}
.bt-strip div b .bt-ic{width:19px;height:19px}
.bt-strip div b.q{color:#b9ad95;font-family:Nunito,system-ui,sans-serif}
.bt-strip .new{animation:bt-flash 1.2s}
.bt-stage{flex:1;position:relative;overflow:hidden}
.bt-scr{position:absolute;inset:0;padding:8px 14px;display:flex;flex-direction:column;gap:7px;overflow-y:auto;scrollbar-width:none;animation:bt-sin .4s both}
.bt-scr.out{animation:bt-sout .3s both}
.bt-cc{display:none;background:var(--viobg);color:var(--vio);border-radius:12px;padding:6px 10px;font:700 13.5px/1.35 Nunito,system-ui,sans-serif}
.bt.show-cc .bt-cc{display:block}
.bt-say{display:flex;gap:6px;align-items:flex-start}
.bt-av{width:84px;height:84px;flex:none;object-fit:contain}
.bt-bs{position:relative;flex:1;min-width:0;min-height:60px;margin-top:12px;box-sizing:border-box;padding:9px 13px;display:flex;flex-direction:column;justify-content:center;gap:5px;border:2px solid #e3e8ea;border-radius:18px;background:#fff}
.bt-bs::before{content:"";position:absolute;left:-11px;top:19px;width:18px;height:18px;background:#fff;border-left:2px solid #e3e8ea;border-bottom:2px solid #e3e8ea;transform:rotate(45deg)}
.bt-bub{position:relative;animation:bt-in .3s both}
.bt-bub.dots i{display:inline-block;width:8px;height:8px;margin:4px 3px;border-radius:50%;background:#b9ad95;animation:bt-dot 1s infinite}
.bt-bub.dots i:nth-child(2){animation-delay:.15s}.bt-bub.dots i:nth-child(3){animation-delay:.3s}
.bt-card{background:#fff;border-radius:20px;padding:11px 13px;box-shadow:0 2px 10px #3a2c0d14;animation:bt-in .35s both}
.bt-tag{display:inline-block;font:800 13px/1 Nunito,system-ui,sans-serif;padding:6px 11px;border-radius:99px;margin-bottom:8px}
.bt-know{background:var(--grnbg)}.bt-know .bt-tag{background:var(--grn);color:#fff}
.bt-know h3{margin:0 0 4px;font:900 19px/1.2 Nunito,system-ui,sans-serif;color:var(--grn)}
.bt-know p{margin:5px 0}
.bt-sgk{font-size:15px;color:#3f6b5c;border-top:1px dashed #9cc9b5;padding-top:6px;margin-top:6px!important}
.bt-b1{outline:3px solid #9cc2f3;outline-offset:-3px}.bt-b1 .bt-tag{background:var(--blubg);color:#1f5fb3}
.bt-b2{outline:3px solid #ffe58a;outline-offset:-3px}.bt-b2 .bt-tag{background:#fff3c4;color:#6b5200}
.bt-b3{outline:3px solid var(--yel);outline-offset:-3px}.bt-b3 .bt-tag{background:var(--yel);color:#4a3a00}
.bt-q{margin:0 0 9px;font-weight:700}
.bt-m{font-family:"NewCM Toan","STIX Two Math","Cambria Math",Cambria,"Times New Roman",serif;font-weight:400;font-size:1.12em;white-space:nowrap}
.bt-m i{font-style:italic}
.bt-ic{width:1.5em;height:1.5em;vertical-align:-.42em;display:inline-block}
.bt-opts{display:grid;gap:9px}.bt-opts.cot2{grid-template-columns:1fr 1fr}
.bt-opt{font:400 19px/1.3 var(--nd-phong,system-ui),system-ui,sans-serif;color:var(--ink);background:#fff;border:2px solid var(--line);border-bottom-width:4px;border-radius:16px;padding:8px 10px;min-height:54px;cursor:pointer;text-align:center}
.bt-opt .bt-m{font-size:21px}
.bt-opt.sel{border-color:var(--night);background:#e9f1f3}
.bt-opt.ok{border-color:var(--grn);background:var(--grnbg);color:var(--grn)}
.bt-opt.no{border-color:#e9b9a0;background:var(--badbg);color:#9a5a3c;text-decoration:line-through;text-decoration-thickness:2px}
.bt-opt:disabled{cursor:default}
.bt-hint{margin-top:8px;background:var(--badbg);color:#7a3410;border-radius:14px;padding:8px 12px;font-size:17px;animation:bt-in .3s both}
.bt-hint.good{background:var(--grnbg);color:#0b5a43}.bt-hint.hot{background:#fde8ec;color:#8a1f2d}
.bt-shake{animation:bt-shake .35s}
.bt-tbl0{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:6px 0 10px}
.bt-fr{width:58px;height:58px;border-radius:16px;border:2px solid var(--line);border-bottom-width:4px;background:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
.bt-fr .bt-ic{width:40px;height:40px;vertical-align:0}
.bt-fr.gone{visibility:hidden}
.bt-gio{position:relative;margin:38px auto 0;width:86%;min-height:92px;border-radius:12px 12px 40px 40px;background:repeating-linear-gradient(90deg,#c98b4a 0 10px,#b97a3c 10px 20px);display:flex;justify-content:center;align-items:center;gap:6px;padding:14px 10px 10px}
.bt-gio::before{content:"";position:absolute;left:12%;right:12%;top:-34px;height:46px;border:6px solid #a8692f;border-bottom:0;border-radius:60px 60px 0 0}
.bt-gio .bt-ic{width:44px;height:44px;animation:bt-in .4s both}
.bt-gio span.n{position:absolute;left:-6px;top:-10px;background:var(--night);color:#fff;font:italic 400 20px "NewCM Toan","STIX Two Math",serif;border-radius:10px;padding:0 9px}
.bt-grp{border:2px dashed #d8ccb1;border-radius:16px;padding:4px 8px 6px;margin-top:6px}
.bt-grp h4{margin:0 0 3px;font:800 13.5px Nunito,system-ui,sans-serif;color:var(--mu)}
.bt-grp.ok{border:2px solid var(--grn);background:var(--grnbg)}
.bt-its{display:flex;flex-wrap:wrap;gap:6px}
.bt-it{min-width:42px;height:42px;border-radius:12px;border:2px solid var(--line);background:#fff;font:400 22px "NewCM Toan","STIX Two Math",serif;color:var(--ink);cursor:pointer;display:grid;place-items:center;padding:0 6px}
.bt-it .bt-ic{width:28px;height:28px;vertical-align:0}
.bt-it.odd{border-color:#e9b9a0;background:var(--badbg);text-decoration:line-through;opacity:.75}
.bt-it:disabled{cursor:default}
.bt-sbox{position:relative;border:3px dashed var(--blu);border-radius:26px;padding:14px 12px 10px;display:flex;justify-content:center;gap:14px;margin:12px 6px 4px;background:#f6faff}
.bt-sbox>b{position:absolute;left:12px;top:-15px;background:var(--blu);color:#fff;border-radius:10px;padding:1px 10px;font:800 14px Nunito,system-ui,sans-serif}
.bt-sbox .el{display:flex;flex-direction:column;align-items:center;font:800 12.5px Nunito,system-ui,sans-serif;color:#1f5fb3}
.bt-sbox .bt-ic{width:42px;height:42px}
.bt-big{font:400 23px/1.4 var(--nd-phong,system-ui),system-ui,sans-serif;text-align:center;padding:12px 4px;min-height:66px;box-sizing:border-box;align-content:center}
.bt-big .bt-m{font-size:1.3em}
.bt-big .bt-fill{font-family:"NewCM Toan","STIX Two Math","Cambria Math",serif;font-size:1.3em}.bt-big .bt-fill .bt-m{font-size:1em}
.bt-big .bt-ic{width:34px;height:34px;vertical-align:-.3em}
.bt-nw{display:inline-block;animation:bt-pop .45s both}
.bt-cap{text-align:center;background:var(--blubg);color:#1f5fb3;border-radius:14px;padding:8px 10px;font-size:17px;min-height:46px}
.bt-dots3{display:flex;justify-content:center;gap:6px;margin-top:8px}.bt-dots3 i{width:8px;height:8px;border-radius:50%;background:#d8ccb1}.bt-dots3 i.on{background:var(--blu)}
.bt-sd{font:400 26px/1.3 "NewCM Toan","STIX Two Math",serif;text-align:center;padding:6px 0 4px;white-space:nowrap}
.bt-sd i{font-style:italic}
.bt-sd .bt-ic{width:30px;height:30px}
.bt-sd .el{display:inline-block;padding:0 3px;border-radius:8px;transition:background .2s}
.bt-sd .el.scan{background:#e3eef1}.bt-sd .el.hit{background:#fff3a6;box-shadow:0 0 0 3px #ffd23f}
.bt-pool{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin-top:10px}
.bt-pool.nhieu button{width:50px;height:50px;font-size:23px}
.bt-m sup{font-size:.7em;line-height:0}
.bt-pool button{width:56px;height:56px;border-radius:16px;border:2px solid var(--line);border-bottom-width:4px;background:#fff;font:400 26px "NewCM Toan","STIX Two Math",serif;color:var(--ink);cursor:pointer}
.bt-pool button.gone{visibility:hidden}.bt-pool button.no{border-color:#e9b9a0;background:var(--badbg);color:#9a5a3c;text-decoration:line-through}
.bt-rows{display:flex;flex-direction:column;gap:7px}
.bt-row{display:flex;align-items:center;justify-content:space-between;gap:8px;border-radius:14px;padding:4px 6px 4px 10px;background:#faf6ee}
.bt-row .lf{font-size:20px;line-height:1.5;flex:1;min-width:0}.bt-row .lf .bt-gb{display:inline-flex;vertical-align:middle;margin:2px 0}
.bt-row .lf .bt-ic{width:28px;height:28px;vertical-align:-7px}
.bt-row.ok{background:var(--grnbg)}
.bt-gb{display:flex;gap:6px}
.bt-gb button{font:800 16px Nunito,system-ui,sans-serif;border:2px solid var(--line);border-bottom-width:3px;background:#fff;border-radius:12px;padding:2px 10px;min-height:44px;min-width:52px;cursor:pointer;color:var(--ink)}
.bt-gb button .bt-m{font-size:21px}
.bt-gb button.ok{border-color:var(--grn);background:var(--grnbg);color:var(--grn)}
.bt-gb button.no{border-color:#e9b9a0;background:var(--badbg);color:#9a5a3c;text-decoration:line-through}
.bt-gb button:disabled{cursor:default}
.bt-row .rh{font-size:15px;color:#0b5a43}
.bt-bso{display:flex;justify-content:center;gap:2px;font:400 30px/1.2 "NewCM Toan","STIX Two Math",serif;margin:0 0 8px}
.bt-bso span{padding:0 3px;border-radius:6px;transition:all .3s}.bt-bso span.used{color:#c8bda6}
.bt-bang{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;text-align:center}
.bt-bang th{font:800 11px/1.15 Nunito,system-ui,sans-serif;color:var(--mu);padding:3px 1px;border-bottom:1px solid var(--line)}
.bt-bang tr:first-child th{font-size:12px;color:var(--night);border-radius:10px 10px 0 0}
.bt-bang .l0{background:#e8f1fd}.bt-bang .l1{background:#fff3c4}
.bt-bang td{padding:4px 2px;border-radius:0 0 10px 10px}
.bt-bang td button{width:100%;max-width:40px;height:46px;border-radius:10px;border:2px solid var(--line);border-bottom-width:3px;background:#fff;font:400 24px "NewCM Toan","STIX Two Math",serif;color:var(--ink);cursor:pointer;padding:0}
.bt-bang td button.x{background:transparent;border:2px dashed #d8ccb1;cursor:default}
.bt-bang td button.ok{border-color:var(--grn);background:var(--grnbg);color:var(--grn);box-shadow:0 0 0 3px #9fd9bf}
.bt-bang td button:disabled{cursor:default}
.bt-bq{margin:8px 0 0;text-align:center}.bt-bq:empty{display:none}
.bt-blk{line-height:2.15;margin:0}
.bt-gap{display:inline-flex;gap:5px;vertical-align:middle;margin:0 2px}
.bt-gap button{font:800 16px Nunito,system-ui,sans-serif;border:2px solid var(--line);border-bottom-width:3px;background:#fff;border-radius:12px;padding:2px 9px;min-height:40px;min-width:44px;cursor:pointer;color:var(--ink)}
.bt-gap button .bt-m{font-size:19px}
.bt-gap button.sel{border-color:var(--night);background:#e9f1f3}
.bt-flip{animation:bt-flipk .5s both}
.bt-ul{margin:0;padding-left:20px}.bt-ul li{margin:4px 0}
.bt-vt{width:100%;border-collapse:collapse;font-size:14px;margin-top:4px}
.bt-vt td{padding:3px 4px;border-top:1px solid var(--line)}.bt-vt td:nth-child(n+2){text-align:right;white-space:nowrap}
.bt-sheet{position:absolute;inset:0;background:#0a1f2580;display:flex;align-items:flex-end;z-index:5;animation:bt-fade .2s both}
.bt-sheet[hidden]{display:none}
.bt-sh{width:100%;max-height:82%;overflow-y:auto;background:var(--bg);border-radius:24px 24px 0 0;padding:14px 14px 20px;animation:bt-up .3s both}
.bt-sh header{display:flex;align-items:center;justify-content:space-between}.bt-sh h2{margin:0;font:900 20px Nunito,system-ui,sans-serif}
.bt-sh .bt-card{margin-top:10px}
.bt-x{border:0;background:#e4dccb;border-radius:12px;min-width:44px;min-height:44px;font:900 18px Nunito,system-ui,sans-serif;cursor:pointer;color:var(--ink)}
.bt-empty{color:var(--mu);text-align:center;padding:20px 0}
.bt-fly{position:absolute;z-index:6;border-radius:14px;background:var(--grnbg);border:2px solid var(--grn);pointer-events:none;transition:all .6s cubic-bezier(.5,0,.2,1)}
.bt-dock{display:flex;gap:8px;padding:10px 14px calc(12px + env(safe-area-inset-bottom));border-top:2px solid var(--line)}
.bt-dock button{min-height:56px;border:0;border-radius:18px;font:900 18px Nunito,system-ui,sans-serif;cursor:pointer}
.bt-back{flex:none;width:52px;border:2px solid var(--line)!important;background:#fff;font-size:22px!important;color:var(--mu)}
.bt-back:disabled{opacity:.4;cursor:default}
.bt-go,.bt-go2{flex:1;color:#fff;background:var(--red);box-shadow:0 4px 0 var(--redd)}
.bt-go.chk{background:var(--yel);color:#3f3200;box-shadow:0 4px 0 var(--yeld)}
.bt-go.mau{background:var(--blu);box-shadow:0 4px 0 #1f5fb3}
.bt-go2{background:#fff3c4;color:#3f3200;box-shadow:0 4px 0 #e5cf7a}
.bt-go2[hidden]{display:none}
.bt-go:disabled{background:#e4dccb;color:#8c826c;box-shadow:none;cursor:default}
/* Kiểu gọn (thầy chốt 08/12/2026, tối giản như Duolingo): một màn một câu, dải kết quả ở đáy */
.bt-hoi{margin:10px 2px 6px;font:800 21px/1.35 Nunito,system-ui,sans-serif;color:var(--ink)}
.bt-hoi .bt-m{font-weight:400}
.bt-pa{display:flex;flex-direction:column;gap:11px;margin-top:10px}
.bt-pa button,.bt-noi button{min-height:58px;border:2px solid var(--line);border-bottom-width:4px;border-radius:16px;background:#fff;color:var(--ink);font-size:21px;line-height:1.3;padding:8px 12px;cursor:pointer;transition:background .15s,border-color .15s}
.bt-pa button.on,.bt-noi button.on{border-color:var(--blu);background:var(--blubg)}
.bt-pa button.ok,.bt-noi button.ok{border-color:var(--grn);background:var(--grnbg)}
.bt-pa button.no,.bt-noi button.no{border-color:var(--red);background:#fdeaec}
.bt-pa button.dung{border-color:var(--grn);border-style:dashed}
.bt-pa button:disabled,.bt-noi button:disabled{cursor:default;color:var(--ink)}
.bt-noi{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:10px}.bt-noi>div{display:flex;flex-direction:column;gap:11px}
.bt-noi button.ok{opacity:.5}
.bt-meo{background:#fff;border:2px solid var(--line);border-radius:20px;padding:16px;margin-top:8px;animation:bt-in .35s both}
.bt-meo h3{margin:8px 0 12px;font:800 21px/1.4 Nunito,system-ui,sans-serif}.bt-meo h3 .bt-m{font-weight:400}
.bt-vd{background:var(--grnbg);color:#0b5a43;border-radius:14px;padding:12px 14px;font-size:19px}
.bt-xo{margin-top:6px;border-bottom:2px dashed var(--line)}
.bt-xo .bt-fill button{border:2px solid var(--line);border-bottom-width:4px;border-radius:12px;background:#fff;color:var(--ink);font:inherit;padding:0 10px;margin:2px 0;cursor:pointer}
.bt-kq{padding:12px 16px 0;font:700 16.5px/1.4 Nunito,system-ui,sans-serif;animation:bt-in .25s both}
.bt-kq[hidden]{display:none}.bt-kq b{display:block;font-size:20px;font-weight:900}.bt-kq b .bt-m{font-weight:400}.bt-kq p{margin:3px 0 0}
.bt-kq.ok{background:#d9f3e5;color:var(--grn)}.bt-kq.sai{background:#fde3e6;color:var(--redd)}
.bt-dock.ok{background:#d9f3e5;border-top-color:transparent}.bt-dock.sai{background:#fde3e6;border-top-color:transparent}
.bt-dock.ok .bt-go{background:var(--grn);box-shadow:0 4px 0 #095740}
/* Kiểu gọn cho bài chứng minh (08/12/2026): hình vẽ sẵn, đề, các dòng chứng minh, xếp dòng */
.bt-hat{position:relative;display:inline-block}
.bt-hat::before{content:"";position:absolute;left:6%;right:6%;top:-.16em;height:.3em;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 6' preserveAspectRatio='none'%3E%3Cpath d='M0 6L10 .8L20 6' fill='none' stroke='%2314323a' stroke-width='1.2' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat}
.bt-hinh{background:#fff;border-radius:16px;padding:4px;text-align:center}.bt-hinh svg{display:block;width:100%;max-height:var(--hh,150px);margin:0 auto}
.bt-de{margin:2px 2px 0;font-size:16.5px;line-height:1.4;color:var(--mu)}
.bt-cm{margin:4px 0 0;padding:6px 10px 6px 32px;background:#fff;border-radius:14px;font-size:18px;line-height:1.45}
.bt-cm li{padding:1px 0}.bt-cm li::marker{color:var(--mu);font:800 14px Nunito,system-ui,sans-serif}
.bt-cm em{font-style:normal;color:var(--mu);font-size:15.5px}.bt-cm .thieu span,.bt-cm em.thieu{background:#fff3c4;border-radius:8px;padding:0 10px;color:#8a6d00}
.bt-cm li.moi{animation:bt-in .3s both}
.bt-q .bt-hoi{margin-top:6px;font-size:19px}.bt-q .bt-pa{gap:8px;margin-top:6px}.bt-q .bt-pa button{min-height:48px;font-size:18px;padding:6px 10px}
.bt-pool.dong{flex-direction:column;align-items:stretch;gap:7px}.bt-pool.dong button{width:auto;height:auto;min-height:44px;font:400 17px/1.35 var(--nd-phong,system-ui),system-ui,sans-serif;padding:6px 10px;text-align:left}
.bt-xd{margin:4px 0 0;padding:6px 10px 6px 32px;background:#fff;border-radius:14px;min-height:44px;font-size:17px;line-height:1.35}
.bt-bc{display:flex;flex-direction:column;gap:3px;margin:6px 2px 0;font-size:16.5px;line-height:1.35;color:#14323a}.bt-bc b{display:inline-block;min-width:38px;font:800 12.5px Nunito,system-ui,sans-serif;color:var(--mu);text-transform:uppercase}
.bt-nghi{margin:6px 0 0;padding:8px 12px;border-radius:14px;background:var(--blubg);color:#1f4f8f;font-size:16px;line-height:1.4}
.bt-xd.tap:empty::before{content:"Chạm để chọn"!important}
.bt-vh{margin:10px 2px 6px;font:800 17px Nunito,system-ui,sans-serif}.bt-vp{gap:7px!important}.bt-vp button{min-height:46px!important;font-size:17px!important}
.bt-cm .o{display:inline-block;min-width:60px;background:#fff3c4;border-radius:8px;height:1.2em;vertical-align:middle}
.bt-xd li button{all:unset;cursor:pointer;display:block;padding:2px 0}.bt-xd:empty::before{content:"Chạm các dòng bên dưới theo thứ tự";color:#b9ad95;font:700 14px Nunito,system-ui,sans-serif;margin-left:-22px}
.bt button:focus-visible{outline:3px solid #2f7de1;outline-offset:2px}
.bt-ro{position:absolute;top:8px;right:12px;font:800 12px Nunito,system-ui,sans-serif;background:var(--night);color:#fff;border-radius:99px;padding:4px 10px;z-index:2}
@keyframes bt-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes bt-pop{0%{opacity:0;transform:scale(.4)}70%{transform:scale(1.15)}100%{opacity:1;transform:none}}
@keyframes bt-sin{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
@keyframes bt-sout{to{opacity:0;transform:translateX(-40px)}}
@keyframes bt-dot{0%,100%{opacity:.3}50%{opacity:1}}
@keyframes bt-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
@keyframes bt-bump{40%{transform:scale(1.18)}}
@keyframes bt-flash{0%,100%{background:#e3eef1}30%{background:#c9f0dd}}
@keyframes bt-flipk{0%{transform:rotateY(90deg)}100%{transform:none}}
@keyframes bt-fade{from{opacity:0}}@keyframes bt-up{from{transform:translateY(100%)}}
@media (prefers-reduced-motion:reduce){.bt *{animation:none!important;transition:none!important}}`;
function btCss(){if(document.getElementById('bt-css'))return;const s=document.createElement('style');s.id='bt-css';s.textContent=BT_CSS;document.head.appendChild(s)}

/* Chạy phần lý thuyết một trạm trong root (#thBody). o: {tram (dữ liệu trạm trong file ly-thuyet), bai, i, kick (dòng nhỏ trên thanh),
   ten (tên em), gv (thầy: hiện nút Căn cứ và bảng chỗ vướng), onClose, onXong (vào câu lấy sao)}.
   Trả về {huy} để dừng (đóng trạm giữa chừng). */
function bacThang(root,o){btCss();const T=o.tram,F=s=>btF(s,o.ten),SC=T.man.slice();
  /* Lượt ngắn (thầy duyệt làm thử 07/12/2026): màn có luot: 'tên lượt' mở một lượt mới, mỗi lượt 2–3 phút một ý. Khi trạm có lượt:
     thanh trên cùng hiện các lượt (thay cho nhịp), xong lượt có màn mừng (o.onLuot(k) lưu "đã xong k lượt", trả về XP vừa cộng),
     o.luot: số lượt đã xong (vào lại học tiếp từ lượt đó; bằng số lượt thì vào thẳng màn xong), Cherry nói ngay (bớt chờ). */
  const LU=SC.filter(s=>s.luot).map(s=>s.luot),NL=LU.length,NH=NL?LU:(T.nhip||[]),laXong=s=>!!s&&(s.lam||{}).loai==='xong';
  const luotOf=i=>{if(laXong(SC[i]))return NL;let k=-1;for(let j=0;j<=i&&j<SC.length;j++)if(SC[j].luot)k++;return Math.max(0,k)};
  const k0=NL?Math.max(0,Math.min(NL,Math.floor(+o.luot||0))):0;
  let start=0;if(k0>=NL&&NL)start=SC.findIndex(laXong);else if(k0){let c=-1;start=SC.findIndex(s=>s.luot&&++c===k0)}
  if(start<0)start=0;const MG={};let XPL=0;
  const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;let dead=false;
  const sleep=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
  const am=k=>{try{typeof sfx==='object'&&sfx&&sfx[k]&&sfx[k]()}catch(e){}};
  const noteBtn=`<button class="bt-tb bt-nb" aria-label="Mở sổ tay"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/><path d="M9 7h7M9 11h5"/></svg><b class="bt-nbn">0</b></button>`;
  root.innerHTML=`<div class="bt" role="region" aria-label="${BT_ESC(T.ten)}"><header class="bt-top"><div class="bt-tr"><button class="bt-tb bt-close" aria-label="Đóng, về bản đồ">✕</button>
    <h1>${BT_ESC(T.ten)}<small>${BT_ESC(o.kick||'')}</small></h1>${o.gv?'<button class="bt-tb bt-cb" aria-pressed="false" title="Lý do của từng màn, chỉ thầy thấy">Căn cứ</button>':''}${noteBtn}</div>
    <nav class="bt-ph${NL?' lu':''}">${NH.map(n=>`<div>${BT_ESC(n)}</div>`).join('')}</nav></header>
    <div class="bt-strip off"></div><main class="bt-stage"></main><div class="bt-kq" role="status" hidden></div>
    <footer class="bt-dock"><button class="bt-back" aria-label="Xem lại màn trước" disabled>‹</button><button class="bt-go2" hidden>Đoán thôi</button><button class="bt-go" disabled>…</button></footer>
    <div class="bt-sheet" hidden><div class="bt-sh" role="dialog" aria-label="Sổ tay"><header><h2>Sổ tay</h2><button class="bt-x" aria-label="Đóng">✕</button></header><div class="bt-shl"></div></div></div></div>`;
  const app=root.querySelector('.bt'),q=s=>app.querySelector(s),kqEl=q('.bt-kq'),dk=q('.bt-dock'),stage=q('.bt-stage'),go=q('.bt-go'),go2=q('.bt-go2'),back=q('.bt-back'),strip=q('.bt-strip'),ph=[...app.querySelectorAll('.bt-ph div')],nb=q('.bt-nb');
  let onGo=null,onGo2=null,cur=0,peek=null;const done=[],notes=[],log=[],VU=[];
  go.onclick=()=>{const h=onGo;if(h){am('tap');h()}};go2.onclick=()=>{const h=onGo2;if(h){am('tap');h()}};
  q('.bt-close').onclick=()=>{huy();o.onClose&&o.onClose()};
  const dock=(label,{chk=0,dis=0,mau=0}={},fn=null)=>{kqEl.hidden=true;dk.classList.remove('ok','sai');go2.hidden=true;onGo2=null;go.textContent=label;go.className='bt-go'+(chk?' chk':mau?' mau':'');go.disabled=!!dis;onGo=fn};
  const dock2=fn=>{go.textContent='Chắc chắn';go.className='bt-go chk';go.disabled=false;go2.textContent='Đoán thôi';go2.hidden=false;onGo=()=>fn('chac');onGo2=()=>fn('doan')};
  const busy=()=>dock('…',{dis:1});
  const sai=()=>{if(VU[cur])VU[cur].sai++;am('no');try{navigator.vibrate&&navigator.vibrate(80)}catch(e){}};
  const cardOpen=(bac,extra='')=>`<div class="bt-card ${BT_BAC[bac||3][1]}"><span class="bt-tag">${BT_BAC[bac||3][0]}</span>${extra}`;
  const shake=b=>{b.classList.remove('bt-shake');void b.offsetWidth;b.classList.add('bt-shake')};
  const cb=q('.bt-cb');if(cb)cb.onclick=()=>{const on=app.classList.toggle('show-cc');cb.setAttribute('aria-pressed',on)};
  // Tập hợp có thể "soi" (T.tap): mỗi phần tử một ô data-v; :tao: thành biểu tượng, v là tên quả
  const ptV=p=>{const m=/^:(\w+):$/.exec(p);return m?m[1]:String(p)};
  const setD=k=>{const s=T.tap[k];return `<div class="bt-sd"><i>${BT_ESC(s.ten)}</i> = {${s.pt.map(p=>`<span class="el" data-v="${BT_ESC(ptV(p))}">${F(String(p))}</span>`).join('; ')}}</div>`};
  async function scan(box,v){const els=[...box.querySelectorAll('.bt-sd .el')];
    for(const e of els){if(dead)return false;e.classList.add('scan');await sleep(330);e.classList.remove('scan');if(e.dataset.v===String(v)){e.classList.add('hit');return true}}
    return false}
  const clearScan=box=>box.querySelectorAll('.bt-sd .el.hit').forEach(e=>e.classList.remove('hit'));
  // Dải giữ mạch: các ô T.dai [[khóa, nhãn]], giá trị lấp dần theo màn (dai: hiện lúc vào màn, daiSau: lấp khi xong màn)
  let SV={};
  function setStrip(v,flash){if(!T.dai)return;if(v)SV={...SV,...v};
    strip.innerHTML=T.dai.map(([k,l])=>`<div class="${flash&&v&&k in v?'new':''}">${BT_ESC(l)}<b class="${SV[k]?'':'q'}">${SV[k]?F(SV[k]):'?'}</b></div>`).join('');strip.classList.remove('off')}
  const setPh=n=>ph.forEach((d,i)=>d.className=i<n?'xong':i===n?'on':'');
  // sgk: lời SGK chỉ hiện trong Sổ tay; ở màn học chỉ thầy thấy (thầy chốt 06/12/2026: em đọc lời dễ hiểu trước, lời SGK để ôn)
  const noteHTML=(k,sgk=true)=>{const n=T.the[k];return `<span class="bt-tag">${BT_ESC(n.nhan||'Thẻ')}</span><h3>${F(n.tieu)}</h3>${(n.loi||[]).map(p=>`<p>${F(p)}</p>`).join('')}${sgk&&n.sgk?`<p class="bt-sgk">SGK: ${F(n.sgk)}</p>`:''}`};
  function open(){const old=stage.querySelector('.bt-scr:not(.out):not(.view)');if(old){old.classList.add('out');setTimeout(()=>old.remove(),300)}
    const d=document.createElement('section');d.className='bt-scr';stage.appendChild(d);return d}
  // Cherry và bóng chat giống màn câu lấy sao (client/chat.js .mb-talk, .mb-face, .mb-say): ảnh nguyên người 84px, bóng viền xám có đuôi chỉ vào Cherry
  const face=e=>typeof CHERRY_IMG==='object'&&CHERRY_IMG[e]||`/cherry/${e}.webp`;
  async function play(i){if(dead)return;
    const s=SC[i];
    // xong một lượt: màn mừng trước khi sang lượt kế (lượt cuối: mừng chung với màn xong)
    if(NL&&i>start&&!MG[i]&&(s.luot||laXong(s))){MG[i]=1;const k=luotOf(i-1),xp=o.onLuot?(o.onLuot(k+1)||0):0;
      if(s.luot){await mung(k,xp);if(dead)return}else XPL=xp}
    cur=i;const kL=NL?luotOf(i):0;setPh(NL?kL:(s.nhip==null?NH.length:s.nhip));if(s.dai)setStrip(s.dai);back.disabled=i===start;
    if(NL&&kL<NL){let a=i,b=i+1;while(a>0&&!SC[a].luot)a--;while(b<SC.length&&!SC[b].luot&&!laXong(SC[b]))b++;
      ph[kL].style.setProperty('--p',Math.max(6,Math.round(100*(i-a)/(b-a)))+'%');q('.bt-top h1 small').textContent=`${o.kick?o.kick+' · ':''}Lượt ${kL+1}/${NL}`}
    VU[i]={ten:s.ten,sai:0,t0:Date.now()};
    const d=open();busy();
    d.innerHTML=`${s.can&&T.can&&T.can[s.can]?`<div class="bt-cc">${F(T.can[s.can])}</div>`:''}${(s.noi||[]).length?'<div class="bt-say"><img class="bt-av" alt="Cherry" width="84" height="84"><div class="bt-bs"></div></div>':''}<div class="bt-body"></div>`;
    const av=d.querySelector('.bt-av'),bs=d.querySelector('.bt-bs'),body=d.querySelector('.bt-body');
    for(const [e,h] of s.noi||[]){if(dead)return;av.src=face(e);
      const b=document.createElement('div');b.className='bt-bub dots';b.innerHTML='<i></i><i></i><i></i>';bs.appendChild(b);
      await sleep(NL?250:Math.min(1000,300+btTxt(h).length*8));b.className='bt-bub';b.innerHTML=F(h);await sleep(NL?80:200)}
    if(dead)return;
    const B=s.lam||{loai:'the'};
    if(B.loai==='xong'){xong(body,B);return}
    const kq=await K[B.loai](body,B,s);if(dead)return;
    // Kiểu gọn: câu sai quay lại cuối lượt (tối đa hai lần), như Duolingo
    if(kq&&kq.lai&&(s.lai||0)<2){let e=i+1;while(e<SC.length&&!SC[e].luot&&!laXong(SC[e]))e++;SC.splice(e,0,{...s,luot:undefined,lai:(s.lai||0)+1})}
    VU[i].giay=Math.round((Date.now()-VU[i].t0)/1000);
    done[i]=d.innerHTML;busy();
    if(s.soTay)await toNote(s.soTay,body.querySelector('.bt-card'));
    if(s.daiSau)setStrip(s.daiSau,true);
    if(B.de&&typeof B.de==='object'&&VU[i].sai>0)SC.splice(i+1,0,{...B.de,nhip:s.nhip}); // xuống bậc: thêm câu dễ hơn cùng ý ngay sau
    play(i+1)}
  back.onclick=()=>{const j=(peek==null?cur:peek)-1;if(j<0||done[j]==null)return;
    stage.querySelectorAll('.bt-scr.view').forEach(x=>x.remove());
    const v=document.createElement('section');v.className='bt-scr view';v.style.cssText='background:var(--bg);z-index:3';
    v.innerHTML='<span class="bt-ro">Xem lại</span>'+done[j];v.querySelectorAll('button').forEach(b=>b.disabled=true);stage.appendChild(v);
    const first=peek==null;peek=j;back.disabled=j===0||done[j-1]==null;
    if(!first)return;
    const keep={t:go.textContent,c:go.className,d:go.disabled,h:onGo,g2:go2.hidden,h2:onGo2};
    dock('Quay về màn đang học',{},()=>{stage.querySelectorAll('.bt-scr.view').forEach(x=>x.remove());peek=null;back.disabled=cur===0;
      go.textContent=keep.t;go.className=keep.c;go.disabled=keep.d;onGo=keep.h;go2.hidden=keep.g2;onGo2=keep.h2})};
  async function toNote(k,el){if(!notes.includes(k))notes.push(k);const a0=app.getBoundingClientRect();
    if(el&&!RM){const a=el.getBoundingClientRect(),b=nb.getBoundingClientRect(),fl=document.createElement('div');fl.className='bt-fly';
      Object.assign(fl.style,{left:a.left-a0.left+'px',top:a.top-a0.top+'px',width:a.width+'px',height:a.height+'px'});app.appendChild(fl);
      await sleep(30);Object.assign(fl.style,{left:b.left-a0.left+'px',top:b.top-a0.top+'px',width:b.width+'px',height:b.height+'px',opacity:.3});await sleep(600);fl.remove()}
    q('.bt-nbn').textContent=notes.length;nb.classList.remove('bt-bump');void nb.offsetWidth;nb.classList.add('bt-bump')}
  const sheet=q('.bt-sheet');
  nb.onclick=()=>{q('.bt-shl').innerHTML=notes.length?notes.map(k=>`<div class="bt-card bt-know">${noteHTML(k)}</div>`).join(''):'<p class="bt-empty">Chưa có thẻ nào.</p>';sheet.hidden=false};
  q('.bt-x').onclick=()=>sheet.hidden=true;sheet.onclick=e=>{if(e.target===sheet)sheet.hidden=true};
  const confMsg=(ok1,conf)=>conf==='chac'&&!ok1?'<div class="bt-hint hot">Cậu chắc mà sai: câu này cần ôn lại sớm.</div>':conf==='doan'&&ok1?'<div class="bt-hint good">Cậu đoán mà đúng: ôn thêm cho chắc nhé.</div>':'';
  const good=(fb,h)=>{fb.innerHTML=`<div class="bt-hint good">${h}</div>`;am('ok')};
  // Kiểu gọn: dải kết quả ở đáy (gọi sau dock); đảo thứ tự phương án; lời khen ngắn
  const ketQua=(ok,h)=>{kqEl.innerHTML=h;kqEl.className='bt-kq '+(ok?'ok':'sai');kqEl.hidden=false;dk.classList.add(ok?'ok':'sai');if(ok)am('ok')};
  const mix=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  const KHEN=['Chuẩn!','Giỏi lắm!','Đúng rồi!','Tuyệt!'],khen=()=>KHEN[Math.floor(Math.random()*KHEN.length)];
  // Bài chứng minh (kiểu gọn): hình vẽ sẵn lúc build (T.hinh), đề, các dòng chứng minh [khẳng định, lý do, dấu] (dấu 'thieu': dòng che, 'hoi': lý do che)
  const cmHTML=(cm,moi)=>`<ol class="bt-cm">${cm.map(([k,l,d],j)=>`<li${moi===j?' class="moi"':''}>${d==='thieu'?'<span>…?</span>':F(k)} ${d==='hoi'?'<em class="thieu">(…?)</em>':l?`<em>(${F(l)})</em>`:''}</li>`).join('')}</ol>`;
  const bcHTML=b=>b?`<div class="bt-bc">${b.biet&&b.biet.length?`<span><b>Biết</b> ${b.biet.map(F).join('; ')}</span>`:''}${b.can?`<span><b>Cần</b> ${F(b.can)}</span>`:''}</div>`:'';
  const ctxHTML=s=>`${s.hinh&&T.hinh&&T.hinh[s.hinh]?`<div class="bt-hinh">${T.hinh[s.hinh]}</div>`:''}${s.de?`<p class="bt-de">${F(s.de)}</p>`:bcHTML(s.bc)}${s.cm?cmHTML(s.cm):''}`;

  /* Các loại màn (lam.loai). Mỗi loại trả về Promise, xong khi em bấm Tiếp tục. */
  const K={
  /* Kiểu gọn (thầy chốt 08/12/2026). meo: thẻ Mẹo đầu lượt {meo, vd}. cau: một câu {hoi, pa (pa[0] là đáp án đúng, máy tự đảo), vi (lý do, hiện khi sai)}.
     xep: chạm thẻ thành tập hợp {hoi, ten, xep (đáp án), kho (các thẻ), thuTu (phải đúng thứ tự), vi}. cap: nối cặp {hoi, cap [[trái, phải]…], vi}.
     cau, xep trả {lai:1} khi sai để câu quay lại cuối lượt. */
  meo(body,s){return new Promise(res=>{body.innerHTML=`<div class="bt-meo"><span class="bt-tag">Mẹo</span><h3>${F(s.meo)}</h3>${s.vd?`<div class="bt-vd">${F(s.vd)}</div>`:''}</div>`;
    setTimeout(()=>dock(s.nut||'Bắt đầu',{},res),250)})},
  cau(body,s){return new Promise(res=>{const pa=mix(s.pa.map((h,j)=>({h,j})));let chon=null;
    const cx=ctxHTML(s);body.innerHTML=`<div class="${cx?'bt-q':''}">${cx}<h2 class="bt-hoi">${F(s.hoi)}</h2><div class="bt-pa">${pa.map(p=>`<button data-j="${p.j}">${F(p.h)}</button>`).join('')}</div></div>`;
    const bs=[...body.querySelectorAll('.bt-pa button')];dock('Kiểm tra',{dis:1});
    body.querySelector('.bt-pa').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;bs.forEach(x=>x.classList.toggle('on',x===b));chon=+b.dataset.j;am('tap');go.disabled=false};
    onGo=()=>{if(chon==null)return;bs.forEach(x=>{x.disabled=true;x.classList.remove('on')});const b=bs.find(x=>+x.dataset.j===chon);
      if(chon===0){b.classList.add('ok');dock('Tiếp tục',{},()=>res({}));ketQua(1,`<b>${khen()}</b>`)}
      else{sai();b.classList.add('no');bs.find(x=>x.dataset.j==='0').classList.add('dung');dock('Tiếp tục',{},()=>res({lai:1}));
        ketQua(0,`<b>Đáp án: ${F(s.pa[0])}</b>${s.vi?`<p>${F(s.vi)}</p>`:''}`)}}})},
  xep(body,s){if(s.dong)return K.xepDong(body,s);return new Promise(res=>{const kho=mix(s.kho.map((x,j)=>({x,j}))),got=[];
    body.innerHTML=`<h2 class="bt-hoi">${F(s.hoi)}</h2><div class="bt-big bt-xo">${s.ten?`<span class="bt-m"><i>${BT_ESC(s.ten)}</i> = </span>`:''}<span class="bt-m">{</span><span class="bt-fill"></span><span class="bt-m">}</span></div>
      <div class="bt-pool${kho.length>5?' nhieu':''}">${kho.map(p=>`<button data-j="${p.j}">${F(p.x)}</button>`).join('')}</div>`;
    const fill=body.querySelector('.bt-fill'),pool=body.querySelector('.bt-pool');let khoa=false;
    const ve=()=>{fill.innerHTML=got.map(j=>`<button data-j="${j}">${F(s.kho[j])}</button>`).join('<span class="bt-m">; </span>');go.disabled=!got.length;
      pool.querySelectorAll('button').forEach(b=>b.classList.toggle('gone',got.includes(+b.dataset.j)))};
    dock('Kiểm tra',{dis:1});
    pool.onclick=e=>{const b=e.target.closest('button');if(!b||khoa||got.includes(+b.dataset.j))return;got.push(+b.dataset.j);am('tap');ve()};
    fill.onclick=e=>{const b=e.target.closest('button');if(!b||khoa)return;got.splice(got.indexOf(+b.dataset.j),1);am('tap');ve()};
    onGo=()=>{if(!got.length)return;khoa=true;const a=got.map(j=>String(s.kho[j])),d=s.xep.map(String),k=x=>x.slice().sort().join('|');
      const ok=s.thuTu?a.join('|')===d.join('|'):k(a)===k(d);fill.querySelectorAll('button').forEach(b=>b.disabled=true);
      if(ok){dock('Tiếp tục',{},()=>res({}));ketQua(1,`<b>${khen()}</b>`)}
      else{sai();dock('Tiếp tục',{},()=>res({lai:1}));ketQua(0,`<b>Đáp án: ${F('$'+(s.ten?s.ten+' = ':'')+'{'+d.join('; ')+'}$')}</b>${s.vi?`<p>${F(s.vi)}</p>`:''}`)}}})},
  // Xếp các dòng chứng minh theo thứ tự (bài kiểu Parsons): kho có thể có dòng nhiễu; chạm dòng đã xếp để bỏ ra
  xepDong(body,s){return new Promise(res=>{const kho=mix(s.kho.map((x,j)=>({x,j}))),got=[];let khoa=false;
    body.innerHTML=`<div class="bt-q">${ctxHTML(s)}<h2 class="bt-hoi">${F(s.hoi)}</h2><ol class="bt-xd${s.tapHop?' tap':''}"></ol><div class="bt-pool dong">${kho.map(p=>`<button data-j="${p.j}">${F(p.x)}</button>`).join('')}</div></div>`;
    const xd=body.querySelector('.bt-xd'),pool=body.querySelector('.bt-pool');
    const ve=()=>{xd.innerHTML=got.map(j=>`<li><button data-j="${j}">${F(s.kho[j])}</button></li>`).join('');go.disabled=!got.length;
      pool.querySelectorAll('button').forEach(b=>{b.hidden=got.includes(+b.dataset.j)})};
    dock('Kiểm tra',{dis:1});
    pool.onclick=e=>{const b=e.target.closest('button');if(!b||khoa)return;got.push(+b.dataset.j);am('tap');ve()};
    xd.onclick=e=>{const b=e.target.closest('button');if(!b||khoa)return;got.splice(got.indexOf(+b.dataset.j),1);am('tap');ve()};
    onGo=()=>{if(!got.length)return;khoa=true;const a=got.map(j=>String(s.kho[j])),d=s.xep.map(String),so=x=>s.tapHop?x.slice().sort().join('|'):x.join('|'),ok=so(a)===so(d);
      if(ok){dock('Tiếp tục',{},()=>res({}));ketQua(1,`<b>${khen()}</b>`)}
      else{sai();dock('Tiếp tục',{},()=>res({lai:1}));const p=body.querySelector('.bt-pool');if(p)p.remove();
        xd.innerHTML=d.map(x=>`<li>${F(x)}</li>`).join('');ketQua(0,`<b>${s.tapHop?'Chưa đúng. Các cặp đúng ở trên.':'Chưa đúng. Thứ tự đúng ở trên.'}</b>${s.vi?`<p>${F(s.vi)}</p>`:''}`)}}})},
  // Tự viết bài chứng minh: từng dòng chọn khẳng định rồi chọn lý do (dong [{k, kn, l, ln}]); chạm nhầm 2 lần trở lên thì quay lại cuối lượt
  viet(body,s){return new Promise(res=>{const D=s.dong;let k=0,b='k',nham=0;
    body.innerHTML=`<div class="bt-q">${ctxHTML(s)}<ol class="bt-cm"></ol><p class="bt-vh"></p><div class="bt-pa bt-vp"></div></div>`;
    const ol=body.querySelector('.bt-cm'),vh=body.querySelector('.bt-vh'),vp=body.querySelector('.bt-vp');dock('Viết từng dòng',{dis:1});
    const ve=()=>{ol.innerHTML=D.slice(0,k).map(d=>`<li>${F(d.k)}${d.l?` <em>(${F(d.l)})</em>`:''}</li>`).join('')+(k<D.length?`<li class="moi">${b==='l'?`${F(D[k].k)} <em class="thieu">(…?)</em>`:'<span class="o"></span>'}</li>`:'');
      if(k>=D.length){vh.remove();vp.remove();dock('Tiếp tục',{},()=>res(nham>=2?{lai:1}:{}));ketQua(!nham,nham?`<b>Xong bài! ${nham} lần chạm nhầm.</b>`:`<b>${khen()} Tự viết trọn bài.</b>`);return}
      const d=D[k],pa=mix((b==='k'?[d.k,...d.kn]:[d.l,...d.ln]).map((h,j)=>({h,j})));
      vh.textContent=b==='k'?`Dòng ${k+1}: viết gì?`:'Vì sao?';vp.innerHTML=pa.map(p=>`<button data-j="${p.j}">${F(p.h)}</button>`).join('')};
    vp.onclick=e=>{const x=e.target.closest('button');if(!x||x.disabled)return;
      if(x.dataset.j==='0'){am('tap');if(b==='k'&&D[k].l)b='l';else{k++;b='k'}ve()}else{sai();nham++;x.classList.add('no');x.disabled=true}};
    ve()})},
  // Mẫu chứng minh: hình, đề, từng dòng hiện dần (khẳng định và lý do)
  cmxem(body,s){return new Promise(res=>{let n=0;const vd=()=>{body.innerHTML=`<div class="bt-q"><span class="bt-tag">Cherry giải mẫu</span>${ctxHTML({hinh:s.hinh,de:s.de,bc:s.bc})}${s.nghi&&n>0?`<p class="bt-nghi">${F(s.nghi)}</p>`:''}${cmHTML(s.cm.slice(0,n),n-1)}</div>`};
    const tiep=()=>{n++;vd();if(n<s.cm.length)dock(`Dòng tiếp (${n}/${s.cm.length})`,{mau:1},tiep);else dock('Tiếp tục',{},res)};
    vd();dock('Xem dòng đầu',{mau:1},tiep)})},
  cap(body,s){return new Promise(res=>{const L=mix(s.cap.map((p,j)=>({h:p[0],j}))),R=mix(s.cap.map((p,j)=>({h:p[1],j})));let a=null,con=s.cap.length,saiN=0;
    body.innerHTML=`<h2 class="bt-hoi">${F(s.hoi)}</h2><div class="bt-noi"><div>${L.map(p=>`<button data-s="l" data-j="${p.j}">${F(p.h)}</button>`).join('')}</div><div>${R.map(p=>`<button data-s="r" data-j="${p.j}">${F(p.h)}</button>`).join('')}</div></div>`;
    dock('Nối từng cặp',{dis:1});
    body.querySelector('.bt-noi').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
      if(!a||a.dataset.s===b.dataset.s){if(a)a.classList.remove('on');a=b;b.classList.add('on');am('tap');return}
      const x=a;a=null;x.classList.remove('on');
      if(x.dataset.j===b.dataset.j){[x,b].forEach(y=>{y.classList.add('ok');y.disabled=true});am('tap');
        if(!--con){dock('Tiếp tục',{},()=>res({}));ketQua(1,`<b>${khen()}</b>${saiN&&s.vi?`<p>${F(s.vi)}</p>`:''}`)}}
      else{sai();saiN++;[x,b].forEach(y=>{y.classList.add('no');shake(y);setTimeout(()=>y.classList.remove('no','bt-shake'),700)})}}})},
  // Thẻ kiến thức (bóng đèn): lam.the = khóa trong T.the; moi: nhãn "Thẻ mới"; hop: khóa tập hợp, vẽ hộp có nhãn "phần tử"
  the(body,s){return new Promise(res=>{let h=noteHTML(s.the,!!o.gv);if(s.moi)h=h.replace(/^<span class="bt-tag">[^<]*<\/span>/,'<span class="bt-tag">Thẻ mới</span>');
    if(s.hop){const st=T.tap[s.hop];h+=`<div class="bt-sbox"><b>Tập hợp ${BT_ESC(st.ten)}</b>${st.pt.map(p=>`<span class="el">${F(String(p))}phần tử</span>`).join('')}</div>`}
    body.innerHTML=`<div class="bt-card bt-know">${h}</div>`;setTimeout(()=>dock('Tiếp',{},res),250)})},
  // Nhặt đồ vật đúng vào giỏ: qua (mọi thứ trên bàn), dung (thứ phải nhặt), nhac {thứ sai: lời nhắc}, xong (lời khen)
  gio(body,s){return new Promise(res=>{
    body.innerHTML=`${cardOpen(s.bac||3)}<div class="bt-tbl0">${s.qua.map(k=>`<button class="bt-fr" data-k="${k}" aria-label="${BT_ESC(typeof TH_NAME==='object'&&TH_NAME[k]||k)}">${btIc(k)}</button>`).join('')}</div>
     <div class="bt-gio"><span class="n">${BT_ESC(s.ten)}</span></div><div class="bt-fb"></div></div>`;
    const gio=body.querySelector('.bt-gio'),fb=body.querySelector('.bt-fb');let n=0;dock(s.nut||'Chạm để nhặt',{dis:1});
    body.onclick=e=>{const b=e.target.closest('.bt-fr');if(!b||b.classList.contains('gone'))return;const k=b.dataset.k;
      if(s.dung.includes(k)){b.classList.add('gone');gio.insertAdjacentHTML('beforeend',btIc(k));n++;fb.innerHTML='';am('tap');
        if(n===s.dung.length){good(fb,F(s.xong||'Chuẩn!'));dock('Tiếp tục',{},res)}}
      else{sai();shake(b);fb.innerHTML=`<div class="bt-hint">${F((s.nhac&&s.nhac[k])||'Chưa đúng.')}</div>`}}})},
  // Tìm thứ lạc nhóm: nhom [{tieu, pt (các thứ), la (vị trí thứ lạc, đếm từ 0), vi (nhắc khi chạm nhầm)}]
  lac(body,s){return new Promise(res=>{
    body.innerHTML=`${cardOpen(s.bac||3)}${s.nhom.map((g,gi)=>`<div class="bt-grp" data-g="${gi}"><h4>${F(g.tieu)}</h4><div class="bt-its">${g.pt.map((x,i)=>`<button class="bt-it" data-i="${i}">${F(String(x))}</button>`).join('')}</div></div>`).join('')}<div class="bt-fb"></div></div>`;
    const fb=body.querySelector('.bt-fb');let got=0;dock(s.nut||`Tìm thứ lạc ở cả ${s.nhom.length} nhóm`,{dis:1});
    body.onclick=e=>{const b=e.target.closest('.bt-it');if(!b||b.disabled)return;const gr=b.closest('.bt-grp'),g=s.nhom[+gr.dataset.g];
      if(+b.dataset.i===g.la){b.classList.add('odd');gr.classList.add('ok');gr.querySelectorAll('.bt-it').forEach(x=>x.disabled=true);got++;fb.innerHTML='';am('tap');
        if(got===s.nhom.length){good(fb,F(s.xong||'Giỏi!'));dock('Tiếp tục',{},res)}}
      else{sai();shake(b);fb.innerHTML=`<div class="bt-hint">${F(g.vi)}</div>`}}})},
  // ① Cherry làm mẫu từng bước: buoc [{hien (dòng lớn sau bước này; [[…]] là phần vừa thêm), loi (lời giải thích)} hoặc {soi (giá trị cần tìm trong tập lam.tap), loi}]
  mau(body,s){return new Promise(res=>{
    body.innerHTML=`${cardOpen(1)}${s.tap?setD(s.tap):''}<div class="bt-big"></div><div class="bt-noi"></div><div class="bt-dots3">${s.buoc.map(()=>'<i></i>').join('')}</div></div>`;
    const big=body.querySelector('.bt-big'),cap=body.querySelector('.bt-noi'),dots=[...body.querySelectorAll('.bt-dots3 i')];let k=0;
    const show=async()=>{const st=s.buoc[k];dots.forEach((d,i)=>d.classList.toggle('on',i<=k));cap.innerHTML=F(st.loi);busy();
      if(st.soi!=null){clearScan(body);await scan(body,st.soi)}else big.innerHTML=F(st.hien||'');
      if(dead)return;k++;if(k<s.buoc.length)dock(`Bước tiếp (${k}/${s.buoc.length})`,{mau:1},show);else dock('Tiếp tục',{},res)};
    show()})},
  // ② Ghép: Cherry viết sẵn "ten = { }", em chạm lần lượt các phần tử can trong kho; nhac {thứ sai: lời nhắc}
  ghep(body,s){return new Promise(res=>{
    body.innerHTML=`${cardOpen(s.bac||2)}<div class="bt-big"><span class="bt-m"><i>${BT_ESC(s.ten)}</i> = {</span><span class="bt-fill"></span><span class="bt-m">}</span></div>
     <div class="bt-pool${s.kho.length>5?' nhieu':''}">${s.kho.map(x=>`<button data-x="${BT_ESC(x)}">${F(x)}</button>`).join('')}</div><div class="bt-fb"></div></div>`;
    const fill=body.querySelector('.bt-fill'),fb=body.querySelector('.bt-fb'),got=[];dock(s.nut||'Chạm từng phần tử',{dis:1});
    body.onclick=e=>{const b=e.target.closest('.bt-pool button');if(!b||b.disabled||b.classList.contains('gone'))return;const x=b.dataset.x;
      if(s.can.includes(x)&&!got.includes(x)){b.classList.add('gone');got.push(x);am('tap');
        fill.innerHTML=got.map((g,i)=>`<span class="${i===got.length-1?'bt-nw':''}">${F(g)}</span>`).join('<span class="bt-m">; </span>');fb.innerHTML='';
        if(got.length===s.can.length){body.querySelector('.bt-pool').remove();good(fb,F(s.xong||'Chuẩn!'));dock('Tiếp tục',{},res)}}
      else{sai();b.classList.add('no','bt-shake');b.disabled=true;fb.innerHTML=`<div class="bt-hint">${F((s.nhac&&s.nhac[x])||'Chưa đúng.')}</div>`}}})},
  /* Chọn trên từng dòng, chấm ngay: dong [{trai, phai (nếu có: nút chọn đứng giữa trai và phai), chon [..], dung (vị trí đúng), soi (giá trị soi trong lam.tap khi sai), vi}].
     mau {v, hien, loi}: Cherry soi mẫu một dòng trước (bậc ①), xong thì nhãn đổi sang ② làm cùng. */
  dong(body,s){return new Promise(res=>{
    const btns=r=>r.chon.map((x,j)=>`<button data-o="${j}">${F(x)}</button>`).join('');
    const rowH=(r,i)=>`<div class="bt-row" data-r="${i}"><span class="lf">${F(r.trai)}${r.phai?`&nbsp;<span class="bt-gb">${btns(r)}</span>&nbsp;${F(r.phai)}`:''}</span>${r.phai?'':`<span class="bt-gb">${btns(r)}</span>`}</div>`;
    body.innerHTML=`${cardOpen(s.mau?1:s.bac||2)}${s.tap?setD(s.tap):''}<div class="bt-rows"></div><div class="bt-fb"></div></div>`;
    const rows=body.querySelector('.bt-rows'),fb=body.querySelector('.bt-fb');let left=s.dong.length,lock=false;
    const start=()=>{rows.insertAdjacentHTML('beforeend',s.dong.map(rowH).join(''));
      if(s.mau){body.querySelector('.bt-tag').textContent=BT_BAC[2][0];body.querySelector('.bt-card').className='bt-card '+BT_BAC[2][1]}
      dock(s.nut||`Chọn ở cả ${s.dong.length} dòng`,{dis:1})};
    if(s.mau){const m=s.mau;dock(m.nut||(s.tap?`Xem Cherry soi ${btTxt(m.v)}`:'Xem Cherry làm mẫu'),{mau:1},async()=>{busy();if(s.tap)await scan(body,m.v);if(dead)return;
        rows.innerHTML=`<div class="bt-row ok"><span class="lf">${F(m.hien)}</span><span class="rh">${F(m.loi)}</span></div>`;await sleep(500);clearScan(body);start()})}
    else start();
    rows.onclick=async e=>{const b=e.target.closest('.bt-gb button');if(!b||b.disabled||lock)return;const row=b.closest('.bt-row'),r=s.dong[+row.dataset.r];
      if(+b.dataset.o===r.dung){row.querySelectorAll('.bt-gb button').forEach(x=>{x.disabled=true;if(x!==b)x.style.display='none'});b.classList.add('ok');row.classList.add('ok');fb.innerHTML='';clearScan(body);am('tap');
        if(--left===0){good(fb,F(s.xong||'Chuẩn cả rồi!'));dock('Tiếp tục',{},res)}}
      else{sai();b.classList.add('no');b.disabled=true;
        if(r.soi!=null&&s.tap){lock=true;fb.innerHTML='<div class="bt-hint">Để tớ soi giúp…</div>';clearScan(body);await scan(body,r.soi);lock=false}
        if(!dead)fb.innerHTML=`<div class="bt-hint">${F(r.vi)}</div>`}}})},
  /* Trắc nghiệm: hoi, pa [{h, dung, vi}], cot2 (hai cột), chac (hỏi Chắc chắn / Đoán thôi), giai (lời giải khi sai 2 lần), nhan (tên ý, ghi nhật ký),
     de (màn dễ hơn, chèn ngay sau nếu em có lần sai). Sai lần 1: nhắc, làm lại; sai lần 2 (hoặc câu 2 phương án): hiện đáp án. */
  chon(body,s){return new Promise(res=>{
    body.innerHTML=`${cardOpen(s.bac||3)}<p class="bt-q">${F(s.hoi)}</p>
      <div class="bt-opts${s.cot2?' cot2':''}">${s.pa.map((x,i)=>`<button class="bt-opt" data-i="${i}">${F(x.h)}</button>`).join('')}</div><div class="bt-fb"></div></div>`;
    const bs=[...body.querySelectorAll('.bt-opt')],fb=body.querySelector('.bt-fb');let sel=-1,tries=0,conf=null;
    const idle=()=>dock('Chọn một đáp án',{dis:1});idle();
    body.onclick=e=>{const b=e.target.closest('.bt-opt');if(!b||b.disabled)return;bs.forEach(x=>x.classList.toggle('sel',x===b));sel=+b.dataset.i;
      s.chac&&tries===0?dock2(c=>{conf=c;check()}):dock('Kiểm tra',{chk:1},check)};
    function check(){const x=s.pa[sel],b=bs[sel];b.classList.remove('sel');
      if(x.dung){b.classList.add('ok');end(`<div class="bt-hint good">${F(x.vi)}</div>`+(tries===0?confMsg(true,conf):''),tries===0);am('ok');return}
      sai();b.classList.add('no','bt-shake');b.disabled=true;tries++;
      if(tries<2&&s.pa.length>2){fb.innerHTML=`<div class="bt-hint">${F(x.vi)} Thử lại nhé!</div>${confMsg(false,conf)}`;sel=-1;idle();return}
      bs[s.pa.findIndex(y=>y.dung)].classList.add('ok');
      end(`<div class="bt-hint">Chưa đúng rồi. ${F(s.giai||'')}${s.de?' Tớ cho cậu một câu dễ hơn ngay sau đây.':''}</div>${confMsg(false,conf)}`,false)}
    function end(h,ok1){bs.forEach(x=>{x.disabled=true;if(!x.classList.contains('ok')&&!x.classList.contains('no'))x.style.display='none'});
      if(s.nhan)log.push({nhan:s.nhan,ok1,conf});fb.innerHTML=h;dock('Tiếp tục',{},res)}})},
  // Thẻ úp (tự nhớ lại): doan = các mảnh chữ và chỗ trống {chon [..], dung}; lật thẻ thì hiện thẻ mat (khóa trong T.the)
  up(body,s){return new Promise(res=>{
    let gi=0;const html=s.doan.map(p=>typeof p==='string'?F(p):`<span class="bt-gap" data-g="${gi++}" data-k="${p.dung}">${p.chon.map((x,i)=>`<button data-o="${i}">${F(x)}</button>`).join('')}</span>`).join('');
    body.innerHTML=`<div class="bt-card bt-b3"><span class="bt-tag">Thẻ úp · ${BT_ESC(s.tieu||'')}</span><p class="bt-blk">${html}</p></div>`;
    const gaps=[...body.querySelectorAll('.bt-gap')],pick={};dock('Chọn đủ chỗ trống',{dis:1});
    body.onclick=e=>{const b=e.target.closest('.bt-gap button');if(!b||b.disabled)return;const g=b.parentNode;
      g.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));pick[g.dataset.g]=+b.dataset.o;
      if(Object.keys(pick).length===gaps.length)dock('Lật thẻ',{chk:1},flip)};
    function flip(){let n=0;const nham=[];gaps.forEach(g=>{const k=+g.dataset.k,p=pick[g.dataset.g],bt=g.querySelectorAll('button');if(p===k)n++;else nham.push(`${bt[p].innerHTML} → <b>${bt[k].innerHTML}</b>`)});
      const all=n===gaps.length,card=body.querySelector('.bt-card');if(!all){VU[cur].sai+=gaps.length-n;am('no')}else am('ok');
      card.className='bt-card bt-know bt-flip';card.innerHTML=`<div class="bt-hint ${all?'good':''}" style="margin:0 0 8px">${all?'Nhớ đủ cả!':`Cậu nhớ đúng ${n}/${gaps.length} chỗ. Nhầm: ${nham.join('; ')}.`}</div>${s.mat?noteHTML(s.mat,!!o.gv):''}`;
      log.push({nhan:'Thẻ úp '+(s.tieu||''),ok1:all});dock('Tiếp tục',{},res)}})},
  /* Bảng hàng – lớp (07/12/2026): so (chuỗi chữ số). xep: em chạm các ô từ phải sang trái để xếp chữ số (không có xep: bảng điền sẵn).
     tim [{o (vị trí hàng, 0 là hàng đơn vị), hoi (câu hỏi riêng, không bắt buộc), vi (lời nhắc khi chạm nhầm; không có thì nói tên hàng vừa chạm)}]:
     em chạm chữ số ở hàng được hỏi. nhac: lời nhắc khi xếp nhầm ô; xepXong: lời khi xếp xong (trước phần tim); xong: lời khen cuối màn.
     Hàng ở lớp nghìn, triệu gọi theo cột: cột "chục" của lớp nghìn là hàng chục nghìn. */
  bang(body,s){return new Promise(res=>{
    const d=String(s.so),n=d.length,nc=Math.ceil(n/3)*3,LOP=['đơn vị','nghìn','triệu','tỉ'],HG=['đơn vị','chục','trăm'];
    const ten=i=>i%3===0?LOP[i/3|0]:HG[i%3]+(i<3?'':' '+LOP[i/3|0]),cols=[...Array(nc)].map((_,c)=>nc-1-c);
    const lopTh=[...Array(nc/3)].map((_,l)=>`<th colspan="3" class="l${(nc/3-1-l)%2}">Lớp ${LOP[nc/3-1-l]}</th>`).join('');
    body.innerHTML=`${cardOpen(s.bac||2)}${s.xep?`<div class="bt-bso">${[...d].map((c,j)=>`<span data-j="${j}">${c}</span>`).join('')}</div>`:''}
      <table class="bt-bang"><tr>${lopTh}</tr><tr>${cols.map(i=>`<th class="l${(i/3|0)%2}">${HG[i%3]}</th>`).join('')}</tr>
      <tr>${cols.map(i=>`<td class="l${(i/3|0)%2}"><button data-i="${i}"${i>=n?' disabled class="x"':''} aria-label="Hàng ${ten(i)}">${i<n&&!s.xep?d[n-1-i]:''}</button></td>`).join('')}</tr></table>
      <p class="bt-q bt-bq"></p><div class="bt-fb"></div></div>`;
    const tb=body.querySelector('.bt-bang'),fb=body.querySelector('.bt-fb'),bq=body.querySelector('.bt-bq');
    let k=s.xep?0:n,t=0;const tim=s.tim||[];
    const ask=()=>{if(t<tim.length){bq.innerHTML=F(tim[t].hoi||`Chạm vào chữ số ở **hàng ${ten(tim[t].o)}**.`);dock(`Chạm vào bảng (${t+1}/${tim.length})`,{dis:1})}
      else{bq.innerHTML='';good(fb,F(s.xong||'Chuẩn!'));dock('Tiếp tục',{},res)}};
    if(s.xep)dock(s.nut||'Chạm ô để xếp chữ số',{dis:1});else ask();
    tb.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.dataset.i;
      if(k<n){
        if(i===k){b.textContent=d[n-1-k];b.classList.add('bt-nw','f');const sp=body.querySelector(`.bt-bso span[data-j="${n-1-k}"]`);if(sp)sp.classList.add('used');k++;fb.innerHTML='';am('tap');
          if(k===n){tb.classList.add('xong');if(tim.length)fb.innerHTML=`<div class="bt-hint good">${F(s.xepXong||'Xếp xong! Mỗi lớp có ba hàng.')}</div>`;ask()}}
        else{sai();shake(b);fb.innerHTML=`<div class="bt-hint">${F(i<k?'Ô này đã có chữ số rồi.':(s.nhac||'Xếp từ ô **bên phải** trước: chữ số cuối cùng của số đứng ở hàng đơn vị.'))}</div>`}
        return}
      if(t>=tim.length)return;const m=tim[t];
      if(i===m.o){b.classList.add('ok');fb.innerHTML='';am('tap');t++;ask()}
      else{sai();shake(b);fb.innerHTML=`<div class="bt-hint">${F(m.vi||`Chữ số này ở hàng ${ten(i)}. Tìm hàng ${ten(m.o)} nhé!`)}</div>`}}})}
  };
  // Màn cuối: nhắc các thẻ vừa học, câu cần ôn; thầy thấy thêm bảng "chỗ vướng". Nút chính vào câu lấy sao của trạm.
  const luHTML=(k,moi,gon)=>`<div class="bt-lu${gon?' gon':''}">${LU.map((n,j)=>`<div class="${j<=k?'ok'+(j===moi?' moi':''):j===k+1?'next':''}"><b>${j<=k?'✓':j+1}</b><span>${BT_ESC(n)}</span></div>`).join('')}<div class="${k+1>=NL?'next':''}"><b>★</b><span>Câu lấy sao</span></div></div>`;
  function mung(k,xp){return new Promise(res=>{setPh(k+1);back.disabled=true;const d=open();
    d.innerHTML=`<div class="bt-say"><img class="bt-av" alt="Cherry" width="84" height="84" src="${face('an-mung')}"><div class="bt-bs"><div class="bt-bub">${F(`Xong lượt ${k+1}/${NL}: **${LU[k]}**! Giỏi lắm, @ten!`)}</div></div></div>
      <div class="bt-card bt-mung">${luHTML(k,k)}${xp?`<p class="bt-xp">+${xp} XP</p>`:''}</div>`;
    am('ok');try{typeof confetti==='function'&&confetti(50,.35)}catch(e){}
    dock(`Học lượt ${k+2} ›`,{},res);go2.textContent='Nghỉ đã';go2.hidden=false;onGo2=()=>{huy();o.onClose&&o.onClose()}})}
  function xong(body,s){setPh(NH.length);
    const vu=VU.map((v,i)=>v&&{...v,i}).filter(v=>v&&v.giay!=null),tong=vu.reduce((a,v)=>a+(v.giay||0),0),hard=vu.filter(v=>v.sai>0);
    const can=log.filter(x=>!x.ok1||x.conf==='doan').map(x=>x.nhan);
    try{localStorage.setItem('ltt-bt:'+(o.acc||'gv')+':'+o.bai+':'+o.i,JSON.stringify({at:Date.now(),giay:tong,vu:vu.map(v=>[v.ten,v.sai,v.giay]),log}))}catch(e){}
    if(NL)q('.bt-top h1 small').textContent=`${o.kick?o.kick+' · ':''}Lượt lấy sao`;
    body.innerHTML=`${NL?`<div class="bt-card bt-mung">${luHTML(NL-1,cur>start?NL-1:-1,1)}${XPL?`<p class="bt-xp">+${XPL} XP</p>`:''}</div>`:''}<div class="bt-card bt-know"><span class="bt-tag">Cậu vừa học</span><ul class="bt-ul">${notes.map(k=>`<li>${F(T.the[k].tieu)}</li>`).join('')}</ul>
      ${can.length?`<div class="bt-hint" style="margin-top:6px">Ôn thêm: ${can.map(BT_ESC).join('; ')}.</div>`:''}</div>
      ${o.gv?`<div class="bt-card"><span class="bt-tag" style="background:#e3eef1;color:var(--night)">Cho thầy · chỗ vướng</span>
       <div style="font-size:14.5px;color:var(--mu)">Cả phần học: ${Math.floor(tong/60)} phút ${tong%60} giây · ${hard.length} màn có lần sai</div>
       <table class="bt-vt">${(hard.length?hard.slice().sort((a,b)=>b.sai-a.sai):vu.slice().sort((a,b)=>b.giay-a.giay).slice(0,3)).slice(0,4).map(v=>`<tr><td>${BT_ESC(v.ten)}</td><td>${v.sai} lần sai</td><td>${v.giay}s</td></tr>`).join('')}</table></div>`:''}`;
    am('ok');dock(s.nut||'Làm câu lấy sao ›',{},()=>{huy();o.onXong&&o.onXong()});
    if(NL&&o.onHocLai){go2.textContent='Học lại';go2.hidden=false;onGo2=()=>{huy();o.onHocLai()}}}
  function huy(){dead=true;onGo=onGo2=null}
  // vào giữa trạm (học tiếp lượt đang dở): dải giữ mạch và Sổ tay có sẵn phần của các lượt đã xong
  for(let j=0;j<start;j++){const s=SC[j];if(s.dai)SV={...SV,...s.dai};if(s.daiSau)SV={...SV,...s.daiSau};if(s.soTay&&!notes.includes(s.soTay))notes.push(s.soTay)}
  q('.bt-nbn').textContent=notes.length;
  setStrip();play(start);
  return {huy}}
