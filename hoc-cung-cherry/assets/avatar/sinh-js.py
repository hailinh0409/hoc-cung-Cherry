# sinh docs/trang-ca-nhan/avatar-do.js: neo avatar + danh mục đồ (mã cũ giữ nguyên)
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
cat=json.load(open('catalog.json')); av=json.load(open('neo.json'))['av']
TEN={'a1':'Minh Anh','a2':'Quang','a3':'Khang','a4':'Thảo','a5':'Ngọc','a6':'Bảo','a7':'Linh','a8':'Huy'}
# [ảnh, slot, mã kiểu cũ (None = món mới), tên, giá, nhóm]   nhóm: cu / de-thuong / dang-gia / thu-thach
M=[
 ('len','hat','len','Mũ len',120,'cu'),('luoitrai','hat','luoitrai','Mũ lưỡi trai',150,'cu'),('beret','hat','beret','Mũ nồi',170,'cu'),
 ('no','hat','no','Nơ cài đầu',140,'cu'),('tiec','hat','tiec','Mũ sinh nhật',220,'cu'),('tainghe','hat','tainghe','Tai nghe',260,'cu'),
 ('canhquat','hat','canhquat','Mũ cánh quạt',320,'cu'),('caoboi','hat','caoboi','Mũ cao bồi',380,'cu'),('santa','hat','santa','Mũ ông già Noel',400,'cu'),
 ('daubep','hat','daubep','Mũ đầu bếp',450,'cu'),('totnghiep','hat','totnghiep','Mũ tốt nghiệp',600,'cu'),('viking','hat','viking','Mũ Viking',750,'cu'),
 ('vonghoa','hat','vonghoa','Vòng hoa',820,'cu'),('tiara','hat','tiara','Vương miện công chúa',1100,'cu'),('phuthuy','hat','phuthuy','Mũ phù thủy',1400,'cu'),
 ('chop','hat','chop','Mũ ảo thuật',1800,'cu'),('vuongmien','hat','vuongmien','Vương miện',2600,'cu'),
 ('tron','glass','tron','Kính tròn',130,'cu'),('vuong','glass','vuong','Kính vuông',160,'cu'),('motsach','glass','motsach','Kính mọt sách',200,'cu'),
 ('ram','glass','ram','Kính râm',300,'cu'),('tim','glass','tim','Kính trái tim',420,'cu'),('sao','glass','sao','Kính ngôi sao',520,'cu'),
 ('monocle','glass','monocle','Kính một mắt',700,'cu'),('boi','glass','boi','Kính bơi',900,'cu'),('3d','glass','3d','Kính 3D',450,'cu'),
 ('nobuom','acc','nobuom','Nơ con bướm',120,'cu'),('hoatai','acc','hoatai','Hoa cài tai',150,'cu'),('mieng','acc','mieng','Miếng dán má',180,'cu'),
 ('khan','acc','khan','Khăn quàng',260,'cu'),('daychuyen','acc','daychuyen','Dây chuyền',340,'cu'),('ria','acc','ria','Ria mép',380,'cu'),
 ('bandana','acc','bandana','Khăn bandana',560,'cu'),('huychuong','acc','huychuong','Huy chương',950,'cu'),
 ('k-tron','frame','tron','Khung tròn',150,'cu'),('k-netdut','frame','netdut','Khung nét đứt',200,'cu'),('k-kep','frame','kep','Khung đôi',320,'cu'),
 ('k-sao','frame','sao','Khung ngôi sao',600,'cu'),('k-tim','frame','tim','Khung trái tim',700,'cu'),('k-ngoc','frame','ngoc','Khung đá quý',1500,'cu'),
 ('k-caurong','frame','caurong','Khung cầu vồng',1200,'cu'),('k-nguyetque','frame','nguyetque','Vòng nguyệt quế',2200,'cu'),('k-bang','frame','bang','Khung băng giá',2000,'cu'),
 # đặc biệt cũ (mở bằng thành tích)
 ('cherry','hat','#hat-cherry','Mũ Cherry',0,'thu-thach','Chuỗi 14 ngày học'),
 ('vuongmien','hat','#hat-vuongmien-rank','Vương miện Kim Cương',0,'thu-thach','Lên bậc Kim Cương','kc'),
 ('huychuong','acc','#acc-huychuong-vang','Huy chương hoàn hảo',0,'thu-thach','10 màn 3 sao không sai','9'),
 ('k-lua','frame','#frame-lua','Khung lửa',0,'thu-thach','Chuỗi 7 ngày học'),
 ('k-tuan','frame','#frame-tuan','Khung quán quân tuần',0,'thu-thach','Đứng đầu bảng tiến bộ tuần'),
 # mới: dễ thương
 ('taimeo','hat',None,'Mũ tai mèo',350,'de-thuong'),('ech','hat',None,'Mũ ếch',450,'de-thuong'),('kepdau','hat',None,'Kẹp tóc dâu tây',280,'de-thuong'),
 ('bangdan','acc',None,'Băng dán má',150,'de-thuong'),('meocon','acc',None,'Mèo con trên vai',900,'de-thuong'),('huyhieu','acc',None,'Huy hiệu ngôi sao',240,'de-thuong'),
 ('n-anhdao','bg',None,'Nền hoa anh đào',900,'de-thuong'),
 # mới: đáng giá
 ('phale','hat',None,'Vương miện pha lê',3200,'dang-gia'),('haoquang','hat',None,'Hào quang thiên thần',2800,'dang-gia'),
 ('hacker','glass',None,'Kính tương lai',1600,'dang-gia'),('n-thienha','bg',None,'Nền thiên hà',2400,'dang-gia'),
 # mới: thử thách
 ('mupi','hat',None,'Mũ số π',0,'thu-thach','500 câu đúng'),('kinhlua','glass',None,'Kính lửa',0,'thu-thach','Đúng 20 câu liên tiếp'),
 ('nguyetquevang','hat',None,'Vòng nguyệt quế vàng',0,'thu-thach','Chuỗi 30 ngày học'),('huyhieusua','acc',None,'Huy hiệu Thợ sửa sai',0,'thu-thach','Gạch 50 câu khỏi danh sách câu sai'),
 ('k-thap','frame',None,'Khung đỉnh tháp',0,'thu-thach','Qua đỉnh 5 chủ đề'),('n-bangden','bg',None,'Nền bảng đen',0,'thu-thach','30 màn không sai câu nào'),
]
DO=[]
for r in M:
    anh,slot,cu,ten,gia,nhom=r[:6]; dk=r[6] if len(r)>6 else ''; mau=r[7] if len(r)>7 else ''
    c=cat.get(anh)
    if not c: print('THIEU',anh); continue
    o=dict(anh=anh,slot=slot,cu=cu,ten=ten,gia=gia,nhom=nhom,**c)
    # món nằm trên mặt bám theo mắt, món cài tóc bám theo đầu
    if anh in ('mieng','ria','bangdan'): o['loai']='mat'
    if anh in ('hoatai',): o['loai']='dau'
    if dk:o['dk']=dk
    if mau:o['codinh']=mau
    DO.append(o)
AV={k:dict(n=TEN[k],**v) for k,v in av.items()}
dong=',\n'.join(json.dumps(o,ensure_ascii=False,separators=(',',':')) for o in DO)
js='/* SINH TỰ ĐỘNG bởi sinh-js.py: neo avatar + danh mục đồ ảnh */\nconst AV='+json.dumps(AV,ensure_ascii=False)+';\nconst DO=[\n'+dong+'];\n'
open('D:/hoc-cung-cherry-moi/docs/trang-ca-nhan/avatar-do.js','w',encoding='utf8').write(js)
print(len(DO),'muc')
