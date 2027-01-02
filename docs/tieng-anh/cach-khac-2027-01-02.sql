-- Thêm \cachkhac (thứ tự khác cũng đúng) cho 48 câu xếp từ Tiếng Anh. Thầy duyệt 02/01/2027.
-- Chạy SAU khi bản app đọc được \cachkhac đã lên. Chỉ chèn thêm dòng, bản cũ lưu ở ban_truoc; chạy lại không chèn trùng.
-- a6-u1: 4 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{brother} \dien{sometimes} \dien{cooks} \dien{dinner}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{brother} \dien{sometimes} \dien{cooks} \dien{dinner}
\cachkhac{My brother cooks dinner sometimes}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{He} \dien{never} \dien{goes} \dien{to} \dien{school} \dien{late}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{He} \dien{never} \dien{goes} \dien{to} \dien{school} \dien{late}
\cachkhac{He never goes late to school}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{new} \dien{classmates} \dien{are} \dien{kind} \dien{and} \dien{friendly}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{new} \dien{classmates} \dien{are} \dien{kind} \dien{and} \dien{friendly}
\cachkhac{My new classmates are friendly and kind}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{sometimes} \dien{have} \dien{lunch} \dien{in} \dien{the} \dien{canteen}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{sometimes} \dien{have} \dien{lunch} \dien{in} \dien{the} \dien{canteen}
\cachkhac{We have lunch in the canteen sometimes}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{brother} \dien{sometimes} \dien{cooks} \dien{dinner}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{He} \dien{never} \dien{goes} \dien{to} \dien{school} \dien{late}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{new} \dien{classmates} \dien{are} \dien{kind} \dien{and} \dien{friendly}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{sometimes} \dien{have} \dien{lunch} \dien{in} \dien{the} \dien{canteen}
\end{exdien}')>0);
-- a6-u2: 2 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{bedroom} \dien{is} \dien{small} \dien{but} \dien{tidy}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{bedroom} \dien{is} \dien{small} \dien{but} \dien{tidy}
\cachkhac{My bedroom is tidy but small}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{lamp} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bed}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{lamp} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bed}
\cachkhac{The bed is next to the lamp}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{bedroom} \dien{is} \dien{small} \dien{but} \dien{tidy}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{lamp} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bed}
\end{exdien}')>0);
-- a6-u3: 3 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Her} \dien{hair} \dien{is} \dien{long} \dien{and} \dien{straight}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Her} \dien{hair} \dien{is} \dien{long} \dien{and} \dien{straight}
\cachkhac{Her hair is straight and long}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{best friend} \dien{is} \dien{kind} \dien{and} \dien{funny}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{best friend} \dien{is} \dien{kind} \dien{and} \dien{funny}
\cachkhac{My best friend is funny and kind}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{classmates} \dien{are} \dien{friendly} \dien{and} \dien{creative}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{classmates} \dien{are} \dien{friendly} \dien{and} \dien{creative}
\cachkhac{My classmates are creative and friendly}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Her} \dien{hair} \dien{is} \dien{long} \dien{and} \dien{straight}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{best friend} \dien{is} \dien{kind} \dien{and} \dien{funny}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{classmates} \dien{are} \dien{friendly} \dien{and} \dien{creative}
\end{exdien}')>0);
-- a6-u4: 13 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{There} \dien{is} \dien{a} \dien{bakery} \dien{near} \dien{my} \dien{house}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{There} \dien{is} \dien{a} \dien{bakery} \dien{near} \dien{my} \dien{house}
\cachkhac{There is a house near my bakery}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{post office} \dien{is} \dien{near} \dien{the} \dien{railway station}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{post office} \dien{is} \dien{near} \dien{the} \dien{railway station}
\cachkhac{The railway station is near the post office}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{street} \dien{is} \dien{narrow} \dien{and} \dien{noisy}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{street} \dien{is} \dien{narrow} \dien{and} \dien{noisy}
\cachkhac{My street is noisy and narrow}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{seafood} \dien{here} \dien{is} \dien{very} \dien{delicious}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{seafood} \dien{here} \dien{is} \dien{very} \dien{delicious}
\cachkhac{The seafood is very delicious here}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{park} \dien{is} \dien{quiet} \dien{in} \dien{the} \dien{morning}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{park} \dien{is} \dien{quiet} \dien{in} \dien{the} \dien{morning}
\cachkhac{The park in the morning is quiet}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\cachkhac{The bakery is next to the pharmacy}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{film} \dien{is} \dien{more} \dien{exciting} \dien{than} \dien{that} \dien{one}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{film} \dien{is} \dien{more} \dien{exciting} \dien{than} \dien{that} \dien{one}
\cachkhac{This one is more exciting than that film}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{weather} \dien{today} \dien{is} \dien{worse} \dien{than} \dien{yesterday}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{weather} \dien{today} \dien{is} \dien{worse} \dien{than} \dien{yesterday}
\cachkhac{The weather is worse today than yesterday}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{streets} \dien{are} \dien{busy} \dien{and} \dien{crowded}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{streets} \dien{are} \dien{busy} \dien{and} \dien{crowded}
\cachkhac{The streets are crowded and busy}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{house} \dien{is} \dien{between} \dien{the} \dien{bakery} \dien{and} \dien{the bank}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{house} \dien{is} \dien{between} \dien{the} \dien{bakery} \dien{and} \dien{the bank}
\cachkhac{My house is between the bank and the bakery}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{bus stop} \dien{is} \dien{in} \dien{front} \dien{of} \dien{the} \dien{school}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{bus stop} \dien{is} \dien{in} \dien{front} \dien{of} \dien{the} \dien{school}
\cachkhac{The school is in front of the bus stop}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Living} \dien{in} \dien{the} \dien{city} \dien{is} \dien{more} \dien{exciting}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Living} \dien{in} \dien{the} \dien{city} \dien{is} \dien{more} \dien{exciting}
\cachkhac{Living is more exciting in the city}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\cachkhac{The bakery is next to the pharmacy}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{There} \dien{is} \dien{a} \dien{bakery} \dien{near} \dien{my} \dien{house}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{post office} \dien{is} \dien{near} \dien{the} \dien{railway station}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{street} \dien{is} \dien{narrow} \dien{and} \dien{noisy}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{seafood} \dien{here} \dien{is} \dien{very} \dien{delicious}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{park} \dien{is} \dien{quiet} \dien{in} \dien{the} \dien{morning}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{film} \dien{is} \dien{more} \dien{exciting} \dien{than} \dien{that} \dien{one}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{weather} \dien{today} \dien{is} \dien{worse} \dien{than} \dien{yesterday}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{streets} \dien{are} \dien{busy} \dien{and} \dien{crowded}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{My} \dien{house} \dien{is} \dien{between} \dien{the} \dien{bakery} \dien{and} \dien{the bank}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{bus stop} \dien{is} \dien{in} \dien{front} \dien{of} \dien{the} \dien{school}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Living} \dien{in} \dien{the} \dien{city} \dien{is} \dien{more} \dien{exciting}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{pharmacy} \dien{is} \dien{next} \dien{to} \dien{the} \dien{bakery}
\end{exdien}')>0);
-- a7-u2: 4 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{eat} \dien{healthy} \dien{food} \dien{and} \dien{exercise}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{eat} \dien{healthy} \dien{food} \dien{and} \dien{exercise}
\cachkhac{We exercise and eat healthy food}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{People} \dien{in} \dien{the} \dien{countryside} \dien{have} \dien{less} \dien{stress}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{People} \dien{in} \dien{the} \dien{countryside} \dien{have} \dien{less} \dien{stress}
\cachkhac{People have less stress in the countryside}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Lan} \dien{and} \dien{Mai} \dien{walk} \dien{to} \dien{school}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Lan} \dien{and} \dien{Mai} \dien{walk} \dien{to} \dien{school}
\cachkhac{Mai and Lan walk to school}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Do} \dien{more} \dien{exercise} \dien{and} \dien{eat} \dien{less} \dien{sugar}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Do} \dien{more} \dien{exercise} \dien{and} \dien{eat} \dien{less} \dien{sugar}
\cachkhac{Do exercise more and eat less sugar}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{eat} \dien{healthy} \dien{food} \dien{and} \dien{exercise}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{People} \dien{in} \dien{the} \dien{countryside} \dien{have} \dien{less} \dien{stress}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Lan} \dien{and} \dien{Mai} \dien{walk} \dien{to} \dien{school}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Do} \dien{more} \dien{exercise} \dien{and} \dien{eat} \dien{less} \dien{sugar}
\end{exdien}')>0);
-- a7-u3: 1 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The kids} \dien{in} \dien{the village} \dien{were} \dien{very} \dien{happy}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The kids} \dien{in} \dien{the village} \dien{were} \dien{very} \dien{happy}
\cachkhac{The kids were very happy in the village}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The kids} \dien{in} \dien{the village} \dien{were} \dien{very} \dien{happy}
\end{exdien}')>0);
-- a7-u4: 1 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{test} \dien{isn''t} \dien{as} \dien{hard} \dien{as} \dien{that} \dien{one}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{test} \dien{isn''t} \dien{as} \dien{hard} \dien{as} \dien{that} \dien{one}
\cachkhac{This one isn''t as hard as that test}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{This} \dien{test} \dien{isn''t} \dien{as} \dien{hard} \dien{as} \dien{that} \dien{one}
\end{exdien}')>0);
-- a7-u5: 2 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{have} \dien{toast} \dien{and} \dien{milk} \dien{for} \dien{breakfast}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{have} \dien{toast} \dien{and} \dien{milk} \dien{for} \dien{breakfast}
\cachkhac{I have milk and toast for breakfast}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Some} \dien{people} \dien{enjoy} \dien{cooking} \dien{at} \dien{home}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Some} \dien{people} \dien{enjoy} \dien{cooking} \dien{at} \dien{home}
\cachkhac{Some people at home enjoy cooking}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{have} \dien{toast} \dien{and} \dien{milk} \dien{for} \dien{breakfast}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Some} \dien{people} \dien{enjoy} \dien{cooking} \dien{at} \dien{home}
\end{exdien}')>0);
-- a9-u1: 7 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(replace(replace(replace(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Firefighters} \dien{put} \dien{out} \dien{fires} \dien{quickly}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Firefighters} \dien{put} \dien{out} \dien{fires} \dien{quickly}
\cachkhac{Firefighters quickly put out fires}
\cachkhac{Firefighters put fires out quickly}
\cachkhac{Firefighters quickly put fires out}
\end{exdien}'),'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Please} \dien{turn} \dien{off} \dien{the} \dien{fan}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Please} \dien{turn} \dien{off} \dien{the} \dien{fan}
\cachkhac{Please turn the fan off}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Don''t} \dien{give} \dien{up} \dien{your} \dien{dream}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Don''t} \dien{give} \dien{up} \dien{your} \dien{dream}
\cachkhac{Don''t give your dream up}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Look} \dien{up} \dien{new} \dien{words} \dien{in} \dien{the} \dien{dictionary}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Look} \dien{up} \dien{new} \dien{words} \dien{in} \dien{the} \dien{dictionary}
\cachkhac{Look new words up in the dictionary}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{artisans} \dien{found} \dien{out} \dien{the} \dien{truth}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{artisans} \dien{found} \dien{out} \dien{the} \dien{truth}
\cachkhac{The artisans found the truth out}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Many} \dien{people} \dien{here} \dien{live} \dien{on} \dien{making} \dien{silk}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Many} \dien{people} \dien{here} \dien{live} \dien{on} \dien{making} \dien{silk}
\cachkhac{Many people live on making silk here}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Artisans} \dien{pass} \dien{down} \dien{their} \dien{skills} \dien{to} \dien{their} \dien{children}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Artisans} \dien{pass} \dien{down} \dien{their} \dien{skills} \dien{to} \dien{their} \dien{children}
\cachkhac{Artisans pass their skills down to their children}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Firefighters} \dien{put} \dien{out} \dien{fires} \dien{quickly}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Please} \dien{turn} \dien{off} \dien{the} \dien{fan}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Don''t} \dien{give} \dien{up} \dien{your} \dien{dream}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Look} \dien{up} \dien{new} \dien{words} \dien{in} \dien{the} \dien{dictionary}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{artisans} \dien{found} \dien{out} \dien{the} \dien{truth}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Many} \dien{people} \dien{here} \dien{live} \dien{on} \dien{making} \dien{silk}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{Artisans} \dien{pass} \dien{down} \dien{their} \dien{skills} \dien{to} \dien{their} \dien{children}
\end{exdien}')>0);
-- a9-u2: 4 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{crime rate} \dien{in} \dien{my city} \dien{is} \dien{low}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{crime rate} \dien{in} \dien{my city} \dien{is} \dien{low}
\cachkhac{The crime rate is low in my city}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{in the city} \dien{is getting} \dien{more and more} \dien{expensive}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{in the city} \dien{is getting} \dien{more and more} \dien{expensive}
\cachkhac{Life is getting more and more expensive in the city}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{got stuck} \dien{in} \dien{a traffic jam} \dien{for} \dien{an hour}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{got stuck} \dien{in} \dien{a traffic jam} \dien{for} \dien{an hour}
\cachkhac{We got stuck for an hour in a traffic jam}
\end{exdien}'),'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{metro} \dien{is} \dien{packed} \dien{at} \dien{rush hour}
\end{exdien}','\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{metro} \dien{is} \dien{packed} \dien{at} \dien{rush hour}
\cachkhac{The metro at rush hour is packed}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{crime rate} \dien{in} \dien{my city} \dien{is} \dien{low}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{in the city} \dien{is getting} \dien{more and more} \dien{expensive}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{got stuck} \dien{in} \dien{a traffic jam} \dien{for} \dien{an hour}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{3}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{metro} \dien{is} \dien{packed} \dien{at} \dien{rush hour}
\end{exdien}')>0);
-- a9-u3: 2 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Turn} \dien{off} \dien{your} \dien{phone} \dien{to} \dien{concentrate}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Turn} \dien{off} \dien{your} \dien{phone} \dien{to} \dien{concentrate}
\cachkhac{Turn your phone off to concentrate}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Would} \dien{you} \dien{mind} \dien{turning} \dien{off} \dien{the} \dien{light}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Would} \dien{you} \dien{mind} \dien{turning} \dien{off} \dien{the} \dien{light}
\cachkhac{Would you mind turning the light off}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{Turn} \dien{off} \dien{your} \dien{phone} \dien{to} \dien{concentrate}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Would} \dien{you} \dien{mind} \dien{turning} \dien{off} \dien{the} \dien{light}
\end{exdien}')>0);
-- a9-u4: 1 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{was} \dien{simple} \dien{and} \dien{basic}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{was} \dien{simple} \dien{and} \dien{basic}
\cachkhac{Life was basic and simple}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{Life} \dien{was} \dien{simple} \dien{and} \dien{basic}
\end{exdien}')>0);
-- a9-u5: 4 câu
UPDATE ltt_topics SET ban_truoc=source, source=replace(replace(replace(replace(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{have} \dien{visited} \dien{Hội} \dien{An} \dien{twice}
\end{exdien}','\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{have} \dien{visited} \dien{Hội} \dien{An} \dien{twice}
\cachkhac{We have twice visited Hội An}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{set} \dien{up} \dien{our} \dien{tent} \dien{near} \dien{the} \dien{lake}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{set} \dien{up} \dien{our} \dien{tent} \dien{near} \dien{the} \dien{lake}
\cachkhac{We set our tent up near the lake}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{felt} \dien{nervous} \dien{but} \dien{very} \dien{excited}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{felt} \dien{nervous} \dien{but} \dien{very} \dien{excited}
\cachkhac{I felt very excited but nervous}
\end{exdien}'),'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{scenery} \dien{here} \dien{is} \dien{really} \dien{brilliant}
\end{exdien}','\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{scenery} \dien{here} \dien{is} \dien{really} \dien{brilliant}
\cachkhac{The scenery is really brilliant here}
\end{exdien}') WHERE instr(source,'\cachkhac{')=0 AND (instr(source,'\begin{exdien}
\muc{1}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{have} \dien{visited} \dien{Hội} \dien{An} \dien{twice}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{We} \dien{set} \dien{up} \dien{our} \dien{tent} \dien{near} \dien{the} \dien{lake}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{I} \dien{felt} \dien{nervous} \dien{but} \dien{very} \dien{excited}
\end{exdien}')>0 OR instr(source,'\begin{exdien}
\muc{2}
Sắp xếp thành câu hoàn chỉnh: \dien{The} \dien{scenery} \dien{here} \dien{is} \dien{really} \dien{brilliant}
\end{exdien}')>0);
