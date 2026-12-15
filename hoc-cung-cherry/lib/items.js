// SINH TỰ ĐỘNG từ client/items.js bởi scripts/build-app.mjs. Không sửa trực tiếp.
/* ---------- kho vật phẩm: mua bằng Quả Cherry vàng (lib/cherry-vang.js). Giá trong các bảng dưới ghi theo thang cũ (XP); addI chia 10 (thầy chốt 01/12/2026) ---------- */
const COL=[['Đỏ','#ef3b55','#b81a37'],['Cam','#ff8a3d','#d9631c'],['Vàng','#ffd23f','#c99a08'],['Lá','#4fbf6a','#2f8a47'],['Biển','#3aa8e0','#2276a8'],['Tím','#8d7bff','#6151d6'],['Hồng','#ff7eb6','#d9548d'],['Đen','#3a3f4b','#1f232b'],['Trắng','#f4f4f6','#c9cdd4'],['Kim','#f5c542','#b8860b']];
const RAR=[{n:'Thường',c:'#9fb3b8'},{n:'Hiếm',c:'#3aa8e0'},{n:'Sử thi',c:'#a55cff'},{n:'Huyền thoại',c:'#ffb800'}];
const rarOf=p=>p<30?0:p<90?1:p<250?2:3;
const starP=(cx,cy,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return d+'Z'};
const heartP=(cx,cy,s)=>`M${cx} ${cy+s*.9}C${cx-s*1.6} ${cy-s*.2} ${cx-s*.7} ${cy-s*1.3} ${cx} ${cy-s*.35}C${cx+s*.7} ${cy-s*1.3} ${cx+s*1.6} ${cy-s*.2} ${cx} ${cy+s*.9}Z`;
const flower=(x,y,c,r=4.5)=>[0,72,144,216,288].map(a=>`<circle cx="${(x+r*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(y+r*Math.sin(a*Math.PI/180)).toFixed(1)}" r="${r*.75}" fill="${c}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="#ffd23f"/>`;
const HATS=[
 ['len','Mũ len',120,(c,d)=>`<path d="M28 38c0-14 10-22 22-22s22 8 22 22z" fill="${c}"/><path d="M36 22v14M44 18v18M56 18v18M64 22v14" stroke="${d}" stroke-width="2" opacity=".35"/><rect x="26" y="33" width="48" height="8" rx="4" fill="${d}"/><circle cx="50" cy="15" r="5.5" fill="#fff"/>`],
 ['luoitrai','Mũ lưỡi trai',150,(c,d)=>`<path d="M28 38c0-13 10-20 22-20s22 7 22 20z" fill="${c}"/><path d="M50 36h28c3 0 3 5 0 5H50z" fill="${d}"/><circle cx="50" cy="18" r="2.5" fill="${d}"/>`],
 ['beret','Mũ nồi',170,(c,d)=>`<ellipse cx="47" cy="31" rx="25" ry="10" fill="${c}"/><path d="M26 34q21 7 42 0" stroke="${d}" stroke-width="3" fill="none"/><path d="M47 21v-5" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`],
 ['no','Nơ cài đầu',140,(c,d)=>`<path d="M50 26L32 15v22zM50 26l18-11v22z" fill="${c}"/><path d="M36 20l8 5M64 20l-8 5" stroke="${d}" stroke-width="1.5"/><circle cx="50" cy="26" r="5.5" fill="${d}"/>`],
 ['tiec','Mũ sinh nhật',220,(c,d)=>`<path d="M38 38l12-31 12 31z" fill="${c}"/><path d="M41 31l17 3M43 24l12 2M46 17l7 1" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="50" cy="7" r="4.5" fill="#ffd23f"/>`],
 ['tainghe','Tai nghe',260,(c,d)=>`<path d="M24 54c0-22 12-33 26-33s26 11 26 33" stroke="${d}" stroke-width="5" fill="none"/><rect x="17" y="46" width="12" height="19" rx="5" fill="${c}"/><rect x="71" y="46" width="12" height="19" rx="5" fill="${c}"/>`],
 ['canhquat','Mũ cánh quạt',320,(c,d)=>`<path d="M30 38c0-12 9-19 20-19s20 7 20 19z" fill="${c}"/><path d="M30 38c0-6 3-11 8-14l4 14zM70 38c0-6-3-11-8-14l-4 14z" fill="${d}"/><path d="M50 19v-6" stroke="#555" stroke-width="2.4"/><ellipse cx="41" cy="12" rx="9" ry="3" fill="#ff4d6d"/><ellipse cx="59" cy="12" rx="9" ry="3" fill="#3aa8e0"/>`],
 ['caoboi','Mũ cao bồi',380,(c,d)=>`<path d="M16 35c8 6 60 6 68 0-3 8-62 8-68 0z" fill="${d}"/><path d="M33 37c0-14 4-21 8-21 4 0 6 4 9 4s5-4 9-4c4 0 8 7 8 21z" fill="${c}"/><path d="M33 32h34" stroke="${d}" stroke-width="3"/>`],
 ['santa','Mũ ông già Noel',400,(c,d)=>`<path d="M28 38c0-15 11-23 25-21 9 1 15 7 19 15-4 0-7-2-9-4z" fill="${c}"/><rect x="25" y="33" width="50" height="9" rx="4.5" fill="#fff"/><circle cx="73" cy="31" r="5.5" fill="#fff"/>`],
 ['daubep','Mũ đầu bếp',450,(c,d)=>`<circle cx="38" cy="20" r="9" fill="#fff"/><circle cx="62" cy="20" r="9" fill="#fff"/><circle cx="50" cy="14" r="11" fill="#fff"/><rect x="35" y="22" width="30" height="16" rx="2" fill="#fff" stroke="#e3e3e3"/><rect x="35" y="31" width="30" height="5" fill="${c}"/>`],
 ['totnghiep','Mũ tốt nghiệp',600,(c,d)=>`<path d="M34 30v9c10 5 22 5 32 0v-9" fill="${d}"/><path d="M18 26l32-12 32 12-32 12z" fill="${c}"/><path d="M77 27v13" stroke="#ffd23f" stroke-width="2"/><circle cx="77" cy="41" r="3" fill="#ffd23f"/>`],
 ['viking','Mũ Viking',750,(c,d)=>`<path d="M28 38c0-14 10-22 22-22s22 8 22 22z" fill="${c}"/><path d="M28 31c-9-2-13-11-10-19 3 6 8 9 13 10zM72 31c9-2 13-11 10-19-3 6-8 9-13 10z" fill="#f4ecd8" stroke="#cbbf9f"/><rect x="26" y="33" width="48" height="7" rx="3" fill="${d}"/><circle cx="38" cy="36.5" r="1.8" fill="#fff8"/><circle cx="50" cy="36.5" r="1.8" fill="#fff8"/><circle cx="62" cy="36.5" r="1.8" fill="#fff8"/>`],
 ['vonghoa','Vòng hoa',820,(c,d)=>`<path d="M27 37q23-12 46 0" stroke="#4fae4a" stroke-width="3" fill="none"/>${flower(29,36,c)}${flower(39,31,'#fff')}${flower(50,29,c)}${flower(61,31,'#fff')}${flower(71,36,c)}`],
 ['tiara','Vương miện công chúa',1100,(c,d)=>`<path d="M30 36q20-13 40 0" stroke="${c}" stroke-width="3.5" fill="none"/><path d="M42 31l8-15 8 15z" fill="${c}"/><path d="M33 34l4-8 4 6zM67 34l-4-8-4 6z" fill="${c}"/><circle cx="50" cy="25" r="3.4" fill="#7fd1ff"/><circle cx="37" cy="30" r="1.8" fill="#ff7eb6"/><circle cx="63" cy="30" r="1.8" fill="#ff7eb6"/>`],
 ['phuthuy','Mũ phù thủy',1400,(c,d)=>`<path d="M22 38h56l-6-5H28z" fill="${d}"/><path d="M30 35L53 1l7 13-4 2 6 19z" fill="${c}"/><path d="${starP(47,22,5)}" fill="#ffd23f"/><circle cx="56" cy="11" r="1.6" fill="#fff"/>`],
 ['chop','Mũ ảo thuật',1800,(c,d)=>`<rect x="34" y="7" width="32" height="29" rx="3" fill="${c}"/><rect x="34" y="27" width="32" height="6" fill="${d}"/><ellipse cx="50" cy="37" rx="27" ry="5" fill="${c}"/><path d="${starP(58,16,3.5)}" fill="#fff9"/>`],
 ['vuongmien','Vương miện',2600,(c,d)=>`<path d="M29 38l-2-21 11 9 12-15 12 15 11-9-2 21z" fill="${c}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="30" r="3.4" fill="#ff4d6d"/><circle cx="38" cy="32" r="2.4" fill="#3aa8e0"/><circle cx="62" cy="32" r="2.4" fill="#4fbf6a"/><circle cx="27" cy="16" r="2.5" fill="${c}"/><circle cx="50" cy="10" r="2.5" fill="${c}"/><circle cx="73" cy="16" r="2.5" fill="${c}"/>`]];
const GLASS=[
 ['tron','Kính tròn',130,(c,d,y)=>`<circle cx="41" cy="${y}" r="7.5" fill="#fff3" stroke="${c}" stroke-width="2.6"/><circle cx="59" cy="${y}" r="7.5" fill="#fff3" stroke="${c}" stroke-width="2.6"/><path d="M48.5 ${y}h3M33.5 ${y-1}l-6-2M66.5 ${y-1}l6-2" stroke="${c}" stroke-width="2.4"/>`],
 ['vuong','Kính vuông',160,(c,d,y)=>`<rect x="32.5" y="${y-6.5}" width="16" height="13" rx="3" fill="#fff3" stroke="${c}" stroke-width="2.6"/><rect x="51.5" y="${y-6.5}" width="16" height="13" rx="3" fill="#fff3" stroke="${c}" stroke-width="2.6"/><path d="M48.5 ${y-1}h3" stroke="${c}" stroke-width="2.4"/>`],
 ['motsach','Kính mọt sách',200,(c,d,y)=>`<rect x="31.5" y="${y-7}" width="17" height="14" rx="2" fill="#fff4" stroke="${c}" stroke-width="4"/><rect x="51.5" y="${y-7}" width="17" height="14" rx="2" fill="#fff4" stroke="${c}" stroke-width="4"/><path d="M48 ${y-2}h4" stroke="${c}" stroke-width="3"/>`],
 ['ram','Kính râm',300,(c,d,y)=>`<path d="M31 ${y-6}h17c1 9-3 13-8.5 13S30 ${y+3} 31 ${y-6}zM52 ${y-6}h17c1 9-3 13-8.5 13S51 ${y+3} 52 ${y-6}z" fill="${d}" stroke="${c}" stroke-width="2"/><path d="M48 ${y-5}h4" stroke="${c}" stroke-width="2.4"/><path d="M34 ${y-3}l4 4M55 ${y-3}l4 4" stroke="#fff8" stroke-width="2" stroke-linecap="round"/>`],
 ['tim','Kính trái tim',420,(c,d,y)=>`<path d="${heartP(40,y,6.5)}" fill="${c}" opacity=".85"/><path d="${heartP(60,y,6.5)}" fill="${c}" opacity=".85"/><path d="M46 ${y-1}h8" stroke="${d}" stroke-width="2"/>`],
 ['sao','Kính ngôi sao',520,(c,d,y)=>`<path d="${starP(40,y,9)}" fill="${c}" opacity=".9"/><path d="${starP(60,y,9)}" fill="${c}" opacity=".9"/><path d="M47 ${y}h6" stroke="${d}" stroke-width="2"/>`],
 ['monocle','Kính một mắt',700,(c,d,y)=>`<circle cx="59" cy="${y}" r="8" fill="#fff3" stroke="${c}" stroke-width="2.8"/><path d="M66 ${y+4}q6 14-2 26" stroke="${c}" stroke-width="1.5" fill="none"/>`],
 ['boi','Kính bơi',900,(c,d,y)=>`<path d="M22 ${y}h56" stroke="${d}" stroke-width="4"/><ellipse cx="41" cy="${y}" rx="9" ry="7.5" fill="#bfe9ff" stroke="${c}" stroke-width="3"/><ellipse cx="59" cy="${y}" rx="9" ry="7.5" fill="#bfe9ff" stroke="${c}" stroke-width="3"/><path d="M37 ${y-3}l3 3M55 ${y-3}l3 3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`]];
const ACCS_ITEMS=[
 ['nobuom','Nơ con bướm',120,(c,d)=>`<path d="M50 86l-12-7v14zM50 86l12-7v14z" fill="${c}"/><circle cx="50" cy="86" r="3.6" fill="${d}"/>`],
 ['hoatai','Hoa cài tai',150,(c,d)=>flower(70,38,c,5.5)],
 ['mieng','Miếng dán má',180,(c,d)=>`<path d="${starP(30,66,5)}" fill="${c}"/><path d="${heartP(70,66,4)}" fill="${c}"/>`],
 ['khan','Khăn quàng',260,(c,d)=>`<path d="M27 80q23 12 46 0l2 7q-25 12-50 0z" fill="${c}"/><path d="M60 86l4 12 7-2-3-11z" fill="${d}"/><path d="M33 84l1 4M44 87v4M56 87v4" stroke="#fff6" stroke-width="2"/>`],
 ['daychuyen','Dây chuyền',340,(c,d)=>`<path d="M33 80q17 13 34 0" stroke="${c}" stroke-width="2" fill="none"/><path d="${heartP(50,90,4.5)}" fill="${c}" stroke="${d}"/>`],
 ['ria','Ria mép',380,(c,d)=>`<path d="M50 67c-4-4-12-4-16 1 4 0 8 2 16 1zM50 67c4-4 12-4 16 1-4 0-8 2-16 1z" fill="${c}"/>`],
 ['bandana','Khăn bandana',560,(c,d)=>`<path d="M26 79q24 8 48 0l-24 18z" fill="${c}"/><circle cx="42" cy="84" r="1.6" fill="#fff"/><circle cx="56" cy="84" r="1.6" fill="#fff"/><circle cx="50" cy="90" r="1.6" fill="#fff"/>`],
 ['huychuong','Huy chương',950,(c,d)=>`<path d="M42 76l5 12h6l5-12" fill="${d}"/><circle cx="50" cy="91" r="7" fill="${c}" stroke="${d}" stroke-width="1.6"/><path d="${starP(50,91,3.8)}" fill="#fff"/>`]];
const FRAMES=[
 ['tron','Khung tròn',150,c=>`<circle cx="50" cy="50" r="47" fill="none" stroke="${c}" stroke-width="5"/>`],
 ['netdut','Khung nét đứt',200,c=>`<circle cx="50" cy="50" r="47" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="7 5"/>`],
 ['kep','Khung đôi',320,c=>`<circle cx="50" cy="50" r="47.5" fill="none" stroke="${c}" stroke-width="3"/><circle cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-width="1.6"/>`],
 ['sao','Khung ngôi sao',600,c=>`<circle cx="50" cy="50" r="47" fill="none" stroke="${c}" stroke-width="3"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="${starP(50+46*Math.cos(a),50+46*Math.sin(a),6)}" fill="${c}"/>`}).join('')}`],
 ['tim','Khung trái tim',700,c=>`<circle cx="50" cy="50" r="47" fill="none" stroke="${c}" stroke-width="3"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+.4;return `<path d="${heartP(50+46*Math.cos(a),50+46*Math.sin(a),4.5)}" fill="${c}"/>`}).join('')}`],
 ['ngoc','Khung đá quý',1500,c=>`<circle cx="50" cy="50" r="47" fill="none" stroke="#f5c542" stroke-width="4"/>${Array.from({length:6},(_,i)=>{const a=i*Math.PI/3-Math.PI/2,x=50+47*Math.cos(a),y=50+47*Math.sin(a);return `<path d="M${x} ${y-6}l5 6-5 6-5-6z" fill="${c}" stroke="#fff" stroke-width="1"/>`}).join('')}`]];
const FRAMES_FIX=[
 ['caurong','Khung cầu vồng',1200,()=>['#ef3b55','#ff8a3d','#ffd23f','#4fbf6a','#3aa8e0','#8d7bff'].map((c,i)=>`<path d="M${(50+47*Math.cos(i*Math.PI/3)).toFixed(1)} ${(50+47*Math.sin(i*Math.PI/3)).toFixed(1)}A47 47 0 0 1 ${(50+47*Math.cos((i+1)*Math.PI/3)).toFixed(1)} ${(50+47*Math.sin((i+1)*Math.PI/3)).toFixed(1)}" stroke="${c}" stroke-width="6" fill="none"/>`).join('')],
 ['nguyetque','Vòng nguyệt quế',2200,()=>`<circle cx="50" cy="50" r="47" fill="none" stroke="#c99a08" stroke-width="2"/>`+Array.from({length:16},(_,i)=>{if(i===4||i===12)return '';const a=i*Math.PI/8;return `<ellipse cx="${(50+46*Math.cos(a)).toFixed(1)}" cy="${(50+46*Math.sin(a)).toFixed(1)}" rx="6" ry="2.8" fill="#f5c542" transform="rotate(${(a*180/Math.PI+60).toFixed(0)} ${(50+46*Math.cos(a)).toFixed(1)} ${(50+46*Math.sin(a)).toFixed(1)})"/>`}).join('')],
 ['lua','Khung lửa',0,()=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x=50+45*Math.cos(a),y=50+45*Math.sin(a),deg=a*180/Math.PI+90;return `<path d="M${x} ${y-9}c4 4 6 7 4 11-1 2-3 3-4 3s-3-1-4-3c-2-4 0-7 4-11z" fill="${i%2?'#ffd23f':'#ff7a2f'}" transform="rotate(${deg.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}).join('')+`<circle cx="50" cy="50" r="46" fill="none" stroke="#ff5a1f" stroke-width="3"/>`],
 ['bang','Khung băng giá',2000,()=>`<circle cx="50" cy="50" r="47" fill="none" stroke="#9fdcff" stroke-width="4"/>`+Array.from({length:6},(_,i)=>{const a=i*Math.PI/3,x=50+47*Math.cos(a),y=50+47*Math.sin(a);return `<path d="M${x-6} ${y}h12M${x} ${y-6}v12M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8" stroke="#dff4ff" stroke-width="2"/>`}).join('')]];
