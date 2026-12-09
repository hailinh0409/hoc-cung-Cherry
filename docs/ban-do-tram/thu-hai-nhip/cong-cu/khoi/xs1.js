const QT='Một **phép thử** là một hành động có nhiều kết quả có thể (gieo xúc xắc, rút thẻ, tung đồng xu). **Biến cố** là một sự kiện gắn với phép thử, có thể xảy ra hoặc không xảy ra tùy kết quả, ví dụ "Gieo được số chẵn".';
const PT=[['Gieo một con xúc xắc',['Gieo được số chẵn','Gieo được số lớn hơn 4','Gieo được mặt 6 chấm'],['Trời mưa ngày mai','Đồng xu ra mặt sấp']],['Rút một thẻ từ hộp có các thẻ ghi số 1 đến 10',['Rút được thẻ ghi số lẻ','Rút được thẻ ghi số chia hết cho 3'],['Gieo được mặt 5 chấm','Bạn An được điểm 10']],['Tung một đồng xu',['Đồng xu xuất hiện mặt ngửa'],['Rút được thẻ số 7','Gieo được số lẻ']]];
const sinhGan=()=>{const p=pick(PT),d=pick(p[1]);return{loai:'chon',hoi:`Phép thử: **${p[0]}**. Sự kiện nào là biến cố gắn với phép thử này?`,opts:[d,...p[2]],sai:['','Sự kiện này thuộc phép thử khác.','Sự kiện này thuộc phép thử khác.'],khen:'Đúng!',ly:QT}};
const sinhXayRa=()=>{const k=R(1,6),b=pick([['Gieo được số chẵn',x=>x%2===0],['Gieo được số lớn hơn 3',x=>x>3],['Gieo được số chia hết cho 3',x=>x%3===0],['Gieo được số nhỏ hơn 5',x=>x<5]]),co=b[1](k);return{loai:'chon',hoi:`Gieo xúc xắc được mặt **${k} chấm**. Biến cố "${b[0]}" có xảy ra không?`,opts:co?['Có','Không']:['Không','Có'],sai:['','Kiểm tra số '+k+'.'],khen:'Đúng!',ly:`${k} ${co?'thỏa':'không thỏa'} điều kiện.`}};
const sinhDem=()=>{const b=pick([['số chẵn',[2,4,6]],['số lớn hơn 4',[5,6]],['số nguyên tố',[2,3,5]],['số chia hết cho 3',[3,6]]]);return dien([['Số kết quả: [0]']],[b[1].length],{hoi:`Gieo xúc xắc. Có bao nhiêu kết quả làm biến cố "Gieo được ${b[0]}" xảy ra?`,kiem:kSo(b[1].length,[]),khen:'Đúng!',ly:b[1].join(', ')+'.'})};
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:MH.xucXac(),hoi:'Gieo một con xúc xắc 6 mặt. Có thể ra bao nhiêu kết quả?',opts:['6','2','12'],sai:['','Xúc xắc có 6 mặt.','Không phải.'],khen:'Đúng!',ly:'1, 2, 3, 4, 5, 6.'})},
 {pha:1,f:()=>({loai:'chon',hinh:MH.xucXac([2,5]),hoi:'Gieo một con xúc xắc. Trước khi gieo, em có biết chắc sự kiện "gieo được số chẵn" sẽ xảy ra không?',opts:['Không biết trước: có lúc xảy ra, có lúc không','Chắc chắn xảy ra','Chắc chắn không xảy ra'],sai:['','Gieo được 3 thì sao?','Gieo được 2 thì sao?'],khen:'Đúng! Việc gieo xúc xắc gọi là một **phép thử**; sự kiện như "gieo được số chẵn" gọi là một **biến cố**.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hoi:'Gieo được 3 chấm. Biến cố "gieo được số chẵn" có xảy ra không?',opts:['Không','Có'],sai:['','3 là số lẻ.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Sự kiện có thể xảy ra hay không tùy kết quả phép thử gọi là',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['biến cố','phép thử','xác suất'],sai:['','Phép thử là hành động.','Xác suất là con số.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:sinhDem},
 {pha:4,f:sinhGan},
 {pha:4,f:sinhXayRa},
 {pha:4,f:sinhDem},
 {pha:4,f:()=>({loai:'chon',hoi:'Minh nói "Gieo xúc xắc" là một biến cố. Minh sai ở đâu?',opts:['Đó là phép thử; biến cố là sự kiện như "ra số chẵn"','Minh đúng','Đó là xác suất'],sai:['','Gieo là hành động.','Không phải.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Phép thử là',' ; biến cố là sự kiện.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['hành động','con số','kết luận'],sai:['','Không phải.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhGan},{pha:5,f:sinhXayRa}];
const SAO=[{pha:6,f:sinhGan},{pha:6,f:sinhDem},{pha:6,f:sinhXayRa},{pha:6,f:sinhGan}];
