them=r"""const sinhGhep=()=>{const X=mix([15,20,25,30,35,40,50,55,60,65,70,75]).filter((x,i,A)=>!A.slice(0,i).includes(90-x)).slice(0,3);const B=mix(X.map(x=>90-x));
 return{loai:'khay',ghep:1,hoi:'Tam giác vuông. Mỗi thẻ là một góc nhọn. Kéo tới **góc nhọn còn lại** của nó.',nhom:B.map(b=>b+'°'),the:mix(X.map(x=>[`Góc nhọn ${x}°`,B.indexOf(90-x)])),meo:'Lấy 90° trừ góc đã biết.',khen:'Đúng hết!',ly:QT}};
const sinhKhay=()=>{const T=[];for(let n=0;n<6;n++){const b=R(15,75),ok=n%2===0,c=ok?90-b:90-b+pick([-10,-5,5,10]);T.push([`«B» = ${b}°, «C» = ${c}°`,ok?0:1])}
 return{loai:'khay',hoi:'Tam giác ABC. Mỗi thẻ cho «B», «C». Tam giác có vuông tại A không? Kéo vào đúng ô.',nhom:['Vuông tại A','Không vuông'],the:mix(T),meo:'«B» + «C» = 90° thì «A» = 90°.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Hai góc nhọn của tam giác vuông',hoi:'Đọc kĩ thẻ này nhé.',hinh2:veTG(tgGoc(35,55),{goc:{A:{vuong:1},B:{t:'35°',mau:'lam'},C:{t:'55°',mau:'do'}}}),noi:'Tam giác ABC vuông tại A thì **«B» + «C» = 90°**.\\nBiết một góc nhọn, tính góc kia: **90° trừ góc đã biết**.\\nChẳng hạn: «B» = 35° thì «C» = 90° − 35° = 55°.'})}"
lam('h2-gv',them,[0,1,2,3,4,the,'{pha:2,f:sinhGhep}',5,6,7,'{pha:4,f:sinhKhay}',8,'{pha:4,f:sinhGhep}',9],'{pha:5,f:sinhKhay},{pha:5,f:sinhVG}','{pha:6,f:sinhVG},{pha:6,f:sinhKhay},{pha:6,f:sinhHai},{pha:6,f:sinhGhep}')