const BG_SOLID=[['#ffd6de','Hồng phấn'],['#cdeffd','Xanh trời'],['#d6f7e6','Bạc hà'],['#e8e0ff','Oải hương'],['#fff1c2','Kem bơ'],['#ffe1cf','Đào'],['#cff3ee','Ngọc'],['#e3e8ec','Mây xám'],['#fde2ff','Tím sữa'],['#e2f5c8','Cốm non'],['#ffe9a8','Nắng'],['#d4e4ff','Sương']];
const BG_GRAD=[['#ff9a9e','#fecfef','Bình minh'],['#a1c4fd','#c2e9fb','Bầu trời'],['#84fab0','#8fd3f4','Biển xanh'],['#fbc2eb','#a6c1ee','Kẹo bông'],['#ffecd2','#fcb69f','Hoàng hôn'],['#f6d365','#fda085','Nắng hè'],['#a18cd1','#fbc2eb','Mộng mơ'],['#30cfd0','#330867','Đêm sao']];
const BG_PAT=[['cham','Chấm bi',260,(c)=>Array.from({length:25},(_,i)=>`<circle cx="${(i%5)*22+6+(Math.floor(i/5)%2)*11}" cy="${Math.floor(i/5)*22+6}" r="3.5" fill="${c}"/>`).join('')],
 ['soc','Kẻ sọc',260,(c)=>Array.from({length:9},(_,i)=>`<path d="M${i*16-40} 100l50-100" stroke="${c}" stroke-width="5"/>`).join('')],
 ['caro','Ô ly',300,(c)=>Array.from({length:7},(_,i)=>`<path d="M${i*16+2} 0v100M0 ${i*16+2}h100" stroke="${c}" stroke-width="1.4"/>`).join('')],
 ['toan','Kí hiệu toán',480,(c)=>['+','−','×','÷','=','π','√','%','∞'].map((s,i)=>`<text x="${(i%3)*34+10}" y="${Math.floor(i/3)*34+26}" font-size="20" font-weight="800" fill="${c}" font-family="sans-serif">${s}</text>`).join('')],
 ['sao','Trời sao',520,(c)=>[[15,18],[70,12],[40,40],[85,50],[20,70],[60,80],[88,88],[45,95]].map(([x,y],i)=>`<path d="${starP(x,y,i%3?3.5:5.5)}" fill="${c}"/>`).join('')],
 ['song','Sóng biển',420,(c)=>Array.from({length:6},(_,i)=>`<path d="M-5 ${i*18+10}q8-7 16 0t16 0 16 0 16 0 16 0 16 0 16 0" stroke="${c}" stroke-width="2.5" fill="none"/>`).join('')]];
