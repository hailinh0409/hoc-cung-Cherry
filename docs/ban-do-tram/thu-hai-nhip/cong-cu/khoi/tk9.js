const QT='Trên biểu đồ đoạn thẳng: đoạn đi **lên** là **tăng**, đoạn đi **xuống** là **giảm**, đoạn **nằm ngang** là **không đổi**. Đoạn càng dốc thì thay đổi càng nhiều.';
const X=['2019','2020','2021','2022','2023','2024'];
const sinhDoan=()=>{const Y=X.map(()=>R(6,15)*10),i=R(0,4);if(Y[i]===Y[i+1])Y[i+1]+=10;const t=Y[i+1]>Y[i];return{loai:'chon',hinh:duong(X,Y,{dv:'HS'}),hoi:`Số học sinh từ năm ${X[i]} đến năm ${X[i+1]} thay đổi thế nào?`,opts:t?['Tăng','Giảm','Không đổi']:['Giảm','Tăng','Không đổi'],sai:['','Xem đoạn thẳng đi lên hay đi xuống.','Đoạn không nằm ngang.'],khen:'Đúng!',ly:`${Y[i]} → ${Y[i+1]}.`}};
const sinhDoc=()=>{const Y=X.map(()=>R(6,15)*10);let b=0,k=0;for(let i=0;i<5;i++){const d=Y[i+1]-Y[i];if(d>b){b=d;k=i}}if(b<=0)return sinhDoc();return{loai:'chon',hinh:duong(X,Y,{dv:'HS'}),hoi:'Giai đoạn nào số học sinh **tăng nhiều nhất**?',opts:[`${X[k]}–${X[k+1]}`,...mix([0,1,2,3,4].filter(i=>i!==k)).slice(0,2).map(i=>`${X[i]}–${X[i+1]}`)],sai:['','Tìm đoạn đi lên dốc nhất.','Tìm đoạn đi lên dốc nhất.'],khen:'Đúng!',ly:`Tăng ${b} học sinh.`}};
const sinhXH=()=>{const k=pick([0,1]),Y=k?[40,55,60,70,85,90]:[90,80,70,72,60,50];return{loai:'chon',hinh:duong(X,Y,{dv:'HS'}),hoi:'Nhìn chung, cả giai đoạn có xu hướng gì?',opts:k?['Tăng dần','Giảm dần','Không đổi']:['Giảm dần (có lúc tăng nhẹ)','Tăng dần','Không đổi'],sai:['','So sánh đầu và cuối, xem phần lớn các đoạn.','Có thay đổi rõ.'],khen:'Đúng!',ly:QT}};
const Y0=[60,75,75,90,80,110];
const DAY=[
 {pha:0,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Nhớ lại: năm 2022 có bao nhiêu học sinh?',opts:['90','75','80'],sai:['','Đó là 2020 hoặc 2021.','Đó là 2023.'],khen:'Đúng!',ly:'90.'})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Từ 2019 đến 2020, đoạn thẳng đi lên. Số học sinh thế nào?',opts:['Tăng','Giảm','Không đổi'],sai:['','Đi lên là tăng.','Có thay đổi.'],khen:'Đúng! 60 → 75.',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Từ 2020 đến 2021 đoạn thẳng nằm ngang. Nghĩa là?',opts:['Không đổi','Tăng','Giảm'],sai:['','75 → 75.','75 → 75.'],khen:'Đúng!',ly:QT})},
 {pha:1,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Từ 2022 đến 2023 thì sao?',opts:['Giảm','Tăng','Không đổi'],sai:['','Đoạn đi xuống.','90 → 80.'],khen:'Đúng!',ly:QT})},
 {pha:2,f:()=>({loai:'meo',mau:['Đoạn thẳng đi lên là',' .'],hoi:'Gọi tên. Điền chỗ trống.',opts:['tăng','giảm','không đổi'],sai:['','Đi xuống mới là giảm.','Nằm ngang mới là không đổi.'],khen:'Đúng!',ly:QT})},
 {pha:3,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Cherry mô tả: "Nhìn chung số học sinh tăng; riêng 2020–2021 không đổi và 2022–2023 giảm nhẹ". Giai đoạn tăng nhiều nhất là?',opts:['2023–2024','2019–2020','2021–2022'],sai:['','Tăng 15, chưa nhiều nhất.','Tăng 15, chưa nhiều nhất.'],khen:'Đúng! Tăng 30.',ly:QT})},
 {pha:4,f:sinhDoan},
 {pha:4,f:sinhDoc},
 {pha:4,f:sinhXH},
 {pha:4,f:()=>({loai:'chon',hinh:duong(X,Y0,{dv:'HS'}),hoi:'Minh nói: "2023 có 80 học sinh, ít hơn 2022, nên trường đang giảm dần". Minh sai ở đâu?',opts:['Chỉ nhìn một đoạn; cả giai đoạn vẫn tăng','Minh đúng','2023 có 110 học sinh'],sai:['','2024 lại tăng lên 110.','110 là năm 2024.'],khen:'Đúng!',ly:QT})},
 {pha:4,ten:'Mẹo',f:()=>({loai:'meo',mau:['Đoạn càng',' thì thay đổi càng nhiều.'],hoi:'Điền chỗ trống trong **mẹo**.',opts:['dốc','dài','đậm'],sai:['','Độ dài còn phụ thuộc khoảng cách mốc.','Không phải.'],khen:'Nhớ nhé! Mẹo đã vào **Sổ tay**.',ly:QT})}];
const KHEP=[{pha:5,f:sinhDoan},{pha:5,f:sinhDoc}];
const SAO=[{pha:6,f:sinhDoan},{pha:6,f:sinhXH},{pha:6,f:sinhDoc},{pha:6,f:sinhDoan}];
