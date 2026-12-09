them=r"""const sinhGhepCK=()=>{const P=mix([['0,272727…','0,(27)'],['0,8333…','0,8(3)'],['1,454545…','1,(45)'],['0,1666…','0,1(6)'],['2,3333…','2,(3)'],['0,123123…','0,(123)'],['3,0555…','3,0(5)']]).slice(0,3),B=mix(P.map(x=>x[1]));
 return{loai:'khay',ghep:1,hoi:'Kéo mỗi số tới cách viết gọn của nó.',nhom:B,the:mix(P.map(x=>[x[0],B.indexOf(x[1])])),meo:'Chỉ đặt **nhóm lặp lại** vào ngoặc. Chữ số không lặp để ngoài.',khen:'Đúng hết!',ly:QT}};
const sinhLoai=()=>{const D=[['{1/4}',0],['{3/8}',0],['{2/5}',0],['{7/20}',0],['{1/3}',1],['{5/6}',1],['{2/11}',1],['{4/9}',1]];
 return{loai:'khay',hoi:'Viết thành số thập phân thì được loại nào? Kéo vào đúng ô.',nhom:['Hữu hạn','Vô hạn tuần hoàn'],the:mix(mix(D.slice(0,4)).slice(0,2).concat(mix(D.slice(4)).slice(0,2))),meo:'Chia tử cho mẫu: chia hết thì hữu hạn, có nhóm số lặp mãi thì vô hạn tuần hoàn.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Chu kì',hoi:'Đọc kĩ thẻ này nhé.',noi:'Số thập phân vô hạn tuần hoàn có một nhóm chữ số **lặp lại mãi**: đó là **chu kì**.\\n• 0,272727… = 0,(27)\\n• 0,8333… = 0,8(3): chữ số 8 không lặp, để ngoài ngoặc.'})}"
lam('2-ck',them,[0,1,2,3,4,the,5,6,'{pha:4,f:sinhGhepCK}',7,'{pha:4,f:sinhLoai}',8,9],'{pha:5,f:sinhGhepCK},{pha:5,f:sinhCK}','{pha:6,f:sinhCK},{pha:6,f:sinhGhepCK},{pha:6,f:sinhGon},{pha:6,f:sinhLoai}')
