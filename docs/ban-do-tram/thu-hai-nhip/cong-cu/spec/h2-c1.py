them=r"""const sinhGhep=()=>{const h=haiTG({...CS,t2:pick(['MNP','DEF','HIK'])}),T=[['Đỉnh A',0],['Cạnh BC',1],['«C»',2]];
 return{loai:'khay',ghep:1,hinh:h.hinh,hoi:'Hai tam giác bằng nhau. Kéo mỗi thẻ tới **phần tương ứng** của tam giác kia.',nhom:['Đỉnh '+h.tu.A,'Cạnh '+doiCanh(h.tu,'BC'),'«'+h.tu.C+'»'],the:mix(T),meo:'Góc cùng màu, cạnh cùng số gạch là tương ứng.',khen:'Đúng hết!',ly:QT}};
const sinhKhay=()=>{const h=haiTG({...CS,t2:pick(['MNP','DEF','HIK'])}),c=['AB','BC','CA'],T=[];
 c.forEach(x=>T.push([`${x} = ${doiCanh(h.tu,x)}`,0]));['A','B','C'].forEach(k=>T.push([`«${k}» = «${h.tu[k]}»`,1]));
 const x=pick(c),y=pick(c.filter(z=>z!==x));T.push([`${x} = ${doiCanh(h.tu,y)}`,2]);
 return{loai:'khay',hinh:h.hinh,hoi:'Hai tam giác bằng nhau. Mỗi thẻ là một đẳng thức. Kéo vào đúng ô.',nhom:['Cặp cạnh tương ứng','Cặp góc tương ứng','Sai: không tương ứng'],the:mix(T),meo:'Đếm số gạch của cạnh, nhìn màu của góc.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Phần tương ứng',hoi:'Đọc kĩ thẻ này nhé.',hinh2:haiTG({...CS,t2:'MNP'}).hinh,noi:'Hai tam giác bằng nhau thì **chồng khít** lên nhau.\\n• Hai đỉnh chồng lên nhau: **đỉnh tương ứng**.\\n• Hai cạnh chồng lên nhau: **cạnh tương ứng** (cùng số gạch).\\n• Hai góc chồng lên nhau: **góc tương ứng** (cùng màu).\\nCạnh tương ứng bằng nhau, góc tương ứng bằng nhau.'})}"
dem="{pha:1,f:()=>dien([['Số cặp cạnh bằng nhau: [0]'],['Số cặp góc bằng nhau: [1]']],[3,3],{hinh:haiTG({...CS,t2:'MNP'}).hinh,hoi:'Hai tam giác chồng khít. Đếm số cặp cạnh bằng nhau (cùng số gạch) và số cặp góc bằng nhau (cùng màu).',kiem:v=>v[0]==3&&v[1]==3?'':'Đếm lại: mỗi tam giác có 3 cạnh, 3 góc, cặp nào cũng chồng khít.',khen:'Đúng! 3 cặp cạnh và 3 cặp góc.',ly:QT})}"
lam('h2-c1',them,[0,1,dem,2,4,the,'{pha:2,f:sinhGhep}',5,6,'{pha:4,f:sinhKhay}',7,8,'{pha:4,f:sinhGhep}',9],'{pha:5,f:sinhKhay},{pha:5,f:sinhCanh}','{pha:6,f:sinhDinh},{pha:6,f:sinhKhay},{pha:6,f:sinhGoc},{pha:6,f:sinhGhep}')
