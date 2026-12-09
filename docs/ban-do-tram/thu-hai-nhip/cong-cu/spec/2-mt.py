them=r"""const sinhSx=()=>{const n=pick([7,11,13,19,23,29,31]);return{loai:'sx',hoi:`Tính √${n} bằng máy tính cầm tay. Xếp các bước.`,the:['Bấm phím √',`Bấm số ${n}`,'Bấm phím =','Làm tròn kết quả máy hiện'],meo:'Bấm √ trước, rồi số, rồi =.',khen:'Đúng!',ly:QT}};
const sinhGhepMT=()=>{const N=mix([2,3,5,7,11,13,17,19]).slice(0,3),f=n=>Math.sqrt(n).toFixed(6).replace('.',',')+'…',r=n=>(Math.round(Math.sqrt(n)*100)/100).toFixed(2).replace('.',','),B=mix(N.map(r));
 return{loai:'khay',ghep:1,hoi:'Máy hiện các số dưới đây. Kéo mỗi số tới kết quả làm tròn đến hàng phần trăm.',nhom:B,the:mix(N.map(n=>[f(n),B.indexOf(r(n))])),meo:'Nhìn chữ số thứ ba sau dấu phẩy.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Căn bậc hai bằng máy tính',hoi:'Đọc kĩ thẻ này nhé.',noi:'**Bấm:** √ → số → =.\\nMáy hiện nhiều chữ số, ta **làm tròn** theo yêu cầu.\\nChẳng hạn: √29 = 5,385164… ≈ 5,39 (hàng phần trăm).\\nThử lại: 5,39² ≈ 29.'})}"
lam('2-mt',them,[0,1,2,3,4,the,5,'{pha:4,f:sinhSx}',6,7,'{pha:4,f:sinhGhepMT}',8,9],'{pha:5,f:sinhGhepMT},{pha:5,f:()=>sinhMT()}','{pha:6,f:()=>sinhMT()},{pha:6,f:sinhGhepMT},{pha:6,f:sinhCanh},{pha:6,f:sinhSx}')