const BG_PAT_COL=[['#ffe1e8','#ff9fb5'],['#dff2ff','#8fcdf3'],['#e3f8ea','#8edcae'],['#fff4d1','#f5c542']];
const TITLES=[['Học trò chăm chỉ',100],['Mầm non toán học',100],['Bạn của Cherry',150],['Người leo núi',200],['Thợ săn kho báu',300],['Chiến binh phân số',300],['Kẻ diệt câu sai',350],['Thánh nhẩm',400],['Vua tính nhanh',450],['Phù thủy phương trình',500],['Nhà thám hiểm hình học',500],['Bậc thầy hằng đẳng thức',600],['Chuyên gia căn thức',600],['Kiến trúc sư tam giác',700],['Thuyền trưởng đồ thị',700],['Người giải mã',800],['Hiệp sĩ chứng minh',900],['Nhà vô địch lớp',1000],['Cú đêm chăm học',1000],['Tia chớp',1200],['Bộ óc thiên tài',1500],['Huyền thoại Ngọc Linh',3000],['Đại sư toán học',4000],['Siêu sao Cherry',5000]];
const ITEMS=[],ITEM={};
// 15/12/2026: giá nhân 10 theo mức thưởng mới (lib/cherry-vang.js CV_X); độ hiếm vẫn tính theo giá trước khi nhân
const addI=x=>{const p=x.price>0?Math.max(1,Math.round(x.price/10)):0;x.rar=x.rar??rarOf(p);x.price=p*10;ITEMS.push(x);ITEM[x.id]=x};
const COLS_BY={hat:[0,1,2,3,4,5,6,7,9],glass:[0,4,5,6,7,9],acc:[0,2,3,4,5,6,9],frame:[0,2,3,4,5,6,9]};
const mul=k=>k===9?2:k===7?1.25:1; // Kim ×2 (trước 01/12/2026 là ×3)
const r10=x=>Math.round(x/10)*10;
HATS.forEach(([k,n,p,f])=>COLS_BY.hat.forEach(ci=>{const [cn,c,d]=COL[ci];addI({id:`hat-${k}-${ci}`,slot:'hat',name:`${n} ${cn.toLowerCase()}`,price:r10(p*mul(ci)),svg:()=>f(c,d)})}));
GLASS.forEach(([k,n,p,f])=>COLS_BY.glass.forEach(ci=>{const [cn,c,d]=COL[ci];addI({id:`glass-${k}-${ci}`,slot:'glass',name:`${n} ${cn.toLowerCase()}`,price:r10(p*mul(ci)),svg:y=>f(c,d,y)})}));
addI({id:'glass-3d',slot:'glass',name:'Kính 3D',price:450,svg:y=>`<rect x="31" y="${y-6}" width="38" height="12" rx="2" fill="#fff" stroke="#fff"/><rect x="33" y="${y-4}" width="14" height="8" fill="#ff4d6d" opacity=".85"/><rect x="53" y="${y-4}" width="14" height="8" fill="#3aa8e0" opacity=".85"/>`});
ACCS_ITEMS.forEach(([k,n,p,f])=>COLS_BY.acc.forEach(ci=>{const [cn,c,d]=COL[ci];addI({id:`acc-${k}-${ci}`,slot:'acc',name:`${n} ${cn.toLowerCase()}`,price:r10(p*mul(ci)),svg:()=>f(c,d)})}));
FRAMES.forEach(([k,n,p,f])=>COLS_BY.frame.forEach(ci=>{const [cn,c]=COL[ci];addI({id:`frame-${k}-${ci}`,slot:'frame',name:`${n} ${cn.toLowerCase()}`,price:r10(p*mul(ci)),svg:()=>f(c)})}));
FRAMES_FIX.forEach(([k,n,p,f])=>addI({id:`frame-${k}`,slot:'frame',name:n,price:p,svg:f}));
BG_SOLID.forEach(([c,n],i)=>addI({id:`bg-s${i}`,slot:'bg',name:`Nền ${n.toLowerCase()}`,price:100,svg:()=>`<rect width="100" height="100" fill="${c}"/>`}));
BG_GRAD.forEach(([a,b,n],i)=>addI({id:`bg-g${i}`,slot:'bg',name:`Nền ${n.toLowerCase()}`,price:i===7?1600:650,svg:()=>`<defs><linearGradient id="lg-${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100" height="100" fill="url(#lg-${i})"/>`}));
BG_PAT.forEach(([k,n,p,f])=>BG_PAT_COL.forEach(([a,b],ci)=>addI({id:`bg-${k}-${ci}`,slot:'bg',name:`Nền ${n.toLowerCase()} ${['hồng','xanh','lá','vàng'][ci]}`,price:p,svg:()=>`<rect width="100" height="100" fill="${a}"/>${f(b)}`})));
TITLES.forEach(([n,p],i)=>addI({id:`title-${i}`,slot:'title',name:n,price:p}));
/* đặc biệt: không bán, mở khóa bằng thành tích */
const SPECIAL=[
 {id:'hat-cherry',slot:'hat',name:'Mũ Cherry',rar:3,txt:'Chuỗi 14 ngày học',cond:p=>(p.st.best_streak||0)>=14,svg:()=>`<path d="M26 38c0-15 11-24 24-24s24 9 24 24z" fill="#ef3b55"/><path d="M30 34c1-9 7-16 15-18-6 4-10 10-11 18z" fill="#fff" opacity=".45"/><ellipse cx="50" cy="38" rx="26" ry="4" fill="#c81f3d"/><path d="M50 14c1-6 5-9 10-11" stroke="#3b8a35" stroke-width="2.6" fill="none"/><path d="M59 3c5-5 13-4 16 0-6 5-12 5-16 0z" fill="#5cc35a"/>`},
 {id:'frame-lua',slot:'frame',name:'Khung lửa',rar:2,txt:'Chuỗi 7 ngày học',cond:p=>(p.st.best_streak||0)>=7},
 {id:'hat-vuongmien-rank',slot:'hat',name:'Vương miện Kim Cương',rar:3,txt:'Lên bậc Kim Cương',cond:p=>(p.lp||0)>=500||(p.seasons||[]).some(s=>s.lp>=500),svg:()=>ITEM['hat-vuongmien-4'].svg().replace(/#3aa8e0/g,'#9fe6ff')},
 {id:'title-thachdau',slot:'title',name:'Thách Đấu',rar:3,txt:'Lên bậc Thách Đấu',cond:p=>(Number.isInteger(p.tier)?p.tier>=7:(p.lp||0)>=1200)||(p.seasons||[]).some(s=>s.t!=null?s.t>=7:s.lp>=1200)},
 {id:'acc-huychuong-vang',slot:'acc',name:'Huy chương hoàn hảo',rar:2,txt:'10 màn đạt 3 sao không sai',cond:p=>(p.stats.perfect||0)>=10,svg:()=>ITEM['acc-huychuong-9'].svg()},
 {id:'title-ruong',slot:'title',name:'Người mở rương',rar:1,txt:'Mở 7 rương nhiệm vụ',cond:p=>(p.stats.chests||0)>=7},
 {id:'bg-kho-bau',slot:'bg',name:'Nền kho báu',rar:3,txt:'Mở rương kho báu cuối năm',cond:p=>!!p.stats.treasure,svg:()=>`<defs><radialGradient id="rgk"><stop offset="0" stop-color="#fff4b0"/><stop offset="1" stop-color="#f5c542"/></radialGradient></defs><rect width="100" height="100" fill="url(#rgk)"/>${[[18,20],[80,25],[15,75],[85,78]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f" stroke="#c99a08"/>`).join('')}`},
 {id:'title-sua100',slot:'title',name:'Kẻ diệt câu sai huyền thoại',rar:3,txt:'Gạch 100 câu khỏi danh sách câu sai',cond:p=>(p.stats.cleared||0)>=100},
 {id:'frame-tuan',slot:'frame',name:'Khung quán quân tuần',rar:3,txt:'Đứng đầu bảng chăm chỉ tuần của CLB',cond:p=>!!p.stats.weekTop,svg:()=>ITEM['frame-nguyetque'].svg()+`<path d="${starP(50,6,6)}" fill="#ff4d6d"/>`}];
SPECIAL.forEach(x=>{const base=ITEM[x.id];if(base){Object.assign(base,x,{special:true,price:0})}else addI({...x,price:0,special:true})});
/* đồ mới 12/2026: chỉ có ảnh (client/avatar-anh.js), chỉ hiện trên nhân vật mới; con vật cũ không vẽ (svg rỗng). Giá ghi theo thang cũ, addI chia 10 ra quả. */
const SVG0=()=>'';
[['hat','taimeo','Mũ tai mèo',350],['acc','huyhieu','Huy hiệu ngôi sao',240]].forEach(([s,k,n,p])=>COLS_BY[s].forEach(ci=>addI({id:`${s}-${k}-${ci}`,slot:s,name:`${n} ${COL[ci][0].toLowerCase()}`,price:r10(p*mul(ci)),svg:SVG0})));
[['hat','ech','Mũ ếch',450],['hat','kepdau','Kẹp tóc dâu tây',280],['acc','bangdan','Băng dán má',150],['acc','meocon','Mèo con trên vai',900],['bg','anhdao','Nền hoa anh đào',900],
 ['hat','phale','Vương miện pha lê',3200],['hat','haoquang','Hào quang thiên thần',2800],['glass','hacker','Kính tương lai',1600],['bg','thienha','Nền thiên hà',2400]]
 .forEach(([s,k,n,p])=>addI({id:`${s}-${k}`,slot:s,name:n,price:p,svg:SVG0}));
[{id:'hat-mupi',slot:'hat',name:'Mũ số π',txt:'500 câu đúng',cond:p=>(p.stats.correct||0)>=500},
 {id:'glass-kinhlua',slot:'glass',name:'Kính lửa',txt:'Đúng 20 câu liên tiếp',cond:p=>(p.stats.maxCombo||0)>=20},
 {id:'hat-nguyetquevang',slot:'hat',name:'Vòng nguyệt quế vàng',txt:'Chuỗi 30 ngày học',cond:p=>(p.st.best_streak||0)>=30},
 {id:'acc-huyhieusua',slot:'acc',name:'Huy hiệu Thợ sửa sai',txt:'Gạch 50 câu khỏi danh sách câu sai',cond:p=>(p.stats.cleared||0)>=50},
 {id:'frame-thap',slot:'frame',name:'Khung về đích',txt:'Qua trạm cuối của 5 bài',cond:p=>(p.stats.top||0)>=5},
 {id:'bg-bangden',slot:'bg',name:'Nền bảng đen',txt:'30 màn không sai câu nào',cond:p=>(p.stats.perfect||0)>=30}]
 .forEach(x=>addI({...x,rar:3,price:0,special:true,svg:SVG0}));
/* Sân khấu trang cá nhân (05/12/2026, client/ca-nhan.js): cảnh nền (slot canh, P.eq.canh) và đạo cụ (slot dc, đặt tối đa 2 món ở P.sk.dc).
   Ảnh Codex vẽ: public/san-khau/c-*.webp, p-*.webp. 2 cảnh đầu miễn phí. Giá thang cũ, addI chia 10. */
[['dem','Sân thượng đêm sao',0],['lop','Lớp học buổi sáng',0],['thuvien','Thư viện ấm áp',600],['bien','Biển hoàng hôn',800],['rung','Rừng đom đóm',800],['sanbong','Sân bóng trường',800],['denlong','Phố đèn lồng',1200],['vutru','Trạm vũ trụ',1600]]
 .forEach(([k,n,p])=>addI({id:'canh-'+k,slot:'canh',name:n,price:p,svg:SVG0}));
[['eke','Ê-ke vàng',300],['compa','Com-pa',300],['butchi','Bút chì khổng lồ',300],['kinhlup','Kính lúp',400],['maytinh','Máy tính bỏ túi',400],['sach','Sách phép Toán',500],['bong','Quả bóng đá',500],['tenlua','Tên lửa giấy',600],['guitar','Đàn ghi-ta',700],['meo','Mèo cam',900]]
 .forEach(([k,n,p])=>addI({id:'dc-'+k,slot:'dc',name:n,price:p,svg:SVG0}));
[{id:'dc-cup',name:'Cúp vàng',txt:'Đạt bậc Vàng trong thi đấu',cond:p=>(p.tier||0)>=2||(p.seasons||[]).some(s=>(s.t||0)>=2)},
 {id:'dc-duoc',name:'Ngọn đuốc',txt:'Chuỗi 7 ngày học',cond:p=>(p.st.best_streak||0)>=7},
 {id:'dc-quacau',name:'Quả cầu tri thức',txt:'100 câu đúng',cond:p=>(p.stats.correct||0)>=100}]
 .forEach(x=>addI({...x,slot:'dc',rar:3,price:0,special:true,svg:SVG0}));
/* Trang phục (05/12/2026): bộ đồ trọn (áo + quần/váy + giày) mặc lên nhân vật cả người trên sân khấu (client/ca-nhan.js skNguoi).
   Codex vẽ mỗi bộ một lần; assets/avatar/xuat-trang-phuc.py ghép đầu, màu da, tóc từng nhân vật ra public/avatar/tp/<k>-aN.webp. Avatar tròn không đổi. Giá thang cũ, addI chia 10. */
const TP=[['thethao','Đồng phục thể thao',500],['hoodie','Hoodie và quần jean',500],['yem','Yếm jean áo sọc',600],['vayhoa','Váy hoa mùa hè',600],['caro','Sơ mi và chân váy caro',600],['bongchay','Áo bóng chày',700],['aodai','Áo dài trắng',900],['phuthuy','Áo choàng phù thủy',1200],['sieunhan','Bộ siêu nhân',1200],['phihanh','Bộ phi hành gia',1400],['congchua','Váy công chúa',1400]];
TP.forEach(([k,n,p])=>addI({id:'tp-'+k,slot:'tp',name:n,price:p,svg:SVG0}));
const SLOTS=[['hat','Mũ'],['glass','Kính'],['acc','Phụ kiện'],['tp','Trang phục'],['frame','Khung'],['bg','Nền'],['canh','Sân khấu'],['dc','Đạo cụ'],['title','Danh hiệu'],['special','Đặc biệt']];
/* vị trí mắt / đỉnh đầu theo từng con vật */
const POSE=[{ey:56},{ey:56},{ey:57},{ey:55},{ey:56.5},{ey:54},{ey:38,gs:1.45,hy:-9},{ey:57,hy:-3},{ey:55},{ey:54},{ey:54},{ey:55}];
function avatar(i,sz=44,eq){const a=ANIMALS[(i||0)%ANIMALS.length],e=eq||{},po=POSE[(i||0)%POSE.length]||{},it=k=>e[k]&&ITEM[e[k]];
  const bg=it('bg'),hat=it('hat'),gl=it('glass'),ac=it('acc'),fr=it('frame');
  const gy=po.ey||56,glass=gl?(po.gs?`<g transform="translate(50 ${gy}) scale(${po.gs} 1) translate(-50 ${-gy})">${gl.svg(gy)}</g>`:gl.svg(gy)):'';
  return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" class="ava"><defs><clipPath id="avc"><circle cx="50" cy="50" r="50"/></clipPath></defs>
   <g clip-path="url(#avc)">${bg?bg.svg():`<rect width="100" height="100" fill="${a.bg}"/>`}<g transform="translate(0 2)">${a.d}${ac?ac.svg():''}${glass}${hat?`<g transform="translate(0 ${po.hy||0})">${hat.svg()}</g>`:''}</g></g>${fr?fr.svg():''}</svg>`}
const avatarOf=(p,sz)=>avatar(p&&p.avatar,sz,p&&p.eq,typeof laCLB==='function'&&laCLB(p));

export { ITEMS, ITEM, SPECIAL, SLOTS, RAR };
