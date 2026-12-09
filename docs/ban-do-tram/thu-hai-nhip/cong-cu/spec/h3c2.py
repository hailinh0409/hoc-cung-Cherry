them=r"""const sinhKhay=()=>{const [a,b]=hai(),In=[];for(let x=a-b+1;x<a+b;x++)In.push(x);const Out=[a-b,a+b,a+b+R(1,3),Math.max(1,a-b-R(1,2))].filter((x,i,A)=>x>0&&A.indexOf(x)===i);
 const T=[...mix(In).slice(0,3).map(x=>[x+' cm',0]),...mix(Out).slice(0,3).map(x=>[x+' cm',1])];
 return{loai:'khay',hoi:`Tam giác có hai cạnh ${a} cm và ${b} cm. Cạnh thứ ba có thể dài bao nhiêu? Kéo vào đúng ô.`,nhom:['Có thể','Không thể'],the:mix(T),meo:`Cạnh thứ ba nằm giữa ${a} − ${b} = ${a-b} và ${a} + ${b} = ${a+b}, không bằng hai số đó.`,khen:'Đúng hết!',ly:QT}};
"""
re0="{pha:0,f:()=>({loai:'meo',mau:['Ba đoạn lập được tam giác khi tổng hai đoạn nhỏ',' đoạn lớn nhất.'],hoi:'Nhớ lại. Điền chỗ trống.',opts:['lớn hơn','bằng','nhỏ hơn'],sai:['','Bằng thì ba đoạn nằm thẳng hàng.','Ngược lại.'],khen:'Đúng!',ly:'Lớn hơn.'})}"
the="{pha:2,f:()=>({loai:'the',tieu:'Khoảng của cạnh thứ ba',hoi:'Đọc kĩ thẻ này nhé.',noi:'Tam giác có hai cạnh a và b (a lớn hơn b). Cạnh thứ ba x:\\n**a − b < x < a + b**.\\nChẳng hạn: hai cạnh 7 cm và 3 cm thì 4 < x < 10.\\nx không được bằng 4 hay 10.'})}"
lam('h3c2',them,[re0,1,2,3,the,'{pha:2,f:sinhKhay}',4,5,6,'{pha:4,f:sinhKhay}',7,8,9],'{pha:5,f:sinhKhay},{pha:5,f:sinhKhoang}','{pha:6,f:sinhKhoang},{pha:6,f:sinhKhay},{pha:6,f:sinhLon},{pha:6,f:sinhCan}')
