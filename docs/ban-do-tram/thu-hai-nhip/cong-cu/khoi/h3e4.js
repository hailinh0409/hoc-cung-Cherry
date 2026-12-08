const QT='Bốn đường và bốn điểm: **trung tuyến** → trọng tâm; **phân giác** → điểm cách đều ba cạnh; **trung trực** → điểm cách đều ba đỉnh; **đường cao** → trực tâm.';
const TENL={tt:'Đường trung tuyến',pg:'Đường phân giác',dc:'Đường cao',trt:'Đường trung trực'};
const sinhTen=()=>{const l=pick(['tt','pg','dc','trt']),{T,ten,con}=tenTG(),k=pick(['A','B','C']),[X,Y]=['A','B','C'].filter(z=>z!==k),d=con[0],P=pick([TAS[0],TAS[1]]);
 const q=l==='trt'?`Đường thẳng trên hình đối với cạnh ${ten[X]}${ten[Y]} là?`:`Đoạn ${ten[k]}${d} trên hình là?`,o=[TENL[l],...mix(Object.keys(TENL).filter(x=>x!==l)).slice(0,2).map(x=>TENL[x])];
 return{loai:'chon',hinh:veDB({P,ten,duong:[[l,k,d]]}),hoi:`Δ${T}. `+q,opts:o,sai:['','Nhìn kí hiệu trên hình.','Nhìn kí hiệu trên hình.'],khen:'Đúng!',ly:QT}};
const GIAO=[['trung tuyến','Trọng tâm'],['đường cao','Trực tâm'],['phân giác','Điểm cách đều ba cạnh'],['trung trực','Điểm cách đều ba đỉnh']];
const sinhGiao=()=>{const i=R(0,3),k=pick([0,1]);const o=k?[GIAO[i][1],...mix(GIAO.filter((x,j)=>j!==i)).slice(0,2).map(x=>x[1])]:['Ba đường '+GIAO[i][0],...mix(GIAO.filter((x,j)=>j!==i)).slice(0,2).map(x=>'Ba đường '+x[0])];
 return{loai:'chon',hoi:k?`Giao điểm của ba đường ${GIAO[i][0]} là?`:`${GIAO[i][1]} là giao điểm của?`,opts:o,sai:['','Xem lại bảng bốn đường.','Xem lại bảng bốn đường.'],khen:'Đúng!',ly:QT}};
const sinhTC=()=>{const c=R(0,2),Q=[['AD ⊥ BC','Đường cao'],['BD = DC','Đường trung tuyến'],['«BAD» = «DAC»','Đường phân giác']][c];
 return{loai:'chon',hoi:`ΔABC, D nằm trên BC và ${Q[0]}. AD là?`,opts:[Q[1],...['Đường cao','Đường trung tuyến','Đường phân giác'].filter(x=>x!==Q[1])],sai:['','Xem lại dấu hiệu.','Xem lại dấu hiệu.'],khen:'Đúng!',ly:QT}};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hoi:'Nhớ lại: G là trọng tâm ΔABC, AM là trung tuyến. AG bằng mấy phần AM?',opts:['Hai phần ba','Một nửa','Một phần ba'],sai:['','Không phải.','Đó là GM.'],khen:'Đúng!',ly:'AG = 2/3 AM.'})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['tt','A','M']]}),hoi:'Nhìn kí hiệu: M chia đôi BC (hai gạch). AM là?',opts:['Đường trung tuyến','Đường cao','Đường phân giác'],sai:['','Không có góc vuông.','Không có cung chia đôi góc.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:veDB({duong:[['dc','A','D']]}),hoi:'Còn hình này: có kí hiệu góc vuông tại D. AD là?',opts:['Đường cao','Đường trung tuyến','Đường trung trực'],sai:['','D không phải trung điểm.','Trung trực không cần qua A.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Hai gạch bằng nhau → trung tuyến; góc vuông → đường cao; cung chia đôi góc →','.'],hoi:'Gọi tên. Điền chỗ trống.',opts:['phân giác','trung trực','trung tuyến'],sai:['','Trung trực có cả góc vuông và hai gạch.','Đã có rồi.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhTen},
 {pha:4,f:sinhGiao},
 {pha:4,f:sinhTC},
 {pha:4,f:sinhTen},
 {pha:4,f:sinhGiao},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Trung trực vừa có góc vuông vừa có hai gạch, nhưng',' qua đỉnh.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['không cần đi','luôn đi','bắt buộc đi'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhTen},{pha:5,f:sinhGiao}];
const SAO=[{pha:6,f:sinhTen},{pha:6,f:sinhGiao},{pha:6,f:sinhTC},{pha:6,f:sinhTen}];
