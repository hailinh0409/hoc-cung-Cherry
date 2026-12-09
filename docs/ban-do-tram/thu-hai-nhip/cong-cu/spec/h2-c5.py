them=r"""const sinhKhay=()=>{const D=[['«BAC» = «DAC»',0],['«BCA» = «DCA»',0],['«ABC» = «ADC»',0],['«BCA» = «DAC»',1],['«BAC» = «DCA»',1],['«ABC» = «DAC»',1]];
 return{loai:'khay',hinh:veDieu(),hoi:'AB = AD, CB = CD nên ΔABC = ΔADC. Cặp góc nào là góc tương ứng? Kéo vào đúng ô.',nhom:['Góc tương ứng','Không tương ứng'],the:mix(D),meo:'A ↔ A, B ↔ D, C ↔ C. Thay từng chữ.',khen:'Đúng hết!',ly:QT}};
"""
the="{pha:2,f:()=>({loai:'the',tieu:'Chứng minh hai góc bằng nhau',hoi:'Đọc kĩ thẻ này nhé.',noi:'Muốn chứng minh hai góc (hoặc hai đoạn) bằng nhau:\\n1. Tìm hai tam giác chứa hai góc đó.\\n2. Chứng minh hai tam giác bằng nhau.\\n3. Suy ra hai **góc tương ứng** bằng nhau.'})}"
sx="{pha:3,f:()=>({loai:'sx',hinh:veDieu().replace('<svg','<svg style=\"max-height:130px\"'),hoi:'Xem mẫu: chứng minh «BAC» = «DAC». Xếp các bước.',the:DONG,meo:'Có → Nên (bằng nhau) → Suy ra (góc tương ứng).',khen:'Đúng!',ly:DONG.join('; ')+'.'})}"
lam('h2-c5',them,[0,1,2,3,4,the,'{pha:2,f:sinhKhay}',sx,6,7,8,'{pha:4,f:sinhKhay}',9,10],'{pha:5,f:sinhKhay},{pha:5,f:sinhTinh}','{pha:6,f:sinhSai},{pha:6,f:sinhKhay},{pha:6,f:sinhTinh},{pha:6,f:sinhTGcap}')
