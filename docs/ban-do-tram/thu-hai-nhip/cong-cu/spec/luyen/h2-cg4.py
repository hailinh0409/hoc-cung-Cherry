EX=r"""const hKP=()=>hvTG(HV.kp,['AB','AC','BC','AD','BD'],[['BAC',0],['BAD',0],['ABC',1],['ABD',1],['AB',2]]);
const lenGCG=()=>({loai:'sx',len:1,kl:'AC = AD',hinh:hKP(),hoi:'C, D nằm khác phía AB; «BAC» = «BAD», «ABC» = «ABD». Lập **sơ đồ đi lên** để có AC = AD.',the:['ΔABC = ΔABD (g.c.g)','«BAC» = «BAD», AB chung, «ABC» = «ABD»','Giả thiết; AB là cạnh chung'],meo:'Cạnh bằng nhau ⇐ hai tam giác bằng nhau ⇐ đủ góc – cạnh – góc.',khen:'Sơ đồ đúng!',ly:'AC = AD ⇐ ΔABC = ΔABD (g.c.g).'});
const sxGCG=()=>({loai:'sx',hinh:hKP(),hoi:'Chứng minh AC = AD (hình bên). Sắp xếp lời giải.',the:['Xét ΔABC và ΔABD có:','«BAC» = «BAD», «ABC» = «ABD» (giả thiết), AB là cạnh chung','Do đó ΔABC = ΔABD (g.c.g)','Suy ra AC = AD (hai cạnh tương ứng)'],meo:'Xét → các cặp bằng nhau → bằng nhau → suy ra.',khen:'Đúng thứ tự!',ly:QT});
"""
ITEMS=['{pha:4,f:lenGCG}','{pha:4,f:sxGCG}']
