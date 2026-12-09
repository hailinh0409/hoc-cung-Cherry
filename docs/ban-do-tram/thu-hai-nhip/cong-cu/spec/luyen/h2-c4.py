EX=r"""const HTG={A:[70,26],B:[226,26],C:[196,158],D:[40,158]};
const sxCCC=()=>({loai:'sx',hinh:hvTG(HTG,['AB','BC','CD','DA','BD'],[['AB',0],['CD',0],['AD',1],['BC',1],['BD',2]]),hoi:'Tứ giác ABCD có AB = CD, AD = BC. Chứng minh «ABD» = «CDB». Sắp xếp lời giải.',the:['Xét ΔABD và ΔCDB có:','AB = CD, AD = CB (giả thiết), BD là cạnh chung','Do đó ΔABD = ΔCDB (c.c.c)','Suy ra «ABD» = «CDB» (hai góc tương ứng)'],meo:'Xét → ba cặp → bằng nhau → suy ra.',khen:'Đúng thứ tự!',ly:QT});
const dsCCC=()=>dsKhay('ΔABC và ΔDEF có AB = DE, BC = EF.',[['Thêm AC = DF thì ΔABC = ΔDEF (c.c.c)',0],['Thêm CA = FD thì hai tam giác bằng nhau',0],['Thêm AC = DE thì ΔABC = ΔDEF',1],['Hai cặp cạnh bằng nhau là đủ để hai tam giác bằng nhau',1]],'');
"""
ITEMS=['{pha:4,f:sxCCC}','{pha:4,f:dsCCC}']
