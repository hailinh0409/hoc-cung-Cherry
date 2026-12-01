-- Kho Thi đấu: các đợt NHÁP (status draft). Chạy một lần; dòng nào slug đã có thì bỏ qua.
begin;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop6-c4-kho-thi-dau-chuong-4-hinh-phang-dot-1', 'Kho Thi đấu · Chương 4. Một số hình phẳng trong thực tiễn · đợt 1', '6', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Một số hình phẳng trong thực tiễn · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Lục giác đều $ABCDEF$ có bao nhiêu đường chéo chính?
\choice{\True $3$}
{$6$ \sai{Mỗi đường chéo chính nối hai đỉnh đối diện, tức là dùng hai trong sáu đỉnh. Chỉ có $AD$, $BE$, $CF$.}}
{$2$ \sai{Còn thiếu một đường. Ba đường chéo chính là $AD$, $BE$, $CF$.}}
{$9$ \sai{$9$ là số tất cả các đường chéo. Đường chéo chính chỉ nối hai đỉnh đối diện.}}
\loigiai{Đường chéo chính nối hai đỉnh đối diện. Lục giác đều $ABCDEF$ có ba đường chéo chính $AD$, $BE$, $CF$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hai đường chéo của hình chữ nhật bằng nhau.}
{Hai đường chéo của hình bình hành luôn bằng nhau. \sai{Hình bình hành chỉ có hai đường chéo cắt nhau tại trung điểm mỗi đường; chúng thường dài khác nhau.}}
{\True Hai đường chéo của hình thang cân bằng nhau.}
{Hai đường chéo của hình thoi luôn bằng nhau. \sai{Hình thoi có hai đường chéo vuông góc; hình thoi "dẹt" có một đường chéo dài, một đường chéo ngắn.}}
\loigiai{Hình chữ nhật và hình thang cân có hai đường chéo bằng nhau. Hình bình hành, hình thoi nói chung có hai đường chéo dài khác nhau.}
\end{extf}

\begin{ex}
Việc nào sau đây cần tính diện tích?
\choice{\True Tính số viên gạch cần để lát kín nền nhà.}
{Tính chiều dài dây đèn quấn đúng một vòng quanh mép bàn. \sai{Dây đèn chạy quanh mép bàn, đó là chu vi.}}
{Tính số mét lưới để rào kín xung quanh mảnh vườn. \sai{Lưới rào chạy quanh đường bao của vườn, đó là chu vi.}}
{Tính độ dài nẹp viền quanh một khung tranh. \sai{Nẹp viền chạy quanh đường bao của khung, đó là chu vi.}}
\loigiai{Lát kín nền nhà là phủ cả phần bên trong nên cần diện tích. Ba việc còn lại đều đo đường bao quanh hình, tức là chu vi.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(3, 9)
Một mảnh bìa hình vuông có diện tích ${{4*k*k}}\ \mathrm{cm}^2$. Cạnh của mảnh bìa dài bao nhiêu xăng-ti-mét?
\shortans{{{2*k}}}
\saithuong{{{k*k}}}{Đó là lấy diện tích chia cho $4$, như khi tính cạnh từ chu vi. Cạnh hình vuông là số nhân với chính nó bằng diện tích.}
\saithuong{{{2*k*k}}}{Diện tích hình vuông là cạnh nhân cạnh, không phải cạnh nhân $2$.}
\loigiai{Diện tích hình vuông bằng cạnh nhân cạnh. ${{2*k}}\cdot{{2*k}}={{4*k*k}}$ nên cạnh dài ${{2*k}}$ cm.}
\end{exfb}

\begin{ex}
Tứ giác nào sau đây chỉ có một cặp cạnh đối song song?
\choice{\True Hình thang cân}
{Hình bình hành \sai{Hình bình hành có hai cặp cạnh đối song song.}}
{Hình chữ nhật \sai{Hình chữ nhật có hai cặp cạnh đối song song.}}
{Hình thoi \sai{Hình thoi có hai cặp cạnh đối song song.}}
\loigiai{Hình thang cân chỉ có hai đáy song song; hai cạnh bên không song song. Hình bình hành, hình chữ nhật, hình thoi đều có hai cặp cạnh đối song song.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(2, 9)
Ghép $6$ tam giác đều bằng nhau, mỗi tam giác có chu vi ${{3*a}}$ cm, thành một lục giác đều. Chu vi lục giác đều là
\choice{\True ${{6*a}}$ cm}
{${{18*a}}$ cm \sai{Không cộng chu vi của $6$ tam giác. Các cạnh chung nằm bên trong lục giác, không thuộc đường bao.}}
{${{3*a}}$ cm \sai{Lục giác đều có $6$ cạnh, mỗi cạnh bằng cạnh tam giác.}}
{${{12*a}}$ cm \sai{Đó là tổng $6$ cạnh lục giác và $6$ đoạn từ tâm ra đỉnh. Chu vi chỉ tính đường bao.}}
\loigiai{Cạnh mỗi tam giác đều là ${{3*a}}:3={{a}}$ (cm). Mỗi cạnh lục giác đều là một cạnh tam giác nên chu vi lục giác là $6\cdot{{a}}={{6*a}}$ (cm).}
\end{ex}

\man{2}{Thông hiểu}

\begin{exfb}
%@ a = ngaunhien(2, 15)
Hình bên gồm một hình vuông cạnh ${{a}}$ cm và một tam giác đều có một cạnh là cạnh trên của hình vuông. Tính chu vi của hình đó (đơn vị cm).
\begin{tikzpicture}
\draw[thick] (0,0)--(4.6,0)--(4.6,4.6)--(2.3,8.58)--(0,4.6)--cycle;
\draw[dashed] (0,4.6)--(4.6,4.6);
\node[below] at (2.3,0) {$a$};
\node[left] at (0,2.3) {$a$};
\node[right] at (4.6,2.3) {$a$};
\node[above left] at (1.15,6.59) {$a$};
\node[above right] at (3.45,6.59) {$a$};
\end{tikzpicture}
\shortans{{{5*a}}}
\saithuong{{{7*a}}}{Không cộng chu vi hình vuông với chu vi tam giác. Cạnh chung (nét đứt) nằm bên trong hình.}
\saithuong{{{6*a}}}{Đường bao gồm $3$ cạnh hình vuông và $2$ cạnh tam giác, tất cả $5$ đoạn.}
\loigiai{Đường bao của hình gồm $3$ cạnh của hình vuông và $2$ cạnh của tam giác đều, mỗi đoạn dài ${{a}}$ cm. Chu vi là $5\cdot{{a}}={{5*a}}$ (cm).}
\end{exfb}

\begin{ex}
%@ k = ngaunhien(3, 9)
%@ dieukien: k != 4
Nếu cạnh của một hình vuông tăng lên gấp ${{k}}$ lần thì diện tích của nó tăng lên gấp
\choice{\True ${{k*k}}$ lần}
{${{k}}$ lần \sai{Diện tích là cạnh nhân cạnh; cả hai thừa số đều gấp ${{k}}$ lần.}}
{${{2*k}}$ lần \sai{Hai thừa số cùng gấp ${{k}}$ lần thì tích gấp ${{k}}\cdot{{k}}$ lần, không phải ${{k}}+{{k}}$.}}
{${{4*k}}$ lần \sai{Không nhân với $4$ như tính chu vi. Diện tích là cạnh nhân cạnh.}}
\loigiai{Hình vuông cạnh $a$ có diện tích $a\cdot a$. Cạnh mới là ${{k}}\cdot a$ nên diện tích mới là $({{k}}\cdot a)\cdot({{k}}\cdot a)={{k*k}}\cdot a\cdot a$, gấp ${{k*k}}$ lần.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(3, 8)
%@ b = ngaunhien(5, 16)
%@ c = ngaunhien(3, 12)
%@ dieukien: b > a && 2*c > b - a
Hình thang cân $ABCD$ ($AB$ song song với $CD$) có chu vi ${{a+b+2*c}}$ cm, đáy $AB={{a}}$ cm, đáy $CD={{b}}$ cm. Tính độ dài cạnh bên $AD$ (đơn vị cm).
\shortans{{{c}}}
\saithuong{{{2*c}}}{Đó là tổng hai cạnh bên. Hai cạnh bên bằng nhau nên phải chia đôi.}
\loigiai{$AD+BC={{a+b+2*c}}-{{a}}-{{b}}={{2*c}}$ (cm). Hai cạnh bên của hình thang cân bằng nhau nên $AD={{2*c}}:2={{c}}$ (cm).}
\end{exfb}

\begin{exmatch}
Nối mỗi hình với diện tích của nó.
\pair{Hình vuông cạnh $6$ cm}{$36\ \mathrm{cm}^2$}
\pair{Hình bình hành có một cạnh $6$ cm, chiều cao ứng với cạnh đó $8$ cm}{$48\ \mathrm{cm}^2$}
\pair{Hình thoi có hai đường chéo $6$ cm và $8$ cm}{$24\ \mathrm{cm}^2$}
\pair{Hình thang có hai đáy $6$ cm, $8$ cm, chiều cao $4$ cm}{$28\ \mathrm{cm}^2$}
\loigiai{Hình vuông $6\cdot 6=36$. Hình bình hành $6\cdot 8=48$. Hình thoi $\dfrac{1}{2}\cdot 6\cdot 8=24$. Hình thang $\dfrac{(6+8)\cdot 4}{2}=28$.}
\end{exmatch}

\begin{ex}
%@ a = ngaunhien(20, 60)
%@ b = ngaunhien(10, 40)
%@ dieukien: a > b && a != 2*b
Một khung ảnh hình chữ nhật dài ${{a}}$ cm, rộng ${{b}}$ cm được làm bằng các nẹp gỗ gồm bốn cạnh của khung và thêm một nẹp nối trung điểm của hai cạnh dài. Tổng độ dài các nẹp là
\choice{\True ${{2*(a+b)+b}}$ cm}
{${{2*(a+b)}}$ cm \sai{Đó mới là bốn cạnh của khung, còn thiếu nẹp ở giữa.}}
{${{2*(a+b)+a}}$ cm \sai{Nẹp giữa nối hai cạnh dài nên nó dài bằng chiều rộng, không phải chiều dài.}}
{${{2*(a+b)+2*b}}$ cm \sai{Chỉ có một nẹp ở giữa.}}
\loigiai{Bốn cạnh khung dài $2\cdot({{a}}+{{b}})={{2*(a+b)}}$ (cm). Nẹp giữa nối hai cạnh dài nên dài bằng chiều rộng ${{b}}$ cm. Tổng là ${{2*(a+b)}}+{{b}}={{2*(a+b)+b}}$ (cm).}
\end{ex}

\begin{ex}
%@ a = ngaunhien(4, 15)
%@ b = ngaunhien(3, 15)
%@ dieukien: a != b
Hình bình hành $ABCD$ có chu vi ${{2*(a+b)}}$ cm và $AB={{a}}$ cm. Độ dài cạnh $BC$ là
\choice{\True ${{b}}$ cm}
{${{a+2*b}}$ cm \sai{Đó là chu vi trừ một cạnh $AB$. Chu vi gồm hai cạnh $AB$, $CD$ bằng nhau và hai cạnh $AD$, $BC$ bằng nhau.}}
{${{2*b}}$ cm \sai{Đó là $AD+BC$. Hai cạnh này bằng nhau nên phải chia đôi.}}
{${{a+b}}$ cm \sai{Đó là nửa chu vi, tức là $AB+BC$.}}
\loigiai{Nửa chu vi là $AB+BC={{2*(a+b)}}:2={{a+b}}$ (cm). Vậy $BC={{a+b}}-{{a}}={{b}}$ (cm).}
\end{ex}

\man{3}{Vận dụng}

\begin{ex}
%@ a = ngaunhien(3, 9)
%@ b = ngaunhien(3, 9)
%@ dieukien: a*b != 2*(a+b)
Hình thoi $ABCD$ có hai đường chéo cắt nhau tại $O$, $OA={{a}}$ cm, $OB={{b}}$ cm. Diện tích hình thoi là
\choice{\True ${{2*a*b}}\ \mathrm{cm}^2$}
{${{a*b}}\ \mathrm{cm}^2$ \sai{$OA$, $OB$ chỉ là nửa đường chéo. Hai đường chéo dài $AC={{2*a}}$ cm, $BD={{2*b}}$ cm.}}
{${{4*a*b}}\ \mathrm{cm}^2$ \sai{Diện tích hình thoi bằng nửa tích hai đường chéo, còn thiếu bước chia $2$.}}
{${{2*(a+b)}}\ \mathrm{cm}^2$ \sai{Diện tích hình thoi tính bằng tích hai đường chéo chia $2$, không cộng.}}
\loigiai{Hai đường chéo cắt nhau tại trung điểm mỗi đường nên $AC={{2*a}}$ cm, $BD={{2*b}}$ cm. Diện tích là $\dfrac{1}{2}\cdot{{2*a}}\cdot{{2*b}}={{2*a*b}}\ (\mathrm{cm}^2)$.}
\end{ex}

\begin{exfb}
%@ k = chon(2, 3, 4, 5)
%@ p = ngaunhien(5, 12)
%@ q = ngaunhien(2, 9)
%@ dieukien: q < p
Người ta trồng cây xung quanh một mảnh vườn hình chữ nhật dài ${{p*k}}$ m, rộng ${{q*k}}$ m. Hai cây liền nhau cách nhau ${{k}}$ m và ở mỗi góc vườn đều có một cây. Có tất cả bao nhiêu cây?
\goiy{Hàng cây khép kín thì số cây bằng số khoảng.}
\shortans{{{2*(p+q)}}}
\saithuong{{{2*(p+q)+1}}}{Hàng cây chạy khép kín quanh vườn: số cây bằng số khoảng, không thêm $1$.}
\saithuong{{{2*(p+q)+4}}}{Mỗi cây ở góc vườn bị đếm hai lần (một lần cho chiều dài, một lần cho chiều rộng).}
\loigiai{Chu vi vườn là $2\cdot({{p*k}}+{{q*k}})={{2*(p+q)*k}}$ (m). Hàng cây khép kín nên số cây bằng số khoảng, là ${{2*(p+q)*k}}:{{k}}={{2*(p+q)}}$ (cây).}
\end{exfb}

\begin{exsx}
Một mảnh vườn hình chữ nhật có chu vi $50$ m, chiều dài hơn chiều rộng $5$ m. Tính diện tích mảnh vườn. Sắp xếp các bước thành lời giải đúng.
\buoc{Nửa chu vi là $50:2=25$ (m).}
\buoc{Chiều dài là $(25+5):2=15$ (m).}
\buoc{Chiều rộng là $15-5=10$ (m).}
\buoc{Diện tích là $15\cdot 10=150\ (\mathrm{m}^2)$.}
\nhieu{Chiều dài là $(25-5):2=10$ (m).}{Chiều dài là số lớn, bằng (tổng cộng hiệu) chia $2$.}
\nhieu{Chiều dài là $(50+5):2$ (m).}{Tổng của chiều dài và chiều rộng là nửa chu vi $25$ m, không phải $50$ m.}
\nhieu{Diện tích là $2\cdot(15+10)=50\ (\mathrm{m}^2)$.}{Đó là chu vi. Diện tích là chiều dài nhân chiều rộng.}
\loigiai{Thử lại thấy $2\cdot(15+10)=50$ và $15-10=5$. Diện tích mảnh vườn là $150\ \mathrm{m}^2$.}
\end{exsx}

\begin{ex}
Tam giác đều $ABC$ được chia bởi ba đoạn thẳng nối trung điểm các cạnh (hình vẽ). Trong hình có tất cả bao nhiêu tam giác đều?
\begin{tikzpicture}
\draw[thick] (0,0)--(5,0)--(2.5,4.33)--cycle;
\draw (2.5,0)--(3.75,2.165)--(1.25,2.165)--cycle;
\node[below left] at (0,0) {$B$};
\node[below right] at (5,0) {$C$};
\node[above] at (2.5,4.33) {$A$};
\end{tikzpicture}
\choice{\True $5$}
{$4$ \sai{Còn tam giác lớn $ABC$ cũng là tam giác đều.}}
{$3$ \sai{Tam giác nhỏ ở giữa (lộn ngược) cũng là tam giác đều.}}
{$6$ \sai{Đếm lại thì có $4$ tam giác nhỏ và $1$ tam giác lớn.}}
\loigiai{Có $4$ tam giác đều nhỏ bằng nhau (kể cả tam giác ở giữa) và tam giác lớn $ABC$. Tất cả $5$ tam giác đều.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(6, 15)
%@ d = ngaunhien(1, 4)
%@ dieukien: a - d >= 3
Một hình chữ nhật dài ${{a+d}}$ cm, rộng ${{a-d}}$ cm và một hình vuông cạnh ${{a}}$ cm. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hai hình có chu vi bằng nhau.}
{Hai hình có diện tích bằng nhau. \sai{Diện tích hình chữ nhật là ${{(a+d)*(a-d)}}\ \mathrm{cm}^2$, hình vuông là ${{a*a}}\ \mathrm{cm}^2$.}}
{\True Diện tích hình vuông lớn hơn diện tích hình chữ nhật ${{d*d}}\ \mathrm{cm}^2$.}
{Hình chữ nhật có diện tích lớn hơn vì nó dài hơn. \sai{Hình chữ nhật dài hơn nhưng hẹp hơn; tính ra diện tích của nó nhỏ hơn.}}
\loigiai{Chu vi hình chữ nhật $2\cdot({{a+d}}+{{a-d}})={{4*a}}$ (cm), bằng chu vi hình vuông $4\cdot{{a}}={{4*a}}$ (cm). Diện tích hình chữ nhật ${{a+d}}\cdot{{a-d}}={{(a+d)*(a-d)}}$, hình vuông ${{a}}\cdot{{a}}={{a*a}}$, hơn kém nhau ${{d*d}}\ \mathrm{cm}^2$.}
\end{extf}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ a = ngaunhien(10, 25)
%@ b = ngaunhien(6, 20)
%@ c = ngaunhien(2, 5)
%@ dieukien: b < a && c < b
Từ một tấm bìa hình chữ nhật dài ${{a}}$ cm, rộng ${{b}}$ cm, người ta cắt bỏ một hình vuông cạnh ${{c}}$ cm ở một góc. Tính chu vi phần bìa còn lại (đơn vị cm).
\goiy{So sánh hai cạnh mới xuất hiện ở chỗ cắt với hai đoạn bị cắt mất trên đường bao.}
\shortans{{{2*(a+b)}}}
\saithuong{{{2*(a+b)-2*c}}}{Cắt góc làm mất hai đoạn dài ${{c}}$ cm nhưng lại sinh ra hai cạnh mới cũng dài ${{c}}$ cm.}
\saithuong{{{2*(a+b)-4*c}}}{Chu vi không bớt đi chu vi hình vuông bị cắt; hai cạnh mới ở chỗ cắt vẫn thuộc đường bao.}
\loigiai{Chỗ cắt làm mất một đoạn ${{c}}$ cm trên chiều dài và một đoạn ${{c}}$ cm trên chiều rộng, nhưng sinh ra hai cạnh mới, mỗi cạnh ${{c}}$ cm. Vậy chu vi không đổi, bằng $2\cdot({{a}}+{{b}})={{2*(a+b)}}$ (cm).}
\end{exfb}

\begin{exfb}
%@ g = chon(2, 3, 4, 5, 6)
%@ p = ngaunhien(3, 9)
%@ q = ngaunhien(2, 8)
%@ dieukien: q < p && ucln(p, q) == 1
Một nền nhà hình chữ nhật dài ${{g*p}}$ dm, rộng ${{g*q}}$ dm được lát kín bằng các viên gạch hình vuông bằng nhau, không phải cắt viên nào. Cạnh viên gạch là một số tự nhiên (dm). Nếu dùng loại gạch có cạnh lớn nhất có thể thì cần bao nhiêu viên?
\goiy{Cạnh viên gạch phải là ước chung của chiều dài và chiều rộng nền nhà.}
\shortans{{{p*q}}}
\saithuong{{{g*g*p*q}}}{Đó là số viên gạch cạnh $1$ dm. Đề yêu cầu gạch có cạnh lớn nhất.}
\loigiai{Cạnh viên gạch là ước chung của ${{g*p}}$ và ${{g*q}}$; lớn nhất là $\mathrm{ƯCLN}({{g*p}},{{g*q}})={{g}}$ (dm). Mỗi hàng có ${{g*p}}:{{g}}={{p}}$ viên, có ${{g*q}}:{{g}}={{q}}$ hàng. Cần ${{p}}\cdot{{q}}={{p*q}}$ viên.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\goiy{Thử với vài hình cụ thể, ví dụ hình chữ nhật $1\times 36$ và hình vuông cạnh $6$.}
\choiceTF{Hai hình chữ nhật có cùng diện tích thì có cùng chu vi. \sai{Hình chữ nhật dài $36$ cm, rộng $1$ cm và hình vuông cạnh $6$ cm cùng có diện tích $36\ \mathrm{cm}^2$ nhưng chu vi là $74$ cm và $24$ cm.}}
{\True Hai hình vuông có cùng chu vi thì có cùng diện tích. \sai{Cùng chu vi thì cạnh bằng nhau (chu vi chia $4$), nên diện tích bằng nhau.}}
{Hai hình bình hành có các cạnh tương ứng bằng nhau thì có cùng diện tích. \sai{Diện tích phụ thuộc chiều cao. Hình bình hành càng "nghiêng" thì chiều cao càng nhỏ.}}
{\True Một hình thoi và một hình vuông có cạnh bằng nhau thì có chu vi bằng nhau. \sai{Cả hai đều có bốn cạnh bằng nhau nên chu vi đều bằng $4$ lần cạnh.}}
\loigiai{Cùng diện tích chưa chắc cùng chu vi (ví dụ $36\times 1$ và $6\times 6$). Hình vuông cùng chu vi thì cùng cạnh nên cùng diện tích. Hình bình hành cùng cạnh nhưng chiều cao khác thì diện tích khác. Hình thoi và hình vuông cùng cạnh $a$ đều có chu vi $4a$.}
\end{extf}
$ltt$, 401, 'Claude – cố vấn Toán', 'thi-dau', 'k6-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop6-c4-kho-thi-dau-chuong-4-hinh-phang-dot-2', 'Kho Thi đấu · Chương 4. Một số hình phẳng trong thực tiễn · đợt 2', '6', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Một số hình phẳng trong thực tiễn · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Trong hình chữ nhật $ABCD$, cạnh $AD$ song song với cạnh nào?
\choice{\True $BC$}
{$AB$ \sai{$AB$ và $AD$ là hai cạnh kề nhau, chúng vuông góc với nhau tại $A$.}}
{$CD$ \sai{$CD$ và $AD$ là hai cạnh kề nhau, chúng vuông góc với nhau tại $D$.}}
{$AC$ \sai{$AC$ là đường chéo, nó cắt $AD$ tại $A$.}}
\loigiai{Hình chữ nhật $ABCD$ có các cạnh đối song song, tức là $AB$ song song với $CD$, $AD$ song song với $BC$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hình vuông có bốn cạnh bằng nhau giống như hình thoi.}
{\True Hình vuông có bốn góc vuông giống như hình chữ nhật.}
{Hình thoi nào cũng có bốn góc vuông. \sai{Hình thoi chỉ chắc chắn có bốn cạnh bằng nhau; nhiều hình thoi không có góc vuông.}}
{Hình chữ nhật nào cũng có bốn cạnh bằng nhau. \sai{Hình chữ nhật chỉ có các cạnh đối bằng nhau; chiều dài thường khác chiều rộng.}}
\loigiai{Hình vuông có bốn cạnh bằng nhau (như hình thoi) và bốn góc vuông (như hình chữ nhật). Hình thoi không nhất thiết có góc vuông, hình chữ nhật không nhất thiết có bốn cạnh bằng nhau.}
\end{extf}

\begin{ex}
Trong bốn hình vẽ dưới đây, hình nào là hình thang cân?
\begin{tikzpicture}
\draw[thick] (0,2.4)--(2,2.4)--(2.6,3.6)--(0.6,3.6)--cycle;
\node at (1.3,2.05) {(1)};
\draw[thick] (3.4,2.4)--(5.8,2.4)--(5.2,3.6)--(4,3.6)--cycle;
\node at (4.6,2.05) {(2)};
\draw[thick] (0,0)--(2.4,0)--(2.4,1.2)--(0.8,1.2)--cycle;
\node at (1.2,-0.35) {(3)};
\draw[thick] (3.4,0)--(5.6,0)--(5.6,1.2)--(3.4,1.2)--cycle;
\node at (4.5,-0.35) {(4)};
\end{tikzpicture}
\choice{\True Hình (2)}
{Hình (1) \sai{Hình (1) có hai cặp cạnh đối song song, đó là hình bình hành.}}
{Hình (3) \sai{Hình (3) có hai đáy song song nhưng hai cạnh bên dài khác nhau (một cạnh thẳng đứng, một cạnh nghiêng).}}
{Hình (4) \sai{Hình (4) có bốn góc vuông, đó là hình chữ nhật.}}
\loigiai{Hình (2) có hai đáy song song và hai cạnh bên nghiêng đều, dài bằng nhau, nên là hình thang cân.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(2, 20)
Tam giác đều $ABC$ có cạnh $AB={{a}}$ cm. Chu vi tam giác $ABC$ là
\choice{\True ${{3*a}}$ cm}
{${{a}}$ cm \sai{Đó là độ dài một cạnh. Chu vi là tổng ba cạnh.}}
{${{2*a}}$ cm \sai{Còn thiếu cạnh thứ ba.}}
{${{4*a}}$ cm \sai{Tam giác chỉ có ba cạnh.}}
\loigiai{Ba cạnh của tam giác đều bằng nhau, cùng bằng ${{a}}$ cm. Chu vi là $3\cdot{{a}}={{3*a}}$ (cm).}
\end{ex}

\begin{exfb}
Hình bình hành dưới đây được vẽ trên lưới ô vuông, mỗi ô vuông có cạnh $1$ cm. Tính diện tích hình bình hành (đơn vị $\mathrm{cm}^2$).
\begin{tikzpicture}
\draw[gray!60] (0,0) grid (6,3);
\draw[very thick] (0,0)--(4,0)--(6,3)--(2,3)--cycle;
\end{tikzpicture}
\shortans{12}
\saithuong{6}{Diện tích hình bình hành là cạnh đáy nhân chiều cao, không chia $2$.}
\saithuong{24}{Chiều cao là $3$ ô (khoảng cách giữa hai cạnh đáy), không phải $6$ ô.}
\loigiai{Cạnh đáy dài $4$ ô, tức là $4$ cm. Chiều cao ứng với cạnh đáy là khoảng cách giữa hai cạnh nằm ngang, dài $3$ ô, tức là $3$ cm. Diện tích là $4\cdot 3=12\ (\mathrm{cm}^2)$.}
\end{exfb}

\begin{exmatch}
Nối mỗi hình với công thức tính chu vi của nó.
\pair{Hình vuông cạnh $a$}{$4a$}
\pair{Hình chữ nhật dài $a$, rộng $b$}{$2(a+b)$}
\pair{Hình thang cân có hai đáy $a$, $b$, cạnh bên $c$}{$a+b+2c$}
\pair{Lục giác đều cạnh $a$}{$6a$}
\loigiai{Chu vi là tổng độ dài các cạnh. Hình vuông có $4$ cạnh $a$; hình chữ nhật có hai cạnh $a$ và hai cạnh $b$; hình thang cân có hai đáy và hai cạnh bên bằng nhau; lục giác đều có $6$ cạnh $a$.}
\end{exmatch}

\man{2}{Thông hiểu}

\begin{ex}
%@ a = ngaunhien(2, 9)
%@ dieukien: a != 4
Một viên gạch men hình vuông có cạnh ${{a}}$ dm. Diện tích viên gạch bằng
\choice{\True ${{100*a*a}}\ \mathrm{cm}^2$}
{${{10*a*a}}\ \mathrm{cm}^2$ \sai{$1\ \mathrm{dm}^2=100\ \mathrm{cm}^2$, không phải $10\ \mathrm{cm}^2$.}}
{${{a*a}}\ \mathrm{cm}^2$ \sai{${{a*a}}$ là số đề-xi-mét vuông. Phải đổi sang xăng-ti-mét vuông.}}
{${{40*a}}\ \mathrm{cm}^2$ \sai{Đó là $4$ lần cạnh (đổi ra cm). Diện tích là cạnh nhân cạnh.}}
\loigiai{Cạnh ${{a}}$ dm $={{10*a}}$ cm. Diện tích là ${{10*a}}\cdot{{10*a}}={{100*a*a}}\ (\mathrm{cm}^2)$.}
\end{ex}

\begin{exfb}
%@ b = ngaunhien(3, 15)
%@ k = ngaunhien(3, 9)
%@ dieukien: k != b
Một mảnh vườn hình chữ nhật có chiều rộng ${{b}}$ m. Nếu tăng chiều dài thêm ${{k}}$ m và giữ nguyên chiều rộng thì diện tích mảnh vườn tăng thêm bao nhiêu mét vuông?
\shortans{{{k*b}}}
\saithuong{{{2*k}}}{Đó là phần chu vi tăng thêm. Phần diện tích tăng thêm là một hình chữ nhật.}
\saithuong{{{k*k}}}{Phần tăng thêm là hình chữ nhật dài ${{k}}$ m, rộng bằng chiều rộng vườn ${{b}}$ m, không phải hình vuông.}
\loigiai{Phần diện tích tăng thêm là một hình chữ nhật có hai cạnh ${{k}}$ m và ${{b}}$ m. Diện tích tăng thêm ${{k}}\cdot{{b}}={{k*b}}\ (\mathrm{m}^2)$, không phụ thuộc chiều dài ban đầu.}
\end{exfb}

\begin{exfb}
%@ k = ngaunhien(2, 8)
Một sợi dây thép uốn vừa khít thành một tam giác đều cạnh ${{4*k}}$ cm. Uốn lại cả sợi dây đó thành một hình vuông. Cạnh hình vuông dài bao nhiêu xăng-ti-mét?
\shortans{{{3*k}}}
\saithuong{{{4*k}}}{Độ dài dây giữ nguyên, không phải cạnh giữ nguyên. Hình vuông có $4$ cạnh nên cạnh ngắn hơn.}
\saithuong{{{12*k}}}{Đó là độ dài sợi dây. Còn phải chia cho $4$ cạnh của hình vuông.}
\loigiai{Sợi dây dài bằng chu vi tam giác đều $3\cdot{{4*k}}={{12*k}}$ (cm). Cạnh hình vuông là ${{12*k}}:4={{3*k}}$ (cm).}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(5, 15)
%@ h = ngaunhien(3, 9)
%@ c = ngaunhien(4, 15)
%@ dieukien: c > h
Một hình chữ nhật và một hình bình hành có cùng cạnh đáy dài ${{a}}$ cm. Chiều rộng của hình chữ nhật và chiều cao của hình bình hành ứng với cạnh đáy đó đều bằng ${{h}}$ cm; cạnh bên của hình bình hành dài ${{c}}$ cm. So sánh diện tích hai hình.
\choice{\True Bằng nhau, cùng bằng ${{a*h}}\ \mathrm{cm}^2$}
{Hình bình hành lớn hơn vì cạnh bên ${{c}}$ cm dài hơn ${{h}}$ cm \sai{Diện tích hình bình hành là cạnh đáy nhân chiều cao, không dùng cạnh bên.}}
{Hình chữ nhật lớn hơn \sai{Tính ra hai diện tích bằng nhau, đều là ${{a}}\cdot{{h}}$.}}
{Không so sánh được vì thiếu dữ kiện \sai{Đã có cạnh đáy và chiều cao của cả hai hình.}}
\loigiai{Diện tích hình chữ nhật là ${{a}}\cdot{{h}}={{a*h}}\ (\mathrm{cm}^2)$. Diện tích hình bình hành là cạnh đáy nhân chiều cao ${{a}}\cdot{{h}}={{a*h}}\ (\mathrm{cm}^2)$. Hai diện tích bằng nhau.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(8, 20)
%@ b = ngaunhien(3, 7)
%@ dieukien: a*b != 2*(a+b)
Một mảnh đất hình chữ nhật dài ${{a}}$ m, rộng ${{b}}$ m. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Chu vi mảnh đất là ${{2*(a+b)}}$ m.}
{Diện tích mảnh đất là ${{2*(a+b)}}\ \mathrm{m}^2$. \sai{Đó là số đo chu vi. Diện tích là chiều dài nhân chiều rộng.}}
{\True Diện tích mảnh đất là ${{a*b*100}}\ \mathrm{dm}^2$.}
{Diện tích mảnh đất là ${{a*b*10}}\ \mathrm{dm}^2$. \sai{$1\ \mathrm{m}^2=100\ \mathrm{dm}^2$, không phải $10\ \mathrm{dm}^2$.}}
\loigiai{Chu vi $2\cdot({{a}}+{{b}})={{2*(a+b)}}$ (m). Diện tích ${{a}}\cdot{{b}}={{a*b}}\ (\mathrm{m}^2)$, mà $1\ \mathrm{m}^2=100\ \mathrm{dm}^2$ nên diện tích là ${{a*b*100}}\ \mathrm{dm}^2$.}
\end{extf}

\begin{ex}
Tứ giác nào sau đây vừa có bốn cạnh bằng nhau, vừa có hai đường chéo bằng nhau?
\choice{\True Hình vuông}
{Hình thoi \sai{Hình thoi có bốn cạnh bằng nhau nhưng hai đường chéo thường dài khác nhau.}}
{Hình chữ nhật \sai{Hình chữ nhật có hai đường chéo bằng nhau nhưng chiều dài thường khác chiều rộng.}}
{Hình thang cân \sai{Hình thang cân có hai đường chéo bằng nhau nhưng hai đáy dài khác nhau.}}
\loigiai{Hình vuông có bốn cạnh bằng nhau và hai đường chéo bằng nhau. Mỗi hình còn lại chỉ có một trong hai tính chất.}
\end{ex}

\man{3}{Vận dụng}

\begin{exfb}
%@ t = ngaunhien(2, 6)
%@ a = ngaunhien(3, 9)
%@ b = ngaunhien(5, 18)
%@ dieukien: b > a
Một hình thang có diện tích ${{(a+b)*t}}\ \mathrm{cm}^2$, chiều cao ${{2*t}}$ cm và đáy lớn dài ${{b}}$ cm. Tính độ dài đáy nhỏ (đơn vị cm).
\shortans{{{a}}}
\saithuong{{{a+b}}}{Đó là tổng hai đáy. Còn phải trừ đi đáy lớn.}
\loigiai{Diện tích hình thang bằng (tổng hai đáy) nhân chiều cao rồi chia $2$, nên tổng hai đáy là ${{(a+b)*t}}\cdot 2:{{2*t}}={{a+b}}$ (cm). Đáy nhỏ dài ${{a+b}}-{{b}}={{a}}$ (cm).}
\end{exfb}

\begin{extf}
%@ u = ngaunhien(2, 8)
%@ v = ngaunhien(2, 8)
%@ dieukien: u != v
Hình chữ nhật $ABCD$ có $AB={{2*u}}$ cm, $BC={{2*v}}$ cm. Gọi $M$, $N$, $P$, $Q$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Biết $MNPQ$ là hình thoi. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hai đường chéo $MP$, $NQ$ của hình thoi dài ${{2*v}}$ cm và ${{2*u}}$ cm.}
{\True Diện tích hình thoi $MNPQ$ là ${{2*u*v}}\ \mathrm{cm}^2$.}
{Diện tích hình thoi $MNPQ$ là ${{4*u*v}}\ \mathrm{cm}^2$. \sai{Đó là tích hai đường chéo, còn phải chia $2$. Đó cũng là diện tích hình chữ nhật $ABCD$.}}
{Diện tích hình thoi $MNPQ$ là ${{u*v}}\ \mathrm{cm}^2$. \sai{Đó là một phần tư diện tích hình chữ nhật. Diện tích hình thoi bằng nửa tích hai đường chéo.}}
\loigiai{$MP$ nối trung điểm hai cạnh $AB$, $CD$ nên dài bằng $BC={{2*v}}$ cm; $NQ$ dài bằng $AB={{2*u}}$ cm. Diện tích hình thoi là $\dfrac{1}{2}\cdot{{2*v}}\cdot{{2*u}}={{2*u*v}}\ (\mathrm{cm}^2)$, bằng nửa diện tích hình chữ nhật.}
\end{extf}

\begin{exsx}
%@ a = ngaunhien(6, 15)
%@ b = ngaunhien(4, 12)
%@ h = ngaunhien(2, 9)
%@ dieukien: h < a && h < b && a != b
Hình bình hành $ABCD$ có chu vi ${{2*(a+b)}}$ cm, $AB={{a}}$ cm; chiều cao ứng với cạnh $AD$ là ${{h}}$ cm. Tính diện tích hình bình hành. Sắp xếp các bước thành lời giải đúng.
\buoc{$AB+AD={{2*(a+b)}}:2={{a+b}}$ (cm).}
\buoc{$AD={{a+b}}-{{a}}={{b}}$ (cm).}
\buoc{Diện tích là $AD\cdot{{h}}={{b}}\cdot{{h}}={{b*h}}\ (\mathrm{cm}^2)$.}
\nhieu{Diện tích là $AB\cdot{{h}}={{a}}\cdot{{h}}={{a*h}}\ (\mathrm{cm}^2)$.}{Chiều cao ${{h}}$ cm ứng với cạnh $AD$, nên phải nhân với $AD$, không nhân với $AB$.}
\nhieu{$AD={{2*(a+b)}}-{{a}}={{a+2*b}}$ (cm).}{Chu vi gồm hai cạnh $AB$ và hai cạnh $AD$. Phải lấy nửa chu vi trừ $AB$.}
\loigiai{Nửa chu vi là $AB+AD$, từ đó $AD={{b}}$ cm. Chiều cao ${{h}}$ cm ứng với cạnh $AD$ nên diện tích là ${{b}}\cdot{{h}}={{b*h}}\ (\mathrm{cm}^2)$.}
\end{exsx}

\begin{exfb}
%@ a = ngaunhien(20, 40)
%@ b = ngaunhien(10, 30)
%@ k = ngaunhien(2, 5)
%@ dieukien: b < a
Một bức tranh hình chữ nhật dài ${{a}}$ cm, rộng ${{b}}$ cm được lồng trong một khung gỗ. Viền khung rộng đều ${{k}}$ cm bao quanh bức tranh. Tính diện tích phần viền khung (đơn vị $\mathrm{cm}^2$).
\shortans{{{(a+2*k)*(b+2*k)-a*b}}}
\saithuong{{{2*(a+b)*k}}}{Còn thiếu $4$ ô vuông cạnh ${{k}}$ cm ở bốn góc khung.}
\saithuong{{{(a+2*k)*(b+2*k)}}}{Đó là diện tích cả khung lẫn tranh. Phải trừ đi diện tích bức tranh.}
\saithuong{{{(a+k)*(b+k)-a*b}}}{Viền rộng ${{k}}$ cm ở cả hai bên, nên mỗi chiều dài thêm $2\cdot{{k}}$ cm.}
\loigiai{Cả khung (kể cả tranh) là hình chữ nhật dài ${{a}}+2\cdot{{k}}={{a+2*k}}$ (cm), rộng ${{b}}+2\cdot{{k}}={{b+2*k}}$ (cm), diện tích ${{(a+2*k)*(b+2*k)}}\ \mathrm{cm}^2$. Bức tranh có diện tích ${{a*b}}\ \mathrm{cm}^2$. Diện tích viền khung là ${{(a+2*k)*(b+2*k)}}-{{a*b}}={{(a+2*k)*(b+2*k)-a*b}}\ (\mathrm{cm}^2)$.}
\end{exfb}

\begin{ex}
%@ k = ngaunhien(2, 5)
%@ w = ngaunhien(3, 12)
%@ dieukien: k*w != 2*(k+1)
Một mảnh vườn hình chữ nhật có chu vi ${{2*(k+1)*w}}$ m, chiều dài gấp ${{k}}$ lần chiều rộng. Diện tích mảnh vườn là
\choice{\True ${{k*w*w}}\ \mathrm{m}^2$}
{${{4*k*w*w}}\ \mathrm{m}^2$ \sai{Tổng chiều dài và chiều rộng là nửa chu vi ${{(k+1)*w}}$ m, không phải cả chu vi.}}
{${{(k+1)*w*w}}\ \mathrm{m}^2$ \sai{Chiều dài là ${{k}}$ phần, không phải ${{k+1}}$ phần. ${{k+1}}$ phần là nửa chu vi.}}
{${{2*(k+1)*w}}\ \mathrm{m}^2$ \sai{Đó là số đo chu vi. Diện tích là chiều dài nhân chiều rộng.}}
\loigiai{Nửa chu vi là ${{(k+1)*w}}$ m, gồm ${{k}}+1={{k+1}}$ phần bằng nhau. Chiều rộng là ${{(k+1)*w}}:{{k+1}}={{w}}$ (m), chiều dài ${{k*w}}$ m. Diện tích là ${{k*w}}\cdot{{w}}={{k*w*w}}\ (\mathrm{m}^2)$.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
%@ d = ngaunhien(12, 30)
%@ r = ngaunhien(6, 15)
%@ dieukien: r < d
Một mảnh vườn hình chữ nhật dài ${{d}}$ m, rộng ${{r}}$ m. Người ta làm hai lối đi rộng $1$ m, một lối chạy dọc theo chiều dài, một lối chạy dọc theo chiều rộng, cắt nhau ở giữa vườn (phần tô đậm trên hình). Diện tích phần đất còn lại là
\begin{tikzpicture}
\fill[gray!50] (2.7,0) rectangle (3.3,3.5);
\fill[gray!50] (0,1.45) rectangle (6,2.05);
\draw[thick] (0,0) rectangle (6,3.5);
\end{tikzpicture}
\goiy{Chỗ hai lối đi cắt nhau là một hình vuông cạnh $1$ m. Đừng trừ nó hai lần.}
\choice{\True ${{(d-1)*(r-1)}}\ \mathrm{m}^2$}
{${{d*r-d-r}}\ \mathrm{m}^2$ \sai{Chỗ hai lối đi cắt nhau ($1\ \mathrm{m}^2$) đã bị trừ hai lần.}}
{${{(d-2)*(r-2)}}\ \mathrm{m}^2$ \sai{Mỗi lối đi chỉ rộng $1$ m, nên mỗi chiều chỉ bớt đi $1$ m.}}
{${{d*r-1}}\ \mathrm{m}^2$ \sai{Lối đi không chỉ là chỗ giao nhau; mỗi lối chạy hết chiều dài hoặc chiều rộng vườn.}}
\loigiai{Dồn các phần đất còn lại sát vào nhau (bỏ hai lối đi) ta được hình chữ nhật dài ${{d}}-1={{d-1}}$ (m), rộng ${{r}}-1={{r-1}}$ (m). Diện tích là ${{d-1}}\cdot{{r-1}}={{(d-1)*(r-1)}}\ (\mathrm{m}^2)$.}
\end{ex}

\begin{ex}
Lục giác đều $ABCDEF$ được ghép từ $6$ tam giác đều chung đỉnh $O$ (hình vẽ). Trong hình có bao nhiêu hình thang cân?
\begin{tikzpicture}
\draw[thick] (2.4,0)--(1.2,2.078)--(-1.2,2.078)--(-2.4,0)--(-1.2,-2.078)--(1.2,-2.078)--cycle;
\draw (2.4,0)--(-2.4,0);
\draw (1.2,2.078)--(-1.2,-2.078);
\draw (-1.2,2.078)--(1.2,-2.078);
\node[right] at (2.4,0) {$A$};
\node[above right] at (1.2,2.078) {$B$};
\node[above left] at (-1.2,2.078) {$C$};
\node[left] at (-2.4,0) {$D$};
\node[below left] at (-1.2,-2.078) {$E$};
\node[below right] at (1.2,-2.078) {$F$};
\node[fill=white,inner sep=1pt] at (0,-0.5) {$O$};
\end{tikzpicture}
\goiy{Một hình thang cân trong hình gồm ba tam giác đều nằm liền nhau.}
\choice{\True $6$}
{$3$ \sai{Mỗi đường chéo chính chia lục giác thành hai hình thang cân, ba đường chéo chính cho $6$ hình.}}
{$2$ \sai{Không chỉ đường chéo $AD$; đường chéo $BE$, $CF$ cũng chia lục giác thành các hình thang cân.}}
{$12$ \sai{Hai tam giác đều liền nhau ghép thành hình thoi, không phải hình thang cân.}}
\loigiai{Ba tam giác đều liền nhau tạo thành một hình thang cân, ví dụ $ABCD$ (đáy $AD$, $BC$; cạnh bên $AB=CD$). Đó là các nửa lục giác $ABCD$, $BCDE$, $CDEF$, $DEFA$, $EFAB$, $FABC$. Có $6$ hình thang cân.}
\end{ex}

\begin{exfb}
Có bao nhiêu hình chữ nhật (kể cả hình vuông) có diện tích $36\ \mathrm{cm}^2$ và độ dài các cạnh là số tự nhiên (đơn vị cm)? Hai hình chỉ khác nhau do đổi chiều dài với chiều rộng thì coi là một hình.
\goiy{Chiều dài và chiều rộng là hai ước của $36$ có tích bằng $36$.}
\shortans{5}
\saithuong{9}{$36$ có $9$ ước, nhưng mỗi cặp (dài, rộng) như $4$ và $9$ chỉ tạo một hình.}
\saithuong{4}{Hình vuông cạnh $6$ cm cũng là hình chữ nhật, phải đếm cả nó.}
\loigiai{Các cặp (chiều dài, chiều rộng) có tích $36$ là $(36;1)$, $(18;2)$, $(12;3)$, $(9;4)$, $(6;6)$. Có $5$ hình.}
\end{exfb}
$ltt$, 402, 'Claude – cố vấn Toán', 'thi-dau', 'k6-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop6-c5-kho-thi-dau-chuong-5-tinh-doi-xung-dot-1', 'Kho Thi đấu · Chương 5. Tính đối xứng của hình phẳng trong tự nhiên · đợt 1', '6', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Tính đối xứng của hình phẳng trong tự nhiên · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Hình thoi $ABCD$ không phải là hình vuông. Các trục đối xứng của nó là
\choice{\True hai đường thẳng $AC$ và $BD$}
{hai đường thẳng nối trung điểm các cạnh đối \sai{Đó là trục đối xứng của hình chữ nhật. Gấp hình thoi theo đường này, hai phần không chồng khít.}}
{cả hai đường thẳng $AC$, $BD$ và hai đường thẳng nối trung điểm các cạnh đối \sai{Chỉ hình vuông mới có $4$ trục đối xứng như vậy.}}
{hình thoi không có trục đối xứng \sai{Gấp hình thoi theo một đường chéo thì hai phần chồng khít lên nhau.}}
\loigiai{Gấp hình thoi theo đường chéo $AC$ thì $B$ trùng $D$; gấp theo $BD$ thì $A$ trùng $C$. Hai đường thẳng $AC$, $BD$ là hai trục đối xứng. Hình thoi không phải hình vuông chỉ có hai trục này.}
\end{ex}

\begin{exfb}
Lục giác đều có $6$ trục đối xứng. Có bao nhiêu trục trong số đó không đi qua đỉnh nào của lục giác?
\shortans{3}
\saithuong{6}{Có $3$ trục đi qua hai đỉnh đối diện (chứa ba đường chéo chính). Chỉ đếm các trục còn lại.}
\saithuong{0}{Đường thẳng đi qua trung điểm của hai cạnh đối diện cũng là trục đối xứng, và nó không đi qua đỉnh nào.}
\loigiai{Lục giác đều có $3$ trục chứa ba đường chéo chính (đi qua hai đỉnh đối diện) và $3$ trục đi qua trung điểm của hai cạnh đối diện. Ba trục sau không đi qua đỉnh nào.}
\end{exfb}

\begin{ex}
Tâm đối xứng của lục giác đều $ABCDEF$ là
\choice{\True giao điểm của ba đường chéo chính $AD$, $BE$, $CF$}
{đỉnh $A$ \sai{Quay lục giác nửa vòng quanh $A$ thì hình bị lệch sang chỗ khác, không chồng khít.}}
{trung điểm của cạnh $AB$ \sai{Quay nửa vòng quanh điểm này thì hình bị lệch sang chỗ khác.}}
{lục giác đều không có tâm đối xứng \sai{Quay nửa vòng quanh giao điểm ba đường chéo chính thì $A$ tới $D$, $B$ tới $E$, $C$ tới $F$: hình chồng khít.}}
\loigiai{Quay lục giác đều nửa vòng quanh giao điểm $O$ của ba đường chéo chính thì $A$ tới $D$, $B$ tới $E$, $C$ tới $F$ và ngược lại, hình chồng khít với chính nó. Vậy $O$ là tâm đối xứng.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(6, 15)
%@ m = ngaunhien(1, 5)
%@ dieukien: m < a && a != 2*m && a != 3*m
Hình vuông $ABCD$ cạnh ${{a}}$ cm có tâm đối xứng $O$. Điểm $M$ nằm trên cạnh $AB$ với $AM={{m}}$ cm. Quay hình vuông nửa vòng quanh $O$ thì $M$ tới điểm $N$ trên cạnh $CD$. Độ dài $CN$ là
\choice{\True ${{m}}$ cm}
{${{a-m}}$ cm \sai{Đó là $DN$. Quay nửa vòng thì $A$ tới $C$, nên đoạn $AM$ chồng khít lên đoạn $CN$.}}
{${{a}}$ cm \sai{Đó là độ dài cạnh $CD$, còn $N$ nằm giữa $C$ và $D$.}}
{${{2*m}}$ cm \sai{Quay nửa vòng không làm đoạn thẳng dài gấp đôi; $AM$ chồng khít lên $CN$.}}
\loigiai{Quay nửa vòng quanh $O$ thì $A$ tới $C$, $B$ tới $D$, nên đoạn $AM$ chồng khít lên đoạn $CN$. Vậy $CN=AM={{m}}$ cm.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hình tròn có tâm đối xứng là tâm của hình tròn.}
{Tam giác đều có tâm đối xứng. \sai{Quay tam giác đều nửa vòng thì đỉnh ở trên chạy xuống dưới, hình không chồng khít.}}
{\True Hình thoi có tâm đối xứng.}
{Hình thang cân có tâm đối xứng. \sai{Quay nửa vòng thì đáy lớn và đáy nhỏ đổi chỗ, hình không chồng khít.}}
\loigiai{Hình tròn có tâm đối xứng là tâm của nó. Hình thoi có tâm đối xứng là giao điểm hai đường chéo. Tam giác đều và hình thang cân không có tâm đối xứng.}
\end{extf}

\begin{exmatch}
Nối mỗi hình với số trục đối xứng của nó.
\pair{Tam giác đều}{$3$ trục}
\pair{Hình thang cân}{$1$ trục}
\pair{Hình vuông}{$4$ trục}
\pair{Hình chữ nhật không là hình vuông}{$2$ trục}
\loigiai{Tam giác đều có $3$ trục (mỗi trục qua một đỉnh và trung điểm cạnh đối diện). Hình thang cân có $1$ trục (qua trung điểm hai đáy). Hình vuông có $4$ trục (hai đường chéo, hai đường nối trung điểm cạnh đối). Hình chữ nhật không là hình vuông có $2$ trục.}
\end{exmatch}

\man{2}{Thông hiểu}

\begin{exfb}
%@ a = ngaunhien(3, 9)
%@ b = ngaunhien(3, 9)
%@ c = ngaunhien(3, 15)
%@ dieukien: a != b && c < a + b && c > abs(a - b)
Hình bình hành $ABCD$ có tâm đối xứng $O$, $AC={{2*a}}$ cm, $BD={{2*b}}$ cm, $AB={{c}}$ cm. Quay hình nửa vòng quanh $O$ thì tam giác $OAB$ chồng khít lên tam giác $OCD$. Tính chu vi tam giác $OCD$ (đơn vị cm).
\shortans{{{a+b+c}}}
\saithuong{{{2*a+2*b+c}}}{$OC$ chỉ là nửa đường chéo $AC$, $OD$ chỉ là nửa đường chéo $BD$.}
\loigiai{Quay nửa vòng quanh $O$ thì $A$ tới $C$ nên $O$ là trung điểm $AC$, $OC={{a}}$ cm; tương tự $OD={{b}}$ cm; $CD=AB={{c}}$ cm. Chu vi tam giác $OCD$ là ${{a}}+{{b}}+{{c}}={{a+b+c}}$ (cm).}
\end{exfb}

\begin{ex}
Tam giác đều $ABC$ có trục đối xứng $d$ đi qua đỉnh $B$ và trung điểm của cạnh $AC$. Gấp tam giác theo $d$ thì đỉnh $A$ trùng với
\choice{\True đỉnh $C$}
{đỉnh $B$ \sai{$B$ nằm trên trục $d$ nên khi gấp nó đứng yên.}}
{trung điểm của cạnh $AC$ \sai{Trung điểm của $AC$ nằm trên trục $d$, nó đứng yên khi gấp.}}
{không trùng với đỉnh nào \sai{Gấp theo trục đối xứng thì hai phần chồng khít, nên mỗi đỉnh ở bên này trùng một đỉnh ở bên kia.}}
\loigiai{Trục $d$ chia tam giác thành hai phần, $A$ ở một bên, $C$ ở bên kia. Gấp theo $d$ hai phần chồng khít nên $A$ trùng $C$; còn $B$ nằm trên $d$ nên đứng yên.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 10)
%@ b = ngaunhien(3, 10)
%@ dieukien: a != b && (a*b) % 2 == 0
Hình thoi $ABCD$ có hai đường chéo $AC={{2*a}}$ cm, $BD={{2*b}}$ cm cắt nhau tại $O$. Gấp hình thoi theo trục $AC$ rồi theo trục $BD$ thì bốn tam giác $OAB$, $OBC$, $OCD$, $ODA$ chồng khít lên nhau. Diện tích tam giác $OAB$ là
\choice{\True ${{a*b/2}}\ \mathrm{cm}^2$}
{${{a*b}}\ \mathrm{cm}^2$ \sai{Đó là diện tích nửa hình thoi. Tam giác $OAB$ chỉ là một phần tư.}}
{${{2*a*b}}\ \mathrm{cm}^2$ \sai{Đó là diện tích cả hình thoi.}}
{${{4*a*b}}\ \mathrm{cm}^2$ \sai{Diện tích hình thoi là nửa tích hai đường chéo, còn thiếu bước chia $2$ và chưa chia thành $4$ phần.}}
\loigiai{Diện tích hình thoi là $\dfrac{1}{2}\cdot{{2*a}}\cdot{{2*b}}={{2*a*b}}\ (\mathrm{cm}^2)$. Bốn tam giác chồng khít nên bằng nhau, mỗi tam giác có diện tích ${{2*a*b}}:4={{a*b/2}}\ (\mathrm{cm}^2)$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(2, 6)
%@ b = ngaunhien(2, 6)
%@ c = ngaunhien(2, 6)
Bạn Hà cắt ${{a}}$ tấm bìa hình vuông, ${{b}}$ tấm bìa hình chữ nhật (không là hình vuông) và ${{c}}$ tấm bìa tam giác đều. Tính tổng số trục đối xứng của tất cả các tấm bìa.
\shortans{{{4*a+2*b+3*c}}}
\saithuong{{{a+b+c}}}{Đó là số tấm bìa. Mỗi tấm có nhiều trục đối xứng.}
\saithuong{{{4*a+4*b+3*c}}}{Hình chữ nhật không là hình vuông chỉ có $2$ trục; hai đường chéo của nó không phải trục đối xứng.}
\loigiai{Hình vuông có $4$ trục, hình chữ nhật không là hình vuông có $2$ trục, tam giác đều có $3$ trục. Tổng là $4\cdot{{a}}+2\cdot{{b}}+3\cdot{{c}}={{4*a+2*b+3*c}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(2, 8)
%@ b = ngaunhien(4, 14)
%@ c = ngaunhien(3, 12)
%@ dieukien: b > a && c > b - a && c != a + b
Hình thang cân $ABCD$ ($AB$ song song với $CD$) có trục đối xứng $d$ cắt $AB$ tại $M$ và cắt $CD$ tại $N$. Biết $AM={{a}}$ cm, $DN={{b}}$ cm, $AD={{c}}$ cm. Chu vi hình thang cân $ABCD$ là
\choice{\True ${{2*a+2*b+2*c}}$ cm}
{${{a+b+c}}$ cm \sai{Đó mới là chu vi một nửa (chưa kể $MN$). Gấp theo $d$, mỗi đoạn bên này có một đoạn bằng nó bên kia.}}
{${{2*a+2*b+c}}$ cm \sai{Gấp theo $d$ thì $AD$ chồng khít lên $BC$, nên $BC={{c}}$ cm cũng phải cộng vào.}}
{${{a+b+2*c}}$ cm \sai{$AM$, $DN$ chỉ là nửa đáy. Gấp theo $d$ thì $MB=AM$, $NC=DN$.}}
\loigiai{Gấp theo $d$ thì $A$ trùng $B$, $D$ trùng $C$. Do đó $MB=AM={{a}}$, $NC=DN={{b}}$, $BC=AD={{c}}$. Chu vi là $2\cdot{{a}}+2\cdot{{b}}+2\cdot{{c}}={{2*a+2*b+2*c}}$ (cm).}
\end{ex}

\begin{exmatch}
Nối mỗi chữ cái in hoa với đặc điểm đối xứng của nó.
\pair{A}{Chỉ có trục đối xứng}
\pair{N}{Chỉ có tâm đối xứng}
\pair{H}{Có cả trục và tâm đối xứng}
\pair{F}{Không có trục, không có tâm đối xứng}
\loigiai{Chữ A có trục thẳng đứng, quay nửa vòng thì lộn ngược. Chữ N quay nửa vòng vẫn là N nhưng gấp thế nào cũng không khít. Chữ H có hai trục và có tâm. Chữ F gấp không khít, quay nửa vòng cũng không chồng khít.}
\end{exmatch}

\man{3}{Vận dụng}

\begin{ex}
%@ a = ngaunhien(2, 9)
%@ b = ngaunhien(2, 9)
%@ dieukien: a != b
Hình chữ nhật $ABCD$ có $AB={{2*a}}$ cm, $BC={{2*b}}$ cm. Hai trục đối xứng của nó chia hình thành bốn hình chữ nhật nhỏ chồng khít lên nhau. Chu vi mỗi hình chữ nhật nhỏ là
\choice{\True ${{2*(a+b)}}$ cm}
{${{4*(a+b)}}$ cm \sai{Đó là chu vi hình chữ nhật lớn. Mỗi hình nhỏ có cạnh bằng nửa cạnh hình lớn.}}
{${{a+b}}$ cm \sai{Đó là nửa chu vi hình nhỏ.}}
{${{2*(2*a+b)}}$ cm \sai{Hai trục chia đôi cả hai cạnh, không chỉ chia đôi một cạnh.}}
\loigiai{Hai trục đối xứng đi qua trung điểm các cạnh nên mỗi hình nhỏ có hai cạnh ${{a}}$ cm và ${{b}}$ cm. Chu vi là $2\cdot({{a}}+{{b}})={{2*(a+b)}}$ (cm).}
\end{ex}

\begin{ex}
%@ u = ngaunhien(2, 8)
%@ v = ngaunhien(2, 8)
Hình chữ nhật $ABCD$ có $AB={{2*u}}$ cm, $BC={{2*v}}$ cm và tâm đối xứng $O$. Một đường thẳng bất kì đi qua $O$ (không đi qua đỉnh nào) chia hình chữ nhật thành hai phần. Diện tích mỗi phần là
\choice{\True ${{2*u*v}}\ \mathrm{cm}^2$}
{${{4*u*v}}\ \mathrm{cm}^2$ \sai{Đó là diện tích cả hình chữ nhật.}}
{${{u*v}}\ \mathrm{cm}^2$ \sai{Một đường thẳng chỉ chia hình thành hai phần, không phải bốn phần.}}
{Không tính được vì chưa biết đường thẳng nằm ở đâu \sai{Quay nửa vòng quanh $O$ thì phần này chồng khít lên phần kia, nên hai phần luôn bằng nhau.}}
\loigiai{Quay hình nửa vòng quanh $O$ thì đường thẳng đi qua $O$ vẫn nằm trên chính nó, còn phần bên này tới chồng khít lên phần bên kia. Hai phần bằng nhau, mỗi phần có diện tích ${{2*u}}\cdot{{2*v}}:2={{2*u*v}}\ (\mathrm{cm}^2)$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{Mọi hình chữ nhật đều có đúng $2$ trục đối xứng. \sai{Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông, nó có $4$ trục.}}
{\True Mọi hình thoi đều có ít nhất $2$ trục đối xứng.}
{\True Hình chữ nhật có hai cạnh kề bằng nhau thì có $4$ trục đối xứng.}
{Hình có tâm đối xứng thì luôn có trục đối xứng. \sai{Hình bình hành có hai cạnh kề không bằng nhau và không có góc vuông có tâm đối xứng nhưng không có trục đối xứng.}}
\loigiai{Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông, có $4$ trục. Hình thoi luôn có hai đường chéo là trục (hình vuông còn có thêm hai trục). Hình bình hành có hai cạnh kề không bằng nhau và không có góc vuông chỉ có tâm, không có trục.}
\end{extf}

\begin{exsx}
%@ a = ngaunhien(3, 12)
Gấp đôi một tờ giấy hình chữ nhật theo trục đối xứng đi qua trung điểm hai cạnh dài thì được một hình vuông cạnh ${{a}}$ cm. Tính chu vi tờ giấy. Sắp xếp các bước thành lời giải đúng.
\buoc{Hai phần chồng khít, mỗi phần là hình vuông cạnh ${{a}}$ cm.}
\buoc{Tờ giấy dài $2\cdot{{a}}={{2*a}}$ (cm), rộng ${{a}}$ cm.}
\buoc{Chu vi tờ giấy là $2\cdot({{2*a}}+{{a}})={{6*a}}$ (cm).}
\nhieu{Chu vi tờ giấy là $2\cdot(4\cdot{{a}})={{8*a}}$ (cm).}{Không lấy gấp đôi chu vi hình vuông. Nếp gấp nằm bên trong tờ giấy, không thuộc đường bao.}
\nhieu{Tờ giấy dài ${{2*a}}$ cm, rộng ${{2*a}}$ cm.}{Chỉ chiều dài bị gấp đôi, chiều rộng giữ nguyên ${{a}}$ cm.}
\loigiai{Tờ giấy là hai hình vuông cạnh ${{a}}$ cm ghép lại nên dài ${{2*a}}$ cm, rộng ${{a}}$ cm. Chu vi là ${{6*a}}$ cm.}
\end{exsx}

\begin{exfb}
%@ a = ngaunhien(2, 12)
Lục giác đều $ABCDEF$ có cạnh ${{a}}$ cm. Gấp hình theo trục đối xứng $AD$ thì hai phần chồng khít lên nhau, mỗi phần là một hình thang cân, ví dụ $ABCD$. Tính chu vi hình thang cân $ABCD$ (đơn vị cm).
\shortans{{{5*a}}}
\saithuong{{{3*a}}}{Còn thiếu cạnh $AD$ (nếp gấp) của hình thang cân.}
\saithuong{{{4*a}}}{$AD$ là đường chéo chính, dài gấp đôi cạnh, tức là ${{2*a}}$ cm.}
\loigiai{Hình thang cân $ABCD$ có ba cạnh $AB$, $BC$, $CD$ là cạnh lục giác, mỗi cạnh ${{a}}$ cm, và cạnh $AD$ là đường chéo chính dài ${{2*a}}$ cm. Chu vi là $3\cdot{{a}}+{{2*a}}={{5*a}}$ (cm).}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ a = ngaunhien(2, 9)
Hình vuông $ABCD$ cạnh ${{2*a}}$ cm có tâm đối xứng $O$; $M$ là trung điểm của cạnh $AB$. Quay hình vuông nửa vòng quanh $O$ thì $M$ tới điểm $N$. Tính diện tích tứ giác $AMCN$ (đơn vị $\mathrm{cm}^2$).
\goiy{Tìm xem $N$ nằm trên cạnh nào và $CN$ dài bao nhiêu, rồi nhận dạng tứ giác $AMCN$.}
\shortans{{{2*a*a}}}
\saithuong{{{4*a*a}}}{Đó là diện tích cả hình vuông.}
\saithuong{{{a*a}}}{Chiều cao ứng với cạnh $AM$ là khoảng cách giữa $AB$ và $CD$, bằng ${{2*a}}$ cm, không phải ${{a}}$ cm.}
\loigiai{Quay nửa vòng quanh $O$ thì $A$ tới $C$, $B$ tới $D$, nên $N$ là trung điểm của $CD$ và $CN=AM={{a}}$ cm. Tứ giác $AMCN$ có $AM$ song song và bằng $CN$ nên là hình bình hành, cạnh $AM={{a}}$ cm, chiều cao ứng với cạnh đó bằng $BC={{2*a}}$ cm. Diện tích là ${{a}}\cdot{{2*a}}={{2*a*a}}\ (\mathrm{cm}^2)$.}
\end{exfb}

\begin{exfb}
Dùng các chữ cái in hoa H, O, S, A, T (mỗi chữ được dùng nhiều lần) viết các dòng gồm $3$ chữ cái. Có bao nhiêu dòng mà khi quay nửa vòng quanh điểm chính giữa dòng thì vẫn được đúng dòng đó?
\goiy{Quay nửa vòng thì chữ đầu và chữ cuối đổi chỗ cho nhau, và mỗi chữ cũng bị quay nửa vòng.}
\shortans{9}
\saithuong{27}{Chữ đầu và chữ cuối đổi chỗ cho nhau khi quay, nên chúng phải giống nhau.}
\saithuong{3}{Chữ ở giữa không cần giống hai chữ hai bên, ví dụ SOS, HOH.}
\loigiai{Mỗi chữ phải quay nửa vòng vẫn là chính nó, nên chỉ dùng H, O, S (A, T bị lộn ngược). Chữ đầu và chữ cuối đổi chỗ nên phải giống nhau. Chữ đầu có $3$ cách, chữ giữa có $3$ cách, chữ cuối giống chữ đầu. Có $3\cdot 3=9$ dòng.}
\end{exfb}

\begin{extf}
%@ a = ngaunhien(2, 12)
Ghép hai tam giác đều cạnh ${{a}}$ cm có chung cạnh $BD$ (không chồng lên nhau) được tứ giác $ABCD$ như hình vẽ. Mỗi khẳng định sau đúng hay sai?
\begin{tikzpicture}
\draw[thick] (0,0)--(2.25,1.3)--(4.5,0)--(2.25,-1.3)--cycle;
\draw[dashed] (2.25,1.3)--(2.25,-1.3);
\node[left] at (0,0) {$A$};
\node[above] at (2.25,1.3) {$B$};
\node[right] at (4.5,0) {$C$};
\node[below] at (2.25,-1.3) {$D$};
\end{tikzpicture}
\goiy{Đếm xem các cạnh của $ABCD$ bằng cạnh nào của hai tam giác đều; thử gấp theo từng đường chéo.}
\choiceTF{\True $ABCD$ là hình thoi.}
{\True Chu vi $ABCD$ là ${{4*a}}$ cm.}
{$ABCD$ có $4$ trục đối xứng. \sai{Góc $BAD$ là góc của tam giác đều, không phải góc vuông, nên $ABCD$ không phải hình vuông; chỉ có $2$ trục là $AC$, $BD$.}}
{\True $ABCD$ có tâm đối xứng.}
\loigiai{Bốn cạnh $AB$, $BC$, $CD$, $DA$ đều là cạnh của tam giác đều nên bằng ${{a}}$ cm; $ABCD$ là hình thoi, chu vi ${{4*a}}$ cm (cạnh chung $BD$ nằm bên trong). Hình thoi này không phải hình vuông nên có đúng $2$ trục đối xứng ($AC$, $BD$) và có tâm đối xứng là giao điểm hai đường chéo.}
\end{extf}
$ltt$, 501, 'Claude – cố vấn Toán', 'thi-dau', 'k6-c5')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop6-c5-kho-thi-dau-chuong-5-tinh-doi-xung-dot-2', 'Kho Thi đấu · Chương 5. Tính đối xứng của hình phẳng trong tự nhiên · đợt 2', '6', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Tính đối xứng của hình phẳng trong tự nhiên · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Một hình có điểm $O$ sao cho khi quay hình nửa vòng quanh $O$ thì hình thu được chồng khít với hình ban đầu. Điểm $O$ được gọi là
\choice{\True tâm đối xứng của hình}
{trục đối xứng của hình \sai{Trục đối xứng là một đường thẳng, dùng khi gấp hình, không phải một điểm để quay.}}
{đỉnh của hình \sai{Điểm $O$ có thể không phải đỉnh, ví dụ tâm hình tròn, giao điểm hai đường chéo hình bình hành.}}
{trung điểm của hình \sai{Không có khái niệm trung điểm của một hình; tên gọi đúng là tâm đối xứng.}}
\loigiai{Theo định nghĩa, nếu quay hình nửa vòng quanh điểm $O$ mà hình thu được chồng khít với hình ban đầu thì $O$ là tâm đối xứng của hình.}
\end{ex}

\begin{ex}
Trục đối xứng của hình thang cân $ABCD$ ($AB$ song song với $CD$) là đường thẳng
\choice{\True đi qua trung điểm của $AB$ và trung điểm của $CD$}
{chứa đường chéo $AC$ \sai{Gấp theo $AC$ thì hai phần không chồng khít.}}
{đi qua trung điểm của $AD$ và trung điểm của $BC$ \sai{Gấp theo đường này thì đáy $AB$ chồng lên đáy $CD$, mà hai đáy dài khác nhau nên không khít.}}
{chứa cạnh bên $AD$ \sai{Trục đối xứng phải chia hình thành hai phần chồng khít; đường thẳng chứa một cạnh không chia hình như vậy.}}
\loigiai{Gấp hình thang cân theo đường thẳng đi qua trung điểm hai đáy thì $A$ trùng $B$, $D$ trùng $C$, hai phần chồng khít. Đó là trục đối xứng duy nhất của hình thang cân.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Một hình có thể có nhiều trục đối xứng.}
{Hình nào cũng có ít nhất một trục đối xứng. \sai{Có hình không có trục đối xứng nào, ví dụ chữ cái in hoa N.}}
{\True Hình tròn có vô số trục đối xứng.}
{Tâm đối xứng của một hình luôn là một đỉnh của hình. \sai{Tâm đối xứng của hình bình hành là giao điểm hai đường chéo, không phải đỉnh.}}
\loigiai{Hình vuông có $4$ trục, hình tròn có vô số trục (mọi đường thẳng đi qua tâm). Chữ N không có trục nào. Tâm đối xứng của hình bình hành là giao điểm hai đường chéo, không phải đỉnh.}
\end{extf}

\begin{exfb}
Hình mũi tên dưới đây có bao nhiêu trục đối xứng?
\begin{tikzpicture}
\draw[thick] (0,0.5)--(3,0.5)--(3,1.1)--(4.6,0)--(3,-1.1)--(3,-0.5)--(0,-0.5)--cycle;
\end{tikzpicture}
\shortans{1}
\saithuong{2}{Gấp theo đường thẳng đứng thì đầu nhọn không chồng lên đuôi, nên đường đó không phải trục.}
\saithuong{0}{Gấp theo đường nằm ngang đi qua giữa mũi tên thì hai nửa trên, dưới chồng khít.}
\loigiai{Chỉ có một trục đối xứng là đường thẳng nằm ngang đi qua giữa mũi tên. Gấp theo các đường khác, hai phần không chồng khít.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(2, 20)
Gấp một hình theo trục đối xứng $d$ của nó thì điểm $M$ của hình trùng với điểm $N$. Đoạn thẳng $MN$ cắt $d$ tại $H$, biết $MH={{a}}$ cm. Độ dài $MN$ là
\choice{\True ${{2*a}}$ cm}
{${{a}}$ cm \sai{Đó là $MH$. Khi gấp, $MH$ chồng khít lên $NH$ nên $MN$ gồm hai đoạn bằng nhau.}}
{${{4*a}}$ cm \sai{$MN=MH+HN$, chỉ gồm hai đoạn ${{a}}$ cm.}}
{Không tính được vì chưa biết vị trí của $M$ \sai{$H$ nằm trên trục nên đứng yên khi gấp; $M$ trùng $N$ nên $HN=HM$.}}
\loigiai{$H$ nằm trên trục $d$ nên khi gấp nó đứng yên, còn $M$ trùng $N$. Do đó đoạn $HM$ chồng khít lên đoạn $HN$, $HN={{a}}$ cm. Vậy $MN={{a}}+{{a}}={{2*a}}$ (cm).}
\end{ex}

\begin{exmatch}
Nối mỗi hình với tâm đối xứng của nó.
\pair{Hình bình hành}{Giao điểm hai đường chéo}
\pair{Hình tròn}{Tâm của hình tròn}
\pair{Chữ cái in hoa H}{Trung điểm của nét ngang}
\loigiai{Quay hình bình hành nửa vòng quanh giao điểm hai đường chéo, quay hình tròn quanh tâm của nó, quay chữ H quanh trung điểm nét ngang thì mỗi hình đều chồng khít với chính nó.}
\end{exmatch}

\man{2}{Thông hiểu}

\begin{exfb}
%@ k = ngaunhien(3, 15)
%@ m = ngaunhien(1, 5)
Một hình vẽ gồm các chấm tròn có trục đối xứng $d$. Bên trái $d$ có ${{k}}$ chấm, ngay trên $d$ có ${{m}}$ chấm. Hình vẽ có tất cả bao nhiêu chấm?
\shortans{{{2*k+m}}}
\saithuong{{{2*k+2*m}}}{Chấm nằm trên trục thì khi gấp vẫn ở chỗ cũ, không có chấm "đôi" của nó.}
\saithuong{{{2*k}}}{Còn ${{m}}$ chấm nằm ngay trên trục $d$.}
\loigiai{Gấp theo $d$, mỗi chấm bên trái trùng một chấm bên phải nên bên phải cũng có ${{k}}$ chấm. Các chấm trên $d$ đứng yên. Tổng là ${{k}}+{{k}}+{{m}}={{2*k+m}}$ (chấm).}
\end{exfb}

\begin{ex}
%@ n = chon(1, 2, 4, 5)
Mặt đồng hồ có các số từ $1$ đến $12$ xếp đều quanh tâm $O$. Quay mặt đồng hồ nửa vòng quanh $O$ thì số ${{n}}$ tới đúng vị trí của số
\choice{\True ${{n+6}}$}
{${{12-n}}$ \sai{Đó là khi gấp theo đường thẳng đi qua số $12$ và số $6$. Quay nửa vòng khác với gấp.}}
{${{n+3}}$ \sai{Đó là quay một phần tư vòng. Nửa vòng là $6$ khoảng giữa các số.}}
{${{6-n}}$ \sai{Đó là khi gấp theo đường thẳng đi qua số $3$ và số $9$, không phải quay.}}
\loigiai{$12$ số chia vòng tròn thành $12$ khoảng bằng nhau. Quay nửa vòng là đi qua $6$ khoảng, nên số ${{n}}$ tới vị trí số ${{n}}+6={{n+6}}$ (hai số này nằm đối diện nhau qua $O$).}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 12)
%@ b = ngaunhien(3, 12)
%@ dieukien: a != b && b != 3*a && a != 3*b
Tứ giác $ABCD$ (hình vẽ) có trục đối xứng là đường thẳng $AC$; gấp theo $AC$ thì $B$ trùng $D$. Biết $AB={{a}}$ cm, $BC={{b}}$ cm. Chu vi tứ giác $ABCD$ là
\begin{tikzpicture}
\draw[thick] (0,0)--(1.6,1.2)--(5,0)--(1.6,-1.2)--cycle;
\draw[dashed] (0,0)--(5,0);
\node[left] at (0,0) {$A$};
\node[above] at (1.6,1.2) {$B$};
\node[right] at (5,0) {$C$};
\node[below] at (1.6,-1.2) {$D$};
\end{tikzpicture}
\choice{\True ${{2*a+2*b}}$ cm}
{${{a+b}}$ cm \sai{Đó mới là nửa đường bao. Gấp theo $AC$ thì $AD$ trùng $AB$, $CD$ trùng $CB$.}}
{${{4*a}}$ cm \sai{Tứ giác này không có bốn cạnh bằng nhau; chỉ $AD=AB$ và $CD=CB$.}}
{${{4*b}}$ cm \sai{Tứ giác này không có bốn cạnh bằng nhau; chỉ $AD=AB$ và $CD=CB$.}}
\loigiai{Gấp theo $AC$ thì $B$ trùng $D$ nên $AD$ chồng khít lên $AB$, $CD$ chồng khít lên $CB$. Vậy $AD={{a}}$ cm, $CD={{b}}$ cm và chu vi là $2\cdot{{a}}+2\cdot{{b}}={{2*a+2*b}}$ (cm).}
\end{ex}

\begin{ex}
Dòng chữ nào sau đây (viết bằng chữ in hoa) có trục đối xứng?
\choice{\True TOT}
{SOS \sai{Chữ S không có trục đối xứng nên gấp dòng chữ thế nào cũng không khít.}}
{NON \sai{Chữ N không có trục đối xứng nên gấp dòng chữ thế nào cũng không khít.}}
{FOF \sai{Chữ F không có trục đối xứng nên gấp dòng chữ thế nào cũng không khít.}}
\loigiai{Gấp dòng TOT theo đường thẳng đứng đi qua giữa chữ O thì chữ T đầu chồng lên chữ T cuối, chữ O chồng lên chính nó (T, O đều có trục thẳng đứng). Ba dòng còn lại có chữ S, N, F không có trục đối xứng.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(2, 12)
Lục giác đều $ABCDEF$ có cạnh ${{a}}$ cm. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Gấp theo đường thẳng $AD$ thì đỉnh $B$ trùng đỉnh $F$.}
{\True Gấp theo đường thẳng $CF$ thì đỉnh $A$ trùng đỉnh $E$.}
{Gấp theo đường thẳng $AD$ thì đỉnh $B$ trùng đỉnh $C$. \sai{$B$ và $C$ nằm cùng một phía của $AD$. Khi gấp, $B$ trùng đỉnh ở phía bên kia là $F$.}}
{Đường chéo chính $CF$ dài ${{a}}$ cm. \sai{Đường chéo chính gồm hai cạnh của hai tam giác đều ghép lại, dài ${{2*a}}$ cm.}}
\loigiai{$AD$ là trục đối xứng, $B$ và $F$ là hai đỉnh kề $A$ ở hai phía nên $B$ trùng $F$ (và $C$ trùng $E$). Tương tự, gấp theo $CF$ thì $A$ trùng $E$. Đường chéo chính dài gấp đôi cạnh, bằng ${{2*a}}$ cm.}
\end{extf}

\begin{exfb}
%@ k = ngaunhien(2, 9)
Gấp tờ giấy hình vuông theo một trục đối xứng, rồi gấp tiếp theo một trục đối xứng của hình vừa nhận được (mỗi lần gấp hai phần chồng khít lên nhau). Dùng kim đục ${{k}}$ lỗ xuyên qua tất cả các lớp giấy, không đục trên nếp gấp. Mở tờ giấy ra thì có bao nhiêu lỗ?
\shortans{{{4*k}}}
\saithuong{{{2*k}}}{Gấp hai lần nên tờ giấy có $4$ lớp, không phải $2$ lớp.}
\saithuong{{{k}}}{Mỗi lần đục, kim xuyên qua tất cả các lớp giấy.}
\loigiai{Gấp lần thứ nhất được $2$ lớp, gấp lần thứ hai được $4$ lớp. Mỗi lỗ đục xuyên qua $4$ lớp nên mở ra có $4\cdot{{k}}={{4*k}}$ (lỗ).}
\end{exfb}

\man{3}{Vận dụng}

\begin{ex}
%@ a = ngaunhien(10, 24)
%@ m = ngaunhien(1, 5)
%@ dieukien: 2*m < a && a != 3*m && a != 4*m
Hình chữ nhật $ABCD$ có $AB={{a}}$ cm và trục đối xứng $d$ đi qua trung điểm của $AB$, $CD$. Điểm $M$ trên cạnh $AB$ có $AM={{m}}$ cm. Gấp theo $d$ thì $M$ trùng điểm $M'$ trên cạnh $AB$. Độ dài $MM'$ là
\choice{\True ${{a-2*m}}$ cm}
{${{a-m}}$ cm \sai{Đó là $MB$. Còn phải bớt đoạn $M'B$.}}
{${{2*m}}$ cm \sai{${{2*m}}$ cm là $AM+M'B$, không phải $MM'$.}}
{${{m}}$ cm \sai{Đó là $AM$. Gấp theo $d$ thì $A$ trùng $B$, nên $BM'=AM={{m}}$ cm.}}
\loigiai{Gấp theo $d$ thì $A$ trùng $B$, nên $BM'=AM={{m}}$ cm. Do đó $MM'=AB-AM-BM'={{a}}-{{m}}-{{m}}={{a-2*m}}$ (cm).}
\end{ex}

\begin{exsx}
%@ a = ngaunhien(2, 9)
%@ b = ngaunhien(2, 9)
Hình chữ nhật $ABCD$ có hai trục đối xứng $MN$ ($M$ trên $AB$, $N$ trên $CD$) và $PQ$ ($P$ trên $AD$, $Q$ trên $BC$) cắt nhau tại tâm đối xứng $O$. Biết $OM={{a}}$ cm, $OP={{b}}$ cm. Tính diện tích hình chữ nhật. Sắp xếp các bước thành lời giải đúng.
\buoc[1]{Quay nửa vòng quanh $O$ thì $M$ tới $N$, nên $MN=2\cdot{{a}}={{2*a}}$ (cm).}
\buoc[1]{Quay nửa vòng quanh $O$ thì $P$ tới $Q$, nên $PQ=2\cdot{{b}}={{2*b}}$ (cm).}
\buoc{$BC=MN={{2*a}}$ cm và $AB=PQ={{2*b}}$ cm.}
\buoc{Diện tích là ${{2*b}}\cdot{{2*a}}={{4*a*b}}\ (\mathrm{cm}^2)$.}
\nhieu{$BC=OM={{a}}$ cm và $AB=OP={{b}}$ cm.}{$OM$ chỉ là một nửa của $MN$, mà $MN$ mới dài bằng $BC$.}
\nhieu{Diện tích là $2\cdot({{2*a}}+{{2*b}})={{4*a+4*b}}\ (\mathrm{cm}^2)$.}{Đó là chu vi. Diện tích là tích hai cạnh.}
\loigiai{$O$ là trung điểm của $MN$ và của $PQ$. $MN$ dài bằng $BC$, $PQ$ dài bằng $AB$. Diện tích hình chữ nhật là ${{4*a*b}}\ \mathrm{cm}^2$.}
\end{exsx}

\begin{extf}
Hình bình hành $ABCD$ có hai cạnh kề không bằng nhau và không có góc vuông; $O$ là giao điểm hai đường chéo. Mỗi khẳng định sau đúng hay sai?
\choiceTF{Gấp hình theo đường chéo $AC$ thì hai phần chồng khít lên nhau. \sai{Gấp theo $AC$ thì $B$ không trùng $D$, hai phần không khít. Hình bình hành này không có trục đối xứng.}}
{\True Quay hình nửa vòng quanh $O$ thì tam giác $ABC$ chồng khít lên tam giác $CDA$.}
{\True Hai tam giác $ABC$ và $CDA$ có diện tích bằng nhau.}
{Đường thẳng nối trung điểm của $AB$ và trung điểm của $CD$ là trục đối xứng của hình. \sai{Gấp theo đường này thì $A$ không trùng $B$, vì hình bình hành bị "nghiêng".}}
\loigiai{Hình bình hành này có tâm đối xứng $O$ nhưng không có trục đối xứng. Quay nửa vòng quanh $O$ thì $A$ tới $C$, $B$ tới $D$, nên tam giác $ABC$ chồng khít lên tam giác $CDA$; hai tam giác có diện tích bằng nhau.}
\end{extf}

\begin{ex}
Hình dưới đây gồm một hình vuông và một hình chữ nhật (không là hình vuông) có chung tâm, các cạnh tương ứng song song. Hình này có bao nhiêu trục đối xứng?
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (4,4);
\draw[thick] (0.8,1.4) rectangle (3.2,2.6);
\end{tikzpicture}
\choice{\True $2$}
{$4$ \sai{Hai đường chéo của hình vuông không phải trục của hình chữ nhật bên trong, nên không phải trục của cả hình.}}
{$6$ \sai{Không cộng số trục của hai hình. Trục của cả hình phải là trục chung của cả hai hình.}}
{$0$ \sai{Hai đường thẳng nối trung điểm các cạnh đối của hình vuông vẫn là trục của hình chữ nhật bên trong.}}
\loigiai{Một đường thẳng là trục của cả hình khi gấp theo nó cả hình vuông lẫn hình chữ nhật đều chồng khít. Hình vuông có $4$ trục, hình chữ nhật có $2$ trục; chỉ có $2$ trục chung (đường nằm ngang và đường thẳng đứng đi qua tâm).}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(20, 40)
%@ m = ngaunhien(3, 9)
%@ dieukien: p > 3*m
Gấp một tấm bìa theo trục đối xứng $d$ của nó thì hai phần chồng khít lên nhau. Mỗi phần có chu vi ${{p}}$ cm, trong đó cạnh nằm trên nếp gấp dài ${{m}}$ cm. Tính chu vi tấm bìa (đơn vị cm).
\shortans{{{2*p-2*m}}}
\saithuong{{{2*p}}}{Nếp gấp nằm bên trong tấm bìa, không thuộc đường bao. Phải bớt nó ở cả hai phần.}
\saithuong{{{2*p-m}}}{Nếp gấp được tính trong chu vi của cả hai phần, nên phải trừ hai lần.}
\loigiai{Chu vi mỗi phần gồm nửa đường bao của tấm bìa và nếp gấp. Nửa đường bao dài ${{p}}-{{m}}={{p-m}}$ (cm). Chu vi tấm bìa là $2\cdot{{p-m}}={{2*p-2*m}}$ (cm).}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{ex}
%@ k = ngaunhien(3, 15)
Hình chữ nhật $ABCD$ có chu vi ${{4*k}}$ cm và $AB={{k}}$ cm. Hình chữ nhật này có bao nhiêu trục đối xứng?
\goiy{Tính độ dài cạnh $BC$ trước.}
\choice{\True $4$}
{$2$ \sai{$BC={{2*k}}-{{k}}={{k}}$ cm bằng $AB$, nên đây là hình vuông.}}
{$1$ \sai{Hình chữ nhật có ít nhất hai trục đi qua trung điểm các cạnh đối.}}
{$0$ \sai{Hình chữ nhật luôn có trục đối xứng.}}
\loigiai{Nửa chu vi là ${{2*k}}$ cm nên $BC={{2*k}}-{{k}}={{k}}$ (cm). Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông, có $4$ trục đối xứng.}
\end{ex}

\begin{exfb}
Lưới $4\times 4$ ô vuông có hai đường thẳng $d_1$, $d_2$ đi qua giữa lưới (hình vẽ), đã tô $3$ ô. Cần tô thêm ít nhất bao nhiêu ô để hình gồm các ô được tô nhận cả $d_1$ và $d_2$ làm trục đối xứng?
\begin{tikzpicture}
\fill[gray!60] (0,3) rectangle (1,4);
\fill[gray!60] (1,2) rectangle (2,3);
\fill[gray!60] (2,1) rectangle (3,2);
\draw (0,0) grid (4,4);
\draw[thick,dashed] (2,-0.5)--(2,4.5);
\draw[thick,dashed] (-0.5,2)--(4.5,2);
\node[above] at (2,4.5) {$d_1$};
\node[right] at (4.5,2) {$d_2$};
\end{tikzpicture}
\goiy{Mỗi ô được tô kéo theo các ô "soi gương" của nó qua $d_1$, qua $d_2$, và cả ô đối diện qua giao điểm hai trục.}
\shortans{5}
\saithuong{3}{Đó mới chỉ làm cho hình đối xứng qua $d_1$. Còn phải đối xứng qua $d_2$.}
\saithuong{8}{Đó là số ô được tô khi đã xong. Đề hỏi số ô cần tô thêm.}
\loigiai{Ô ở góc trên bên trái kéo theo đủ $4$ ô ở bốn góc, phải tô thêm $3$ ô góc. Hai ô tô sẵn ở giữa nằm đối diện nhau qua giao điểm hai trục; bốn ô giữa lưới phải được tô hết, nên tô thêm $2$ ô. Tổng cộng tô thêm $5$ ô.}
\end{exfb}

\begin{exfb}
Lưới $3\times 3$ ô vuông có tâm $O$ là tâm của ô chính giữa. Có bao nhiêu cách tô màu đúng $2$ ô của lưới để hình gồm hai ô được tô nhận $O$ làm tâm đối xứng?
\begin{tikzpicture}
\draw[step=1.2] (0,0) grid (3.6,3.6);
\fill (1.8,1.8) circle (2pt);
\node[above right] at (1.8,1.8) {$O$};
\end{tikzpicture}
\goiy{Quay nửa vòng quanh $O$, mỗi ô được tô phải tới đúng ô được tô còn lại.}
\shortans{4}
\saithuong{8}{Tô ô $X$ rồi ô đối diện, hay tô ô đối diện rồi ô $X$, vẫn chỉ là một cách tô.}
\saithuong{5}{Không tô được ô chính giữa: ô còn lại quay nửa vòng phải tới chính ô chính giữa, vô lí.}
\loigiai{Quay nửa vòng quanh $O$ thì ô chính giữa đứng yên, $8$ ô xung quanh ghép thành $4$ cặp ô đối diện. Hai ô được tô phải là một cặp như vậy. Có $4$ cách.}
\end{exfb}
$ltt$, 502, 'Claude – cố vấn Toán', 'thi-dau', 'k6-c5')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c1-kho-thi-dau-chuong-1-so-huu-ti-dot-1', 'Kho Thi đấu · Chương 1. Số hữu tỉ · đợt 1', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 1. Số hữu tỉ · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
%@ a = ngaunhien(2, 8)
%@ b = ngaunhien(2, 9)
%@ k = ngaunhien(2, 5)
%@ dieukien: a < b && ucln(a, b) == 1
Phân số nào biểu diễn cùng một số hữu tỉ với ${{ps(-a, b)}}$?
\choice{\True $\dfrac{{{-k*a}}}{{{k*b}}}$}
{$\dfrac{{{-a-k}}}{{{b+k}}}$ \sai{Cộng cùng một số vào tử và mẫu thì được số khác. Phải nhân (hoặc chia) cả tử và mẫu với cùng một số khác $0$.}}
{$\dfrac{{{k*a}}}{{{k*b}}}$ \sai{Phân số này dương, còn ${{ps(-a, b)}}$ là số âm.}}
{$\dfrac{{{-b}}}{{{a}}}$ \sai{Không được đổi chỗ tử và mẫu.}}
\loigiai{$\dfrac{{{-k*a}}}{{{k*b}}}=\dfrac{(-{{a}})\cdot{{k}}}{{{b}}\cdot{{k}}}={{ps(-a, b)}}$.}
\end{ex}

\begin{ex}
Số nào sau đây là số hữu tỉ âm?
\choice{\True $\dfrac{4}{-7}$}
{$\dfrac{-3}{-5}$ \sai{Tử và mẫu cùng âm nên $\dfrac{-3}{-5}=\dfrac{3}{5}>0$.}}
{$-\dfrac{-2}{9}$ \sai{$\dfrac{-2}{9}$ là số âm, thêm dấu trừ phía trước thì được số dương $\dfrac{2}{9}$.}}
{$\dfrac{0}{-3}$ \sai{$\dfrac{0}{-3}=0$, mà $0$ không là số hữu tỉ âm.}}
\loigiai{$\dfrac{4}{-7}=-\dfrac{4}{7}<0$. Các số còn lại là $\dfrac{-3}{-5}=\dfrac{3}{5}>0$, $-\dfrac{-2}{9}=\dfrac{2}{9}>0$ và $\dfrac{0}{-3}=0$.}
\end{ex}

\begin{ex}
%@ p = ngaunhien(1, 5)
%@ q = ngaunhien(2, 7)
%@ dieukien: p < q && ucln(p, q) == 1
Viết tích $\left({{ps(-p, q)}}\right)\cdot\left({{ps(-p, q)}}\right)\cdot\left({{ps(-p, q)}}\right)\cdot\left({{ps(-p, q)}}\right)$ dưới dạng một lũy thừa.
\choice{\True $\left({{ps(-p, q)}}\right)^4$}
{$-\left({{ps(p, q)}}\right)^4$ \sai{Tích bốn số âm là số dương, còn $-\left({{ps(p, q)}}\right)^4$ là số âm. Dấu trừ phải nằm trong ngoặc.}}
{$4\cdot\left({{ps(-p, q)}}\right)$ \sai{Nhân $4$ thừa số bằng nhau là lũy thừa bậc $4$, không phải nhân với $4$.}}
{$\left({{ps(-p, q)}}\right)^3$ \sai{Đếm số thừa số, không đếm số dấu nhân. Có $4$ thừa số.}}
\loigiai{Tích gồm $4$ thừa số cùng bằng ${{ps(-p, q)}}$ nên bằng $\left({{ps(-p, q)}}\right)^4$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(1, 9)
%@ b = ngaunhien(1, 9)
%@ c = ngaunhien(2, 9)
Tính $(-{{a}}{,}{{b}})\cdot{{c}}$.
\shortans{{{-(10*a+b)*c/10}}}
\saithuong{{{(10*a+b)*c/10}}}{Số âm nhân với số dương thì được số âm.}
\loigiai{$(-{{a}}{,}{{b}})\cdot{{c}}=-({{a}}{,}{{b}}\cdot{{c}})={{-(10*a+b)*c/10}}$.}
\end{exfb}

\begin{exfb}
%@ p = ngaunhien(1, 6)
%@ q = ngaunhien(2, 9)
%@ dieukien: p < q && ucln(p, q) == 1
Tính $\left({{ps(-p, q)}}\right)^0+\left({{ps(-p, q)}}\right)^1$ (viết dạng a/b).
\shortans{{{ps(q-p, q)}}}
\saithuong{{{ps(-p, q)}}}{Lũy thừa bậc $0$ của một số khác $0$ bằng $1$, không bằng $0$.}
\saithuong{{{ps(q+p, q)}}}{$\left({{ps(-p, q)}}\right)^1$ là chính số ${{ps(-p, q)}}$, vẫn là số âm.}
\loigiai{$\left({{ps(-p, q)}}\right)^0=1$ và $\left({{ps(-p, q)}}\right)^1={{ps(-p, q)}}$. Tổng bằng $1-{{ps(p, q)}}={{ps(q-p, q)}}$.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Mọi số nguyên đều là số hữu tỉ.}
{$\mathbb{Q}\subset\mathbb{Z}$ \sai{$\dfrac{1}{2}\in\mathbb{Q}$ nhưng $\dfrac{1}{2}\notin\mathbb{Z}$.}}
{\True $\dfrac{-12}{4}\in\mathbb{Z}$}
{Có số hữu tỉ không viết được dưới dạng phân số. \sai{Theo định nghĩa, số hữu tỉ là số viết được dưới dạng phân số $\dfrac{a}{b}$ với $a, b\in\mathbb{Z}$, $b\ne 0$.}}
\loigiai{Số nguyên $a$ viết được thành $\dfrac{a}{1}$ nên $\mathbb{Z}\subset\mathbb{Q}$. Ngược lại $\dfrac{1}{2}\in\mathbb{Q}$ nhưng $\dfrac{1}{2}\notin\mathbb{Z}$. $\dfrac{-12}{4}=-3\in\mathbb{Z}$. Mọi số hữu tỉ đều viết được dưới dạng phân số.}
\end{extf}

\man{2}{Thông hiểu}

\begin{ex}
%@ k = ngaunhien(2, 5)
%@ n = ngaunhien(3, 7)
%@ s = 1 - 2*(n % 2)
Giá trị của $\left({{ps(-1, k)}}\right)^{ {{n}} }\cdot {{k}}^{ {{n}} }$ là
\choice{\True ${{s}}$}
{${{-s}}$ \sai{$\left({{ps(-1, k)}}\right)^{ {{n}} }=\dfrac{(-1)^{ {{n}} }}{ {{k}}^{ {{n}} } }$. Số mũ ${{n}}$ chẵn hay lẻ?}}
{${{k^n}}$ \sai{$\left({{ps(-1, k)}}\right)^{ {{n}} }$ có mẫu là ${{k}}^{ {{n}} }$, nhân với ${{k}}^{ {{n}} }$ thì mẫu bị triệt tiêu, chỉ còn $(-1)^{ {{n}} }$.}}
{$0$ \sai{${{ps(-1, k)}}\cdot{{k}}=-1$, không phải $0$.}}
\loigiai{$\left({{ps(-1, k)}}\right)^{ {{n}} }\cdot {{k}}^{ {{n}} }=\dfrac{(-1)^{ {{n}} }}{ {{k}}^{ {{n}} } }\cdot {{k}}^{ {{n}} }=(-1)^{ {{n}} }={{s}}$.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(3, 6)
Tính giá trị của biểu thức $2x^2-x$ tại $x={{ps(-1, k)}}$ (viết dạng a/b).
\shortans{{{ps(2+k, k*k)}}}
\saithuong{{{ps(k-2, k*k)}}}{$x^2=\left({{ps(-1, k)}}\right)^2$ là số dương.}
\saithuong{{{ps(4+k, k*k)}}}{$2x^2$ là $2\cdot x^2$, không phải $(2x)^2$.}
\loigiai{$2\cdot\left({{ps(-1, k)}}\right)^2-\left({{ps(-1, k)}}\right)=2\cdot{{ps(1, k*k)}}+{{ps(1, k)}}={{ps(2+k, k*k)}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(1, 5)
%@ b = ngaunhien(2, 7)
%@ c = ngaunhien(1, 5)
%@ d = ngaunhien(2, 7)
%@ dieukien: ucln(a, b) == 1 && ucln(c, d) == 1 && a != b && c != d && b*c != a*d
Tìm $x$, biết $x:\left({{ps(-a, b)}}\right)={{ps(c, d)}}$.
\choice{\True $x={{ps(-a*c, b*d)}}$}
{$x={{ps(-b*c, a*d)}}$ \sai{Số bị chia bằng thương nhân với số chia, không phải thương chia cho số chia.}}
{$x={{ps(a*c, b*d)}}$ \sai{Thương dương, số chia âm thì số bị chia là số âm.}}
{$x={{ps(-a*d, b*c)}}$ \sai{Đã lấy số chia chia cho thương. Số bị chia bằng thương nhân với số chia.}}
\loigiai{$x={{ps(c, d)}}\cdot\left({{ps(-a, b)}}\right)={{ps(-a*c, b*d)}}$.}
\end{ex}

\begin{exmatch}
Nối mỗi biểu thức với giá trị của nó.
\pair{$\left(-\dfrac{1}{2}\right)^2$}{$\dfrac{1}{4}$}
\pair{$-\left(\dfrac{1}{2}\right)^2$}{$-\dfrac{1}{4}$}
\pair{$\left(-\dfrac{1}{2}\right)^3$}{$-\dfrac{1}{8}$}
\pair{$\dfrac{(-1)^2}{2^3}$}{$\dfrac{1}{8}$}
\loigiai{$\left(-\dfrac{1}{2}\right)^2=\dfrac{1}{4}$ (mũ chẵn, kết quả dương). $-\left(\dfrac{1}{2}\right)^2=-\dfrac{1}{4}$ (dấu trừ nằm ngoài lũy thừa). $\left(-\dfrac{1}{2}\right)^3=-\dfrac{1}{8}$ (mũ lẻ, kết quả âm). $\dfrac{(-1)^2}{2^3}=\dfrac{1}{8}$.}
\end{exmatch}

\begin{extf}
Cho hai số hữu tỉ $x<0$ và $y>0$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Luôn có $x\cdot y<0$.}
{Luôn có $x:y>0$. \sai{Hai số khác dấu thì thương là số âm.}}
{\True Luôn có $x-y<0$.}
{Luôn có $x+y>0$. \sai{Chưa chắc. Với $x=-2$, $y=1$ thì $x+y=-1<0$.}}
\loigiai{Hai số khác dấu thì tích và thương đều âm. $x-y=x+(-y)$ là tổng của hai số âm nên âm. $x+y$ có thể âm, dương hoặc bằng $0$ (ví dụ $x=-2$, $y=1$ thì $x+y=-1$).}
\end{extf}

\begin{ex}
Số hữu tỉ nào nằm giữa $-\dfrac{1}{3}$ và $-\dfrac{1}{4}$?
\choice{\True $-\dfrac{7}{24}$}
{$-\dfrac{1}{5}$ \sai{$-\dfrac{1}{5}=-\dfrac{12}{60}$ lớn hơn $-\dfrac{1}{4}=-\dfrac{15}{60}$, nên nằm bên phải cả hai số.}}
{$-\dfrac{3}{8}$ \sai{$-\dfrac{3}{8}=-\dfrac{9}{24}$ nhỏ hơn $-\dfrac{1}{3}=-\dfrac{8}{24}$.}}
{$-\dfrac{1}{2}$ \sai{$-\dfrac{1}{2}$ nhỏ hơn cả hai số.}}
\loigiai{$-\dfrac{1}{3}=-\dfrac{8}{24}$ và $-\dfrac{1}{4}=-\dfrac{6}{24}$. Ta có $-\dfrac{8}{24}<-\dfrac{7}{24}<-\dfrac{6}{24}$.}
\end{ex}

\man{3}{Vận dụng}

\begin{exsx}
Tìm $x$, biết $\dfrac{3}{4}-\left(x+\dfrac{1}{2}\right)=-\dfrac{1}{3}$. Sắp xếp các bước thành lời giải đúng.
\buoc{$x+\dfrac{1}{2}=\dfrac{3}{4}+\dfrac{1}{3}$}
\buoc{$x+\dfrac{1}{2}=\dfrac{13}{12}$}
\buoc{$x=\dfrac{13}{12}-\dfrac{1}{2}$}
\buoc{$x=\dfrac{7}{12}$}
\nhieu{$x+\dfrac{1}{2}=\dfrac{3}{4}-\dfrac{1}{3}$}{Chuyển $-\dfrac{1}{3}$ sang vế kia thì phải đổi dấu thành $+\dfrac{1}{3}$.}
\nhieu{$x=\dfrac{13}{12}+\dfrac{1}{2}$}{Chuyển $+\dfrac{1}{2}$ sang vế phải thì đổi dấu thành $-\dfrac{1}{2}$.}
\nhieu{$x+\dfrac{1}{2}=\dfrac{4}{7}$}{Cộng hai phân số phải quy đồng mẫu, không cộng tử với tử, mẫu với mẫu.}
\loigiai{Thử lại thì $\dfrac{7}{12}+\dfrac{1}{2}=\dfrac{13}{12}$ và $\dfrac{3}{4}-\dfrac{13}{12}=\dfrac{9}{12}-\dfrac{13}{12}=-\dfrac{1}{3}$. Vậy $x=\dfrac{7}{12}$.}
\end{exsx}

\begin{exfb}
%@ t = ngaunhien(2, 8)
Một mảnh đất hình chữ nhật có chu vi ${{10*t}}$ m, chiều rộng bằng $\dfrac{2}{3}$ chiều dài. Tính diện tích mảnh đất (đơn vị $\mathrm{m}^2$).
\shortans{{{6*t*t}}}
\saithuong{{{24*t*t}}}{Tổng chiều dài và chiều rộng bằng nửa chu vi, tức là ${{5*t}}$ m, không phải ${{10*t}}$ m.}
\saithuong{{{10*t}}}{Đó là chu vi. Đề hỏi diện tích.}
\loigiai{Nửa chu vi là ${{5*t}}$ m. Chiều dài và chiều rộng ứng với $3$ phần và $2$ phần bằng nhau, tổng $5$ phần, mỗi phần ${{5*t}}:5={{t}}$ m. Chiều dài ${{3*t}}$ m, chiều rộng ${{2*t}}$ m, diện tích ${{3*t}}\cdot{{2*t}}={{6*t*t}}\ \mathrm{m}^2$.}
\end{exfb}

\begin{ex}
%@ k = ngaunhien(1, 3)
Một ô tô đi quãng đường $AB$ trong ba giờ. Giờ thứ nhất đi được $\dfrac{1}{3}$ quãng đường, giờ thứ hai đi được $\dfrac{2}{5}$ quãng đường, giờ thứ ba đi được ${{60*k}}$ km. Quãng đường $AB$ dài
\choice{\True ${{225*k}}$ km}
{${{96*k}}$ km \sai{$\dfrac{1}{3}+\dfrac{2}{5}$ phải quy đồng, bằng $\dfrac{11}{15}$, không phải $\dfrac{3}{8}$.}}
{${{100*k}}$ km \sai{Quên phần đi trong giờ thứ nhất. Giờ thứ ba đi $1-\dfrac{1}{3}-\dfrac{2}{5}$ quãng đường.}}
{${{90*k}}$ km \sai{Quên phần đi trong giờ thứ hai.}}
\loigiai{Giờ thứ ba đi được $1-\dfrac{1}{3}-\dfrac{2}{5}=\dfrac{4}{15}$ quãng đường. Quãng đường $AB$ dài ${{60*k}}:\dfrac{4}{15}={{225*k}}$ km.}
\end{ex}

\begin{extf}
Với $x$ là số hữu tỉ khác $0$, mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\left(x^2\right)^3=x^6$}
{$\left(x^3\right)^2=x^9$ \sai{Lũy thừa của lũy thừa thì nhân hai số mũ, $3\cdot 2=6$.}}
{\True $(-x)^4=x^4$}
{$(-x)^3=x^3$ \sai{Mũ lẻ giữ nguyên dấu, $(-x)^3=-x^3$.}}
\loigiai{$\left(x^2\right)^3=x^{2\cdot 3}=x^6$; $\left(x^3\right)^2=x^6$. $(-x)^4=(-x)(-x)(-x)(-x)=x^4$; $(-x)^3=-x^3$, khác $x^3$ vì $x\ne 0$.}
\end{extf}

\begin{ex}
%@ a = ngaunhien(1, 7)
%@ b = ngaunhien(2, 9)
%@ k = ngaunhien(2, 5)
%@ m = ngaunhien(2, 5)
%@ dieukien: ucln(a, b) == 1 && k != m
Giá trị của ${{ps(a, b)}}:{{ps(1, k)}}\cdot{{ps(1, m)}}$ là
\choice{\True ${{ps(a*k, b*m)}}$}
{${{ps(a*k*m, b)}}$ \sai{Nhân và chia đứng liền nhau thì làm từ trái sang phải, không nhân trước.}}
{${{ps(a, b*k*m)}}$ \sai{Chia cho ${{ps(1, k)}}$ là nhân với ${{k}}$, không phải nhân với ${{ps(1, k)}}$.}}
{${{ps(a*m, b*k)}}$ \sai{Chỉ đổi số chia ${{ps(1, k)}}$ thành số nghịch đảo ${{k}}$, không đổi thừa số ${{ps(1, m)}}$.}}
\loigiai{Làm từ trái sang phải. ${{ps(a, b)}}:{{ps(1, k)}}={{ps(a, b)}}\cdot{{k}}={{ps(a*k, b)}}$, rồi ${{ps(a*k, b)}}\cdot{{ps(1, m)}}={{ps(a*k, b*m)}}$.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
Bạn An tính $A=-\dfrac{3}{4}+\dfrac{1}{4}:\dfrac{1}{2}$ qua ba bước. Bước 1 được $A=-\dfrac{2}{4}:\dfrac{1}{2}$. Bước 2 được $A=-\dfrac{1}{2}:\dfrac{1}{2}$. Bước 3 được $A=-1$. An làm sai từ bước nào?
\goiy{Trong biểu thức không có ngoặc, phép cộng và phép chia, phép nào làm trước?}
\choice{\True Bước 1}
{Bước 2 \sai{$-\dfrac{2}{4}=-\dfrac{1}{2}$ là rút gọn đúng. Lỗi nằm trước đó.}}
{Bước 3 \sai{Từ bước 2 thì $-\dfrac{1}{2}:\dfrac{1}{2}=-1$ là đúng. Lỗi nằm trước đó.}}
{An làm đúng \sai{Phải chia trước, cộng sau. Kết quả đúng là $A=-\dfrac{1}{4}$.}}
\loigiai{Bước 1 đã cộng $-\dfrac{3}{4}+\dfrac{1}{4}$ trước khi chia. Đúng phải là $\dfrac{1}{4}:\dfrac{1}{2}=\dfrac{1}{2}$, rồi $A=-\dfrac{3}{4}+\dfrac{1}{2}=-\dfrac{1}{4}$.}
\end{ex}

\begin{exfb}
%@ k = chon(3, 5, 7)
Có bao nhiêu số tự nhiên $n$ thỏa mãn $\left(-\dfrac{1}{2}\right)^n\le -{{ps(1, 2^k)}}$?
\goiy{Với $n$ chẵn thì $\left(-\dfrac{1}{2}\right)^n$ là số âm hay số dương?}
\shortans{{{(k+1)/2}}}
\saithuong{{{k}}}{Với $n$ chẵn thì lũy thừa là số dương, không nhỏ hơn số âm. Chỉ xét $n$ lẻ.}
\saithuong{{{(k-1)/2}}}{Dấu $\le$ cho phép bằng, nên $n={{k}}$ cũng thỏa mãn.}
\loigiai{Với $n$ chẵn (kể cả $n=0$), $\left(-\dfrac{1}{2}\right)^n>0$, không thỏa mãn. Với $n$ lẻ, $\left(-\dfrac{1}{2}\right)^n=-\dfrac{1}{2^n}$, và $-\dfrac{1}{2^n}\le-\dfrac{1}{2^{ {{k}} }}$ khi $2^n\le 2^{ {{k}} }$, tức là $n\le {{k}}$. Các số lẻ từ $1$ đến ${{k}}$ có ${{(k+1)/2}}$ số.}
\end{exfb}

\begin{exfb}
%@ p = ngaunhien(-7, 7)
%@ q = ngaunhien(1, 9)
%@ dieukien: p != 0 && p + q > 0 && (p + q) % 8 != 0
Hai số hữu tỉ có tổng bằng ${{ps(p, 4)}}$, hiệu của số lớn trừ số nhỏ bằng ${{ps(q, 4)}}$. Tìm số lớn (viết dạng a/b).
\goiy{Cộng tổng với hiệu thì được mấy lần số lớn?}
\shortans{{{ps(p+q, 8)}}}
\saithuong{{{ps(p+q, 4)}}}{Tổng cộng hiệu bằng hai lần số lớn. Còn phải chia cho $2$.}
\saithuong{{{ps(p-q, 8)}}}{Đó là số nhỏ.}
\loigiai{Tổng cộng hiệu bằng hai lần số lớn. Số lớn bằng $\left({{ps(p, 4)}}+{{ps(q, 4)}}\right):2={{ps(p+q, 4)}}:2={{ps(p+q, 8)}}$.}
\end{exfb}
$ltt$, 101, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c1')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c1-kho-thi-dau-chuong-1-so-huu-ti-dot-2', 'Kho Thi đấu · Chương 1. Số hữu tỉ · đợt 2', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 1. Số hữu tỉ · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Đẳng thức $\left(-\dfrac{2}{3}+\dfrac{1}{5}\right)+\dfrac{4}{5}=-\dfrac{2}{3}+\left(\dfrac{1}{5}+\dfrac{4}{5}\right)$ thể hiện tính chất nào của phép cộng số hữu tỉ?
\choice{\True Tính chất kết hợp}
{Tính chất giao hoán \sai{Giao hoán là đổi chỗ các số hạng. Ở đây thứ tự các số hạng giữ nguyên, chỉ đổi cách nhóm.}}
{Tính chất phân phối của phép nhân đối với phép cộng \sai{Trong đẳng thức không có phép nhân.}}
{Cộng với số $0$ \sai{Không có số hạng nào bằng $0$.}}
\loigiai{Hai vế có cùng các số hạng theo cùng thứ tự, chỉ khác cách nhóm, đúng dạng $(a+b)+c=a+(b+c)$. Đó là tính chất kết hợp.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(1, 9)
%@ b = ngaunhien(1, 9)
%@ k = chon(2, 4, 5)
Tính $-{{a}}{,}{{b}}:{{ps(1, k)}}$.
\shortans{{{-(10*a+b)*k/10}}}
\saithuong{{{-(10*a+b)/(10*k)}}}{Chia cho ${{ps(1, k)}}$ là nhân với ${{k}}$, không phải chia cho ${{k}}$.}
\saithuong{{{(10*a+b)*k/10}}}{Số âm chia cho số dương thì được số âm.}
\loigiai{$-{{a}}{,}{{b}}:{{ps(1, k)}}=-{{a}}{,}{{b}}\cdot{{k}}={{-(10*a+b)*k/10}}$.}
\end{exfb}

\begin{ex}
%@ b = chon(2, 4, 5)
%@ a = ngaunhien(1, 9)
%@ dieukien: ucln(a, b) == 1
Số nào sau đây không bằng $-\dfrac{{{a}}}{{{b}}}$?
\choice{\True $-\dfrac{-{{a}}}{{{b}}}$}
{$\dfrac{{{a}}}{-{{b}}}$ \sai{Đổi dấu cả tử và mẫu thì được phân số bằng nó, $\dfrac{{{a}}}{-{{b}}}=\dfrac{-{{a}}}{{{b}}}=-\dfrac{{{a}}}{{{b}}}$.}}
{${{-a/b}}$ \sai{Chia ${{a}}$ cho ${{b}}$ được ${{a/b}}$, nên $-\dfrac{{{a}}}{{{b}}}={{-a/b}}$.}}
{$\dfrac{{{-2*a}}}{{{2*b}}}$ \sai{Nhân cả tử và mẫu của $\dfrac{-{{a}}}{{{b}}}$ với $2$ thì được phân số bằng nó.}}
\loigiai{$-\dfrac{-{{a}}}{{{b}}}=\dfrac{{{a}}}{{{b}}}>0$, còn $-\dfrac{{{a}}}{{{b}}}<0$. Ba số còn lại đều bằng $-\dfrac{{{a}}}{{{b}}}$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về cách viết và so sánh số hữu tỉ đúng hay sai?
\choiceTF{\True $-0{,}5=-\dfrac{1}{2}$}
{$\dfrac{-3}{4}>\dfrac{-3}{5}$ \sai{$\dfrac{-3}{4}=-0{,}75$ và $\dfrac{-3}{5}=-0{,}6$. Vì $-0{,}75<-0{,}6$ nên $\dfrac{-3}{4}<\dfrac{-3}{5}$.}}
{$-1\dfrac{1}{2}=-1+\dfrac{1}{2}$ \sai{Dấu trừ đứng trước cả hỗn số, $-1\dfrac{1}{2}=-\left(1+\dfrac{1}{2}\right)=-1-\dfrac{1}{2}$.}}
{\True $\dfrac{2}{-3}<0$}
\loigiai{$-0{,}5=-\dfrac{5}{10}=-\dfrac{1}{2}$. $\dfrac{-3}{4}=-\dfrac{15}{20}<-\dfrac{12}{20}=\dfrac{-3}{5}$. $-1\dfrac{1}{2}=-\dfrac{3}{2}$, còn $-1+\dfrac{1}{2}=-\dfrac{1}{2}$. $\dfrac{2}{-3}=-\dfrac{2}{3}<0$.}
\end{extf}

\begin{exfb}
%@ a = ngaunhien(1, 4)
Số nghịch đảo của $-{{a}}{,}5$ là số nào? (viết dạng a/b)
\shortans{{{ps(-2, 2*a+1)}}}
\saithuong{{{ps(2*a+1, 2)}}}{Đó là số đối. Số nghịch đảo của $x$ là số $y$ sao cho $x\cdot y=1$.}
\saithuong{{{ps(2, 2*a+1)}}}{Tích hai số nghịch đảo bằng $1$, nên hai số đó cùng dấu.}
\loigiai{$-{{a}}{,}5={{ps(-(2*a+1), 2)}}$ nên số nghịch đảo là ${{ps(-2, 2*a+1)}}$.}
\end{exfb}

\begin{ex}
%@ p = ngaunhien(2, 5)
%@ q = ngaunhien(3, 7)
%@ n = ngaunhien(3, 6)
%@ dieukien: p < q && ucln(p, q) == 1
Viết $\dfrac{{{p}}^{ {{n}} }}{{{q}}^{ {{n}} }}$ dưới dạng lũy thừa của một số hữu tỉ.
\choice{\True $\left(\dfrac{{{p}}}{{{q}}}\right)^{ {{n}} }$}
{$\left(\dfrac{{{p}}}{{{q}}}\right)^{ {{2*n}} }$ \sai{Không cộng số mũ của tử với số mũ của mẫu.}}
{$\left(\dfrac{{{q}}}{{{p}}}\right)^{ {{n}} }$ \sai{Giữ nguyên tử và mẫu, không đảo ngược phân số.}}
{${{n}}\cdot\dfrac{{{p}}}{{{q}}}$ \sai{Lũy thừa là nhân lặp lại, không phải nhân với số mũ.}}
\loigiai{$\dfrac{{{p}}^{ {{n}} }}{{{q}}^{ {{n}} }}=\dfrac{{{p}}\cdot{{p}}\cdots{{p}}}{{{q}}\cdot{{q}}\cdots{{q}}}=\left(\dfrac{{{p}}}{{{q}}}\right)^{ {{n}} }$ (mỗi tích có ${{n}}$ thừa số).}
\end{ex}

\man{2}{Thông hiểu}

\begin{exmatch}
Nối mỗi phép tính với kết quả của nó.
\pair{$-\dfrac{1}{2}+\dfrac{2}{3}$}{$\dfrac{1}{6}$}
\pair{$-\dfrac{1}{2}-\dfrac{2}{3}$}{$-\dfrac{7}{6}$}
\pair{$-\dfrac{1}{2}\cdot\dfrac{2}{3}$}{$-\dfrac{1}{3}$}
\pair{$-\dfrac{1}{2}:\dfrac{2}{3}$}{$-\dfrac{3}{4}$}
\loigiai{$-\dfrac{3}{6}+\dfrac{4}{6}=\dfrac{1}{6}$; $-\dfrac{3}{6}-\dfrac{4}{6}=-\dfrac{7}{6}$; $-\dfrac{1}{2}\cdot\dfrac{2}{3}=-\dfrac{2}{6}=-\dfrac{1}{3}$; $-\dfrac{1}{2}\cdot\dfrac{3}{2}=-\dfrac{3}{4}$.}
\end{exmatch}

\begin{ex}
Phép tính nào sau đây đúng?
\choice{\True $-\dfrac{1}{2}\cdot\dfrac{4}{3}=-\dfrac{2}{3}$}
{$\dfrac{-1}{2}+\dfrac{3}{4}=\dfrac{2}{6}$ \sai{Không cộng tử với tử, mẫu với mẫu. Quy đồng mẫu được $-\dfrac{2}{4}+\dfrac{3}{4}=\dfrac{1}{4}$.}}
{$\dfrac{3}{4}:\dfrac{1}{2}=\dfrac{3}{8}$ \sai{Chia cho $\dfrac{1}{2}$ là nhân với $2$, được $\dfrac{3}{2}$.}}
{$-\dfrac{2}{3}-\dfrac{1}{3}=-\dfrac{1}{3}$ \sai{Hai số âm cộng lại vẫn âm và xa $0$ hơn, $-\dfrac{2}{3}-\dfrac{1}{3}=-1$.}}
\loigiai{$-\dfrac{1}{2}\cdot\dfrac{4}{3}=-\dfrac{4}{6}=-\dfrac{2}{3}$. Các phép tính còn lại cho kết quả đúng là $\dfrac{1}{4}$, $\dfrac{3}{2}$ và $-1$.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(3, 6)
%@ m = ngaunhien(4, 9)
%@ dieukien: k < m && 2*(k+m) != k*m
Một chiếc bánh được chia cho ba bạn. An ăn ${{ps(1, k)}}$ chiếc bánh, Bình ăn ${{ps(1, m)}}$ chiếc bánh, Chi ăn phần còn lại. Chi ăn bao nhiêu phần chiếc bánh? (viết dạng a/b)
\shortans{{{ps(k*m-k-m, k*m)}}}
\saithuong{{{ps(k+m-2, k+m)}}}{Cộng ${{ps(1, k)}}+{{ps(1, m)}}$ phải quy đồng mẫu, không cộng tử với tử, mẫu với mẫu.}
\saithuong{{{ps(k+m, k*m)}}}{Đó là phần An và Bình đã ăn. Chi ăn phần còn lại.}
\loigiai{An và Bình ăn ${{ps(1, k)}}+{{ps(1, m)}}={{ps(k+m, k*m)}}$ chiếc bánh. Chi ăn $1-{{ps(k+m, k*m)}}={{ps(k*m-k-m, k*m)}}$ chiếc bánh.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau về lũy thừa của số âm đúng hay sai?
\choiceTF{$-2^4=(-2)^4$ \sai{$-2^4=-(2^4)=-16$, còn $(-2)^4=16$.}}
{\True $\left(-1\dfrac{1}{2}\right)^2=\dfrac{9}{4}$}
{\True $-(-0{,}1)^3=0{,}001$}
{$(-1)^{2025}=1$ \sai{Số mũ $2025$ lẻ nên $(-1)^{2025}=-1$.}}
\loigiai{$-2^4=-16$ và $(-2)^4=16$. $\left(-1\dfrac{1}{2}\right)^2=\left(-\dfrac{3}{2}\right)^2=\dfrac{9}{4}$. $(-0{,}1)^3=-0{,}001$ nên $-(-0{,}1)^3=0{,}001$. Số mũ lẻ nên $(-1)^{2025}=-1$.}
\end{extf}

\begin{ex}
Với các số hữu tỉ $a$, $b$, $c$ trong đó $b\ne 0$ và $c\ne 0$, đẳng thức nào sau đây luôn đúng?
\choice{\True $a:(b\cdot c)=a:b:c$}
{$a:(b:c)=a:b:c$ \sai{Thử $a=1$, $b=1$, $c=2$. Vế trái bằng $1:\dfrac{1}{2}=2$, vế phải bằng $1:1:2=\dfrac{1}{2}$.}}
{$a\cdot(b-c)=a\cdot b-c$ \sai{Phải nhân $a$ với cả $b$ và $c$, được $a\cdot b-a\cdot c$.}}
{$(a+b):c=a+b:c$ \sai{Vế phải chỉ chia $b$ cho $c$. Thử $a=b=1$, $c=2$ thì vế trái bằng $1$, vế phải bằng $\dfrac{3}{2}$.}}
\loigiai{Chia cho tích $b\cdot c$ là nhân với $\dfrac{1}{b\cdot c}=\dfrac{1}{b}\cdot\dfrac{1}{c}$, giống như chia lần lượt cho $b$ rồi cho $c$. Vậy $a:(b\cdot c)=a:b:c$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(1, 5)
%@ b = ngaunhien(2, 6)
%@ c = ngaunhien(1, 5)
%@ d = ngaunhien(2, 6)
%@ dieukien: ucln(a, b) == 1 && ucln(c, d) == 1 && b != d
Tìm $x$, biết $x+{{ps(a, b)}}$ bằng số đối của ${{ps(c, d)}}$ (viết dạng a/b).
\shortans{{{ps(-c*b-a*d, b*d)}}}
\saithuong{{{ps(c*b-a*d, b*d)}}}{Số đối của ${{ps(c, d)}}$ là ${{ps(-c, d)}}$, không phải ${{ps(c, d)}}$.}
\saithuong{{{ps(a*d-c*b, b*d)}}}{Chuyển ${{ps(a, b)}}$ sang vế phải thì phải đổi dấu thành $-{{ps(a, b)}}$.}
\loigiai{$x+{{ps(a, b)}}={{ps(-c, d)}}$ nên $x={{ps(-c, d)}}-{{ps(a, b)}}={{ps(-c*b-a*d, b*d)}}$.}
\end{exfb}

\man{3}{Vận dụng}

\begin{exfb}
%@ k = ngaunhien(2, 9)
%@ dieukien: k != 2 && k != 3 && k != 6
Tìm $x$, biết $\dfrac{x}{2}-\dfrac{x}{3}={{ps(1, k)}}$ (viết dạng a/b).
\shortans{{{ps(6, k)}}}
\saithuong{{{ps(k, 6)}}}{Từ $\dfrac{x}{6}={{ps(1, k)}}$ thì $x=6\cdot{{ps(1, k)}}$, không phải ${{k}}:6$.}
\saithuong{{{ps(-1, k)}}}{$\dfrac{x}{2}-\dfrac{x}{3}=x\cdot\left(\dfrac{1}{2}-\dfrac{1}{3}\right)$, không phải $\dfrac{x}{2-3}$.}
\loigiai{$\dfrac{x}{2}-\dfrac{x}{3}=x\cdot\left(\dfrac{1}{2}-\dfrac{1}{3}\right)=\dfrac{x}{6}$. Vậy $\dfrac{x}{6}={{ps(1, k)}}$, nên $x=6\cdot{{ps(1, k)}}={{ps(6, k)}}$.}
\end{exfb}

\begin{exsx}
Tính $\left(-\dfrac{1}{2}\right)^2:\dfrac{3}{4}-\dfrac{2}{3}$. Sắp xếp các bước thành lời giải đúng.
\buoc{$=\dfrac{1}{4}:\dfrac{3}{4}-\dfrac{2}{3}$}
\buoc{$=\dfrac{1}{4}\cdot\dfrac{4}{3}-\dfrac{2}{3}$}
\buoc{$=\dfrac{1}{3}-\dfrac{2}{3}$}
\buoc{$=-\dfrac{1}{3}$}
\nhieu{$=-\dfrac{1}{4}:\dfrac{3}{4}-\dfrac{2}{3}$}{Bình phương của một số âm là số dương, $\left(-\dfrac{1}{2}\right)^2=\dfrac{1}{4}$.}
\nhieu{$=\dfrac{1}{4}:\dfrac{1}{12}$}{Phải chia trước, trừ sau. Không được tính $\dfrac{3}{4}-\dfrac{2}{3}$ trước.}
\nhieu{$=\dfrac{1}{4}\cdot\dfrac{3}{4}-\dfrac{2}{3}$}{Chia cho $\dfrac{3}{4}$ là nhân với số nghịch đảo $\dfrac{4}{3}$.}
\loigiai{Thứ tự là lũy thừa, rồi chia, rồi trừ. Kết quả bằng $-\dfrac{1}{3}$.}
\end{exsx}

\begin{ex}
%@ c = ngaunhien(1, 7)
%@ d = ngaunhien(2, 9)
%@ dieukien: ucln(c, d) == 1
Tìm $x$, biết $\left(-\dfrac{1}{2}\right)^3\cdot x={{ps(c, d)}}$.
\choice{\True $x={{ps(-8*c, d)}}$}
{$x={{ps(8*c, d)}}$ \sai{$\left(-\dfrac{1}{2}\right)^3=-\dfrac{1}{8}$ là số âm, nên $x$ là số âm.}}
{$x={{ps(-c, 8*d)}}$ \sai{Tìm thừa số chưa biết thì lấy tích chia cho thừa số đã biết, không nhân.}}
{$x={{ps(-2*c, 3*d)}}$ \sai{$\left(-\dfrac{1}{2}\right)^3$ là nhân $-\dfrac{1}{2}$ với chính nó ba lần, bằng $-\dfrac{1}{8}$, không phải $-\dfrac{3}{2}$.}}
\loigiai{$\left(-\dfrac{1}{2}\right)^3=-\dfrac{1}{8}$, nên $x={{ps(c, d)}}:\left(-\dfrac{1}{8}\right)={{ps(c, d)}}\cdot(-8)={{ps(-8*c, d)}}$.}
\end{ex}

\begin{extf}
Cho $a=-\dfrac{3}{4}$ và $b=\dfrac{2}{3}$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $a+b<0$}
{$a-b>0$ \sai{$a-b=-\dfrac{3}{4}-\dfrac{2}{3}=-\dfrac{17}{12}<0$.}}
{\True $a\cdot b>a$}
{$a^2<b^2$ \sai{$a^2=\dfrac{9}{16}=\dfrac{81}{144}$ và $b^2=\dfrac{4}{9}=\dfrac{64}{144}$, nên $a^2>b^2$.}}
\loigiai{$a+b=-\dfrac{9}{12}+\dfrac{8}{12}=-\dfrac{1}{12}<0$. $a-b=-\dfrac{17}{12}<0$. $a\cdot b=-\dfrac{1}{2}$ và $-\dfrac{1}{2}>-\dfrac{3}{4}$. $a^2=\dfrac{81}{144}>\dfrac{64}{144}=b^2$.}
\end{extf}

\begin{ex}
%@ a = ngaunhien(1, 3)
%@ c = ngaunhien(1, 4)
%@ d = ngaunhien(2, 5)
%@ dieukien: c < d && ucln(c, d) == 1 && a*d != 4*c
Một vòi nước chảy vào một bể chưa có nước. Sau ${{ps(a, 4)}}$ giờ, vòi chảy được ${{ps(c, d)}}$ bể. Nếu cứ chảy đều như vậy thì vòi chảy đầy bể trong bao lâu?
\choice{\True ${{ps(a*d, 4*c)}}$ giờ}
{${{ps(a*c, 4*d)}}$ giờ \sai{Đã nhân thời gian với phần bể. Phải chia thời gian cho phần bể.}}
{${{ps(4*c, a*d)}}$ giờ \sai{Đã lấy phần bể chia cho thời gian. Đó là phần bể vòi chảy được trong $1$ giờ.}}
{${{ps(a*(d-c), 4*c)}}$ giờ \sai{Đó là thời gian chảy nốt phần còn lại, chưa cộng thời gian đã chảy.}}
\loigiai{Thời gian chảy đầy bể là ${{ps(a, 4)}}:{{ps(c, d)}}={{ps(a, 4)}}\cdot{{ps(d, c)}}={{ps(a*d, 4*c)}}$ giờ.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
Cho số hữu tỉ $x=\dfrac{a-3}{4}$, trong đó $a$ là số nguyên. Số $x$ là số hữu tỉ âm khi và chỉ khi
\goiy{Mẫu $4$ dương. Dấu của $x$ là dấu của tử.}
\choice{\True $a<3$}
{$a\le 3$ \sai{Với $a=3$ thì $x=0$, mà $0$ không là số hữu tỉ âm.}}
{$a<0$ \sai{Thử $a=1$ thì $x=-\dfrac{1}{2}<0$ dù $a>0$.}}
{$a>3$ \sai{Khi đó $a-3>0$ nên $x>0$.}}
\loigiai{Mẫu $4>0$ nên $x<0$ khi và chỉ khi tử $a-3<0$, tức là $a<3$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(2, 9)
%@ c = ngaunhien(-7, 7)
%@ dieukien: c != 0
Biết $x=-\dfrac{1}{2}$ thỏa mãn đẳng thức $a\cdot x{{+ps(c, 4)}}={{ps(c-2*a, 4)}}$. Tìm $a$.
\goiy{Thay $x=-\dfrac{1}{2}$ vào đẳng thức rồi tìm $a$.}
\shortans{{{a}}}
\saithuong{{{-a}}}{$a\cdot\left(-\dfrac{1}{2}\right)=-\dfrac{a}{2}$. Khi chuyển vế cần giữ đúng dấu.}
\loigiai{Thay $x=-\dfrac{1}{2}$ ta được $-\dfrac{a}{2}{{+ps(c, 4)}}={{ps(c-2*a, 4)}}$. Chuyển vế, $-\dfrac{a}{2}={{ps(c-2*a, 4)}}-\left({{ps(c, 4)}}\right)={{ps(-a, 2)}}$. Vậy $a={{a}}$.}
\end{exfb}

\begin{ex}
Cho số hữu tỉ $x$ thỏa mãn $-1<x<0$. Sắp xếp $x$, $x^2$, $x^3$ theo thứ tự tăng dần.
\goiy{Thử với $x=-\dfrac{1}{2}$, rồi xem dấu và độ lớn của từng số.}
\choice{\True $x$; $x^3$; $x^2$}
{$x^3$; $x$; $x^2$ \sai{Thử $x=-\dfrac{1}{2}$ thì $x^3=-\dfrac{1}{8}$ lớn hơn $x=-\dfrac{1}{2}$.}}
{$x$; $x^2$; $x^3$ \sai{$x^2$ là số dương còn $x^3$ là số âm, nên $x^3<x^2$.}}
{$x^2$; $x^3$; $x$ \sai{$x^2>0$, còn $x$ và $x^3$ đều âm, nên $x^2$ lớn nhất.}}
\loigiai{$x^2>0$, còn $x$ và $x^3=x\cdot x^2$ đều âm, nên $x^2$ lớn nhất. Vì $0<x^2<1$ nên $x^3=x\cdot x^2$ là số âm nằm gần $0$ hơn $x$ (ví dụ $x=-\dfrac{1}{2}$ thì $x^3=-\dfrac{1}{8}$), tức là $x<x^3$. Vậy $x<x^3<x^2$.}
\end{ex}
$ltt$, 102, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c1')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c2-kho-thi-dau-chuong-2-so-thuc-dot-1', 'Kho Thi đấu · Chương 2. Số thực · đợt 1', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 2. Số thực · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
%@ a = ngaunhien(2, 8)
%@ dieukien: a != 3
Biết $0{,}(1)=\dfrac{1}{9}$. Số $0{,}({{a}})$ viết dưới dạng phân số tối giản là
\choice{\True ${{ps(a, 9)}}$}
{$\dfrac{ {{a}} }{10}$ \sai{$\dfrac{ {{a}} }{10}=0{,}{{a}}$ là số thập phân hữu hạn, còn $0{,}({{a}})$ có chữ số ${{a}}$ lặp lại mãi.}}
{$\dfrac{ {{a}} }{99}$ \sai{$\dfrac{ {{a}} }{99}=0{,}(0{{a}})$, chu kì có hai chữ số.}}
{${{ps(1, a)}}$ \sai{$0{,}({{a}})={{a}}\cdot 0{,}(1)$, tức là nhân với ${{a}}$, không phải lấy $1$ chia cho ${{a}}$.}}
\loigiai{$0{,}({{a}})={{a}}\cdot 0{,}(1)={{a}}\cdot\dfrac{1}{9}={{ps(a, 9)}}$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(1, 9)
%@ b = ngaunhien(2, 9)
%@ dieukien: a != b && ucln(a, b) == 1
Tính $\sqrt{{{ps(a*a, b*b)}}}$ (viết dạng a/b).
\shortans{{{ps(a, b)}}}
\saithuong{{{ps(-a, b)}}}{Căn bậc hai số học là số không âm.}
\saithuong{{{ps(a, b*b)}}}{Phải lấy căn cả tử và mẫu.}
\loigiai{${{ps(a, b)}}\ge 0$ và $\left({{ps(a, b)}}\right)^2={{ps(a*a, b*b)}}$, nên $\sqrt{{{ps(a*a, b*b)}}}={{ps(a, b)}}$.}
\end{exfb}

\begin{ex}
%@ a = chon(2, 3, 5, 6, 7, 8, 10, 11)
Số đối của $-\sqrt{{{a}}}$ là
\choice{\True $\sqrt{{{a}}}$}
{$-\sqrt{{{a}}}$ \sai{Đó là chính số đã cho.}}
{${{a}}$ \sai{Số đối chỉ đổi dấu, không bỏ dấu căn.}}
{$\sqrt{-{{a}}}$ \sai{Số âm không có căn bậc hai số học. Số đối của $-x$ là $x$.}}
\loigiai{Số đối của $-x$ là $x$, nên số đối của $-\sqrt{{{a}}}$ là $\sqrt{{{a}}}$.}
\end{ex}

\begin{ex}
%@ a = chon(3, 5, 6, 7, 10, 11, 13)
Giá trị của $\left(\sqrt{{{a}}}\right)^2$ là
\choice{\True ${{a}}$}
{${{a*a}}$ \sai{$\sqrt{ {{a}} }$ là số không âm mà bình phương bằng ${{a}}$, không phải ${{a}}^2$.}}
{${{2*a}}$ \sai{Bình phương là nhân một số với chính nó, không phải nhân với $2$.}}
{$\sqrt{{{a}}}$ \sai{Bình phương của $\sqrt{ {{a}} }$ là $\sqrt{ {{a}} }\cdot\sqrt{ {{a}} }$, khác $\sqrt{ {{a}} }$.}}
\loigiai{Theo định nghĩa, $\sqrt{{{a}}}$ là số không âm có bình phương bằng ${{a}}$. Vậy $\left(\sqrt{{{a}}}\right)^2={{a}}$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về số thập phân vô hạn tuần hoàn đúng hay sai?
\choiceTF{\True $0{,}(5)=0{,}555\ldots$}
{$0{,}(5)=\dfrac{1}{2}$ \sai{$\dfrac{1}{2}=0{,}5$ là số thập phân hữu hạn, còn $0{,}(5)=0{,}555\ldots>0{,}5$.}}
{$1{,}2(3)$ có chu kì là $23$ \sai{Chỉ chữ số $3$ lặp lại, $1{,}2(3)=1{,}2333\ldots$, chu kì là $3$.}}
{\True $2{,}(15)=2{,}151515\ldots$}
\loigiai{Dấu ngoặc bao quanh chu kì, tức là nhóm chữ số lặp lại mãi. $0{,}(5)=0{,}555\ldots\ne 0{,}5$. $1{,}2(3)=1{,}2333\ldots$ có chu kì $3$. $2{,}(15)=2{,}1515\ldots$}
\end{extf}

\begin{ex}
Khẳng định nào sau đây đúng?
\choice{\True $\mathbb{Q}\subset\mathbb{R}$}
{$\mathbb{R}\subset\mathbb{Q}$ \sai{$\sqrt{2}\in\mathbb{R}$ nhưng $\sqrt{2}\notin\mathbb{Q}$.}}
{$\mathbb{I}\subset\mathbb{Q}$ \sai{Số vô tỉ không phải là số hữu tỉ.}}
{$\mathbb{Z}\subset\mathbb{N}$ \sai{$-1\in\mathbb{Z}$ nhưng $-1\notin\mathbb{N}$.}}
\loigiai{Số thực gồm số hữu tỉ và số vô tỉ, nên mọi số hữu tỉ đều là số thực, $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$.}
\end{ex}

\man{2}{Thông hiểu}

\begin{exfb}
%@ a = ngaunhien(1, 6)
%@ b = ngaunhien(2, 12)
%@ dieukien: b > a + 1
Tính $|{{a}}{,}5-{{b}}|$.
\shortans{{{b-a-0.5}}}
\saithuong{{{a+0.5-b}}}{Giá trị tuyệt đối của một số không bao giờ âm.}
\saithuong{{{a+0.5+b}}}{Phải tính hiệu trong dấu giá trị tuyệt đối trước, không đổi phép trừ thành phép cộng.}
\loigiai{${{a}}{,}5-{{b}}={{a+0.5-b}}<0$, nên $|{{a}}{,}5-{{b}}|={{b-a-0.5}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(1, 5)
%@ b = ngaunhien(2, 7)
%@ n = chon(2, 3, 5, 6, 7)
%@ dieukien: a < b && ucln(a, b) == 1
Số nào sau đây là số hữu tỉ?
\choice{\True $\sqrt{{{ps(a*a, b*b)}}}$}
{$\sqrt{{{n}}}$ \sai{${{n}}$ không là bình phương của số tự nhiên nào, nên $\sqrt{ {{n}} }$ là số vô tỉ.}}
{$\pi$ \sai{$\pi=3{,}14159\ldots$ là số thập phân vô hạn không tuần hoàn, là số vô tỉ.}}
{$1{,}010010001\ldots$ (sau mỗi chữ số $1$ thêm một chữ số $0$) \sai{Không có nhóm chữ số nào lặp lại mãi, nên đây là số vô tỉ.}}
\loigiai{$\sqrt{{{ps(a*a, b*b)}}}={{ps(a, b)}}$ là số hữu tỉ. Các số còn lại là số thập phân vô hạn không tuần hoàn, là số vô tỉ.}
\end{ex}

\begin{exmatch}
Nối mỗi biểu thức với giá trị của nó.
\pair{$\sqrt{0{,}09}$}{$0{,}3$}
\pair{$\sqrt{3^2+4^2}$}{$5$}
\pair{$\sqrt{3^2}+\sqrt{4^2}$}{$7$}
\pair{$\sqrt{100}-\sqrt{36}$}{$4$}
\loigiai{$0{,}3^2=0{,}09$ nên $\sqrt{0{,}09}=0{,}3$. $\sqrt{3^2+4^2}=\sqrt{25}=5$. $\sqrt{3^2}+\sqrt{4^2}=3+4=7$. $\sqrt{100}-\sqrt{36}=10-6=4$.}
\end{exmatch}

\begin{extf}
Mỗi khẳng định sau về giá trị tuyệt đối đúng hay sai?
\choiceTF{\True Với mọi số thực $x$, $|x|\ge 0$.}
{Với mọi số thực $x$, $|x|=x$. \sai{Với $x=-3$ thì $|x|=3\ne x$.}}
{\True Với mọi số thực $x$, $|-x|=|x|$.}
{Với mọi số thực $x$, $y$, nếu $|x|=|y|$ thì $x=y$. \sai{$|2|=|-2|$ nhưng $2\ne -2$.}}
\loigiai{$|x|$ là khoảng cách từ điểm $x$ đến điểm $0$ nên không âm. Hai số đối nhau cách đều điểm $0$, nên $|-x|=|x|$. Nhưng $|x|=x$ chỉ đúng khi $x\ge 0$, và $|x|=|y|$ thì $x=y$ hoặc $x=-y$.}
\end{extf}

\begin{ex}
%@ a = chon(2, 3, 5, 6, 7, 10, 11, 13)
Tìm tất cả các số thực $x$ thỏa mãn $x^2={{a}}$.
\choice{\True $x=\sqrt{{{a}}}$ hoặc $x=-\sqrt{{{a}}}$}
{$x=\sqrt{{{a}}}$ \sai{$\left(-\sqrt{ {{a}} }\right)^2$ cũng bằng ${{a}}$, nên còn $x=-\sqrt{ {{a}} }$.}}
{$x={{a/2}}$ \sai{$x^2$ là $x\cdot x$, không phải $2\cdot x$.}}
{Không có số thực nào \sai{${{a}}$ không là bình phương của số hữu tỉ, nhưng là bình phương của số vô tỉ $\sqrt{ {{a}} }$.}}
\loigiai{Ta có $\left(\sqrt{{{a}}}\right)^2=\left(-\sqrt{{{a}}}\right)^2={{a}}$, nên $x=\sqrt{{{a}}}$ và $x=-\sqrt{{{a}}}$ đều thỏa mãn. Không còn số nào khác, vì số không âm có bình phương bằng ${{a}}$ chỉ có thể là $\sqrt{{{a}}}$; còn nếu $x<0$ thỏa mãn thì $-x>0$ cũng có bình phương bằng ${{a}}$, nên $-x=\sqrt{{{a}}}$, tức là $x=-\sqrt{{{a}}}$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(0, 9)
%@ b = ngaunhien(1, 9)
Cho $x=-{{a}}{,}{{b}}$. Tính $|x|-x$.
\shortans{{{2*(10*a+b)/10}}}
\saithuong{0}{$x$ âm nên $|x|=-x$, khác $x$. Do đó $|x|-x=-x-x$.}
\loigiai{$x<0$ nên $|x|={{a}}{,}{{b}}$. Vậy $|x|-x={{a}}{,}{{b}}-(-{{a}}{,}{{b}})={{2*(10*a+b)/10}}$.}
\end{exfb}

\man{3}{Vận dụng}

\begin{exsx}
Tìm $x$, biết $2x^2-1=13$. Sắp xếp các bước thành lời giải đúng.
\buoc{$2x^2=13+1$}
\buoc{$2x^2=14$}
\buoc{$x^2=7$}
\buoc{$x=\sqrt{7}$ hoặc $x=-\sqrt{7}$}
\nhieu{$2x^2=13-1$}{Chuyển $-1$ sang vế phải thì phải đổi dấu thành $+1$.}
\nhieu{$x=\dfrac{7}{2}$}{$x^2=7$ nghĩa là $x\cdot x=7$, không phải $2\cdot x=7$.}
\nhieu{$x=\sqrt{7}$}{Còn $x=-\sqrt{7}$, vì $\left(-\sqrt{7}\right)^2=7$.}
\loigiai{$2x^2=14$ nên $x^2=7$. Có hai số có bình phương bằng $7$ là $\sqrt{7}$ và $-\sqrt{7}$.}
\end{exsx}

\begin{exfb}
%@ k = ngaunhien(11, 99)
Số tự nhiên lớn nhất mà khi làm tròn đến hàng chục được ${{10*k}}$ là số nào?
\shortans{{{10*k+4}}}
\saithuong{{{10*k+5}}}{Số ${{10*k+5}}$ có chữ số hàng đơn vị là $5$ nên làm tròn đến hàng chục được ${{10*k+10}}$.}
\saithuong{{{10*k+9}}}{Số ${{10*k+9}}$ làm tròn đến hàng chục được ${{10*k+10}}$.}
\loigiai{Các số ${{10*k}}, {{10*k+1}}, \ldots, {{10*k+4}}$ có chữ số hàng đơn vị nhỏ hơn $5$ nên làm tròn được ${{10*k}}$. Từ ${{10*k+5}}$ trở đi làm tròn được ${{10*k+10}}$. Số lớn nhất là ${{10*k+4}}$.}
\end{exfb}

\begin{ex}
%@ m = ngaunhien(2, 6)
%@ n = ngaunhien(2, 6)
So sánh $A=\sqrt{{{m*m}}}+\sqrt{{{n*n}}}$ và $B=\sqrt{{{m*m+n*n}}}$.
\choice{\True $A>B$}
{$A=B$ \sai{Căn của một tổng không bằng tổng các căn. Thử tính $A^2$ hay so ${{m+n}}$ với $\sqrt{ {{m*m+n*n}} }$.}}
{$A<B$ \sai{$A={{m+n}}=\sqrt{ {{(m+n)*(m+n)}} }$, mà ${{(m+n)*(m+n)}}>{{m*m+n*n}}$.}}
{Không so sánh được \sai{Hai số thực bất kì luôn so sánh được. Viết $A$ dưới dạng căn bậc hai rồi so sánh.}}
\loigiai{$A={{m}}+{{n}}={{m+n}}=\sqrt{{{(m+n)*(m+n)}}}$. Vì ${{(m+n)*(m+n)}}>{{m*m+n*n}}$ nên $\sqrt{{{(m+n)*(m+n)}}}>\sqrt{{{m*m+n*n}}}$, tức là $A>B$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về số vô tỉ đúng hay sai?
\choiceTF{Tổng của hai số vô tỉ luôn là số vô tỉ. \sai{$\sqrt{2}$ và $-\sqrt{2}$ đều là số vô tỉ nhưng tổng bằng $0$.}}
{\True Số đối của một số vô tỉ là số vô tỉ.}
{\True Có số vô tỉ mà bình phương của nó là số hữu tỉ.}
{Căn bậc hai số học của mọi số tự nhiên đều là số vô tỉ. \sai{$\sqrt{4}=2$ là số hữu tỉ.}}
\loigiai{$\sqrt{2}+\left(-\sqrt{2}\right)=0\in\mathbb{Q}$. Nếu số đối $-x$ của $x$ là số hữu tỉ thì $x=-(-x)$ cũng là số hữu tỉ; vậy số đối của số vô tỉ là số vô tỉ. $\left(\sqrt{2}\right)^2=2\in\mathbb{Q}$. $\sqrt{4}=2\in\mathbb{Q}$.}
\end{extf}

\begin{ex}
Sắp xếp các số $0{,}3$; $0{,}(3)$; $0{,}3(4)$; $0{,}34$ theo thứ tự tăng dần.
\choice{\True $0{,}3$; $0{,}(3)$; $0{,}34$; $0{,}3(4)$}
{$0{,}3$; $0{,}(3)$; $0{,}3(4)$; $0{,}34$ \sai{$0{,}3(4)=0{,}3444\ldots$ lớn hơn $0{,}34=0{,}3400$.}}
{$0{,}(3)$; $0{,}3$; $0{,}34$; $0{,}3(4)$ \sai{$0{,}(3)=0{,}333\ldots$ lớn hơn $0{,}3$.}}
{$0{,}3$; $0{,}34$; $0{,}(3)$; $0{,}3(4)$ \sai{$0{,}(3)=0{,}3333\ldots$ nhỏ hơn $0{,}3400$.}}
\loigiai{Viết đủ bốn chữ số sau dấu phẩy để so sánh, ta được $0{,}3000$; $0{,}3333\ldots$; $0{,}3400$; $0{,}3444\ldots$}
\end{ex}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ k = ngaunhien(2, 7)
%@ a = ngaunhien(1, 9)
%@ c = ngaunhien(1, 9)
%@ dieukien: ucln(a, k) == 1
Biểu thức $A=|{{k}}x-{{a}}|+{{c}}$ đạt giá trị nhỏ nhất khi $x$ bằng bao nhiêu? (viết dạng a/b)
\goiy{$|{{k}}x-{{a}}|\ge 0$. Dấu bằng xảy ra khi nào?}
\shortans{{{ps(a, k)}}}
\saithuong{{{c}}}{Đó là giá trị nhỏ nhất của $A$. Đề hỏi giá trị của $x$.}
\saithuong{{{ps(k, a)}}}{${{k}}x={{a}}$ nên $x={{a}}:{{k}}$, không phải ${{k}}:{{a}}$.}
\loigiai{$|{{k}}x-{{a}}|\ge 0$ nên $A\ge {{c}}$. Dấu bằng xảy ra khi ${{k}}x-{{a}}=0$, tức là $x={{ps(a, k)}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(4, 9)
%@ b = ngaunhien(1, 6)
%@ dieukien: a - b >= 2
Tìm $x$, biết $\sqrt{x}+{{a}}={{b}}$.
\goiy{Tính $\sqrt{x}$ trước. $\sqrt{x}$ có thể là số âm không?}
\choice{\True Không có số $x$ nào thỏa mãn}
{$x={{(a-b)*(a-b)}}$ \sai{Từ đề, $\sqrt{x}={{b-a}}<0$. Căn bậc hai số học không âm, nên không có $x$.}}
{$x={{-(a-b)*(a-b)}}$ \sai{Số âm không có căn bậc hai số học. Hơn nữa $\sqrt{x}={{b-a}}$ là số âm, vô lí.}}
{$x={{b-a}}$ \sai{${{b-a}}$ mới là giá trị tìm được của $\sqrt{x}$, mà $\sqrt{x}$ không thể âm.}}
\loigiai{$\sqrt{x}={{b}}-{{a}}={{b-a}}<0$. Căn bậc hai số học luôn không âm, nên không có số $x$ nào thỏa mãn.}
\end{ex}

\begin{exfb}
%@ m = ngaunhien(2, 9)
%@ a = ngaunhien(m*m + 1, m*m + 2*m)
Tìm số nguyên lớn nhất nhỏ hơn $-\sqrt{{{a}}}$.
\goiy{Kẹp $\sqrt{ {{a}} }$ giữa hai số nguyên liên tiếp trước.}
\shortans{{{-m-1}}}
\saithuong{{{-m}}}{${{m}}<\sqrt{ {{a}} }$ nên $-{{m}}>-\sqrt{ {{a}} }$. Số này lớn hơn $-\sqrt{ {{a}} }$.}
\loigiai{${{m*m}}<{{a}}<{{(m+1)*(m+1)}}$ nên ${{m}}<\sqrt{{{a}}}<{{m+1}}$, suy ra ${{-m-1}}<-\sqrt{{{a}}}<{{-m}}$. Số nguyên lớn nhất nhỏ hơn $-\sqrt{{{a}}}$ là ${{-m-1}}$.}
\end{exfb}
$ltt$, 201, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c2')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c2-kho-thi-dau-chuong-2-so-thuc-dot-2', 'Kho Thi đấu · Chương 2. Số thực · đợt 2', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 2. Số thực · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
%@ a = chon(2, 3, 5, 6, 7, 8, 10)
Trên trục số, điểm $M$ biểu diễn một số thực âm $x$ và $M$ cách điểm $0$ một khoảng bằng $\sqrt{{{a}}}$. Số $x$ là
\choice{\True $-\sqrt{{{a}}}$}
{$\sqrt{{{a}}}$ \sai{$x$ âm nên $M$ nằm bên trái điểm $0$.}}
{$-{{a}}$ \sai{Khoảng cách là $\sqrt{ {{a}} }$, không phải ${{a}}$.}}
{${{a}}$ \sai{$x$ là số âm, và khoảng cách đến $0$ là $\sqrt{ {{a}} }$.}}
\loigiai{$x<0$ nên $M$ nằm bên trái điểm $0$, cách $0$ một khoảng $|x|=\sqrt{{{a}}}$. Vậy $x=-\sqrt{{{a}}}$.}
\end{ex}

\begin{exfb}
%@ a = chon(2, 3, 5, 6, 7, 8, 10, 11)
Một hình vuông có cạnh dài $\sqrt{{{a}}}$ cm. Diện tích hình vuông đó bằng bao nhiêu xăng-ti-mét vuông?
\shortans{{{a}}}
\saithuong{{{a*a}}}{Diện tích là $\left(\sqrt{ {{a}} }\right)^2={{a}}$, không phải ${{a}}^2$.}
\saithuong{{{2*a}}}{Diện tích là cạnh nhân cạnh, không phải cạnh nhân $2$.}
\loigiai{Diện tích bằng $\sqrt{{{a}}}\cdot\sqrt{{{a}}}=\left(\sqrt{{{a}}}\right)^2={{a}}$ (cm$^2$).}
\end{exfb}

\begin{ex}
Giá trị của $\sqrt{(-6)^2}$ là
\choice{\True $6$}
{$-6$ \sai{Căn bậc hai số học luôn không âm. $(-6)^2=36$ và $\sqrt{36}=6$.}}
{$36$ \sai{Còn phải lấy căn, $\sqrt{36}=6$.}}
{Không xác định \sai{$(-6)^2=36$ là số dương nên có căn bậc hai số học.}}
\loigiai{$(-6)^2=36$, nên $\sqrt{(-6)^2}=\sqrt{36}=6$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về làm tròn số đúng hay sai?
\choiceTF{\True Làm tròn $4{,}5$ đến hàng đơn vị được $5$.}
{Làm tròn $-4{,}5$ đến hàng đơn vị được $-4$. \sai{Làm tròn số đối $4{,}5$ được $5$, rồi thêm dấu trừ, được $-5$.}}
{\True Làm tròn $1\,349$ đến hàng trăm được $1\,300$.}
{Làm tròn $9{,}96$ đến hàng phần mười được $9{,}9$. \sai{Chữ số bỏ đi là $6\ge 5$ nên cộng $1$ vào hàng phần mười, $9{,}9+0{,}1=10{,}0$.}}
\loigiai{$4{,}5$ có chữ số bỏ đi là $5$ nên được $5$; với $-4{,}5$ thì làm tròn số đối rồi thêm dấu trừ, được $-5$. $1\,349$ có chữ số hàng chục là $4<5$ nên được $1\,300$. $9{,}96$ làm tròn đến hàng phần mười được $10{,}0$.}
\end{extf}

\begin{ex}
Khẳng định nào sau đây đúng?
\choice{\True Mỗi điểm trên trục số biểu diễn đúng một số thực.}
{Mỗi điểm trên trục số biểu diễn một số hữu tỉ. \sai{Có điểm biểu diễn số vô tỉ, ví dụ điểm biểu diễn $\sqrt{2}$.}}
{Số vô tỉ không biểu diễn được trên trục số. \sai{Mỗi số thực, kể cả số vô tỉ như $\sqrt{2}$ hay $\pi$, đều được biểu diễn bởi một điểm trên trục số.}}
{Giữa hai số nguyên liên tiếp không có số thực nào. \sai{Giữa $1$ và $2$ có $1{,}5$, có $\sqrt{2}$ và còn rất nhiều số thực khác.}}
\loigiai{Mỗi số thực được biểu diễn bởi một điểm trên trục số và ngược lại, mỗi điểm trên trục số biểu diễn một số thực. Vì thế trục số còn gọi là trục số thực.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(2, 6)
%@ b = ngaunhien(1, 9)
Số nào sau đây có giá trị tuyệt đối lớn nhất?
\choice{\True $-{{a+1}}$}
{$\sqrt{{{a*a+1}}}$ \sai{Đây là số lớn nhất, nhưng ${{a}}<\sqrt{ {{a*a+1}} }<{{a+1}}$ nên giá trị tuyệt đối của nó nhỏ hơn ${{a+1}}$.}}
{$-{{a}}{,}{{b}}$ \sai{$|-{{a}}{,}{{b}}|={{a}}{,}{{b}}<{{a+1}}$.}}
{${{a}}$ \sai{$|{{a}}|={{a}}<{{a+1}}$.}}
\loigiai{Giá trị tuyệt đối của các số lần lượt là ${{a+1}}$; $\sqrt{{{a*a+1}}}$ (nằm giữa ${{a}}$ và ${{a+1}}$); ${{a}}{,}{{b}}$; ${{a}}$. Lớn nhất là $|-{{a+1}}|={{a+1}}$.}
\end{ex}

\man{2}{Thông hiểu}

\begin{exfb}
%@ p = ngaunhien(2, 6)
%@ q = ngaunhien(4, 9)
%@ dieukien: q >= p + 2
Biết rằng nếu số tự nhiên $n$ không là bình phương của một số tự nhiên thì $\sqrt{n}$ là số vô tỉ. Có bao nhiêu số tự nhiên $n$ với ${{p*p+1}}\le n\le {{q*q}}$ mà $\sqrt{n}$ là số hữu tỉ?
\shortans{{{q-p}}}
\saithuong{{{q-p+1}}}{$n={{p*p}}$ không thuộc khoảng đã cho.}
\loigiai{Số tự nhiên $n$ không là bình phương của số tự nhiên nào thì $\sqrt{n}$ là số vô tỉ. Trong khoảng đã cho, các số là bình phương của số tự nhiên là ${{(p+1)*(p+1)}}, \ldots, {{q*q}}$, ứng với ${{p+1}}, \ldots, {{q}}$. Có ${{q-p}}$ số.}
\end{exfb}

\begin{exmatch}
Nối mỗi số với tập hợp số nhỏ nhất chứa nó (trong các tập $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}$).
\pair{$\sqrt{25}$}{$\mathbb{N}$}
\pair{$-\sqrt{16}$}{$\mathbb{Z}$}
\pair{$-\dfrac{\sqrt{9}}{2}$}{$\mathbb{Q}$}
\pair{$\sqrt{5}$}{$\mathbb{R}$}
\loigiai{$\sqrt{25}=5\in\mathbb{N}$. $-\sqrt{16}=-4\in\mathbb{Z}$, không thuộc $\mathbb{N}$. $-\dfrac{\sqrt{9}}{2}=-\dfrac{3}{2}\in\mathbb{Q}$, không thuộc $\mathbb{Z}$. $\sqrt{5}$ là số vô tỉ, chỉ thuộc $\mathbb{R}$.}
\end{exmatch}

\begin{ex}
%@ a = ngaunhien(10, 15)
%@ b = ngaunhien(5, 9)
%@ c = ngaunhien(3, 9)
%@ d = ngaunhien(1, 4)
%@ dieukien: (a+1)*c != 2*(a+1+c) && a*c != 2*(a+1+c) && (a+1)*(c+1) != 2*(a+1+c)
Một mảnh vườn hình chữ nhật dài ${{a}}{,}{{b}}$ m, rộng ${{c}}{,}{{d}}$ m. Làm tròn chiều dài và chiều rộng đến hàng đơn vị rồi ước lượng diện tích mảnh vườn.
\choice{\True Khoảng ${{(a+1)*c}}\ \mathrm{m}^2$}
{Khoảng ${{a*c}}\ \mathrm{m}^2$ \sai{${{a}}{,}{{b}}$ có chữ số hàng phần mười là ${{b}}\ge 5$, nên làm tròn được ${{a+1}}$.}}
{Khoảng ${{(a+1)*(c+1)}}\ \mathrm{m}^2$ \sai{${{c}}{,}{{d}}$ có chữ số hàng phần mười là ${{d}}<5$, nên làm tròn được ${{c}}$.}}
{Khoảng ${{2*(a+1+c)}}\ \mathrm{m}^2$ \sai{Đó là chu vi. Diện tích bằng chiều dài nhân chiều rộng.}}
\loigiai{${{a}}{,}{{b}}$ làm tròn được ${{a+1}}$; ${{c}}{,}{{d}}$ làm tròn được ${{c}}$. Diện tích khoảng ${{a+1}}\cdot{{c}}={{(a+1)*c}}\ \mathrm{m}^2$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $0{,}(3)>0{,}33$}
{\True $0{,}(3)+0{,}(6)=1$}
{$0{,}(3)=\dfrac{3}{10}$ \sai{$\dfrac{3}{10}=0{,}3$ là số thập phân hữu hạn, còn $0{,}(3)=\dfrac{1}{3}$.}}
{$3\cdot 0{,}(6)=1{,}(8)$ \sai{$0{,}(6)=\dfrac{2}{3}$ nên $3\cdot 0{,}(6)=2$.}}
\loigiai{$0{,}(3)=0{,}333\ldots>0{,}33$. Từ $0{,}(1)=\dfrac{1}{9}$ có $0{,}(3)=\dfrac{3}{9}=\dfrac{1}{3}$ và $0{,}(6)=\dfrac{6}{9}=\dfrac{2}{3}$. Do đó $0{,}(3)+0{,}(6)=1$ và $3\cdot 0{,}(6)=2$.}
\end{extf}

\begin{ex}
%@ m = ngaunhien(1, 5)
%@ a = ngaunhien(m*m + 1, m*m + 2*m)
Giá trị của $|{{m}}-\sqrt{{{a}}}|$ là
\choice{\True $\sqrt{{{a}}}-{{m}}$}
{${{m}}-\sqrt{{{a}}}$ \sai{${{m*m}}<{{a}}$ nên ${{m}}<\sqrt{ {{a}} }$, hiệu ${{m}}-\sqrt{ {{a}} }$ là số âm.}}
{${{m}}+\sqrt{{{a}}}$ \sai{Giá trị tuyệt đối không biến phép trừ thành phép cộng.}}
{$-{{m}}-\sqrt{{{a}}}$ \sai{Số này âm, mà giá trị tuyệt đối không âm.}}
\loigiai{${{m*m}}<{{a}}$ nên ${{m}}<\sqrt{{{a}}}$, tức là ${{m}}-\sqrt{{{a}}}<0$. Vậy $|{{m}}-\sqrt{{{a}}}|=-\left({{m}}-\sqrt{{{a}}}\right)=\sqrt{{{a}}}-{{m}}$.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(1, 9)
%@ b = ngaunhien(1, 9)
%@ dieukien: a != b
Cho hai số thực $x<0<y$ với $|x|={{a}}$ và $|y|={{b}}$. Giá trị của $x+y$ là
\choice{\True ${{b-a}}$}
{${{a+b}}$ \sai{$x<0$ nên $x=-{{a}}$, không phải ${{a}}$.}}
{${{a-b}}$ \sai{$x=-{{a}}$ và $y={{b}}$, nên $x+y={{b}}-{{a}}$.}}
{${{-a-b}}$ \sai{$y>0$ nên $y={{b}}$, không phải $-{{b}}$.}}
\loigiai{$x<0$ nên $x=-{{a}}$; $y>0$ nên $y={{b}}$. Vậy $x+y=-{{a}}+{{b}}={{b-a}}$.}
\end{ex}

\man{3}{Vận dụng}

\begin{exsx}
Tính $A=\left|-\dfrac{3}{4}\right|\cdot\sqrt{64}-\sqrt{25}$. Sắp xếp các bước thành lời giải đúng.
\buoc{$A=\dfrac{3}{4}\cdot 8-5$}
\buoc{$A=6-5$}
\buoc{$A=1$}
\nhieu{$A=-\dfrac{3}{4}\cdot 8-5$}{Giá trị tuyệt đối không âm, $\left|-\dfrac{3}{4}\right|=\dfrac{3}{4}$.}
\nhieu{$A=\dfrac{3}{4}\cdot 32-5$}{$\sqrt{64}=8$ vì $8^2=64$. Lấy căn không phải là chia đôi.}
\nhieu{$A=\dfrac{3}{4}\cdot 3$}{Phải nhân trước, trừ sau.}
\loigiai{$\left|-\dfrac{3}{4}\right|=\dfrac{3}{4}$, $\sqrt{64}=8$, $\sqrt{25}=5$. $A=\dfrac{3}{4}\cdot 8-5=6-5=1$.}
\end{exsx}

\begin{exfb}
%@ k = ngaunhien(3, 9)
Có bao nhiêu số tự nhiên $n$ thỏa mãn $\sqrt{n}<{{k}}$?
\shortans{{{k*k}}}
\saithuong{{{k*k-1}}}{Đừng quên $n=0$, vì $\sqrt{0}=0<{{k}}$.}
\saithuong{{{k}}}{$\sqrt{n}<{{k}}=\sqrt{ {{k*k}} }$ khi $n<{{k*k}}$, không phải khi $n<{{k}}$.}
\loigiai{${{k}}=\sqrt{{{k*k}}}$. Với hai số không âm, $\sqrt{n}<\sqrt{{{k*k}}}$ khi $n<{{k*k}}$. Các số tự nhiên $0, 1, \ldots, {{k*k-1}}$ có ${{k*k}}$ số.}
\end{exfb}

\begin{ex}
%@ k = ngaunhien(3, 6)
%@ s = chon(2, 3, 5, 6, 7)
Hình vuông thứ nhất có diện tích ${{s}}\ \mathrm{cm}^2$, hình vuông thứ hai có diện tích ${{k*k*s}}\ \mathrm{cm}^2$. Cạnh hình vuông thứ hai gấp mấy lần cạnh hình vuông thứ nhất?
\choice{\True ${{k}}$ lần}
{${{k*k}}$ lần \sai{Diện tích gấp ${{k*k}}$ lần thì cạnh gấp ${{k}}$ lần, vì ${{k}}^2={{k*k}}$.}}
{${{k*k/2}}$ lần \sai{Từ diện tích suy ra cạnh là lấy căn bậc hai, không phải chia đôi.}}
{Không tính được vì $\sqrt{ {{s}} }$ là số vô tỉ \sai{Không cần tính từng cạnh. Nếu cạnh thứ nhất là $a$ thì hình vuông cạnh ${{k}}a$ có diện tích ${{k*k}}a^2={{k*k*s}}$.}}
\loigiai{Cạnh hình vuông thứ nhất là $a=\sqrt{{{s}}}$. Hình vuông cạnh ${{k}}a$ có diện tích $({{k}}a)^2={{k*k}}\cdot{{s}}={{k*k*s}}$, nên cạnh hình vuông thứ hai là ${{k}}a$, gấp ${{k}}$ lần.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về căn bậc hai số học đúng hay sai?
\choiceTF{\True Nếu $0\le a<b$ thì $\sqrt{a}<\sqrt{b}$.}
{Với mọi số thực $a>0$, $\sqrt{a}<a$. \sai{Với $a=\dfrac{1}{4}$ thì $\sqrt{a}=\dfrac{1}{2}>\dfrac{1}{4}$.}}
{\True Có số thực $a>0$ mà $\sqrt{a}>a$.}
{Với mọi số thực $a$, $\sqrt{a^2}=a$. \sai{Với $a=-2$ thì $\sqrt{a^2}=\sqrt{4}=2\ne -2$.}}
\loigiai{Ý 1 là tính chất so sánh hai căn bậc hai. Với $a=\dfrac{1}{4}$ thì $\sqrt{a}=\dfrac{1}{2}>a$, nên ý 2 sai, ý 3 đúng. Với $a=-2$ thì $\sqrt{a^2}=2\ne a$.}
\end{extf}

\begin{exfb}
%@ c = ngaunhien(2, 9)
%@ a = ngaunhien(1, 7)
%@ b = ngaunhien(2, 9)
%@ dieukien: ucln(a, b) == 1
Biểu thức $B={{c}}-\left|x+{{ps(a, b)}}\right|$ có giá trị lớn nhất bằng bao nhiêu?
\shortans{{{c}}}
\saithuong{{{ps(-a, b)}}}{Đó là giá trị của $x$ khi $B$ lớn nhất. Đề hỏi giá trị lớn nhất của $B$.}
\saithuong{{{ps(c*b-2*a, b)}}}{$B$ lớn nhất khi $x+{{ps(a, b)}}=0$, tức là $x={{ps(-a, b)}}$, không phải $x={{ps(a, b)}}$.}
\loigiai{$\left|x+{{ps(a, b)}}\right|\ge 0$ nên $B\le {{c}}$. Dấu bằng xảy ra khi $x={{ps(-a, b)}}$. Vậy giá trị lớn nhất của $B$ là ${{c}}$.}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{ex}
Tìm tất cả các số thực $x$ thỏa mãn $|x|=x$.
\goiy{Xét riêng hai trường hợp $x\ge 0$ và $x<0$.}
\choice{\True Mọi số thực $x\ge 0$}
{Mọi số thực $x>0$ \sai{$x=0$ cũng thỏa mãn vì $|0|=0$.}}
{Chỉ có $x=0$ \sai{Mọi số dương cũng thỏa mãn, ví dụ $|2|=2$.}}
{Mọi số thực $x$ \sai{Với $x=-1$ thì $|x|=1\ne -1$.}}
\loigiai{Nếu $x\ge 0$ thì $|x|=x$, thỏa mãn. Nếu $x<0$ thì $|x|=-x>0>x$, không thỏa mãn. Vậy $x\ge 0$.}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(1, 7)
%@ q = ngaunhien(2, 9)
%@ c = ngaunhien(1, 9)
%@ dieukien: ucln(p, q) == 1
Biết $\left|x-{{ps(p, q)}}\right|+|y+{{c}}|=0$. Tính $x+y$ (viết dạng a/b).
\goiy{Tổng của hai số không âm bằng $0$ khi nào?}
\shortans{{{ps(p-c*q, q)}}}
\saithuong{{{ps(p+c*q, q)}}}{$y+{{c}}=0$ nên $y=-{{c}}$, không phải ${{c}}$.}
\loigiai{Hai giá trị tuyệt đối đều không âm, tổng bằng $0$ nên cả hai bằng $0$. Do đó $x={{ps(p, q)}}$ và $y=-{{c}}$. Vậy $x+y={{ps(p, q)}}-{{c}}={{ps(p-c*q, q)}}$.}
\end{exfb}

\begin{exfb}
%@ p = ngaunhien(3, 9)
%@ q = chon(2, 3)
%@ dieukien: (p*p) % (q*q) != 0
Tìm số tự nhiên $n$ nhỏ nhất thỏa mãn $\sqrt{n}>{{ps(p, q)}}$.
\goiy{Với hai số không âm, $\sqrt{n}>{{ps(p, q)}}$ khi $n>\left({{ps(p, q)}}\right)^2$.}
\shortans{{{tron(p*p/(q*q) - 0.5, 0) + 1}}}
\saithuong{{{tron(p*p/(q*q) - 0.5, 0)}}}{Với số này thì $n<{{ps(p*p, q*q)}}$, nên $\sqrt{n}<{{ps(p, q)}}$.}
\loigiai{$\left({{ps(p, q)}}\right)^2={{ps(p*p, q*q)}}$. $\sqrt{n}>{{ps(p, q)}}=\sqrt{{{ps(p*p, q*q)}}}$ khi $n>{{ps(p*p, q*q)}}$. Số tự nhiên nhỏ nhất lớn hơn ${{ps(p*p, q*q)}}$ là ${{tron(p*p/(q*q) - 0.5, 0) + 1}}$.}
\end{exfb}
$ltt$, 202, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c2')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c3-kho-thi-dau-chuong-3-goc-va-duong-thang-song-song-dot-1', 'Kho Thi đấu · Chương 3. Góc và đường thẳng song song · đợt 1', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 3. Góc và đường thẳng song song · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Hai góc $\widehat{xOy}$ và $\widehat{x'Oy'}$ là hai góc đối đỉnh khi
\choice{\True tia $Ox'$ là tia đối của tia $Ox$ và tia $Oy'$ là tia đối của tia $Oy$}
{hai góc có chung đỉnh $O$ và bằng nhau \sai{Hai góc đối đỉnh thì bằng nhau, nhưng hai góc chung đỉnh bằng nhau chưa chắc đối đỉnh. Định nghĩa dựa vào các cạnh là tia đối nhau.}}
{tia $Ox'$ là tia đối của tia $Ox$ \sai{Mới có một cặp cạnh đối nhau. Cần mỗi cạnh của góc này là tia đối của một cạnh của góc kia.}}
{$\widehat{xOy}+\widehat{x'Oy'}=180^\circ$ \sai{Tổng $180^\circ$ là đặc điểm của hai góc kề bù, không phải hai góc đối đỉnh.}}
\loigiai{Hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia. Ở đây cần $Ox'$ là tia đối của $Ox$ và $Oy'$ là tia đối của $Oy$.}
\end{ex}

\begin{ex}
Hai đường thẳng $a$ và $b$ song song với nhau khi chúng
\choice{\True không có điểm chung}
{có đúng một điểm chung \sai{Có đúng một điểm chung thì $a$ và $b$ cắt nhau.}}
{có hai điểm chung phân biệt \sai{Hai đường thẳng có hai điểm chung phân biệt thì trùng nhau.}}
{không cắt nhau trên phần hình đã vẽ \sai{Đường thẳng kéo dài mãi về hai phía. Trên hình chưa thấy cắt nhau thì chưa chắc song song.}}
\loigiai{Hai đường thẳng song song là hai đường thẳng không có điểm chung.}
\end{ex}

\begin{ex}
Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại hai điểm phân biệt $A$, $B$. Có bao nhiêu cặp góc đồng vị (mỗi góc có đỉnh $A$ hoặc $B$, không kể góc bẹt)?
\choice{\True $4$}
{$2$ \sai{$2$ là số cặp góc so le trong. Ở mỗi đỉnh có $4$ góc, mỗi góc ở $A$ có đúng một góc đồng vị với nó ở $B$.}}
{$8$ \sai{$8$ là số góc tạo thành, không phải số cặp góc đồng vị.}}
{$1$ \sai{Mỗi góc ở $A$ đều có một góc đồng vị ở $B$, nên có nhiều hơn một cặp.}}
\loigiai{Tại $A$ có $4$ góc, mỗi góc ghép với đúng một góc ở cùng vị trí tại $B$. Có $4$ cặp góc đồng vị.}
\end{ex}

\begin{ex}
Chứng minh một định lí là
\choice{\True dùng lập luận để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận}
{vẽ hình rồi đo để thấy kết luận đúng \sai{Đo đạc chỉ kiểm tra được trên một hình cụ thể và có sai số, không thay được lập luận.}}
{nêu một ví dụ cụ thể thấy kết luận đúng \sai{Một ví dụ đúng chưa chứng tỏ khẳng định đúng trong mọi trường hợp.}}
{ghi giả thiết và kết luận bằng kí hiệu \sai{Ghi GT, KL mới là bước chuẩn bị, chưa phải chứng minh.}}
\loigiai{Chứng minh định lí là dùng lập luận để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận của định lí.}
\end{ex}

\begin{ex}
%@ k = ngaunhien(20, 85)
%@ dieukien: k != 60 && k != 45
Đường thẳng $c$ cắt hai đường thẳng song song $a$, $b$. Một cặp góc đồng vị có tổng số đo bằng ${{2*k}}^\circ$. Số đo mỗi góc của cặp đó là
\choice{\True ${{k}}^\circ$}
{${{2*k}}^\circ$ \sai{Đó là tổng hai góc. Hai góc đồng vị bằng nhau nên mỗi góc bằng một nửa tổng.}}
{${{180-k}}^\circ$ \sai{Hai góc đồng vị tạo bởi một đường thẳng cắt hai đường thẳng song song thì bằng nhau, không bù nhau.}}
{${{180-2*k}}^\circ$ \sai{Lấy $180^\circ$ trừ tổng là cách tính góc kề bù, không dùng ở đây.}}
\loigiai{Vì $a\parallel b$ nên hai góc đồng vị bằng nhau. Mỗi góc bằng ${{2*k}}^\circ:2={{k}}^\circ$.}
\end{ex}

\begin{extf}
Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\widehat{xOy}$ và $\widehat{x'Oy'}$ là hai góc đối đỉnh.}
{$\widehat{xOy}$ và $\widehat{yOx'}$ là hai góc đối đỉnh. \sai{Hai góc này có chung cạnh $Oy$, hai cạnh còn lại đối nhau, đó là hai góc kề bù.}}
{\True $\widehat{xOy'}$ và $\widehat{x'Oy}$ là hai góc đối đỉnh.}
{Có đúng bốn cặp góc đối đỉnh (không kể góc bẹt). \sai{Bốn góc tạo thành chỉ ghép được hai cặp đối đỉnh.}}
\loigiai{$Ox'$ đối $Ox$, $Oy'$ đối $Oy$ nên $\widehat{xOy}$ đối đỉnh $\widehat{x'Oy'}$ và $\widehat{xOy'}$ đối đỉnh $\widehat{x'Oy}$. Chỉ có hai cặp góc đối đỉnh. $\widehat{xOy}$ và $\widehat{yOx'}$ là hai góc kề bù.}
\end{extf}

\man{2}{Thông hiểu}

\begin{exfb}
%@ a = ngaunhien(20, 160)
%@ dieukien: a != 90
Hai đường thẳng cắt nhau tạo thành bốn góc (không kể góc bẹt). Tổng của ba trong bốn góc đó bằng ${{360-a}}^\circ$. Góc còn lại bằng bao nhiêu độ?
\shortans{{{a}}}
\saithuong{{{180-a}}}{Đó là góc kề bù với góc cần tìm. Bốn góc có tổng $360^\circ$, nên góc còn lại bằng $360^\circ$ trừ tổng ba góc.}
\loigiai{Bốn góc gồm hai cặp góc kề bù nên tổng bằng $2\cdot 180^\circ=360^\circ$. Góc còn lại bằng $360^\circ-{{360-a}}^\circ={{a}}^\circ$.}
\end{exfb}

\begin{exfb}
%@ k = ngaunhien(15, 80)
Tia $Oz$ là tia phân giác của $\widehat{xOy}={{2*k}}^\circ$. Vẽ tia $Ox'$ là tia đối của tia $Ox$. Tính số đo $\widehat{zOx'}$ (đơn vị: độ).
\shortans{{{180-k}}}
\saithuong{{{180-2*k}}}{Đó là $\widehat{yOx'}$. Góc cần tìm $\widehat{zOx'}$ kề bù với $\widehat{xOz}$.}
\saithuong{{{k}}}{Đó là $\widehat{xOz}$. Góc cần tìm kề bù với nó.}
\loigiai{$\widehat{xOz}={{2*k}}^\circ:2={{k}}^\circ$. Hai góc $\widehat{xOz}$, $\widehat{zOx'}$ kề bù nên $\widehat{zOx'}=180^\circ-{{k}}^\circ={{180-k}}^\circ$.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hai góc đối đỉnh thì bằng nhau.}
{Hai góc bằng nhau thì đối đỉnh. \sai{Vẽ hai góc cùng bằng $40^\circ$ ở hai chỗ khác nhau, chúng bằng nhau nhưng không chung đỉnh.}}
{\True Hai góc kề bù thì có tổng số đo bằng $180^\circ$.}
{Hai góc có tổng số đo bằng $180^\circ$ thì kề bù. \sai{Hai góc $100^\circ$ và $80^\circ$ vẽ ở hai chỗ khác nhau có tổng $180^\circ$ nhưng không có cạnh chung.}}
\loigiai{Hai khẳng định đúng là hai định lí đã học. Đổi chỗ giả thiết và kết luận của chúng được hai khẳng định sai, chỉ cần một ví dụ trái lại là thấy.}
\end{extf}

\begin{ex}
Cho hình vẽ, đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$. Cặp góc nào là cặp góc so le trong?
\begin{tikzpicture}
\coordinate (A) at (2.6,1.6);
\coordinate (B) at (1.4,0);
\draw (-0.5,1.6)--(4.5,1.6) node[right]{$a$};
\draw (-0.5,0)--(4.5,0) node[right]{$b$};
\draw (0.68,-0.96)--(3.32,2.56) node[above]{$c$};
\fill (A) circle (1.5pt) node at ($(A)+(160:0.65)$) {$A$};
\fill (B) circle (1.5pt) node at ($(B)+(160:0.65)$) {$B$};
\foreach \P in {A,B}{
\node[font=\small] at ($(\P)+(26:0.4)$) {$1$};
\node[font=\small] at ($(\P)+(116:0.4)$) {$2$};
\node[font=\small] at ($(\P)+(206:0.4)$) {$3$};
\node[font=\small] at ($(\P)+(296:0.4)$) {$4$};
}
\end{tikzpicture}
\choice{\True $\widehat{A_3}$ và $\widehat{B_1}$}
{$\widehat{A_4}$ và $\widehat{B_1}$ \sai{Hai góc này cùng nằm bên phải đường thẳng $c$, không phải so le.}}
{$\widehat{A_1}$ và $\widehat{B_1}$ \sai{Hai góc này ở cùng vị trí tại hai đỉnh, đó là cặp góc đồng vị.}}
{$\widehat{A_2}$ và $\widehat{A_4}$ \sai{Hai góc này chung đỉnh $A$, đó là cặp góc đối đỉnh.}}
\loigiai{$\widehat{A_3}$ và $\widehat{B_1}$ đều nằm giữa hai đường thẳng $a$, $b$ và ở hai phía khác nhau của $c$, nên là cặp góc so le trong.}
\end{ex}

\begin{exmatch}
Hai đường thẳng $xx'$, $yy'$ cắt nhau tại $O$, tia $Oz$ là tia phân giác của $\widehat{xOy}$. Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$; $M\in a$, $N\in b$ khác phía đối với $c$ và $\widehat{MAB}=\widehat{ABN}$. Nối mỗi kết luận với căn cứ của nó.
\pair{$\widehat{xOy}=\widehat{x'Oy'}$}{hai góc đối đỉnh}
\pair{$\widehat{xOy}+\widehat{yOx'}=180^\circ$}{hai góc kề bù}
\pair{$\widehat{xOz}=\widehat{zOy}$}{tính chất tia phân giác}
\pair{$a\parallel b$}{có cặp góc so le trong bằng nhau}
\loigiai{$\widehat{xOy}$, $\widehat{x'Oy'}$ đối đỉnh nên bằng nhau. $\widehat{xOy}$, $\widehat{yOx'}$ kề bù nên tổng $180^\circ$. $Oz$ là tia phân giác nên chia $\widehat{xOy}$ thành hai góc bằng nhau. $\widehat{MAB}$, $\widehat{ABN}$ là cặp góc so le trong bằng nhau nên $a\parallel b$.}
\end{exmatch}

\begin{ex}
%@ a = ngaunhien(20, 70)
%@ b = ngaunhien(20, 70)
%@ dieukien: a != b && a + b != 90 && 2*a + b != 180 && a + 2*b != 180
Ba đường thẳng $xx'$, $yy'$, $zz'$ cùng đi qua điểm $O$. Tia $Oy$ nằm giữa hai tia $Ox$, $Oz$; $\widehat{xOy}={{a}}^\circ$, $\widehat{yOz}={{b}}^\circ$. Số đo $\widehat{x'Oz'}$ là
\choice{\True ${{a+b}}^\circ$}
{${{180-a-b}}^\circ$ \sai{Đó là $\widehat{zOx'}$, góc kề bù với $\widehat{xOz}$. Góc $\widehat{x'Oz'}$ đối đỉnh với $\widehat{xOz}$.}}
{${{180-a}}^\circ$ \sai{Đó là $\widehat{yOx'}$, góc kề bù với $\widehat{xOy}$.}}
{${{180-b}}^\circ$ \sai{Đó là $\widehat{yOz'}$, góc kề bù với $\widehat{yOz}$.}}
\loigiai{$Oy$ nằm giữa $Ox$, $Oz$ nên $\widehat{xOz}={{a}}^\circ+{{b}}^\circ={{a+b}}^\circ$. $\widehat{x'Oz'}$ đối đỉnh với $\widehat{xOz}$ nên bằng ${{a+b}}^\circ$.}
\end{ex}

\man{3}{Vận dụng}

\begin{exfb}
%@ a = ngaunhien(20, 70)
%@ b = ngaunhien(20, 70)
%@ dieukien: a + b != 90
Cho hình vẽ, $Ax\parallel By$, điểm $O$ nằm giữa hai đường thẳng chứa hai tia đó. Biết $\widehat{xAO}={{a}}^\circ$, $\widehat{OBy}={{b}}^\circ$. Tính số đo $\widehat{AOB}$ (đơn vị: độ).
\begin{tikzpicture}
\coordinate (A) at (0,2);
\coordinate (B) at (0,0);
\coordinate (O) at (2.2,1);
\draw (A)--(4.6,2) node[right]{$x$};
\draw (B)--(4.6,0) node[right]{$y$};
\draw (A)--(O)--(B);
\fill (A) circle (1.5pt) node[left]{$A$};
\fill (B) circle (1.5pt) node[left]{$B$};
\fill (O) circle (1.5pt) node[right]{$O$};
\end{tikzpicture}
\shortans{{{a+b}}}
\saithuong{{{180-a-b}}}{Không lấy $180^\circ$ trừ. Kẻ qua $O$ đường thẳng song song với $Ax$ rồi dùng hai cặp góc so le trong.}
\loigiai{Qua $O$ kẻ tia $Oz$ song song với $Ax$, hướng về phía $A$, $B$. Vì $Ax\parallel By$ nên $Oz\parallel By$. $\widehat{AOz}=\widehat{xAO}={{a}}^\circ$ và $\widehat{zOB}=\widehat{OBy}={{b}}^\circ$ (so le trong). Vậy $\widehat{AOB}={{a}}^\circ+{{b}}^\circ={{a+b}}^\circ$.}
\end{exfb}

\begin{extf}
%@ k = ngaunhien(15, 75)
Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$, $\widehat{xOy}={{2*k}}^\circ$. Tia $Ot$ là tia phân giác của $\widehat{xOy}$, tia $Ot'$ là tia phân giác của $\widehat{x'Oy'}$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\widehat{x'Ot'}={{k}}^\circ$}
{\True $\widehat{yOt'}={{180-k}}^\circ$}
{\True Hai tia $Ot$ và $Ot'$ là hai tia đối nhau.}
{$\widehat{tOx'}={{180-2*k}}^\circ$ \sai{$\widehat{tOx'}$ kề bù với $\widehat{xOt}={{k}}^\circ$ nên bằng ${{180-k}}^\circ$. Còn ${{180-2*k}}^\circ$ là $\widehat{yOx'}$.}}
\loigiai{$\widehat{x'Oy'}=\widehat{xOy}={{2*k}}^\circ$ (đối đỉnh) nên $\widehat{x'Ot'}={{k}}^\circ$. $\widehat{yOx'}=180^\circ-{{2*k}}^\circ={{180-2*k}}^\circ$, nên $\widehat{yOt'}={{180-2*k}}^\circ+{{k}}^\circ={{180-k}}^\circ$. $\widehat{tOt'}=\widehat{tOy}+\widehat{yOt'}={{k}}^\circ+{{180-k}}^\circ=180^\circ$ nên $Ot$, $Ot'$ đối nhau. $\widehat{tOx'}=180^\circ-{{k}}^\circ={{180-k}}^\circ$.}
\end{extf}

\begin{exfb}
%@ a = ngaunhien(30, 80)
%@ dieukien: a != 45
Cho $\widehat{xOy}={{a}}^\circ$. Vẽ tia $Oz$ vuông góc với $Ox$ sao cho $Oz$, $Oy$ nằm cùng phía đối với đường thẳng chứa tia $Ox$. Vẽ tia $Ot$ vuông góc với $Oy$ sao cho $Ot$, $Ox$ nằm cùng phía đối với đường thẳng chứa tia $Oy$. Tính số đo $\widehat{zOt}$ (đơn vị: độ).
\shortans{{{180-a}}}
\saithuong{{{a}}}{Hai góc $\widehat{xOy}$ và $\widehat{zOt}$ có cạnh vuông góc từng đôi nhưng không bằng nhau ở hình này. Hãy cộng từng góc nhỏ.}
\saithuong{{{90-a}}}{Đó là $\widehat{yOz}$ (hoặc $\widehat{xOt}$), mới là một phần của $\widehat{zOt}$.}
\loigiai{$\widehat{xOy}={{a}}^\circ<90^\circ$ nên $Oy$ nằm giữa $Ox$, $Oz$ và $\widehat{yOz}=90^\circ-{{a}}^\circ={{90-a}}^\circ$. Tương tự $Ox$ nằm giữa $Oy$, $Ot$ và $\widehat{xOt}={{90-a}}^\circ$. Vậy $\widehat{zOt}=\widehat{zOy}+\widehat{yOx}+\widehat{xOt}={{90-a}}^\circ+{{a}}^\circ+{{90-a}}^\circ={{180-a}}^\circ$.}
\end{exfb}

\begin{ex}
%@ p = ngaunhien(50, 80)
%@ q = ngaunhien(50, 80)
%@ dieukien: p != q
Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ lần lượt tại $A$, $B$. Lấy $M\in a$, $N\in b$ nằm khác phía đối với $c$, $\widehat{MAB}={{p}}^\circ$, $\widehat{ABN}={{q}}^\circ$. Kết luận nào đúng?
\choice{\True $a$ và $b$ cắt nhau}
{$a\parallel b$ \sai{Hai góc so le trong ${{p}}^\circ$ và ${{q}}^\circ$ không bằng nhau.}}
{Chưa đủ dữ kiện để kết luận \sai{Nếu $a\parallel b$ thì hai góc so le trong phải bằng nhau. Chúng không bằng nhau nên $a$, $b$ không song song.}}
{$a\perp b$ \sai{Không có dữ kiện nào cho góc giữa $a$ và $b$ là góc vuông.}}
\loigiai{$\widehat{MAB}$, $\widehat{ABN}$ là cặp góc so le trong. Nếu $a\parallel b$ thì chúng bằng nhau, nhưng ${{p}}^\circ\ne{{q}}^\circ$. Vậy $a$ và $b$ không song song, tức là cắt nhau.}
\end{ex}

\begin{exsd}
Cho hình vẽ, $Ax\parallel By$ ($Ax$, $By$ nằm khác phía đối với đường thẳng $AB$). Tia $Am$ là tia phân giác của $\widehat{xAB}$, tia $Bn$ là tia phân giác của $\widehat{ABy}$. Chứng minh $Am\parallel Bn$.
\begin{tikzpicture}
\coordinate (A) at (0,2);
\coordinate (B) at (2,0);
\draw (A)--(4,2) node[right]{$x$};
\draw (B)--(-2,0) node[left]{$y$};
\draw (A)--(B);
\draw (A)--(1.76,1.27) node[right]{$m$};
\draw (B)--(0.24,0.73) node[left]{$n$};
\fill (A) circle (1.5pt) node[above left]{$A$};
\fill (B) circle (1.5pt) node[below right]{$B$};
\end{tikzpicture}
\nut{1}{$Am\parallel Bn$}{có cặp góc so le trong bằng nhau}
\nut{2}[1]{$\widehat{mAB}=\widehat{ABn}$}{cùng bằng nửa hai góc bằng nhau}
\nut{3}[2]{$\widehat{xAB}=\widehat{ABy}$}{so le trong, $Ax\parallel By$}
\nut{4}[2]{$\widehat{mAB}=\dfrac{1}{2}\widehat{xAB}$}{$Am$ là tia phân giác}
\nut{5}[2]{$\widehat{ABn}=\dfrac{1}{2}\widehat{ABy}$}{$Bn$ là tia phân giác}
\an{2,3}
\anly{1,3}
\nhieu{$\widehat{xAB}+\widehat{ABy}=180^\circ$}{Hai góc này so le trong nên bằng nhau. Tổng $180^\circ$ là của hai góc nằm cùng phía đối với $AB$.}
\nhieu{$\widehat{mAB}=\widehat{ABy}$}{$\widehat{mAB}$ chỉ bằng một nửa $\widehat{xAB}$, tức là bằng nửa $\widehat{ABy}$.}
\nhieuly{có cặp góc đồng vị bằng nhau}{$\widehat{mAB}$ và $\widehat{ABn}$ nằm giữa $Am$, $Bn$ và ở hai phía của $AB$, đó là cặp góc so le trong.}
\nhieuly{hai góc đối đỉnh}{$\widehat{xAB}$ và $\widehat{ABy}$ không chung đỉnh nên không đối đỉnh.}
\loigiai{$\widehat{xAB}=\widehat{ABy}$ (so le trong). Hai tia phân giác chia đôi hai góc bằng nhau nên $\widehat{mAB}=\widehat{ABn}$. Đây là cặp góc so le trong tạo bởi $AB$ với $Am$, $Bn$, nên $Am\parallel Bn$.}
\end{exsd}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ n = ngaunhien(3, 6)
Có ${{n}}$ đường thẳng phân biệt cùng đi qua điểm $O$. Có bao nhiêu cặp góc đối đỉnh (không kể góc bẹt) tạo bởi các đường thẳng đó?
\goiy{Xét từng cặp hai đường thẳng: hai đường thẳng cắt nhau tạo ra mấy cặp góc đối đỉnh?}
\shortans{{{n*(n-1)}}}
\saithuong{{{n}}}{Mới đếm các góc nhỏ liền nhau. Góc tạo bởi hai tia bất kì (không đối nhau) đều có một góc đối đỉnh với nó.}
\saithuong{{{n*(n-1)/2}}}{Đó là số cặp đường thẳng. Mỗi cặp đường thẳng tạo ra hai cặp góc đối đỉnh.}
\loigiai{Mỗi góc được tạo bởi hai tia thuộc hai đường thẳng khác nhau. Hai đường thẳng cắt nhau tạo ra $2$ cặp góc đối đỉnh. Có $\dfrac{{{n}}\cdot{{n-1}}}{2}={{n*(n-1)/2}}$ cặp đường thẳng, nên có ${{n*(n-1)/2}}\cdot 2={{n*(n-1)}}$ cặp góc đối đỉnh.}
\end{exfb}

\begin{ex}
Đề bài: Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$; $M\in a$, $N\in b$ khác phía đối với $c$ và $\widehat{MAB}=\widehat{ABN}$. Chứng minh $a\parallel b$.\\ Bạn Hùng viết “Vì $a\parallel b$ nên $\widehat{MAB}=\widehat{ABN}$ (hai góc so le trong). Vậy $a\parallel b$.” Nhận xét nào đúng?
\goiy{Xem căn cứ của dòng đầu có phải là điều đề bài cho hay không.}
\choice{\True Sai, vì đã dùng điều cần chứng minh ($a\parallel b$) làm căn cứ}
{Đúng, vì hai góc so le trong bằng nhau \sai{Hùng không suy ra $a\parallel b$ từ hai góc bằng nhau, mà lấy luôn $a\parallel b$ làm căn cứ ở dòng đầu.}}
{Sai, vì $\widehat{MAB}$ và $\widehat{ABN}$ là hai góc đồng vị \sai{$M$, $N$ khác phía đối với $c$ và hai góc nằm giữa $a$, $b$, đó là cặp góc so le trong.}}
{Sai, vì phải dùng tiên đề Euclid \sai{Bài này chỉ cần dấu hiệu nhận biết: có cặp góc so le trong bằng nhau thì hai đường thẳng song song.}}
\loigiai{Lập luận đúng là “Vì $\widehat{MAB}=\widehat{ABN}$ (giả thiết) và đây là cặp góc so le trong nên $a\parallel b$”. Hùng đi ngược: dùng $a\parallel b$ (điều phải chứng minh) để suy ra điều đã có.}
\end{ex}

\begin{exfb}
%@ t = ngaunhien(20, 85)
Đường thẳng $c$ cắt hai đường thẳng song song $a$, $b$ và không vuông góc với chúng, tạo thành $8$ góc (không kể góc bẹt). Tổng số đo của tất cả các góc tù trong $8$ góc đó bằng ${{720-4*t}}^\circ$. Tính số đo mỗi góc nhọn (đơn vị: độ).
\goiy{Có bao nhiêu góc tù, và chúng có bằng nhau không?}
\shortans{{{t}}}
\saithuong{{{180-t}}}{Đó là số đo mỗi góc tù. Mỗi góc nhọn kề bù với một góc tù.}
\loigiai{Tại mỗi giao điểm có $2$ góc nhọn bằng nhau và $2$ góc tù bằng nhau. Vì $a\parallel b$ nên các góc tù ở $A$ và ở $B$ bằng nhau (đồng vị). Có $4$ góc tù bằng nhau, mỗi góc ${{720-4*t}}^\circ:4={{180-t}}^\circ$. Mỗi góc nhọn bằng $180^\circ-{{180-t}}^\circ={{t}}^\circ$.}
\end{exfb}
$ltt$, 301, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c3')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c3-kho-thi-dau-chuong-3-goc-va-duong-thang-song-song-dot-2', 'Kho Thi đấu · Chương 3. Góc và đường thẳng song song · đợt 2', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 3. Góc và đường thẳng song song · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Hai góc kề bù là hai góc
\choice{\True có một cạnh chung, hai cạnh còn lại là hai tia đối nhau}
{có tổng số đo bằng $180^\circ$ \sai{Hai góc kề bù thì có tổng $180^\circ$, nhưng hai góc có tổng $180^\circ$ chưa chắc có cạnh chung.}}
{có chung đỉnh và có một cạnh chung \sai{Còn thiếu điều kiện hai cạnh còn lại là hai tia đối nhau.}}
{mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia \sai{Đó là định nghĩa hai góc đối đỉnh.}}
\loigiai{Hai góc kề bù là hai góc có một cạnh chung, hai cạnh còn lại là hai tia đối nhau.}
\end{ex}

\begin{ex}
Phát biểu nào sau đây là tiên đề Euclid?
\choice{\True Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.}
{Qua một điểm, chỉ có một đường thẳng song song với một đường thẳng cho trước. \sai{Thiếu điều kiện điểm ở ngoài đường thẳng. Điểm nằm trên đường thẳng thì không có đường thẳng nào qua nó song song với đường thẳng đó.}}
{Qua một điểm ở ngoài một đường thẳng, có vô số đường thẳng song song với đường thẳng đó. \sai{Chỉ có đúng một đường thẳng như vậy.}}
{Hai đường thẳng song song thì không có điểm chung. \sai{Đó là định nghĩa hai đường thẳng song song, không phải tiên đề Euclid.}}
\loigiai{Tiên đề Euclid: qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.}
\end{ex}

\begin{ex}
Hai tia $Ox$, $Oy$ đối nhau. Tia $Oz$ tạo với $Ox$, $Oy$ hai góc bằng nhau, $\widehat{xOz}=\widehat{zOy}$. Số đo $\widehat{xOz}$ là
\choice{\True $90^\circ$}
{$180^\circ$ \sai{Đó là số đo góc $xOy$. Hai góc $xOz$, $zOy$ chia đôi $180^\circ$.}}
{$45^\circ$ \sai{Chia đôi $180^\circ$ được $90^\circ$, không phải $45^\circ$.}}
{$60^\circ$ \sai{$60^\circ+60^\circ=120^\circ$, chưa bằng $180^\circ$.}}
\loigiai{$\widehat{xOz}$ và $\widehat{zOy}$ là hai góc kề bù nên $\widehat{xOz}+\widehat{zOy}=180^\circ$. Hai góc bằng nhau nên $\widehat{xOz}=90^\circ$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Định lí là một khẳng định được suy ra từ những khẳng định được coi là đúng.}
{Đo trên một hình vẽ thấy đúng thì khẳng định đó là định lí. \sai{Đo trên một hình chỉ kiểm tra một trường hợp và có sai số. Phải chứng minh.}}
{\True Trong định lí dạng “Nếu … thì …”, phần giữa “Nếu” và “thì” là giả thiết.}
{Mỗi định lí chỉ đúng với hình vẽ minh họa đi kèm. \sai{Định lí đúng trong mọi trường hợp thỏa mãn giả thiết, không phụ thuộc một hình vẽ cụ thể.}}
\loigiai{Định lí được suy ra bằng lập luận nên đúng với mọi hình thỏa mãn giả thiết. Đo đạc trên hình không phải là chứng minh.}
\end{extf}

\begin{ex}
Cho đường thẳng $a$ và điểm $M$ nằm trên $a$. Có bao nhiêu đường thẳng đi qua $M$ và song song với $a$?
\choice{\True Không có đường thẳng nào}
{Đúng một \sai{Tiên đề Euclid nói về điểm ở ngoài đường thẳng. Mọi đường thẳng qua $M$ đều có điểm chung $M$ với $a$.}}
{Vô số \sai{Đường thẳng song song với $a$ thì không có điểm chung với $a$, nhưng mọi đường thẳng qua $M$ đều chứa $M\in a$.}}
{Đúng hai \sai{Mọi đường thẳng qua $M$ đều có điểm chung $M$ với $a$ nên không song song với $a$.}}
\loigiai{Hai đường thẳng song song thì không có điểm chung. Mọi đường thẳng qua $M$ đều có điểm chung $M$ với $a$ (cắt $a$ hoặc trùng $a$), nên không có đường thẳng nào thỏa mãn.}
\end{ex}

\begin{ex}
Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$ và $\widehat{xOy}=\widehat{yOx'}$. Kết luận nào đúng?
\choice{\True $xx'\perp yy'$}
{$\widehat{xOy}=45^\circ$ \sai{Hai góc kề bù bằng nhau thì mỗi góc bằng $180^\circ:2=90^\circ$.}}
{$xx'\parallel yy'$ \sai{Hai đường thẳng đã cắt nhau tại $O$ nên không song song.}}
{Chưa đủ dữ kiện để kết luận \sai{$\widehat{xOy}$, $\widehat{yOx'}$ kề bù nên tổng $180^\circ$; chúng bằng nhau nên mỗi góc $90^\circ$.}}
\loigiai{$\widehat{xOy}+\widehat{yOx'}=180^\circ$ (kề bù) và hai góc bằng nhau nên $\widehat{xOy}=90^\circ$. Vậy $xx'\perp yy'$.}
\end{ex}

\man{2}{Thông hiểu}

\begin{ex}
Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$ (chưa biết $a$, $b$ có song song hay không). Cặp góc nào sau đây chắc chắn bằng nhau?
\choice{\True Hai góc đối đỉnh có đỉnh $A$}
{Hai góc so le trong \sai{Hai góc so le trong chỉ chắc chắn bằng nhau khi $a\parallel b$.}}
{Hai góc đồng vị \sai{Hai góc đồng vị chỉ chắc chắn bằng nhau khi $a\parallel b$.}}
{Hai góc kề bù có đỉnh $B$ \sai{Hai góc kề bù có tổng $180^\circ$, chỉ bằng nhau khi mỗi góc là góc vuông.}}
\loigiai{Hai góc đối đỉnh luôn bằng nhau, không cần điều kiện gì. Tính chất “so le trong bằng nhau, đồng vị bằng nhau” chỉ dùng khi $a\parallel b$.}
\end{ex}

\begin{ex}
%@ k = ngaunhien(15, 80)
%@ dieukien: k != 30 && k != 45 && k != 60
Hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$, $\widehat{xOy}={{2*k}}^\circ$. Tia $Om$ là tia phân giác của $\widehat{xOy}$, tia $Om'$ là tia đối của tia $Om$. Số đo $\widehat{x'Om'}$ là
\choice{\True ${{k}}^\circ$}
{${{180-k}}^\circ$ \sai{Đó là $\widehat{xOm'}$, góc kề bù với $\widehat{xOm}$.}}
{${{2*k}}^\circ$ \sai{Đó là $\widehat{x'Oy'}$. Góc $\widehat{x'Om'}$ chỉ là một nửa của nó.}}
{${{90-k}}^\circ$ \sai{$\widehat{x'Om'}$ đối đỉnh với $\widehat{xOm}={{k}}^\circ$, không liên quan đến góc vuông.}}
\loigiai{$\widehat{xOm}={{2*k}}^\circ:2={{k}}^\circ$. $Ox'$ đối $Ox$, $Om'$ đối $Om$ nên $\widehat{x'Om'}$ đối đỉnh với $\widehat{xOm}$, bằng ${{k}}^\circ$.}
\end{ex}

\begin{exmatch}
Cho hình vẽ, đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$. Nối mỗi cặp góc với tên gọi vị trí của chúng.
\begin{tikzpicture}
\coordinate (A) at (2.6,1.6);
\coordinate (B) at (1.4,0);
\draw (-0.5,1.6)--(4.5,1.6) node[right]{$a$};
\draw (-0.5,0)--(4.5,0) node[right]{$b$};
\draw (0.68,-0.96)--(3.32,2.56) node[above]{$c$};
\fill (A) circle (1.5pt) node at ($(A)+(160:0.65)$) {$A$};
\fill (B) circle (1.5pt) node at ($(B)+(160:0.65)$) {$B$};
\foreach \P in {A,B}{
\node[font=\small] at ($(\P)+(26:0.4)$) {$1$};
\node[font=\small] at ($(\P)+(116:0.4)$) {$2$};
\node[font=\small] at ($(\P)+(206:0.4)$) {$3$};
\node[font=\small] at ($(\P)+(296:0.4)$) {$4$};
}
\end{tikzpicture}
\pair{$\widehat{A_2}$ và $\widehat{B_2}$}{đồng vị}
\pair{$\widehat{A_4}$ và $\widehat{B_2}$}{so le trong}
\pair{$\widehat{B_1}$ và $\widehat{B_3}$}{đối đỉnh}
\pair{$\widehat{B_3}$ và $\widehat{B_4}$}{kề bù}
\loigiai{$\widehat{A_2}$, $\widehat{B_2}$ ở cùng vị trí tại hai đỉnh nên đồng vị. $\widehat{A_4}$, $\widehat{B_2}$ nằm giữa $a$, $b$ và ở hai phía của $c$ nên so le trong. $\widehat{B_1}$, $\widehat{B_3}$ có các cạnh là tia đối nhau từng đôi nên đối đỉnh. $\widehat{B_3}$, $\widehat{B_4}$ có cạnh chung, hai cạnh còn lại đối nhau nên kề bù.}
\end{exmatch}

\begin{exfb}
%@ a = ngaunhien(25, 80)
Cho $\widehat{xOy}={{a}}^\circ$. Lấy điểm $A$ trên tia $Ox$ ($A\ne O$), vẽ tia $At$ song song với tia $Oy$ sao cho $At$ và $Oy$ nằm cùng phía đối với đường thẳng chứa tia $Ox$. Tính số đo $\widehat{OAt}$ (đơn vị: độ).
\shortans{{{180-a}}}
\saithuong{{{a}}}{Đó là góc tạo bởi $At$ với phần tia $Ox$ đi tiếp sau $A$ (đồng vị với $\widehat{xOy}$). $\widehat{OAt}$ kề bù với góc đó.}
\loigiai{Gọi $Ax$ là phần tia $Ox$ đi tiếp sau $A$. Vì $At\parallel Oy$ nên $\widehat{xAt}=\widehat{xOy}={{a}}^\circ$ (đồng vị). $\widehat{OAt}$ kề bù với $\widehat{xAt}$ nên $\widehat{OAt}=180^\circ-{{a}}^\circ={{180-a}}^\circ$.}
\end{exfb}

\begin{extf}
%@ t = ngaunhien(30, 80)
Cho $a\parallel b$. Đường thẳng $c$ cắt $a$ tại $A$ và tạo với $a$ một góc ${{t}}^\circ$. Qua $A$ vẽ đường thẳng $d$ song song với $b$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $d$ trùng với $a$.}
{\True $c$ cắt $b$.}
{\True Trong các góc tạo bởi $c$ và $b$ có góc bằng ${{t}}^\circ$.}
{Qua $A$ còn vẽ được một đường thẳng khác $a$ song song với $b$. \sai{$A$ nằm ngoài $b$. Theo tiên đề Euclid, qua $A$ chỉ có một đường thẳng song song với $b$, đó là $a$.}}
\loigiai{Qua $A$ (ở ngoài $b$) chỉ có một đường thẳng song song với $b$ nên $d$ trùng $a$. Nếu $c\parallel b$ thì qua $A$ có hai đường thẳng $a$, $c$ cùng song song với $b$, vô lí; vậy $c$ cắt $b$. Vì $a\parallel b$ nên góc đồng vị với góc ${{t}}^\circ$ tại giao điểm của $c$ và $b$ cũng bằng ${{t}}^\circ$.}
\end{extf}

\begin{exfb}
%@ k = ngaunhien(10, 40)
Cho $\widehat{xOy}={{4*k}}^\circ$. Tia $Oz$ là tia phân giác của $\widehat{xOy}$, tia $Ot$ là tia phân giác của $\widehat{xOz}$. Tính số đo $\widehat{tOy}$ (đơn vị: độ).
\shortans{{{3*k}}}
\saithuong{{{k}}}{Đó là $\widehat{xOt}$. Góc cần tìm là phần còn lại của $\widehat{xOy}$.}
\saithuong{{{2*k}}}{Đó là $\widehat{zOy}$, còn thiếu $\widehat{tOz}$.}
\loigiai{$\widehat{xOz}=\widehat{zOy}={{2*k}}^\circ$, $\widehat{xOt}=\widehat{tOz}={{k}}^\circ$. Vậy $\widehat{tOy}=\widehat{tOz}+\widehat{zOy}={{k}}^\circ+{{2*k}}^\circ={{3*k}}^\circ$.}
\end{exfb}

\man{3}{Vận dụng}

\begin{exfb}
%@ t = ngaunhien(20, 70)
%@ dieukien: t != 45
Cho hình vẽ, $a\parallel b$, đường thẳng $c$ vuông góc với $a$ tại $A$ và cắt $b$ tại $B$; điểm $C$ thuộc $b$, $\widehat{BAC}={{t}}^\circ$. Tính số đo $\widehat{ACB}$ (đơn vị: độ).
\begin{tikzpicture}
\coordinate (A) at (1,2);
\coordinate (B) at (1,0);
\coordinate (C) at (4,0);
\draw (-0.3,2)--(4.8,2) node[right]{$a$};
\draw (-0.3,0)--(4.8,0) node[right]{$b$};
\draw (1,2.6)--(1,-0.6) node[below left]{$c$};
\draw (A)--(C);
\draw (1,1.75)--(1.25,1.75)--(1.25,2);
\fill (A) circle (1.5pt) node[above left]{$A$};
\fill (B) circle (1.5pt) node[below right]{$B$};
\fill (C) circle (1.5pt) node[below]{$C$};
\end{tikzpicture}
\shortans{{{90-t}}}
\saithuong{{{t}}}{Đó là $\widehat{BAC}$. Góc $\widehat{ACB}$ so le trong với góc tạo bởi $AC$ và $a$.}
\loigiai{Gọi $Ax$ là tia của $a$ nằm cùng phía với $C$ đối với $c$. $\widehat{BAx}=90^\circ$ nên $\widehat{CAx}=90^\circ-{{t}}^\circ={{90-t}}^\circ$. Vì $a\parallel b$ nên $\widehat{ACB}=\widehat{CAx}={{90-t}}^\circ$ (so le trong).}
\end{exfb}

\begin{exsd}
Cho hình vẽ, $Ax\parallel By$, điểm $O$ nằm giữa hai đường thẳng đó. Qua $O$ kẻ tia $Oz$ song song với $Ax$ (như hình). Chứng minh $\widehat{AOB}=\widehat{xAO}+\widehat{OBy}$.
\begin{tikzpicture}
\coordinate (A) at (0,2);
\coordinate (B) at (0,0);
\coordinate (O) at (2.2,1);
\draw (A)--(4.6,2) node[right]{$x$};
\draw (B)--(4.6,0) node[right]{$y$};
\draw (A)--(O)--(B);
\draw[dashed] (O)--(0.7,1) node[left]{$z$};
\fill (A) circle (1.5pt) node[left]{$A$};
\fill (B) circle (1.5pt) node[left]{$B$};
\fill (O) circle (1.5pt) node[right]{$O$};
\end{tikzpicture}
\nut{1}{$\widehat{AOB}=\widehat{xAO}+\widehat{OBy}$}{$\widehat{AOB}=\widehat{AOz}+\widehat{zOB}$}
\nut{2}[1]{$\widehat{AOz}=\widehat{xAO}$}{so le trong, $Oz\parallel Ax$}
\nut{3}[1]{$\widehat{zOB}=\widehat{OBy}$}{so le trong, $Oz\parallel By$}
\nut{4}[3]{$Oz\parallel By$}{cùng song song với $Ax$}
\nut{5}[4]{$Oz\parallel Ax$}{cách vẽ}
\nut{6}[4]{$Ax\parallel By$}{giả thiết}
\an{3,4}
\anly{2,4}
\nhieu{$\widehat{AOz}+\widehat{xAO}=180^\circ$}{Hai góc này so le trong nên bằng nhau, không bù nhau.}
\nhieu{$Oz\perp By$}{Không có góc vuông nào. $Oz$ và $By$ cùng song song với $Ax$.}
\nhieuly{đồng vị, $Oz\parallel By$}{$\widehat{zOB}$ và $\widehat{OBy}$ nằm ở hai phía của $OB$, đó là cặp góc so le trong.}
\nhieuly{hai góc đối đỉnh}{$\widehat{AOz}$ và $\widehat{xAO}$ không chung đỉnh nên không đối đỉnh.}
\loigiai{$Oz\parallel Ax$ nên $\widehat{AOz}=\widehat{xAO}$ (so le trong). $Oz$ và $By$ cùng song song với $Ax$ nên $Oz\parallel By$, do đó $\widehat{zOB}=\widehat{OBy}$ (so le trong). Cộng lại được $\widehat{AOB}=\widehat{xAO}+\widehat{OBy}$.}
\end{exsd}

\begin{exfb}
%@ k = ngaunhien(15, 75)
%@ dieukien: k != 30 && k != 45
Hai góc $\widehat{xOy}$ và $\widehat{yOz}$ kề bù, $\widehat{xOy}={{2*k}}^\circ$. Tia $Om$ là tia phân giác của $\widehat{xOy}$. Vẽ tia $On$ nằm giữa hai tia $Oy$, $Oz$ sao cho $\widehat{mOn}=90^\circ$. Tính số đo $\widehat{nOz}$ (đơn vị: độ).
\shortans{{{90-k}}}
\saithuong{{{180-2*k}}}{Đó là cả $\widehat{yOz}$. Góc cần tìm chỉ là một phần của nó.}
\saithuong{{{k}}}{Đó là $\widehat{mOy}$.}
\loigiai{$\widehat{mOy}={{k}}^\circ$ nên $\widehat{yOn}=90^\circ-{{k}}^\circ={{90-k}}^\circ$. $\widehat{yOz}=180^\circ-{{2*k}}^\circ={{180-2*k}}^\circ$ nên $\widehat{nOz}={{180-2*k}}^\circ-{{90-k}}^\circ={{90-k}}^\circ$. (Vậy $On$ là tia phân giác của $\widehat{yOz}$.)}
\end{exfb}

\begin{ex}
Để chứng minh định lí “Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau”, từ $a\perp c$, $b\perp c$ ta suy ra $a\parallel b$ dựa vào
\choice{\True có một cặp góc đồng vị bằng nhau (cùng bằng $90^\circ$)}
{tính chất của hai đường thẳng song song \sai{Tính chất đó chỉ dùng khi đã biết $a\parallel b$. Ở đây $a\parallel b$ là điều phải chứng minh.}}
{tiên đề Euclid \sai{Tiên đề Euclid nói chỉ có một đường thẳng song song qua một điểm, không phải dấu hiệu để nhận biết hai đường thẳng song song.}}
{hai góc đối đỉnh thì bằng nhau \sai{Các góc vuông ở hai giao điểm không chung đỉnh nên không đối đỉnh.}}
\loigiai{$c$ cắt $a$, $b$ tạo thành các góc vuông, nên có cặp góc đồng vị cùng bằng $90^\circ$. Theo dấu hiệu nhận biết, $a\parallel b$.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(30, 80)
Cho $\widehat{xOy}={{a}}^\circ$ và điểm $A$ nằm trong góc đó. Vẽ $AB\parallel Ox$ ($B$ thuộc tia $Oy$) và $AC\parallel Oy$ ($C$ thuộc tia $Ox$) như hình. Mỗi khẳng định sau đúng hay sai?
\begin{tikzpicture}
\coordinate (O) at (0,0);
\coordinate (B) at (1.1,1.3);
\coordinate (C) at (2.5,0);
\coordinate (A) at (3.6,1.3);
\draw (O)--(5,0) node[right]{$x$};
\draw (O)--(2.1,2.48) node[above]{$y$};
\draw (B)--(A)--(C);
\fill (O) circle (1.5pt) node[below left]{$O$};
\fill (B) circle (1.5pt) node[left]{$B$};
\fill (C) circle (1.5pt) node[below]{$C$};
\fill (A) circle (1.5pt) node[right]{$A$};
\end{tikzpicture}
\choiceTF{\True $\widehat{OBA}={{180-a}}^\circ$}
{\True $\widehat{OCA}={{180-a}}^\circ$}
{\True $\widehat{BAC}={{a}}^\circ$}
{$\widehat{ABy}={{180-a}}^\circ$ \sai{$\widehat{ABy}$ đồng vị với $\widehat{xOy}$ (vì $AB\parallel Ox$) nên bằng ${{a}}^\circ$.}}
\loigiai{$AB\parallel Ox$ nên $\widehat{ABy}=\widehat{xOy}={{a}}^\circ$ (đồng vị), suy ra $\widehat{OBA}=180^\circ-{{a}}^\circ={{180-a}}^\circ$ (kề bù). Tương tự, $AC\parallel Oy$ nên $\widehat{OCA}={{180-a}}^\circ$. Đường thẳng $AB$ cắt hai đường thẳng song song $AC$, $OB$; hai góc $\widehat{BAC}$, $\widehat{OBA}$ nằm cùng phía đối với $AB$ (giữa hai đường thẳng đó) nên bù nhau, do đó $\widehat{BAC}=180^\circ-{{180-a}}^\circ={{a}}^\circ$.}
\end{extf}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ d = ngaunhien(30, 85)
Tia $Oz$ nằm giữa hai tia $Ox$, $Oy$. Tia $Om$ là tia phân giác của $\widehat{xOz}$, tia $On$ là tia phân giác của $\widehat{zOy}$, $\widehat{mOn}={{d}}^\circ$. Tính số đo $\widehat{xOy}$ (đơn vị: độ).
\goiy{$\widehat{mOn}=\widehat{mOz}+\widehat{zOn}$. Mỗi góc này bằng nửa góc nào?}
\shortans{{{2*d}}}
\saithuong{{{d}}}{Đó là $\widehat{mOn}$. Mỗi phần của nó chỉ bằng nửa $\widehat{xOz}$ hoặc nửa $\widehat{zOy}$.}
\loigiai{$\widehat{mOn}=\widehat{mOz}+\widehat{zOn}=\dfrac{1}{2}\widehat{xOz}+\dfrac{1}{2}\widehat{zOy}=\dfrac{1}{2}\widehat{xOy}$. Vậy $\widehat{xOy}=2\cdot{{d}}^\circ={{2*d}}^\circ$.}
\end{exfb}

\begin{exfb}
%@ n = ngaunhien(3, 6)
Có ${{n}}$ đường thẳng đôi một song song. Đường thẳng $c$ cắt cả ${{n}}$ đường thẳng đó. Có bao nhiêu cặp góc so le trong (mỗi góc có đỉnh là giao điểm của $c$ với một trong ${{n}}$ đường thẳng)?
\goiy{Xét từng cặp hai đường thẳng song song, không chỉ hai đường liền nhau.}
\shortans{{{n*(n-1)}}}
\saithuong{{{2*(n-1)}}}{Mới đếm cho từng hai đường thẳng liền nhau. Hai đường thẳng bất kì trong số đó cũng tạo với $c$ hai cặp góc so le trong.}
\saithuong{{{n*(n-1)/2}}}{Đó là số cặp đường thẳng. Mỗi cặp đường thẳng cho hai cặp góc so le trong.}
\loigiai{Mỗi cặp hai đường thẳng bị $c$ cắt tạo ra $2$ cặp góc so le trong. Có $\dfrac{{{n}}\cdot{{n-1}}}{2}={{n*(n-1)/2}}$ cặp đường thẳng, nên có ${{n*(n-1)/2}}\cdot 2={{n*(n-1)}}$ cặp góc so le trong.}
\end{exfb}

\begin{ex}
%@ p = ngaunhien(50, 80)
Đường thẳng $c$ cắt hai đường thẳng $a$, $b$ tại $A$, $B$; $M\in a$, $N\in b$ nằm khác phía đối với $c$, $\widehat{MAB}={{p}}^\circ$, $\widehat{ABN}={{180-p}}^\circ$. Bạn Tú kết luận “$a\parallel b$ vì hai góc có tổng $180^\circ$”. Nhận xét nào đúng?
\goiy{Hai góc này ở vị trí nào? Nếu $a\parallel b$ thì chúng phải thế nào?}
\choice{\True Tú sai, $a$ và $b$ cắt nhau}
{Tú đúng \sai{$M$, $N$ khác phía nên đây là cặp góc so le trong; muốn $a\parallel b$ cần chúng bằng nhau, mà ${{p}}^\circ\ne{{180-p}}^\circ$.}}
{Chưa đủ dữ kiện để biết $a$, $b$ song song hay cắt nhau \sai{Nếu $a\parallel b$ thì cặp góc so le trong này phải bằng nhau. Chúng không bằng nhau nên $a$ cắt $b$.}}
{Tú sai, $a\perp b$ \sai{Không có dữ kiện nào cho góc giữa $a$ và $b$ là góc vuông.}}
\loigiai{$\widehat{MAB}$ và $\widehat{ABN}$ là cặp góc so le trong, ${{p}}^\circ\ne{{180-p}}^\circ$. Nếu $a\parallel b$ thì chúng bằng nhau, vô lí. Vậy $a$ và $b$ cắt nhau; Tú nhầm với trường hợp hai góc nằm cùng phía.}
\end{ex}
$ltt$, 302, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c3')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c4-kho-thi-dau-chuong-4-tam-giac-bang-nhau-dot-1', 'Kho Thi đấu · Chương 4. Tam giác bằng nhau · đợt 1', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Tam giác bằng nhau · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
%@ a = ngaunhien(30, 70)
%@ b = ngaunhien(30, 70)
%@ dieukien: a + b != 90 && a + b != 95 && 2*a + b != 180
Bộ ba số đo nào sau đây có thể là số đo ba góc của một tam giác?
\choice{\True ${{a}}^\circ$; ${{b}}^\circ$; ${{180-a-b}}^\circ$}
{${{a}}^\circ$; ${{b}}^\circ$; ${{a+b}}^\circ$ \sai{Tổng ba số đo là ${{2*(a+b)}}^\circ$, khác $180^\circ$.}}
{${{a}}^\circ$; ${{b}}^\circ$; ${{180-a}}^\circ$ \sai{Tổng ba số đo là ${{180+b}}^\circ$, vượt quá $180^\circ$.}}
{${{a}}^\circ$; ${{b}}^\circ$; ${{190-a-b}}^\circ$ \sai{Tổng ba số đo là $190^\circ$, khác $180^\circ$.}}
\loigiai{Tổng ba góc của một tam giác bằng $180^\circ$. Chỉ có ${{a}}^\circ+{{b}}^\circ+{{180-a-b}}^\circ=180^\circ$.}
\end{ex}

\begin{ex}
Trong một tam giác cân, góc nào có thể là góc tù?
\choice{\True Chỉ góc ở đỉnh}
{Chỉ góc ở đáy \sai{Hai góc ở đáy bằng nhau; nếu chúng tù thì tổng hai góc đã vượt $180^\circ$.}}
{Cả góc ở đỉnh và góc ở đáy \sai{Góc ở đáy không thể tù vì hai góc ở đáy bằng nhau, tổng phải nhỏ hơn $180^\circ$.}}
{Không góc nào \sai{Góc ở đỉnh có thể tù, ví dụ góc ở đỉnh $120^\circ$, mỗi góc ở đáy $30^\circ$.}}
\loigiai{Hai góc ở đáy bằng nhau và có tổng nhỏ hơn $180^\circ$, nên mỗi góc ở đáy nhỏ hơn $90^\circ$. Chỉ góc ở đỉnh có thể tù.}
\end{ex}

\begin{ex}
Mỗi tam giác có ít nhất bao nhiêu góc nhọn?
\choice{\True $2$}
{$1$ \sai{Nếu chỉ có một góc nhọn thì hai góc còn lại đều không nhỏ hơn $90^\circ$, tổng ba góc đã vượt $180^\circ$.}}
{$3$ \sai{Tam giác vuông hoặc tam giác tù chỉ có hai góc nhọn.}}
{$0$ \sai{Tổng ba góc bằng $180^\circ$ nên không thể có hai góc từ $90^\circ$ trở lên.}}
\loigiai{Một tam giác có nhiều nhất một góc vuông hoặc tù (hai góc như vậy đã có tổng ít nhất $180^\circ$). Vậy có ít nhất $2$ góc nhọn.}
\end{ex}

\begin{ex}
Hai tam giác vuông có thêm điều kiện nào sau đây thì CHƯA chắc bằng nhau?
\choice{\True Hai góc nhọn bằng nhau từng đôi một}
{Hai cạnh góc vuông bằng nhau từng đôi một \sai{Đây là trường hợp hai cạnh góc vuông, hai tam giác bằng nhau.}}
{Cạnh huyền và một góc nhọn bằng nhau từng đôi một \sai{Đây là trường hợp cạnh huyền – góc nhọn, hai tam giác bằng nhau.}}
{Cạnh huyền và một cạnh góc vuông bằng nhau từng đôi một \sai{Đây là trường hợp cạnh huyền – cạnh góc vuông, hai tam giác bằng nhau.}}
\loigiai{Phóng to một tam giác vuông được tam giác vuông khác có các góc như cũ nhưng cạnh dài hơn. Chỉ biết các góc bằng nhau thì chưa đủ.}
\end{ex}

\begin{ex}
Tam giác $ABC$ cân tại $A$. Đường trung trực của đoạn thẳng $BC$ luôn đi qua điểm nào?
\choice{\True Điểm $A$}
{Điểm $B$ \sai{Đường trung trực của $BC$ đi qua trung điểm của $BC$ và vuông góc với $BC$, không đi qua $B$.}}
{Trung điểm của $AB$ \sai{Trung điểm của $AB$ nói chung không cách đều $B$ và $C$.}}
{Không đi qua đỉnh nào của tam giác \sai{$AB=AC$ nên $A$ cách đều $B$, $C$, do đó $A$ nằm trên đường trung trực của $BC$.}}
\loigiai{Tam giác $ABC$ cân tại $A$ nên $AB=AC$. Điểm cách đều hai đầu mút của đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó, nên $A$ thuộc đường trung trực của $BC$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(5, 20)
%@ b = ngaunhien(3, 25)
%@ dieukien: b < 2*a && b != a && b != 2*a - b
Tam giác $ABC$ cân tại $A$ có chu vi ${{2*a+b}}$ cm và cạnh đáy $BC={{b}}$ cm. Tính độ dài $AB$ (đơn vị: cm).
\shortans{{{a}}}
\saithuong{{{2*a}}}{Đó là tổng hai cạnh bên $AB+AC$. Hai cạnh bên bằng nhau nên mỗi cạnh bằng một nửa.}
\loigiai{$AB+AC={{2*a+b}}-{{b}}={{2*a}}$ (cm). Vì $AB=AC$ nên $AB={{2*a}}:2={{a}}$ (cm).}
\end{exfb}

\man{2}{Thông hiểu}

\begin{exfb}
%@ x = ngaunhien(25, 80)
%@ dieukien: x != 60
Điểm $M$ nằm trên đường trung trực của đoạn thẳng $AB$ ($M$ không thuộc $AB$), $\widehat{MAB}={{x}}^\circ$. Tính số đo $\widehat{AMB}$ (đơn vị: độ).
\shortans{{{180-2*x}}}
\saithuong{{{x}}}{Đó là $\widehat{MBA}$ (bằng $\widehat{MAB}$). Góc cần tìm là góc ở đỉnh $M$.}
\saithuong{{{180-x}}}{Tam giác $MAB$ có hai góc ở đáy cùng bằng ${{x}}^\circ$, phải trừ cả hai.}
\loigiai{$M$ thuộc đường trung trực của $AB$ nên $MA=MB$, tam giác $MAB$ cân tại $M$. Do đó $\widehat{MBA}=\widehat{MAB}={{x}}^\circ$ và $\widehat{AMB}=180^\circ-2\cdot{{x}}^\circ={{180-2*x}}^\circ$.}
\end{exfb}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{Hai tam giác có ba góc bằng nhau từng đôi một thì bằng nhau. \sai{Phóng to một tam giác được tam giác có ba góc như cũ nhưng các cạnh dài hơn.}}
{Hai tam giác có chu vi bằng nhau thì bằng nhau. \sai{Tam giác có ba cạnh $3$, $4$, $5$ và tam giác có ba cạnh $4$, $4$, $4$ cùng chu vi $12$ nhưng không bằng nhau.}}
{\True Hai tam giác bằng nhau thì có chu vi bằng nhau.}
{\True Hai tam giác vuông có hai cạnh góc vuông bằng nhau từng đôi một thì bằng nhau.}
\loigiai{Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau nên chu vi bằng nhau, nhưng điều ngược lại sai. Ba góc bằng nhau cũng chưa đủ. Hai cạnh góc vuông bằng nhau là một trường hợp bằng nhau của tam giác vuông.}
\end{extf}

\begin{ex}
%@ b = ngaunhien(50, 80)
%@ dieukien: b != 60
Tam giác $ABC$ cân tại $A$ có $\widehat{B}={{b}}^\circ$. Kẻ $BH$ vuông góc với $AC$ tại $H$ ($H$ nằm trên cạnh $AC$). Số đo $\widehat{HBC}$ là
\choice{\True ${{90-b}}^\circ$}
{${{b}}^\circ$ \sai{Đó là $\widehat{ABC}$. $\widehat{HBC}$ nằm trong tam giác $HBC$ vuông tại $H$.}}
{${{180-2*b}}^\circ$ \sai{Đó là $\widehat{A}$.}}
{${{2*b-90}}^\circ$ \sai{Đó là $\widehat{ABH}$, tính trong tam giác $ABH$ vuông tại $H$.}}
\loigiai{$\widehat{C}=\widehat{B}={{b}}^\circ$. Tam giác $HBC$ vuông tại $H$ nên $\widehat{HBC}=90^\circ-\widehat{C}={{90-b}}^\circ$.}
\end{ex}

\begin{exmatch}
Hai tam giác $ABC$ và $DEF$ có các cặp yếu tố bằng nhau như sau. Nối mỗi dữ kiện với trường hợp để kết luận $\triangle ABC=\triangle DEF$.
\pair{$AB=DE$, $BC=EF$, $CA=FD$}{c.c.c}
\pair{$AB=DE$, $\widehat{B}=\widehat{E}$, $BC=EF$}{c.g.c}
\pair{$\widehat{B}=\widehat{E}$, $BC=EF$, $\widehat{C}=\widehat{F}$}{g.c.g}
\pair{$\widehat{A}=\widehat{D}=90^\circ$, $BC=EF$, $AB=DE$}{cạnh huyền – cạnh góc vuông}
\loigiai{Ba cặp cạnh: c.c.c. Hai cạnh và góc xen giữa ($\widehat{B}$ xen giữa $AB$, $BC$): c.g.c. Một cạnh và hai góc kề ($\widehat{B}$, $\widehat{C}$ kề $BC$): g.c.g. Hai tam giác vuông có cạnh huyền $BC=EF$ và cạnh góc vuông $AB=DE$: cạnh huyền – cạnh góc vuông.}
\end{exmatch}

\begin{ex}
Nếu $\triangle ABC=\triangle ACB$ thì
\choice{\True tam giác $ABC$ cân tại $A$}
{tam giác $ABC$ cân tại $B$ \sai{$B$ ứng với $C$ nên cạnh $AB$ ứng với $AC$, tức là $AB=AC$; tam giác cân tại $A$.}}
{tam giác $ABC$ vuông tại $A$ \sai{Đẳng thức chỉ cho $AB=AC$ và $\widehat{B}=\widehat{C}$, không cho góc vuông.}}
{cách viết sai vì một tam giác không thể bằng chính nó \sai{Mỗi tam giác bằng chính nó. Ở đây đỉnh $B$ ứng với $C$, cho biết thêm $AB=AC$.}}
\loigiai{$\triangle ABC=\triangle ACB$ cho $A\leftrightarrow A$, $B\leftrightarrow C$, $C\leftrightarrow B$, nên $AB=AC$ (cạnh tương ứng). Vậy tam giác $ABC$ cân tại $A$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(3, 15)
Tam giác $ABC$ vuông tại $A$ và tam giác $ABD$ vuông tại $A$, hai điểm $C$, $D$ nằm khác phía đối với đường thẳng $AB$, $\widehat{ABC}=\widehat{ABD}$ và $AC={{a}}$ cm. Tính độ dài $CD$ (đơn vị: cm).
\shortans{{{2*a}}}
\saithuong{{{a}}}{Đó là $AC$ (hoặc $AD$). $CD$ gồm cả hai đoạn $AC$ và $AD$.}
\loigiai{Hai tam giác vuông $ABC$, $ABD$ có cạnh góc vuông $AB$ chung và góc nhọn kề $\widehat{ABC}=\widehat{ABD}$ nên $\triangle ABC=\triangle ABD$, suy ra $AD=AC={{a}}$ cm. Vì $AC\perp AB$, $AD\perp AB$ và $C$, $D$ khác phía đối với $AB$ nên $C$, $A$, $D$ thẳng hàng, $A$ nằm giữa $C$ và $D$. Vậy $CD={{a}}+{{a}}={{2*a}}$ (cm).}
\end{exfb}

\man{3}{Vận dụng}

\begin{exfb}
%@ k = ngaunhien(15, 70)
%@ dieukien: k != 30
Tam giác $ABC$ có $\widehat{A}={{2*k}}^\circ$. Tia phân giác của $\widehat{B}$ và tia phân giác của $\widehat{C}$ cắt nhau tại $I$. Tính số đo $\widehat{BIC}$ (đơn vị: độ).
\shortans{{{90+k}}}
\saithuong{{{90-k}}}{Đó là $\widehat{IBC}+\widehat{ICB}$. Còn phải lấy $180^\circ$ trừ đi.}
\saithuong{{{180-2*k}}}{Đó là $\widehat{B}+\widehat{C}$.}
\loigiai{$\widehat{B}+\widehat{C}=180^\circ-{{2*k}}^\circ={{180-2*k}}^\circ$ nên $\widehat{IBC}+\widehat{ICB}={{90-k}}^\circ$. Trong tam giác $IBC$, $\widehat{BIC}=180^\circ-{{90-k}}^\circ={{90+k}}^\circ$.}
\end{exfb}

\begin{extf}
%@ x = ngaunhien(20, 70)
%@ dieukien: x != 45
Tam giác $ABC$ vuông tại $A$ và tam giác $DEF$ vuông tại $D$ có $BC=EF$, $\widehat{B}={{x}}^\circ$, $\widehat{F}={{90-x}}^\circ$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\widehat{E}={{x}}^\circ$}
{\True $\triangle ABC=\triangle DEF$ (cạnh huyền – góc nhọn)}
{$\triangle ABC=\triangle DFE$ \sai{$\widehat{B}={{x}}^\circ$ ứng với $\widehat{E}={{x}}^\circ$, không ứng với $\widehat{F}={{90-x}}^\circ$.}}
{\True $AC=DF$}
\loigiai{Tam giác $DEF$ vuông tại $D$ nên $\widehat{E}=90^\circ-{{90-x}}^\circ={{x}}^\circ=\widehat{B}$. Hai tam giác vuông có cạnh huyền $BC=EF$ và góc nhọn $\widehat{B}=\widehat{E}$ nên $\triangle ABC=\triangle DEF$, suy ra $AC=DF$.}
\end{extf}

\begin{extf}
%@ k = ngaunhien(15, 70)
%@ dieukien: k != 45
Tam giác $ABC$ cân tại $A$ có $\widehat{BAC}={{2*k}}^\circ$, $M$ là trung điểm của $BC$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\triangle ABM=\triangle ACM$}
{\True $\widehat{BAM}={{k}}^\circ$}
{\True $AM\perp BC$}
{$\widehat{ABM}={{k}}^\circ$ \sai{$\widehat{ABM}=\dfrac{180^\circ-{{2*k}}^\circ}{2}={{90-k}}^\circ$.}}
\loigiai{$AB=AC$, $MB=MC$, $AM$ chung nên $\triangle ABM=\triangle ACM$ (c.c.c). Suy ra $\widehat{BAM}=\widehat{CAM}={{k}}^\circ$ và $\widehat{AMB}=\widehat{AMC}$; hai góc này kề bù nên mỗi góc $90^\circ$, tức là $AM\perp BC$. $\widehat{ABM}=\dfrac{180^\circ-{{2*k}}^\circ}{2}={{90-k}}^\circ$.}
\end{extf}

\begin{exsd}
Cho $\widehat{xOy}$ (khác góc bẹt). Trên tia $Ox$ lấy hai điểm $A$, $C$, trên tia $Oy$ lấy hai điểm $B$, $D$ sao cho $OA=OB$, $OC=OD$. Chứng minh $AD=BC$.
\begin{tikzpicture}
\coordinate (O) at (0,0);
\coordinate (A) at (2,0);
\coordinate (C) at (4,0);
\coordinate (B) at (1.53,1.29);
\coordinate (D) at (3.06,2.57);
\draw (O)--(5,0) node[right]{$x$};
\draw (O)--(3.6,3.02) node[above]{$y$};
\draw (A)--(D);
\draw (B)--(C);
\fill (O) circle (1.5pt) node[left]{$O$};
\fill (A) circle (1.5pt) node[below]{$A$};
\fill (C) circle (1.5pt) node[below]{$C$};
\fill (B) circle (1.5pt) node[above left]{$B$};
\fill (D) circle (1.5pt) node[above left]{$D$};
\end{tikzpicture}
\nut{1}{$AD=BC$}{hai cạnh tương ứng}
\nut{2}[1]{$\triangle OAD=\triangle OBC$}{c.g.c}
\nut{3}[2]{$OA=OB$}{giả thiết}
\nut{4}[2]{$\widehat{O}$ là góc chung}{}
\nut{5}[2]{$OD=OC$}{giả thiết}
\an{2,4}
\anly{2}
\nhieu{$\triangle OAD=\triangle OCB$}{$A$ ứng với $B$ (vì $OA=OB$), $D$ ứng với $C$. Phải viết $\triangle OAD=\triangle OBC$.}
\nhieu{$\widehat{OAD}=\widehat{OBC}$}{Đó là hệ quả khi đã có hai tam giác bằng nhau, không phải điều kiện để chứng minh chúng bằng nhau.}
\nhieuly{c.c.c}{Chưa biết $AD=BC$ (đó là điều phải chứng minh) nên không dùng được c.c.c.}
\nhieuly{g.c.g}{Mới có một cặp góc bằng nhau là $\widehat{O}$.}
\loigiai{Xét $\triangle OAD$ và $\triangle OBC$ có $OA=OB$, $\widehat{O}$ chung, $OD=OC$. Góc $\widehat{O}$ xen giữa hai cạnh nên $\triangle OAD=\triangle OBC$ (c.g.c), suy ra $AD=BC$.}
\end{exsd}

\begin{ex}
Tứ giác $ABCD$ có $AB=AD$, $CB=CD$; hai đường chéo $AC$, $BD$ cắt nhau tại $O$ (hình). Từ giả thiết, chứng minh được bao nhiêu cặp tam giác bằng nhau trên hình?
\begin{tikzpicture}
\coordinate (A) at (0,2.4);
\coordinate (B) at (-1.8,0);
\coordinate (C) at (0,-1.2);
\coordinate (D) at (1.8,0);
\coordinate (O) at (0,0);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (A)--(C);
\draw (B)--(D);
\fill (A) circle (1.5pt) node[above]{$A$};
\fill (B) circle (1.5pt) node[left]{$B$};
\fill (C) circle (1.5pt) node[below]{$C$};
\fill (D) circle (1.5pt) node[right]{$D$};
\node at (0.25,-0.25) {$O$};
\end{tikzpicture}
\choice{\True $3$}
{$1$ \sai{Ngoài $\triangle ABC=\triangle ADC$ còn hai cặp tam giác nhỏ quanh $O$.}}
{$2$ \sai{Từ $\triangle ABC=\triangle ADC$ chứng minh được cả $\triangle ABO=\triangle ADO$ và $\triangle CBO=\triangle CDO$.}}
{$4$ \sai{$\triangle ABD$ và $\triangle CBD$ có $AB\ne CB$ (nói chung) nên không bằng nhau.}}
\loigiai{$\triangle ABC=\triangle ADC$ (c.c.c) nên $\widehat{BAO}=\widehat{DAO}$, $\widehat{BCO}=\widehat{DCO}$. Khi đó $\triangle ABO=\triangle ADO$ (c.g.c) và $\triangle CBO=\triangle CDO$ (c.g.c). Có $3$ cặp.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
Cho hình vẽ, $Ax\parallel By$ (hai tia $Ax$, $By$ nằm cùng phía đối với đường thẳng $AB$). Tia phân giác của $\widehat{xAB}$ và tia phân giác của $\widehat{ABy}$ cắt nhau tại $C$. Số đo $\widehat{ACB}$ là
\begin{tikzpicture}
\coordinate (A) at (0.8,2.4);
\coordinate (B) at (0,0);
\coordinate (C) at (1.67,1.2);
\draw (A)--(4.6,2.4) node[right]{$x$};
\draw (B)--(4.6,0) node[right]{$y$};
\draw (A)--(B);
\draw (A)--(C)--(B);
\fill (A) circle (1.5pt) node[above]{$A$};
\fill (B) circle (1.5pt) node[below]{$B$};
\fill (C) circle (1.5pt) node[right]{$C$};
\end{tikzpicture}
\goiy{Tính tổng $\widehat{xAB}+\widehat{ABy}$ trước.}
\choice{\True $90^\circ$}
{$45^\circ$ \sai{$\widehat{CAB}+\widehat{CBA}=90^\circ$. Góc $\widehat{ACB}$ bằng $180^\circ$ trừ tổng đó, không phải một nửa của nó.}}
{$60^\circ$ \sai{Không có lí do để ba góc của tam giác $ABC$ bằng nhau.}}
{Chưa đủ dữ kiện vì chưa biết số đo $\widehat{xAB}$ \sai{Dù $\widehat{xAB}$ bằng bao nhiêu, $\widehat{xAB}+\widehat{ABy}$ luôn bằng $180^\circ$ nên kết quả không đổi.}}
\loigiai{$Ax\parallel By$ và hai góc $\widehat{xAB}$, $\widehat{ABy}$ nằm cùng phía đối với $AB$ nên $\widehat{xAB}+\widehat{ABy}=180^\circ$ (góc kề bù với $\widehat{xAB}$ và $\widehat{ABy}$ là hai góc so le trong nên bằng nhau). Do đó $\widehat{CAB}+\widehat{CBA}=90^\circ$. Trong tam giác $ABC$, $\widehat{ACB}=180^\circ-90^\circ=90^\circ$.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(10, 25)
%@ dieukien: k != 18
Tam giác $ABC$ cân tại $A$ có $\widehat{A}={{2*k}}^\circ$. Trên cạnh $AC$ lấy điểm $D$ sao cho $BD=BC$. Tính số đo $\widehat{ABD}$ (đơn vị: độ).
\goiy{Tam giác $BDC$ cân tại đỉnh nào?}
\shortans{{{90-3*k}}}
\saithuong{{{2*k}}}{Đó là $\widehat{DBC}$. Góc cần tìm là $\widehat{ABC}-\widehat{DBC}$.}
\loigiai{$\widehat{ABC}=\widehat{C}=\dfrac{180^\circ-{{2*k}}^\circ}{2}={{90-k}}^\circ$. Tam giác $BDC$ cân tại $B$ nên $\widehat{BDC}=\widehat{C}={{90-k}}^\circ$, suy ra $\widehat{DBC}=180^\circ-2\cdot{{90-k}}^\circ={{2*k}}^\circ$. Vậy $\widehat{ABD}={{90-k}}^\circ-{{2*k}}^\circ={{90-3*k}}^\circ$.}
\end{exfb}

\begin{exfb}
%@ j = ngaunhien(5, 30)
Tam giác $ABC$ có $\widehat{B}-\widehat{C}={{2*j}}^\circ$. Tia phân giác của $\widehat{A}$ cắt $BC$ tại $D$. Tính $\widehat{ADC}-\widehat{ADB}$ (đơn vị: độ).
\goiy{Tính mỗi góc $\widehat{ADC}$, $\widehat{ADB}$ theo $\widehat{B}$ (hoặc $\widehat{C}$) và $\dfrac{1}{2}\widehat{A}$.}
\shortans{{{2*j}}}
\saithuong{{{j}}}{Tia phân giác chia đôi $\widehat{A}$, không chia đôi hiệu $\widehat{B}-\widehat{C}$.}
\loigiai{Trong tam giác $ADC$, $\widehat{ADC}=180^\circ-\widehat{C}-\dfrac{1}{2}\widehat{A}$. Trong tam giác $ADB$, $\widehat{ADB}=180^\circ-\widehat{B}-\dfrac{1}{2}\widehat{A}$. Trừ vế theo vế được $\widehat{ADC}-\widehat{ADB}=\widehat{B}-\widehat{C}={{2*j}}^\circ$.}
\end{exfb}
$ltt$, 401, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c4-kho-thi-dau-chuong-4-tam-giac-bang-nhau-dot-2', 'Kho Thi đấu · Chương 4. Tam giác bằng nhau · đợt 2', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Tam giác bằng nhau · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
%@ a = ngaunhien(4, 9)
%@ b = ngaunhien(4, 9)
%@ c = ngaunhien(4, 9)
%@ d = ngaunhien(4, 9)
%@ dieukien: c != d && a + b > c && a + c > b && b + c > a && a + b > d && a + d > b && b + d > a
Hai tam giác $ABC$ và $DEF$ có $AB=DE={{a}}$ cm, $BC=EF={{b}}$ cm, $CA={{c}}$ cm, $FD={{d}}$ cm. Kết luận nào đúng?
\choice{\True Hai tam giác đó không bằng nhau}
{$\triangle ABC=\triangle DEF$ (c.c.c) \sai{Trường hợp c.c.c cần cả ba cặp cạnh bằng nhau, mà $CA\ne FD$.}}
{$\triangle ABC=\triangle DEF$ (c.g.c) \sai{Đề không cho cặp góc nào bằng nhau.}}
{Chưa đủ dữ kiện để kết luận \sai{Hai tam giác bằng nhau thì ba cạnh của tam giác này bằng ba cạnh của tam giác kia. Bộ ba cạnh ở đây khác nhau nên đã kết luận được.}}
\loigiai{Ba cạnh của hai tam giác là ${{a}}$, ${{b}}$, ${{c}}$ và ${{a}}$, ${{b}}$, ${{d}}$ (cm), với ${{c}}\ne{{d}}$. Không có cách ghép đỉnh nào để ba cặp cạnh tương ứng bằng nhau, nên hai tam giác không bằng nhau.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Trong một tam giác cân, hai góc ở đáy bằng nhau.}
{\True Tam giác có hai góc bằng nhau là tam giác cân.}
{\True Góc ở đáy của một tam giác cân luôn là góc nhọn.}
{Góc ở đỉnh của một tam giác cân luôn là góc nhọn. \sai{Góc ở đỉnh có thể vuông hoặc tù, ví dụ góc ở đỉnh $120^\circ$, mỗi góc ở đáy $30^\circ$.}}
\loigiai{Hai góc ở đáy bằng nhau và có tổng nhỏ hơn $180^\circ$ nên mỗi góc nhỏ hơn $90^\circ$. Góc ở đỉnh thì có thể nhọn, vuông hoặc tù.}
\end{extf}

\begin{exfb}
%@ s = ngaunhien(60, 150)
%@ dieukien: s != 90
Cho $\triangle ABC=\triangle DEF$ và $\widehat{D}+\widehat{E}={{s}}^\circ$. Tính số đo $\widehat{C}$ (đơn vị: độ).
\shortans{{{180-s}}}
\saithuong{{{s}}}{Đó là $\widehat{A}+\widehat{B}$. Góc $\widehat{C}$ là phần còn lại của $180^\circ$.}
\loigiai{Trong tam giác $DEF$, $\widehat{F}=180^\circ-{{s}}^\circ={{180-s}}^\circ$. $\widehat{C}$ tương ứng với $\widehat{F}$ nên $\widehat{C}={{180-s}}^\circ$.}
\end{exfb}

\begin{ex}
Điểm $M$ thuộc đường trung trực của đoạn thẳng $AB$ và $M$ nằm trên đường thẳng $AB$. Khi đó $M$ là
\choice{\True trung điểm của đoạn thẳng $AB$}
{điểm $A$ \sai{$M$ cách đều $A$, $B$; nếu $M$ trùng $A$ thì $MA=0$ còn $MB=AB\ne 0$.}}
{một điểm bất kì của đoạn $AB$ \sai{Đường trung trực cắt đường thẳng $AB$ tại đúng một điểm.}}
{không có điểm nào như vậy \sai{Đường trung trực vuông góc với $AB$ tại trung điểm, nên luôn cắt $AB$.}}
\loigiai{Đường trung trực của $AB$ vuông góc với $AB$ tại trung điểm của $AB$. Giao điểm của nó với đường thẳng $AB$ chính là trung điểm đó.}
\end{ex}

\begin{ex}
Tam giác $ABC$ vuông tại $A$ có $AB=AC$. Số đo $\widehat{B}$ là
\choice{\True $45^\circ$}
{$90^\circ$ \sai{Góc vuông là $\widehat{A}$. Hai góc còn lại là góc nhọn.}}
{$60^\circ$ \sai{$\widehat{B}+\widehat{C}=90^\circ$ và $\widehat{B}=\widehat{C}$ nên mỗi góc $45^\circ$.}}
{$30^\circ$ \sai{$\widehat{B}=\widehat{C}$ (tam giác cân tại $A$), không có góc nào gấp đôi góc kia.}}
\loigiai{$AB=AC$ nên tam giác cân tại $A$, $\widehat{B}=\widehat{C}$. Mà $\widehat{B}+\widehat{C}=90^\circ$ nên $\widehat{B}=45^\circ$.}
\end{ex}

\begin{exmatch}
Tam giác $ABC$ vuông tại $A$, tam giác $DEF$ vuông tại $D$. Nối mỗi dữ kiện thêm với trường hợp bằng nhau tương ứng.
\pair{$AB=DE$, $AC=DF$}{hai cạnh góc vuông}
\pair{$BC=EF$, $\widehat{B}=\widehat{E}$}{cạnh huyền – góc nhọn}
\pair{$BC=EF$, $AC=DF$}{cạnh huyền – cạnh góc vuông}
\pair{$AB=DE$, $\widehat{B}=\widehat{E}$}{cạnh góc vuông và góc nhọn kề}
\loigiai{$BC$, $EF$ là cạnh huyền; $AB$, $AC$, $DE$, $DF$ là cạnh góc vuông. $\widehat{B}$ kề cạnh góc vuông $AB$, $\widehat{E}$ kề cạnh góc vuông $DE$.}
\end{exmatch}

\man{2}{Thông hiểu}

\begin{ex}
Tam giác $ABC$ có $AB=BC=CA$. Số đo $\widehat{A}$ là
\choice{\True $60^\circ$}
{$90^\circ$ \sai{Ba góc bằng nhau, tổng $180^\circ$, nên mỗi góc $60^\circ$.}}
{$45^\circ$ \sai{$45^\circ$ là góc ở đáy của tam giác vuông cân, không phải ở đây.}}
{Chưa tính được \sai{$AB=AC$ nên $\widehat{B}=\widehat{C}$; $BA=BC$ nên $\widehat{A}=\widehat{C}$. Ba góc bằng nhau.}}
\loigiai{$AB=AC$ nên $\widehat{B}=\widehat{C}$; $BA=BC$ nên $\widehat{A}=\widehat{C}$. Ba góc bằng nhau và có tổng $180^\circ$, nên $\widehat{A}=60^\circ$.}
\end{ex}

\begin{exfb}
%@ h = ngaunhien(2, 9)
Tam giác $ABC$ có $AC={{2*h}}$ cm, $M$ là trung điểm của $BC$. Tia $AM$ cắt đường thẳng đi qua $B$ và song song với $AC$ tại $E$. Tính độ dài $BE$ (đơn vị: cm).
\shortans{{{2*h}}}
\saithuong{{{h}}}{$BE$ không phải nửa $AC$. Hai tam giác $MAC$ và $MEB$ bằng nhau nên $BE=AC$.}
\loigiai{Xét $\triangle MAC$ và $\triangle MEB$ có $\widehat{MCA}=\widehat{MBE}$ (so le trong, $BE\parallel AC$), $MC=MB$, $\widehat{AMC}=\widehat{EMB}$ (đối đỉnh). Vậy $\triangle MAC=\triangle MEB$ (g.c.g), suy ra $BE=AC={{2*h}}$ cm.}
\end{exfb}

\begin{ex}
%@ p = ngaunhien(30, 70)
%@ r = ngaunhien(40, 90)
%@ dieukien: p + r <= 150 && 2*p + r != 180 && p + r != 90 && 2*r + p != 180
Cho hình vẽ, đường thẳng $MN$ đi qua đỉnh $A$ của tam giác $ABC$ và song song với $BC$. Biết $\widehat{MAB}={{p}}^\circ$, $\widehat{BAC}={{r}}^\circ$. Số đo $\widehat{ACB}$ là
\begin{tikzpicture}
\coordinate (M) at (0.2,2);
\coordinate (A) at (1.6,2);
\coordinate (N) at (4.2,2);
\coordinate (B) at (0.6,0);
\coordinate (C) at (3.8,0);
\draw (-0.3,2)--(4.6,2);
\draw (A)--(B)--(C)--cycle;
\fill (M) circle (1.5pt) node[above]{$M$};
\fill (A) circle (1.5pt) node[above]{$A$};
\fill (N) circle (1.5pt) node[above]{$N$};
\fill (B) circle (1.5pt) node[below]{$B$};
\fill (C) circle (1.5pt) node[below]{$C$};
\end{tikzpicture}
\choice{\True ${{180-p-r}}^\circ$}
{${{p}}^\circ$ \sai{Đó là $\widehat{ABC}$ (so le trong với $\widehat{MAB}$).}}
{${{180-r}}^\circ$ \sai{Mới trừ $\widehat{BAC}$, còn phải trừ cả $\widehat{MAB}$.}}
{${{p+r}}^\circ$ \sai{Đó là $\widehat{MAC}$. Góc $\widehat{ACB}$ so le trong với $\widehat{NAC}$.}}
\loigiai{$M$, $A$, $N$ thẳng hàng nên $\widehat{NAC}=180^\circ-{{p}}^\circ-{{r}}^\circ={{180-p-r}}^\circ$. Vì $MN\parallel BC$ nên $\widehat{ACB}=\widehat{NAC}={{180-p-r}}^\circ$ (so le trong).}
\end{ex}

\begin{extf}
Cho $\triangle ABC=\triangle DEF$ và $\triangle DEF=\triangle MNP$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $\triangle ABC=\triangle MNP$}
{\True $BC=NP$}
{\True $\triangle BAC=\triangle NMP$}
{$\triangle ACB=\triangle MNP$ \sai{$C$ ứng với $P$, $B$ ứng với $N$, nên phải viết $\triangle ACB=\triangle MPN$.}}
\loigiai{$A$ ứng với $D$ rồi ứng với $M$; $B$ ứng với $E$ rồi $N$; $C$ ứng với $F$ rồi $P$. Vậy $\triangle ABC=\triangle MNP$, $BC=NP$; đổi thứ tự đỉnh hai vế như nhau thì vẫn đúng.}
\end{extf}

\begin{ex}
Hai điểm phân biệt $M$, $N$ cùng cách đều hai đầu mút của đoạn thẳng $AB$ ($MA=MB$, $NA=NB$). Khẳng định nào đúng?
\choice{\True Đường thẳng $MN$ là đường trung trực của $AB$}
{$MN\parallel AB$ \sai{$M$, $N$ cùng nằm trên đường trung trực của $AB$, mà đường này vuông góc với $AB$.}}
{$M$ là trung điểm của $AB$ \sai{$M$ chỉ cách đều $A$, $B$, chưa chắc nằm trên $AB$.}}
{Đường thẳng $MN$ đi qua $A$ \sai{Đường thẳng $MN$ là đường trung trực, không đi qua $A$.}}
\loigiai{$MA=MB$ nên $M$ thuộc đường trung trực của $AB$; tương tự $N$ cũng thuộc. Hai điểm phân biệt xác định một đường thẳng, nên $MN$ là đường trung trực của $AB$.}
\end{ex}

\begin{exfb}
%@ t = ngaunhien(95, 170)
%@ dieukien: t != 120 && t != 135
Tam giác $ABC$ cân tại $A$. Trên tia đối của tia $CB$ lấy điểm $E$. Biết $\widehat{ACE}={{t}}^\circ$. Tính số đo $\widehat{BAC}$ (đơn vị: độ).
\shortans{{{2*t-180}}}
\saithuong{{{180-t}}}{Đó là góc ở đáy $\widehat{ACB}$. Đề hỏi góc ở đỉnh.}
\saithuong{{{360-2*t}}}{Đó là tổng hai góc ở đáy $\widehat{B}+\widehat{C}$.}
\loigiai{$\widehat{ACB}=180^\circ-{{t}}^\circ={{180-t}}^\circ$ (kề bù) và $\widehat{B}=\widehat{ACB}$. Vậy $\widehat{BAC}=180^\circ-2\cdot{{180-t}}^\circ={{2*t-180}}^\circ$.}
\end{exfb}

\man{3}{Vận dụng}

\begin{exsd}
Cho đoạn thẳng $AB$ có trung điểm $M$. Hai tia $Ax$, $By$ song song, nằm khác phía đối với đường thẳng $AB$. Một đường thẳng qua $M$ cắt $Ax$, $By$ lần lượt tại $C$, $D$. Chứng minh $MC=MD$.
\begin{tikzpicture}
\coordinate (A) at (0,2.2);
\coordinate (B) at (3,0);
\coordinate (M) at (1.5,1.1);
\coordinate (C) at (2.6,2.2);
\coordinate (D) at (0.4,0);
\draw (A)--(4.2,2.2) node[right]{$x$};
\draw (B)--(-1,0) node[left]{$y$};
\draw (A)--(B);
\draw (C)--(D);
\fill (A) circle (1.5pt) node[above left]{$A$};
\fill (B) circle (1.5pt) node[below right]{$B$};
\fill (M) circle (1.5pt) node[right]{$M$};
\fill (C) circle (1.5pt) node[above]{$C$};
\fill (D) circle (1.5pt) node[below]{$D$};
\end{tikzpicture}
\nut{1}{$MC=MD$}{hai cạnh tương ứng}
\nut{2}[1]{$\triangle MAC=\triangle MBD$}{g.c.g}
\nut{3}[2]{$\widehat{MAC}=\widehat{MBD}$}{so le trong, $Ax\parallel By$}
\nut{4}[2]{$MA=MB$}{$M$ là trung điểm của $AB$}
\nut{5}[2]{$\widehat{AMC}=\widehat{BMD}$}{hai góc đối đỉnh}
\an{2,5}
\anly{2,3}
\nhieu{$\triangle MAC=\triangle MDB$}{$A$ ứng với $B$, $C$ ứng với $D$. Phải viết $\triangle MAC=\triangle MBD$.}
\nhieu{$\widehat{MAC}+\widehat{MBD}=180^\circ$}{$Ax\parallel By$ và hai góc này so le trong nên bằng nhau, không bù nhau.}
\nhieuly{c.g.c}{Mới có một cặp cạnh $MA=MB$; hai dữ kiện còn lại là hai cặp góc.}
\nhieuly{đồng vị, $Ax\parallel By$}{$\widehat{MAC}$ và $\widehat{MBD}$ nằm ở hai phía của $AB$, giữa hai tia $Ax$, $By$, đó là cặp góc so le trong.}
\loigiai{Xét $\triangle MAC$ và $\triangle MBD$ có $\widehat{MAC}=\widehat{MBD}$ (so le trong), $MA=MB$, $\widehat{AMC}=\widehat{BMD}$ (đối đỉnh). Cạnh $MA$ kề hai góc $\widehat{MAC}$, $\widehat{AMC}$; cạnh $MB$ kề hai góc $\widehat{MBD}$, $\widehat{BMD}$. Vậy $\triangle MAC=\triangle MBD$ (g.c.g), suy ra $MC=MD$.}
\end{exsd}

\begin{exfb}
%@ b = ngaunhien(25, 50)
%@ c = ngaunhien(25, 60)
%@ dieukien: 180 - 2*b - c >= 10 && 180 - 2*b - c != b
Tam giác $ABC$ có $\widehat{B}={{b}}^\circ$, $\widehat{C}={{c}}^\circ$. Đường trung trực của đoạn thẳng $AB$ cắt cạnh $BC$ tại $D$. Tính số đo $\widehat{DAC}$ (đơn vị: độ).
\shortans{{{180-2*b-c}}}
\saithuong{{{180-b-c}}}{Đó là cả $\widehat{BAC}$. Còn phải trừ $\widehat{DAB}$.}
\saithuong{{{b}}}{Đó là $\widehat{DAB}$.}
\loigiai{$D$ thuộc đường trung trực của $AB$ nên $DA=DB$, tam giác $DAB$ cân tại $D$, $\widehat{DAB}=\widehat{B}={{b}}^\circ$. $\widehat{BAC}=180^\circ-{{b}}^\circ-{{c}}^\circ={{180-b-c}}^\circ$. Vậy $\widehat{DAC}={{180-b-c}}^\circ-{{b}}^\circ={{180-2*b-c}}^\circ$.}
\end{exfb}

\begin{ex}
Tam giác $ABC$ có $AB=BC=CA$. Trên tia đối của tia $CB$ lấy điểm $D$ sao cho $CD=CA$. Số đo $\widehat{BAD}$ là
\choice{\True $90^\circ$}
{$120^\circ$ \sai{Đó là $\widehat{ACD}$.}}
{$30^\circ$ \sai{Đó là $\widehat{CAD}$; còn phải cộng $\widehat{BAC}=60^\circ$.}}
{$60^\circ$ \sai{Đó là $\widehat{BAC}$; còn thiếu $\widehat{CAD}$.}}
\loigiai{Ba cạnh bằng nhau nên $\widehat{ACB}=\widehat{BAC}=60^\circ$. $\widehat{ACD}=180^\circ-60^\circ=120^\circ$. Tam giác $ACD$ cân tại $C$ nên $\widehat{CAD}=\dfrac{180^\circ-120^\circ}{2}=30^\circ$. Vậy $\widehat{BAD}=60^\circ+30^\circ=90^\circ$.}
\end{ex}

\begin{extf}
%@ x = ngaunhien(25, 70)
Tứ giác $ABCD$ (hình) có $AB=CD$, $AD=CB$ và $\widehat{ABD}={{x}}^\circ$. Mỗi khẳng định sau đúng hay sai?
\begin{tikzpicture}
\coordinate (A) at (0,0);
\coordinate (B) at (3.6,0);
\coordinate (C) at (4.6,2);
\coordinate (D) at (1,2);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (B)--(D);
\fill (A) circle (1.5pt) node[below left]{$A$};
\fill (B) circle (1.5pt) node[below right]{$B$};
\fill (C) circle (1.5pt) node[above right]{$C$};
\fill (D) circle (1.5pt) node[above left]{$D$};
\end{tikzpicture}
\choiceTF{\True $\triangle ABD=\triangle CDB$}
{\True $\widehat{CDB}={{x}}^\circ$}
{\True $AB\parallel CD$}
{$\widehat{ABD}+\widehat{CDB}=180^\circ$ \sai{Hai góc này bằng nhau (cùng bằng ${{x}}^\circ$), tổng là ${{2*x}}^\circ$.}}
\loigiai{$AB=CD$, $AD=CB$, $BD$ chung nên $\triangle ABD=\triangle CDB$ (c.c.c), suy ra $\widehat{CDB}=\widehat{ABD}={{x}}^\circ$. Hai góc này so le trong tạo bởi $BD$ với $AB$, $CD$ nên $AB\parallel CD$.}
\end{extf}

\begin{exfb}
%@ b = ngaunhien(30, 70)
%@ m = ngaunhien(5, 25)
%@ dieukien: 180 - 2*b - 2*m >= 10
Tam giác $ABC$ cân tại $A$ có $\widehat{B}={{b}}^\circ$. Trên cạnh $BC$ lấy hai điểm $M$, $N$ sao cho $BM=CN$ và $M$ nằm giữa $B$, $N$. Biết $\widehat{BAM}={{m}}^\circ$. Tính số đo $\widehat{MAN}$ (đơn vị: độ).
\shortans{{{180-2*b-2*m}}}
\saithuong{{{180-2*b-m}}}{Đã trừ $\widehat{BAM}$ nhưng quên $\widehat{CAN}$ cũng bằng ${{m}}^\circ$.}
\loigiai{$AB=AC$, $\widehat{B}=\widehat{C}$, $BM=CN$ nên $\triangle ABM=\triangle ACN$ (c.g.c), suy ra $\widehat{CAN}=\widehat{BAM}={{m}}^\circ$. $\widehat{BAC}=180^\circ-2\cdot{{b}}^\circ={{180-2*b}}^\circ$. Vậy $\widehat{MAN}={{180-2*b}}^\circ-2\cdot{{m}}^\circ={{180-2*b-2*m}}^\circ$.}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{ex}
%@ a = ngaunhien(3, 9)
%@ c = ngaunhien(10, 15)
Hai tam giác $ABC$ và $DEF$ có $\widehat{B}=\widehat{E}=90^\circ$, $AB=DE={{a}}$ cm, $AC=DF={{c}}$ cm. Kết luận nào đúng?
\goiy{Góc vuông ở đỉnh nào? Cạnh nào là cạnh huyền?}
\choice{\True $\triangle ABC=\triangle DEF$ (cạnh huyền – cạnh góc vuông)}
{Chưa kết luận được vì góc bằng nhau không xen giữa hai cạnh \sai{Đây là hai tam giác vuông tại $B$, $E$; $AC$, $DF$ là cạnh huyền, $AB$, $DE$ là cạnh góc vuông, nên dùng được trường hợp cạnh huyền – cạnh góc vuông.}}
{$\triangle ABC=\triangle DEF$ (c.g.c) \sai{Góc vuông $\widehat{B}$ không xen giữa hai cạnh $AB$ và $AC$.}}
{$\triangle ABC=\triangle EDF$ (cạnh huyền – cạnh góc vuông) \sai{Đỉnh góc vuông $B$ ứng với $E$, $A$ ứng với $D$. Phải viết $\triangle ABC=\triangle DEF$.}}
\loigiai{$\widehat{B}=\widehat{E}=90^\circ$ nên $AC$, $DF$ là cạnh huyền và $AB$, $DE$ là cạnh góc vuông. Hai tam giác vuông có cạnh huyền và một cạnh góc vuông bằng nhau nên $\triangle ABC=\triangle DEF$.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(10, 40)
%@ dieukien: k != 45
Tam giác $ABC$ vuông tại $A$ có $\widehat{B}={{2*k}}^\circ$. Trên cạnh $BC$ lấy điểm $D$ sao cho $BD=BA$. Tính số đo $\widehat{DAC}$ (đơn vị: độ).
\goiy{Tam giác $BAD$ cân tại đỉnh nào?}
\shortans{{{k}}}
\saithuong{{{90-k}}}{Đó là $\widehat{BAD}$. Góc cần tìm là $90^\circ-\widehat{BAD}$.}
\loigiai{Tam giác $BAD$ cân tại $B$ nên $\widehat{BAD}=\dfrac{180^\circ-{{2*k}}^\circ}{2}={{90-k}}^\circ$. Vậy $\widehat{DAC}=90^\circ-{{90-k}}^\circ={{k}}^\circ$.}
\end{exfb}

\begin{ex}
Một tam giác cân có một góc gấp đôi một góc khác của nó. Góc ở đỉnh của tam giác đó có thể bằng
\goiy{Xét hai trường hợp: góc ở đỉnh gấp đôi góc ở đáy, hoặc góc ở đáy gấp đôi góc ở đỉnh.}
\choice{\True $90^\circ$ hoặc $36^\circ$}
{chỉ $90^\circ$ \sai{Còn trường hợp góc ở đáy gấp đôi góc ở đỉnh.}}
{chỉ $36^\circ$ \sai{Còn trường hợp góc ở đỉnh gấp đôi góc ở đáy.}}
{$72^\circ$ hoặc $90^\circ$ \sai{$72^\circ$ là góc ở đáy trong trường hợp góc ở đáy gấp đôi góc ở đỉnh.}}
\loigiai{Hai góc ở đáy bằng nhau nên cặp góc gấp đôi phải gồm góc ở đỉnh và một góc ở đáy. Nếu góc ở đỉnh gấp đôi góc ở đáy $d$ thì $4d=180^\circ$, $d=45^\circ$, góc ở đỉnh $90^\circ$. Nếu góc ở đáy gấp đôi góc ở đỉnh $t$ thì $5t=180^\circ$, $t=36^\circ$. Vậy góc ở đỉnh bằng $90^\circ$ hoặc $36^\circ$.}
\end{ex}
$ltt$, 402, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c5-kho-thi-dau-chuong-5-du-lieu-dot-1', 'Kho Thi đấu · Chương 5. Thu thập và biểu diễn dữ liệu · đợt 1', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Thu thập và biểu diễn dữ liệu · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
%@ k = ngaunhien(2, 9)
Một hình tròn được chia thành $20$ hình quạt nhỏ bằng nhau để vẽ biểu đồ hình quạt tròn. Phần "Đọc sách" gồm ${{k}}$ hình quạt nhỏ. Phần "Đọc sách" chiếm bao nhiêu phần trăm?
\choice{\True ${{5*k}}\%$}
{${{k}}\%$ \sai{Mỗi hình quạt nhỏ là $100\%:20=5\%$, không phải $1\%$.}}
{${{10*k}}\%$ \sai{Hình tròn chia $20$ phần nên mỗi phần là $5\%$. Mỗi phần $10\%$ là khi chia $10$ phần.}}
{${{100-5*k}}\%$ \sai{Đó là phần còn lại của hình tròn.}}
\loigiai{Mỗi hình quạt nhỏ chiếm $100\%:20=5\%$. ${{k}}$ hình quạt nhỏ chiếm ${{k}}\cdot 5\%={{5*k}}\%$.}
\end{ex}

\begin{ex}
Biểu đồ đoạn thẳng dưới đây biểu diễn số vé xem kịch lớp 7A bán được từ thứ Hai (T2) đến thứ Sáu (T6).
\begin{tikzpicture}
\draw[->] (0,0) -- (5.5,0);
\draw[->] (0,0) -- (0,3.7) node[above] {\small Số vé};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,1.07) {\small $10$};
\node[left] at (0,2.13) {\small $20$};
\node[left] at (0,3.2) {\small $30$};
\draw[thick, blue] (1,2.13) -- (2,2.67) -- (3,2.67) -- (4,1.92) -- (5,3.2);
\fill[blue] (1,2.13) circle (1.6pt);
\node[below] at (1,2.13) {\small $20$};
\node[below] at (1,0) {\small T2};
\fill[blue] (2,2.67) circle (1.6pt);
\node[above] at (2,2.67) {\small $25$};
\node[below] at (2,0) {\small T3};
\fill[blue] (3,2.67) circle (1.6pt);
\node[above] at (3,2.67) {\small $25$};
\node[below] at (3,0) {\small T4};
\fill[blue] (4,1.92) circle (1.6pt);
\node[below] at (4,1.92) {\small $18$};
\node[below] at (4,0) {\small T5};
\fill[blue] (5,3.2) circle (1.6pt);
\node[above] at (5,3.2) {\small $30$};
\node[below] at (5,0) {\small T6};
\end{tikzpicture}
Trong khoảng nào số vé bán được không đổi?
\choice{\True Từ thứ Ba đến thứ Tư}
{Từ thứ Hai đến thứ Ba \sai{Đoạn này đi lên, số vé tăng từ $20$ lên $25$.}}
{Từ thứ Tư đến thứ Năm \sai{Đoạn này đi xuống, số vé giảm từ $25$ còn $18$.}}
{Từ thứ Năm đến thứ Sáu \sai{Đoạn này đi lên, số vé tăng từ $18$ lên $30$.}}
\loigiai{Đoạn nối hai điểm của thứ Ba và thứ Tư nằm ngang (cùng $25$ vé) nên số vé không đổi.}
\end{ex}

\begin{ex}
Dữ liệu nào sau đây là dữ liệu định tính sắp xếp được theo thứ tự?
\choice{\True Mức độ hài lòng với bữa trưa (rất hài lòng, hài lòng, không hài lòng)}
{Màu sắc yêu thích (đỏ, xanh, vàng) \sai{Đây là dữ liệu định tính nhưng các màu không có thứ tự trước sau.}}
{Cân nặng của các bạn (kg) \sai{Cân nặng là số nên là dữ liệu định lượng.}}
{Nơi sinh của các bạn \sai{Đây là dữ liệu định tính nhưng các nơi sinh không có thứ tự trước sau.}}
\loigiai{Mức độ hài lòng không phải là số nên là dữ liệu định tính, và xếp được từ "không hài lòng" đến "rất hài lòng".}
\end{ex}

\begin{exfb}
%@ y = ngaunhien(2010, 2016)
%@ k = ngaunhien(5, 9)
Biểu đồ đoạn thẳng biểu diễn số cây trường trồng được mỗi năm, từ năm ${{y}}$ đến năm ${{y+k}}$, mỗi năm một điểm. Biểu đồ có bao nhiêu điểm?
\shortans{{{k+1}}}
\saithuong{{{k}}}{Phải đếm cả năm ${{y}}$ và năm ${{y+k}}$.}
\loigiai{Các năm ${{y}}; {{y+1}}; \ldots; {{y+k}}$ gồm ${{k}}+1={{k+1}}$ năm, mỗi năm một điểm, nên có ${{k+1}}$ điểm.}
\end{exfb}

\begin{ex}
Biểu đồ đoạn thẳng dưới đây biểu diễn lượng mưa (mm) ở một địa phương từ tháng 5 (Th5) đến tháng 9 (Th9).
\begin{tikzpicture}
\draw[->] (0,0) -- (5.5,0);
\draw[->] (0,0) -- (0,3.8) node[above] {\small Lượng mưa (mm)};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,1.1) {\small $100$};
\node[left] at (0,2.2) {\small $200$};
\node[left] at (0,3.3) {\small $300$};
\draw[thick, blue] (1,0.99) -- (2,1.65) -- (3,2.53) -- (4,2.86) -- (5,1.87);
\fill[blue] (1,0.99) circle (1.6pt);
\node[below] at (1,0.99) {\small $90$};
\node[below] at (1,0) {\small Th5};
\fill[blue] (2,1.65) circle (1.6pt);
\node[above] at (2,1.65) {\small $150$};
\node[below] at (2,0) {\small Th6};
\fill[blue] (3,2.53) circle (1.6pt);
\node[above] at (3,2.53) {\small $230$};
\node[below] at (3,0) {\small Th7};
\fill[blue] (4,2.86) circle (1.6pt);
\node[above] at (4,2.86) {\small $260$};
\node[below] at (4,0) {\small Th8};
\fill[blue] (5,1.87) circle (1.6pt);
\node[below] at (5,1.87) {\small $170$};
\node[below] at (5,0) {\small Th9};
\end{tikzpicture}
Tháng mưa nhiều nhất có lượng mưa nhiều hơn tháng mưa ít nhất bao nhiêu mi-li-mét?
\choice{\True $170$ mm}
{$260$ mm \sai{Đó là lượng mưa của tháng mưa nhiều nhất. Đề hỏi nhiều hơn bao nhiêu.}}
{$30$ mm \sai{Đó là chênh lệch của tháng 8 và tháng 7. Tháng mưa ít nhất là tháng 5.}}
{$350$ mm \sai{Nhiều hơn bao nhiêu thì lấy hiệu, không cộng.}}
\loigiai{Nhiều nhất là tháng 8 ($260$ mm), ít nhất là tháng 5 ($90$ mm). Chênh lệch $260-90=170$ (mm).}
\end{ex}

\begin{exmatch}
Nối mỗi phần của hình tròn với tỉ lệ phần trăm mà nó biểu diễn trên biểu đồ hình quạt tròn.
\pair{Nửa hình tròn}{$50\%$}
\pair{Một phần tư hình tròn}{$25\%$}
\pair{Một phần năm hình tròn}{$20\%$}
\pair{Một phần mười hình tròn}{$10\%$}
\loigiai{Cả hình tròn biểu diễn $100\%$. $\dfrac{1}{2}\cdot 100\%=50\%$; $\dfrac{1}{4}\cdot 100\%=25\%$; $\dfrac{1}{5}\cdot 100\%=20\%$; $\dfrac{1}{10}\cdot 100\%=10\%$.}
\end{exmatch}

\man{2}{Thông hiểu}

\begin{exfb}
%@ N = chon(10, 20, 25, 50)
Lớp có ${{N}}$ học sinh, mỗi bạn chọn đúng một môn thể thao yêu thích. Trên biểu đồ hình quạt tròn biểu diễn kết quả, mỗi bạn ứng với bao nhiêu phần trăm?
\shortans{{{100/N}}}
\saithuong{1}{Chỉ khi có $100$ bạn thì mỗi bạn mới ứng với $1\%$.}
\loigiai{${{N}}$ bạn ứng với cả hình tròn là $100\%$, nên mỗi bạn ứng với $100\%:{{N}}={{100/N}}\%$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(20, 26)
%@ b = a + ngaunhien(3, 7)
%@ c = b - ngaunhien(2, 9)
%@ dieukien: c != a
Nhiệt độ lúc 6 giờ, 12 giờ, 18 giờ của một ngày lần lượt là ${{a}}^\circ$C, ${{b}}^\circ$C, ${{c}}^\circ$C. Trên biểu đồ đoạn thẳng biểu diễn ba số liệu này, đường gấp khúc
\choice{\True đi lên rồi đi xuống}
{đi xuống rồi đi lên \sai{${{a}}<{{b}}$ nên đoạn từ 6 giờ đến 12 giờ đi lên.}}
{đi lên hai lần liên tiếp \sai{${{c}}<{{b}}$ nên đoạn từ 12 giờ đến 18 giờ đi xuống.}}
{đi xuống hai lần liên tiếp \sai{${{b}}>{{a}}$ nên đoạn đầu đi lên.}}
\loigiai{${{a}}<{{b}}$ nên đoạn đầu đi lên; ${{b}}>{{c}}$ nên đoạn sau đi xuống.}
\end{ex}

\begin{extf}
Để biết thời gian đọc sách mỗi tuần của học sinh khối 7, Mai phỏng vấn các bạn trong câu lạc bộ Đọc sách. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Thời gian đọc sách mỗi tuần là dữ liệu định lượng.}
{\True Mai thu thập dữ liệu bằng cách phỏng vấn.}
{Kết quả của Mai đại diện cho học sinh khối 7. \sai{Các bạn câu lạc bộ Đọc sách thường đọc nhiều hơn các bạn khác, nên không đại diện cho cả khối.}}
{Tên cuốn sách yêu thích của mỗi bạn là dữ liệu định lượng. \sai{Tên sách không phải là số nên là dữ liệu định tính.}}
\loigiai{Thời gian là số: dữ liệu định lượng. Mai hỏi trực tiếp từng bạn: phỏng vấn. Chỉ hỏi câu lạc bộ Đọc sách là một nhóm đặc biệt nên không đại diện cho khối 7. Tên sách là dữ liệu định tính.}
\end{extf}

\begin{exfb}
%@ k = ngaunhien(2, 5)
Trong lớp 7B, $\dfrac{1}{4}$ số học sinh đi bộ, ${{ps(k, 10)}}$ số học sinh đi xe đạp, các bạn còn lại đi xe buýt. Trên biểu đồ hình quạt tròn, phần "Xe buýt" chiếm bao nhiêu phần trăm?
\shortans{{{75-10*k}}}
\saithuong{{{25+10*k}}}{Đó là tổng hai phần đi bộ và đi xe đạp. Lấy $100\%$ trừ đi tổng đó.}
\loigiai{$\dfrac{1}{4}=25\%$ và ${{ps(k, 10)}}={{10*k}}\%$. Phần xe buýt chiếm $100\%-25\%-{{10*k}}\%={{75-10*k}}\%$.}
\end{exfb}

\begin{ex}
Một quảng cáo ghi "$9$ trên $10$ nha sĩ khuyên dùng kem đánh răng X". Thật ra hãng X chỉ hỏi $10$ nha sĩ đang làm việc cho hãng. Nhận xét nào đúng?
\choice{\True Kết luận không đáng tin vì mẫu quá ít và không đại diện cho các nha sĩ}
{Kết luận đáng tin vì người được hỏi đều là nha sĩ \sai{Nha sĩ làm cho hãng X dễ chọn kem X; mẫu không đại diện cho mọi nha sĩ.}}
{Kết luận đáng tin vì $9$ trên $10$ là $90\%$ \sai{Tỉ lệ tính đúng, nhưng mẫu không đại diện thì kết luận vẫn không đáng tin.}}
{Kết luận không đáng tin vì $9$ trên $10$ không phải là $90\%$ \sai{$\dfrac{9}{10}=90\%$. Chỗ sai là cách chọn người được hỏi.}}
\loigiai{Chỉ hỏi $10$ nha sĩ, lại đều làm cho hãng X, nên mẫu không đại diện cho các nha sĩ. Kết luận của quảng cáo không đáng tin.}
\end{ex}

\begin{ex}
Biểu đồ hình quạt tròn dưới đây biểu diễn phương tiện đến trường của học sinh lớp 7C.
\begin{tikzpicture}
\fill[blue!30] (0,0) -- (0,1.5) arc[start angle=90, end angle=-54, radius=1.5] -- cycle;
\draw (0,0) -- (0,1.5);
\node at (0.88,0.29) {\small $40\%$};
\node[anchor=west] at (1.52,0.49) {\small Xe đạp};
\fill[orange!45] (0,0) -- (0.88,-1.21) arc[start angle=-54, end angle=-108, radius=1.5] -- cycle;
\draw (0,0) -- (0.88,-1.21);
\node at (0.15,-0.92) {\small $15\%$};
\node[anchor=north] at (0.25,-1.58) {\small Đi bộ};
\fill[green!35] (0,0) -- (-0.46,-1.43) arc[start angle=-108, end angle=-216, radius=1.5] -- cycle;
\draw (0,0) -- (-0.46,-1.43);
\node at (-0.88,-0.29) {\small $30\%$};
\node[anchor=east] at (-1.52,-0.49) {\small Xe buýt};
\fill[red!25] (0,0) -- (-1.21,0.88) arc[start angle=-216, end angle=-270, radius=1.5] -- cycle;
\draw (0,0) -- (-1.21,0.88);
\node at (-0.42,0.83) {\small $15\%$};
\node[anchor=east] at (-0.73,1.43) {\small Được đưa đón};
\draw (0,0) circle (1.5);
\end{tikzpicture}
Nhận xét nào đúng?
\choice{\True Số bạn đi xe buýt gấp đôi số bạn đi bộ}
{Hơn một nửa số bạn đi xe đạp \sai{Xe đạp chiếm $40\%$, chưa đến $50\%$.}}
{Số bạn đi xe đạp gấp ba số bạn được đưa đón \sai{$3\cdot 15\%=45\%$, khác $40\%$.}}
{Số bạn đi bộ nhiều hơn số bạn được đưa đón \sai{Hai phần cùng chiếm $15\%$ nên số bạn bằng nhau.}}
\loigiai{Xe buýt chiếm $30\%=2\cdot 15\%$, gấp đôi phần đi bộ, nên số bạn đi xe buýt gấp đôi số bạn đi bộ.}
\end{ex}

\man{3}{Vận dụng}

\begin{ex}
Biểu đồ hình quạt tròn dưới đây biểu diễn môn thể thao yêu thích của $40$ học sinh lớp 7D, mỗi bạn chọn một môn.
\begin{tikzpicture}
\fill[blue!30] (0,0) -- (0,1.5) arc[start angle=90, end angle=-72, radius=1.5] -- cycle;
\draw (0,0) -- (0,1.5);
\node at (0.92,0.15) {\small $45\%$};
\node[anchor=west] at (1.58,0.25) {\small Bóng đá};
\fill[orange!45] (0,0) -- (0.46,-1.43) arc[start angle=-72, end angle=-180, radius=1.5] -- cycle;
\draw (0,0) -- (0.46,-1.43);
\node at (-0.55,-0.75) {\small $30\%$};
\node[anchor=east] at (-0.94,-1.29) {\small Cầu lông};
\fill[green!35] (0,0) -- (-1.5,-0) arc[start angle=-180, end angle=-234, radius=1.5] -- cycle;
\draw (0,0) -- (-1.5,-0);
\node at (-0.83,0.42) {\small $15\%$};
\node[anchor=east] at (-1.43,0.73) {\small Bơi};
\fill[red!25] (0,0) -- (-0.88,1.21) arc[start angle=-234, end angle=-270, radius=1.5] -- cycle;
\draw (0,0) -- (-0.88,1.21);
\node at (-0.29,0.88) {\small $10\%$};
\node[anchor=south] at (-0.49,1.52) {\small Cờ vua};
\draw (0,0) circle (1.5);
\end{tikzpicture}
Số bạn chọn Bóng đá nhiều hơn tổng số bạn chọn Bơi và Cờ vua là bao nhiêu bạn?
\choice{\True $8$ bạn}
{$20$ bạn \sai{$20\%$ là hiệu hai tỉ lệ, chưa đổi ra số bạn.}}
{$18$ bạn \sai{Đó là số bạn chọn Bóng đá.}}
{$10$ bạn \sai{Đó là tổng số bạn chọn Bơi và Cờ vua.}}
\loigiai{Bơi và Cờ vua chiếm $15\%+10\%=25\%$. Bóng đá hơn $45\%-25\%=20\%$, ứng với $40\cdot 20\%=8$ (bạn).}
\end{ex}

\begin{exfb}
%@ t = ngaunhien(1, 3)
%@ N = 20*t
%@ p = 5*ngaunhien(4, 9)
Lớp 7E có ${{N}}$ học sinh. Trên biểu đồ hình quạt tròn biểu diễn số bạn nam và số bạn nữ của lớp, phần "Nam" chiếm ${{p}}\%$. Số bạn nữ nhiều hơn số bạn nam bao nhiêu bạn?
\shortans{{{N*(100-2*p)/100}}}
\saithuong{{{100-2*p}}}{Đó là hiệu hai tỉ lệ phần trăm, chưa đổi ra số bạn.}
\saithuong{{{N*p/100}}}{Đó là số bạn nam.}
\loigiai{Nữ chiếm $100\%-{{p}}\%={{100-p}}\%$. Nữ hơn nam ${{100-p}}\%-{{p}}\%={{100-2*p}}\%$, ứng với ${{N}}\cdot{{100-2*p}}\%={{N*(100-2*p)/100}}$ (bạn).}
\end{exfb}

\begin{extf}
%@ a = ngaunhien(15, 25)
%@ u = ngaunhien(6, 10)
%@ v = ngaunhien(2, 5)
%@ w = ngaunhien(3, 5)
Số khách đến thư viện từ thứ Hai đến thứ Năm lần lượt là ${{a}}$; ${{a+u}}$; ${{a+u-v}}$; ${{a+u-v+w}}$ người và được biểu diễn bằng biểu đồ đoạn thẳng. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Từ thứ Hai đến thứ Năm, số khách tăng tất cả ${{u-v+w}}$ người.}
{\True Đoạn thẳng từ thứ Ba đến thứ Tư đi xuống.}
{\True Đoạn thẳng từ thứ Hai đến thứ Ba dốc hơn đoạn thẳng từ thứ Tư đến thứ Năm.}
{Số khách thứ Tư nhiều hơn thứ Ba ${{v}}$ người. \sai{${{a+u-v}}<{{a+u}}$ nên thứ Tư ít hơn thứ Ba ${{v}}$ người.}}
\loigiai{Thứ Năm hơn thứ Hai ${{a+u-v+w}}-{{a}}={{u-v+w}}$ (người). Thứ Tư ít hơn thứ Ba ${{v}}$ người nên đoạn đó đi xuống. Thứ Hai sang thứ Ba tăng ${{u}}$ người, thứ Tư sang thứ Năm chỉ tăng ${{w}}$ người, nên đoạn đầu dốc hơn.}
\end{extf}

\begin{exsx}
%@ p = chon(10, 20, 25, 40)
%@ t = ngaunhien(1, 3)
%@ N = 20*t
Trên biểu đồ hình quạt tròn về môn học yêu thích của lớp 7G, phần "Tin học" chiếm ${{p}}\%$ và ứng với ${{N*p/100}}$ bạn. Tìm số học sinh của lớp. Sắp xếp các bước thành lời giải đúng.
\buoc{${{p}}\%$ số học sinh của lớp là ${{N*p/100}}$ bạn.}
\buoc{Số học sinh của lớp là ${{N*p/100}}:{{p}}\%$}
\buoc{$={{N*p/100}}\cdot\dfrac{100}{{{p}}}$}
\buoc{$={{N}}$ (học sinh).}
\nhieu{Số học sinh của lớp là ${{N*p/100}}\cdot{{p}}\%$}{Biết ${{p}}\%$ của một số là ${{N*p/100}}$ thì tìm số đó bằng phép chia cho ${{p}}\%$, không nhân.}
\nhieu{$={{N*p/100}}\cdot\dfrac{{{p}}}{100}$}{Chia cho $\dfrac{{{p}}}{100}$ là nhân với $\dfrac{100}{{{p}}}$.}
\loigiai{Thử lại, ${{N}}\cdot{{p}}\%={{N*p/100}}$. Vậy lớp có ${{N}}$ học sinh.}
\end{exsx}

\begin{exfb}
%@ a = chon(20, 40)
%@ b = chon(25, 50)
%@ p = 5*ngaunhien(4, 8)
%@ q = 4*ngaunhien(5, 10)
Lớp 7A có ${{a}}$ học sinh, lớp 7B có ${{b}}$ học sinh. Theo biểu đồ hình quạt tròn của từng lớp, bạn thích bóng đá chiếm ${{p}}\%$ số học sinh lớp 7A và ${{q}}\%$ số học sinh lớp 7B. Cả hai lớp có bao nhiêu bạn thích bóng đá?
\shortans{{{a*p/100+b*q/100}}}
\saithuong{{{p+q}}}{Đó là tổng hai tỉ lệ phần trăm. Phải đổi tỉ lệ của từng lớp ra số bạn rồi mới cộng.}
\loigiai{Lớp 7A có ${{a}}\cdot{{p}}\%={{a*p/100}}$ bạn, lớp 7B có ${{b}}\cdot{{q}}\%={{b*q/100}}$ bạn. Cả hai lớp có ${{a*p/100}}+{{b*q/100}}={{a*p/100+b*q/100}}$ (bạn).}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ t = ngaunhien(2, 6)
%@ i = ngaunhien(5, 9)
%@ j = ngaunhien(1, 4)
%@ dieukien: i + j <= 14 && 5*(i-j) != 20*t
Hỏi một số học sinh khối 7 về loại quả yêu thích, mỗi bạn chọn một loại. Trên biểu đồ hình quạt tròn, phần "Xoài" chiếm ${{5*i}}\%$, phần "Ổi" chiếm ${{5*j}}\%$. Số bạn chọn Xoài nhiều hơn số bạn chọn Ổi là ${{t*(i-j)}}$ bạn. Có bao nhiêu học sinh được hỏi?
\goiy{Hiệu hai tỉ lệ phần trăm ứng với hiệu hai số bạn.}
\shortans{{{20*t}}}
\saithuong{{{5*(i-j)}}}{Đó là hiệu hai tỉ lệ phần trăm, chưa phải số học sinh.}
\loigiai{Xoài hơn Ổi ${{5*i}}\%-{{5*j}}\%={{5*(i-j)}}\%$, ứng với ${{t*(i-j)}}$ bạn. Số học sinh được hỏi là ${{t*(i-j)}}:{{5*(i-j)}}\%={{20*t}}$.}
\end{exfb}

\begin{ex}
Lớp 7H có $25$ học sinh, mỗi bạn chọn đúng một món ăn sáng. Tỉ lệ nào sau đây không thể là tỉ lệ của một phần trên biểu đồ hình quạt tròn biểu diễn kết quả?
\goiy{Mỗi bạn ứng với bao nhiêu phần trăm?}
\choice{\True $30\%$}
{$12\%$ \sai{$25\cdot 12\%=3$ bạn, có thể xảy ra.}}
{$36\%$ \sai{$25\cdot 36\%=9$ bạn, có thể xảy ra.}}
{$64\%$ \sai{$25\cdot 64\%=16$ bạn, có thể xảy ra.}}
\loigiai{Mỗi bạn ứng với $100\%:25=4\%$, nên tỉ lệ của mỗi phần phải là bội của $4\%$. $30\%$ ứng với $25\cdot 30\%=7{,}5$ bạn, vô lí.}
\end{ex}

\begin{extf}
Bạn Nam đo nhiệt độ ngoài trời lúc 6 giờ, 9 giờ, 12 giờ, 15 giờ, 18 giờ rồi vẽ biểu đồ đoạn thẳng như hình.
\begin{tikzpicture}
\draw[->] (0,0) -- (5.5,0);
\draw[->] (0,0) -- (0,3.83) node[above] {\small Nhiệt độ ($^\circ$C)};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.47) {\small $5$};
\node[left] at (0,0.95) {\small $10$};
\node[left] at (0,1.43) {\small $15$};
\node[left] at (0,1.9) {\small $20$};
\node[left] at (0,2.38) {\small $25$};
\node[left] at (0,2.85) {\small $30$};
\node[left] at (0,3.33) {\small $35$};
\draw[thick, blue] (1,2.28) -- (2,2.56) -- (3,3.04) -- (4,2.85) -- (5,2.47);
\fill[blue] (1,2.28) circle (1.6pt);
\node[below] at (1,2.28) {\small $24$};
\node[below] at (1,0) {\small 6};
\fill[blue] (2,2.56) circle (1.6pt);
\node[above] at (2,2.56) {\small $27$};
\node[below] at (2,0) {\small 9};
\fill[blue] (3,3.04) circle (1.6pt);
\node[above] at (3,3.04) {\small $32$};
\node[below] at (3,0) {\small 12};
\fill[blue] (4,2.85) circle (1.6pt);
\node[above] at (4,2.85) {\small $30$};
\node[below] at (4,0) {\small 15};
\fill[blue] (5,2.47) circle (1.6pt);
\node[below] at (5,2.47) {\small $26$};
\node[below] at (5,0) {\small 18};
\node[below] at (2.75,-0.45) {\small Giờ};
\end{tikzpicture}
Mỗi khẳng định sau đúng hay sai?
\goiy{Biểu đồ chỉ cho biết số liệu tại các mốc đã đo.}
\choiceTF{\True Biểu đồ cho biết nhiệt độ lúc 12 giờ là $32^\circ$C.}
{\True Từ 9 giờ đến 12 giờ, nhiệt độ tăng $5^\circ$C.}
{Biểu đồ cho biết chính xác nhiệt độ lúc 10 giờ. \sai{Nam không đo lúc 10 giờ. Đoạn thẳng chỉ nối hai số liệu đo được, không cho số liệu chính xác ở giữa.}}
{Nhiệt độ cao nhất từ 6 giờ đến 18 giờ chắc chắn là $32^\circ$C. \sai{$32^\circ$C chỉ là cao nhất trong năm lần đo. Lúc 13 giờ có thể nóng hơn mà Nam không đo.}}
\loigiai{Lúc 12 giờ là $32^\circ$C; từ 9 giờ đến 12 giờ tăng $32-27=5$ ($^\circ$C). Biểu đồ chỉ có số liệu ở năm mốc đo, nên không biết chính xác nhiệt độ lúc 10 giờ và không chắc nhiệt độ cao nhất từ 6 giờ đến 18 giờ.}
\end{extf}
$ltt$, 501, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c5')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop7-c5-kho-thi-dau-chuong-5-du-lieu-dot-2', 'Kho Thi đấu · Chương 5. Thu thập và biểu diễn dữ liệu · đợt 2', '7', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Thu thập và biểu diễn dữ liệu · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Trong một phiếu khảo sát, câu hỏi nào thu được dữ liệu định lượng?
\choice{\True "Em cao bao nhiêu xăng-ti-mét?"}
{"Em thích môn học nào nhất?" \sai{Câu trả lời là tên môn học, không phải là số.}}
{"Em đến trường bằng phương tiện gì?" \sai{Câu trả lời là tên phương tiện, không phải là số.}}
{"Em có thích đọc sách không?" \sai{Câu trả lời là "có" hoặc "không", không phải là số.}}
\loigiai{Chỉ câu hỏi về chiều cao cho câu trả lời là số (số xăng-ti-mét), nên thu được dữ liệu định lượng.}
\end{ex}

\begin{ex}
Biểu đồ đoạn thẳng dưới đây biểu diễn số sách thư viện cho mượn từ thứ Hai (T2) đến thứ Bảy (T7).
\begin{tikzpicture}
\draw[->] (0,0) -- (6.17,0);
\draw[->] (0,0) -- (0,3.7) node[above] {\small Số sách};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,1.07) {\small $10$};
\node[left] at (0,2.13) {\small $20$};
\node[left] at (0,3.2) {\small $30$};
\draw[thick, blue] (0.95,1.6) -- (1.9,2.35) -- (2.85,1.92) -- (3.8,2.67) -- (4.75,3.2) -- (5.7,2.99);
\fill[blue] (0.95,1.6) circle (1.6pt);
\node[below] at (0.95,1.6) {\small $15$};
\node[below] at (0.95,0) {\small T2};
\fill[blue] (1.9,2.35) circle (1.6pt);
\node[above] at (1.9,2.35) {\small $22$};
\node[below] at (1.9,0) {\small T3};
\fill[blue] (2.85,1.92) circle (1.6pt);
\node[below] at (2.85,1.92) {\small $18$};
\node[below] at (2.85,0) {\small T4};
\fill[blue] (3.8,2.67) circle (1.6pt);
\node[above] at (3.8,2.67) {\small $25$};
\node[below] at (3.8,0) {\small T5};
\fill[blue] (4.75,3.2) circle (1.6pt);
\node[above] at (4.75,3.2) {\small $30$};
\node[below] at (4.75,0) {\small T6};
\fill[blue] (5.7,2.99) circle (1.6pt);
\node[below] at (5.7,2.99) {\small $28$};
\node[below] at (5.7,0) {\small T7};
\end{tikzpicture}
Có bao nhiêu ngày số sách cho mượn nhiều hơn ngày liền trước?
\choice{\True $3$ ngày}
{$2$ ngày \sai{Đếm lại các đoạn đi lên, gồm T2 đến T3, T4 đến T5, T5 đến T6.}}
{$4$ ngày \sai{Đoạn T6 đến T7 đi xuống ($30$ còn $28$), không tính.}}
{$5$ ngày \sai{Có $5$ đoạn thẳng nhưng chỉ đếm các đoạn đi lên.}}
\loigiai{Các đoạn đi lên là T2 đến T3 ($15$ lên $22$), T4 đến T5 ($18$ lên $25$), T5 đến T6 ($25$ lên $30$). Có $3$ ngày.}
\end{ex}

\begin{ex}
Bạn Hùng ghi số giờ ngủ trong một ngày đêm của năm bạn là $8$; $9$; $7$; $25$; $8$. Số liệu nào không hợp lí?
\choice{\True $25$}
{$7$ \sai{Ngủ $7$ giờ trong một ngày đêm là có thể.}}
{$9$ \sai{Ngủ $9$ giờ trong một ngày đêm là có thể.}}
{$8$ \sai{Ngủ $8$ giờ trong một ngày đêm là có thể.}}
\loigiai{Một ngày đêm chỉ có $24$ giờ nên không thể ngủ $25$ giờ.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(20, 40)
%@ d = ngaunhien(3, 9)
Trên biểu đồ đoạn thẳng biểu diễn số bạn đến lớp trước 7 giờ, điểm của thứ Ba ứng với ${{a}}$ bạn. Đoạn thẳng từ thứ Ba đến thứ Tư đi xuống, cho biết số bạn giảm ${{d}}$ bạn. Điểm của thứ Tư ứng với bao nhiêu bạn?
\shortans{{{a-d}}}
\saithuong{{{a+d}}}{Đoạn thẳng đi xuống nghĩa là số liệu giảm, phải trừ.}
\loigiai{Thứ Tư có ${{a}}-{{d}}={{a-d}}$ (bạn).}
\end{exfb}

\begin{exfb}
Bạn Lan đo chiều cao của một cây đậu vào ngày 1, ngày 3, ngày 5, ngày 7, ngày 9 rồi vẽ biểu đồ đoạn thẳng như hình.
\begin{tikzpicture}
\draw[gray!35] (0,0.38) -- (5.3,0.38);
\draw[gray!35] (0,0.76) -- (5.3,0.76);
\draw[gray!35] (0,1.14) -- (5.3,1.14);
\draw[gray!35] (0,1.52) -- (5.3,1.52);
\draw[gray!35] (0,1.9) -- (5.3,1.9);
\draw[gray!35] (0,2.28) -- (5.3,2.28);
\draw[gray!35] (0,2.66) -- (5.3,2.66);
\draw[gray!35] (0,3.04) -- (5.3,3.04);
\draw[gray!35] (0,3.42) -- (5.3,3.42);
\draw[->] (0,0) -- (5.5,0);
\draw[->] (0,0) -- (0,3.92) node[above] {\small Chiều cao (cm)};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.38) {\small $2$};
\node[left] at (0,0.76) {\small $4$};
\node[left] at (0,1.14) {\small $6$};
\node[left] at (0,1.52) {\small $8$};
\node[left] at (0,1.9) {\small $10$};
\node[left] at (0,2.28) {\small $12$};
\node[left] at (0,2.66) {\small $14$};
\node[left] at (0,3.04) {\small $16$};
\node[left] at (0,3.42) {\small $18$};
\draw[thick, blue] (1,0.38) -- (2,0.95) -- (3,1.71) -- (4,2.28) -- (5,3.04);
\fill[blue] (1,0.38) circle (1.6pt);
\node[below] at (1,0) {\small 1};
\fill[blue] (2,0.95) circle (1.6pt);
\node[below] at (2,0) {\small 3};
\fill[blue] (3,1.71) circle (1.6pt);
\node[below] at (3,0) {\small 5};
\fill[blue] (4,2.28) circle (1.6pt);
\node[below] at (4,0) {\small 7};
\fill[blue] (5,3.04) circle (1.6pt);
\node[below] at (5,0) {\small 9};
\node[below] at (2.75,-0.45) {\small Ngày};
\end{tikzpicture}
Ngày 7 cây đậu cao bao nhiêu xăng-ti-mét?
\shortans{12}
\saithuong{9}{Đó là chiều cao ngày 5. Dóng từ mốc ngày 7.}
\saithuong{16}{Đó là chiều cao ngày 9.}
\loigiai{Điểm của ngày 7 nằm ngang vạch $12$ trên trục đứng, nên cây cao $12$ cm.}
\end{exfb}

\begin{ex}
%@ t = ngaunhien(2, 4)
Hình tròn của một biểu đồ hình quạt tròn được chia thành $20$ hình quạt nhỏ bằng nhau. Biểu đồ biểu diễn kết quả hỏi ${{20*t}}$ bạn, mỗi bạn chọn một ý. Mỗi hình quạt nhỏ ứng với bao nhiêu bạn?
\choice{\True ${{t}}$ bạn}
{$5$ bạn \sai{$5\%$ là tỉ lệ của mỗi hình quạt nhỏ, chưa phải số bạn.}}
{${{4*t}}$ bạn \sai{Mỗi hình quạt nhỏ là một phần hai mươi hình tròn, không phải một phần năm.}}
{$20$ bạn \sai{$20$ là số hình quạt nhỏ.}}
\loigiai{${{20*t}}$ bạn chia đều cho $20$ hình quạt nhỏ, mỗi hình quạt ứng với ${{20*t}}:20={{t}}$ (bạn).}
\end{ex}

\man{2}{Thông hiểu}

\begin{exmatch}
Lớp 7B có $50$ học sinh. Nối mỗi tỉ lệ trên biểu đồ hình quạt tròn với số học sinh tương ứng.
\pair{$30\%$}{$15$ bạn}
\pair{$24\%$}{$12$ bạn}
\pair{$10\%$}{$5$ bạn}
\pair{$36\%$}{$18$ bạn}
\loigiai{$50\cdot 30\%=15$; $50\cdot 24\%=12$; $50\cdot 10\%=5$; $50\cdot 36\%=18$.}
\end{exmatch}

\begin{ex}
%@ a = ngaunhien(20, 30)
%@ u = ngaunhien(3, 7)
%@ v = ngaunhien(9, 14)
%@ w = ngaunhien(3, 7)
%@ dieukien: u != w
Số khách ghé một cửa hàng sách từ thứ Hai đến thứ Năm lần lượt là ${{a}}$; ${{a+u}}$; ${{a+u-v}}$; ${{a+u-v+w}}$ người. Trên biểu đồ đoạn thẳng biểu diễn các số liệu này, đoạn thẳng nào dốc nhất (số khách thay đổi nhiều nhất)?
\choice{\True Từ thứ Ba đến thứ Tư}
{Từ thứ Hai đến thứ Ba \sai{Đoạn này chỉ tăng ${{u}}$ người.}}
{Từ thứ Tư đến thứ Năm \sai{Đoạn này chỉ tăng ${{w}}$ người.}}
{Các đoạn dốc như nhau \sai{Mức thay đổi của ba đoạn là ${{u}}$, ${{v}}$, ${{w}}$ người, khác nhau.}}
\loigiai{Số khách thay đổi ${{u}}$ (tăng), ${{v}}$ (giảm), ${{w}}$ (tăng) người. Thay đổi nhiều nhất là ${{v}}$ người, từ thứ Ba đến thứ Tư. Đoạn đi xuống cũng có thể là đoạn dốc nhất.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về việc chọn biểu đồ đúng hay sai?
\choiceTF{\True Tỉ lệ phần trăm các loại xe trong bãi gửi xe của trường biểu diễn được bằng biểu đồ hình quạt tròn.}
{Nhiệt độ lúc 7 giờ sáng các ngày trong tuần nên biểu diễn bằng biểu đồ hình quạt tròn. \sai{Nhiệt độ các ngày không phải là các phần của một tổng thể. Dữ liệu thay đổi theo thời gian nên dùng biểu đồ đoạn thẳng.}}
{\True Cân nặng của một em bé qua các tháng tuổi nên biểu diễn bằng biểu đồ đoạn thẳng.}
{Vẫn vẽ được biểu đồ hình quạt tròn khi tổng các tỉ lệ là $110\%$. \sai{Cả hình tròn là $100\%$ nên tổng các tỉ lệ phải bằng $100\%$.}}
\loigiai{Biểu đồ hình quạt tròn biểu diễn tỉ lệ các phần của một tổng thể, tổng các phần bằng $100\%$. Biểu đồ đoạn thẳng biểu diễn sự thay đổi theo thời gian.}
\end{extf}

\begin{exfb}
%@ p = 5*ngaunhien(2, 6)
Một biểu đồ hình quạt tròn có ba phần. Phần "Cam" chiếm ${{p}}\%$, phần "Xoài" gấp đôi phần "Cam", phần còn lại là "Ổi". Phần "Ổi" chiếm bao nhiêu phần trăm?
\shortans{{{100-3*p}}}
\saithuong{{{3*p}}}{Đó là tổng hai phần Cam và Xoài. Lấy $100\%$ trừ đi tổng đó.}
\saithuong{{{100-2*p}}}{Còn phải trừ cả phần Cam.}
\loigiai{Xoài chiếm $2\cdot{{p}}\%={{2*p}}\%$. Ổi chiếm $100\%-{{p}}\%-{{2*p}}\%={{100-3*p}}\%$.}
\end{exfb}

\begin{ex}
Biểu đồ hình quạt tròn dưới đây biểu diễn loại sách yêu thích của học sinh một trường, nhưng không ghi số học sinh được hỏi.
\begin{tikzpicture}
\fill[blue!30] (0,0) -- (0,1.5) arc[start angle=90, end angle=-54, radius=1.5] -- cycle;
\draw (0,0) -- (0,1.5);
\node at (0.88,0.29) {\small $40\%$};
\node[anchor=west] at (1.52,0.49) {\small Truyện};
\fill[orange!45] (0,0) -- (0.88,-1.21) arc[start angle=-54, end angle=-180, radius=1.5] -- cycle;
\draw (0,0) -- (0.88,-1.21);
\node at (-0.42,-0.83) {\small $35\%$};
\node[anchor=east] at (-0.73,-1.43) {\small Khoa học};
\fill[green!35] (0,0) -- (-1.5,-0) arc[start angle=-180, end angle=-270, radius=1.5] -- cycle;
\draw (0,0) -- (-1.5,-0);
\node at (-0.66,0.66) {\small $25\%$};
\node[anchor=east] at (-1.13,1.13) {\small Lịch sử};
\draw (0,0) circle (1.5);
\end{tikzpicture}
Từ biểu đồ, ta biết chắc điều nào?
\choice{\True Số bạn thích Khoa học nhiều hơn số bạn thích Lịch sử}
{Có $40$ bạn thích Truyện \sai{$40\%$ là tỉ lệ. Không biết tổng số bạn thì không tính được số bạn.}}
{Có $100$ bạn được hỏi \sai{Cả hình tròn là $100\%$, không phải $100$ bạn.}}
{Số bạn thích Truyện nhiều hơn số bạn thích Lịch sử $15$ bạn \sai{$15\%$ là hiệu hai tỉ lệ, không phải $15$ bạn.}}
\loigiai{Các phần cùng là tỉ lệ của một tổng thể nên so sánh được, vì $35\%>25\%$. Không biết tổng số bạn thì không tính được số bạn của từng phần.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 6)
%@ b = a + ngaunhien(3, 6)
%@ c = ngaunhien(1, 2)
%@ d = b + ngaunhien(3, 6)
Bạn Tú đo chiều cao (cm) của một cây đậu đang lớn vào ngày 2, ngày 4, ngày 6, ngày 8, được lần lượt ${{a}}$; ${{b}}$; ${{c}}$; ${{d}}$ để vẽ biểu đồ đoạn thẳng. Số liệu của ngày nào có thể đã ghi nhầm?
\choice{\True Ngày 6}
{Ngày 2 \sai{Nếu bỏ ngày 2 thì ngày 6 (${{c}}$ cm) vẫn thấp hơn ngày 4 (${{b}}$ cm).}}
{Ngày 4 \sai{Nếu bỏ ngày 4 thì ngày 6 (${{c}}$ cm) vẫn thấp hơn ngày 2 (${{a}}$ cm).}}
{Ngày 8 \sai{${{d}}$ cm cao hơn các ngày trước, hợp lí với cây đang lớn.}}
\loigiai{Cây đang lớn thì chiều cao không giảm. Ngày 6 ghi ${{c}}$ cm, thấp hơn cả ngày 2 và ngày 4, nên số liệu ngày 6 có thể đã ghi nhầm.}
\end{ex}

\man{3}{Vận dụng}

\begin{exfb}
%@ a = ngaunhien(12, 30)
%@ b = ngaunhien(12, 30)
%@ x = ngaunhien(12, 30)
%@ c = ngaunhien(12, 30)
%@ d = ngaunhien(12, 30)
Thư viện ghi số sách cho mượn từ thứ Hai đến thứ Sáu để vẽ biểu đồ đoạn thẳng, nhưng điểm của thứ Tư bị mờ. Cả năm ngày cho mượn ${{a+b+x+c+d}}$ cuốn; thứ Hai ${{a}}$ cuốn, thứ Ba ${{b}}$ cuốn, thứ Năm ${{c}}$ cuốn, thứ Sáu ${{d}}$ cuốn. Thứ Tư cho mượn bao nhiêu cuốn?
\shortans{{{x}}}
\saithuong{{{a+b+c+d}}}{Đó là tổng bốn ngày đã biết. Lấy tổng năm ngày trừ đi số đó.}
\loigiai{Bốn ngày đã biết cho mượn ${{a}}+{{b}}+{{c}}+{{d}}={{a+b+c+d}}$ cuốn. Thứ Tư cho mượn ${{a+b+x+c+d}}-{{a+b+c+d}}={{x}}$ (cuốn).}
\end{exfb}

\begin{exfb}
%@ a = ngaunhien(10, 25)
%@ d = ngaunhien(3, 8)
Số học sinh đăng kí câu lạc bộ Toán tăng đều, mỗi tháng thêm cùng một số bạn. Trên biểu đồ đoạn thẳng, tháng 9 có ${{a}}$ bạn, tháng 12 có ${{a+3*d}}$ bạn. Tháng 10 có bao nhiêu bạn?
\shortans{{{a+d}}}
\saithuong{{{a+2*d}}}{Đó là số bạn tháng 11.}
\loigiai{Từ tháng 9 đến tháng 12 có $3$ lần tăng, tăng tất cả ${{a+3*d}}-{{a}}={{3*d}}$ bạn, mỗi tháng tăng ${{3*d}}:3={{d}}$ bạn. Tháng 10 có ${{a}}+{{d}}={{a+d}}$ (bạn).}
\end{exfb}

\begin{extf}
Thư viện cho mượn từ thứ Hai đến thứ Sáu lần lượt $20$; $35$; $30$; $40$; $25$ cuốn sách. Bạn Minh vẽ biểu đồ đoạn thẳng như hình.
\begin{tikzpicture}
\draw[gray!35] (0,0.38) -- (5.3,0.38);
\draw[gray!35] (0,0.75) -- (5.3,0.75);
\draw[gray!35] (0,1.12) -- (5.3,1.12);
\draw[gray!35] (0,1.5) -- (5.3,1.5);
\draw[gray!35] (0,1.88) -- (5.3,1.88);
\draw[gray!35] (0,2.25) -- (5.3,2.25);
\draw[gray!35] (0,2.62) -- (5.3,2.62);
\draw[gray!35] (0,3) -- (5.3,3);
\draw[gray!35] (0,3.38) -- (5.3,3.38);
\draw[->] (0,0) -- (5.5,0);
\draw[->] (0,0) -- (0,3.88) node[above] {\small Số sách};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.38) {\small $5$};
\node[left] at (0,0.75) {\small $10$};
\node[left] at (0,1.12) {\small $15$};
\node[left] at (0,1.5) {\small $20$};
\node[left] at (0,1.88) {\small $25$};
\node[left] at (0,2.25) {\small $30$};
\node[left] at (0,2.62) {\small $35$};
\node[left] at (0,3) {\small $40$};
\node[left] at (0,3.38) {\small $45$};
\draw[thick, blue] (1,1.5) -- (2,2.62) -- (3,2.62) -- (4,3) -- (5,1.88);
\fill[blue] (1,1.5) circle (1.6pt);
\node[below] at (1,0) {\small T2};
\fill[blue] (2,2.62) circle (1.6pt);
\node[below] at (2,0) {\small T3};
\fill[blue] (3,2.62) circle (1.6pt);
\node[below] at (3,0) {\small T4};
\fill[blue] (4,3) circle (1.6pt);
\node[below] at (4,0) {\small T5};
\fill[blue] (5,1.88) circle (1.6pt);
\node[below] at (5,0) {\small T6};
\end{tikzpicture}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Điểm của thứ Tư vẽ sai.}
{\True Điểm của thứ Năm vẽ đúng.}
{\True Trên biểu đồ đúng, đoạn thẳng từ thứ Ba đến thứ Tư đi xuống.}
{Trên biểu đồ đúng có ba đoạn thẳng đi lên. \sai{Chỉ có hai đoạn đi lên, từ thứ Hai đến thứ Ba và từ thứ Tư đến thứ Năm.}}
\loigiai{Minh vẽ điểm thứ Tư ở vạch $35$, đúng ra là $30$. Thứ Năm ở vạch $40$, đúng. Số liệu đúng $20$; $35$; $30$; $40$; $25$ cho hai đoạn đi lên và hai đoạn đi xuống, trong đó đoạn thứ Ba đến thứ Tư đi xuống.}
\end{extf}

\begin{ex}
%@ k = ngaunhien(2, 4)
%@ q = 5*ngaunhien(2, 4)
%@ p = k*q
%@ dieukien: p*k <= 100 && q != 100 - p && p - k != 100 - p && 100 - p != p*k
Trên biểu đồ hình quạt tròn về môn thể thao yêu thích, phần Bóng đá chiếm ${{p}}\%$. Số bạn thích Bóng đá gấp ${{k}}$ lần số bạn thích Bơi. Phần Bơi chiếm bao nhiêu phần trăm?
\choice{\True ${{q}}\%$}
{${{p-k}}\%$ \sai{"Gấp ${{k}}$ lần" thì chia cho ${{k}}$, không trừ.}}
{${{100-p}}\%$ \sai{Đó là tổng tất cả các phần còn lại, không chỉ phần Bơi.}}
{${{p*k}}\%$ \sai{Bơi ít hơn Bóng đá nên phải chia cho ${{k}}$, không nhân.}}
\loigiai{Trên cùng một biểu đồ, số bạn gấp ${{k}}$ lần thì tỉ lệ cũng gấp ${{k}}$ lần. Phần Bơi chiếm ${{p}}\%:{{k}}={{q}}\%$.}
\end{ex}

\begin{exsx}
%@ x = 5*ngaunhien(2, 5)
%@ c = 5*ngaunhien(2, 6)
%@ N = 20*ngaunhien(2, 4)
%@ dieukien: 3*x + c < 100
Biểu đồ hình quạt tròn biểu diễn câu lạc bộ yêu thích của ${{N}}$ học sinh gồm bốn phần là Bóng đá, Cờ vua, Âm nhạc ${{c}}\%$ và Mĩ thuật ${{100-3*x-c}}\%$. Số bạn chọn Bóng đá gấp đôi số bạn chọn Cờ vua. Tìm số bạn chọn Bóng đá. Sắp xếp các bước thành lời giải đúng.
\buoc{Bóng đá và Cờ vua chiếm $100\%-{{c}}\%-{{100-3*x-c}}\%={{3*x}}\%$.}
\buoc{Cờ vua chiếm ${{3*x}}\%:3={{x}}\%$.}
\buoc{Bóng đá chiếm $2\cdot{{x}}\%={{2*x}}\%$.}
\buoc{Số bạn chọn Bóng đá là ${{N}}\cdot{{2*x}}\%={{N*2*x/100}}$.}
\nhieu{Cờ vua chiếm ${{3*x}}\%:2$.}{Bóng đá gấp đôi Cờ vua nên tổng hai phần gấp $3$ lần phần Cờ vua. Chia cho $3$, không chia cho $2$.}
\nhieu{Số bạn chọn Bóng đá là ${{2*x}}$.}{${{2*x}}\%$ là tỉ lệ, phải nhân với ${{N}}$ mới ra số bạn.}
\loigiai{Vậy có ${{N*2*x/100}}$ bạn chọn Bóng đá.}
\end{exsx}

\man{4}{Vận dụng cao}

\begin{ex}
Lớp 7A có $40$ học sinh, lớp 7B có $30$ học sinh. Trên biểu đồ hình quạt tròn của mỗi lớp, phần "Thích bơi" của lớp 7A chiếm $30\%$, của lớp 7B chiếm $40\%$. Lớp nào có nhiều bạn thích bơi hơn?
\goiy{Đổi tỉ lệ của từng lớp ra số bạn.}
\choice{\True Hai lớp có số bạn thích bơi bằng nhau}
{Lớp 7B \sai{$40\%>30\%$ nhưng lớp 7B ít học sinh hơn. $30\cdot 40\%=12$ và $40\cdot 30\%=12$.}}
{Lớp 7A \sai{Lớp 7A đông hơn nhưng tỉ lệ thấp hơn. Tính ra cả hai lớp đều $12$ bạn.}}
{Không so sánh được \sai{Đã biết sĩ số mỗi lớp nên đổi được tỉ lệ ra số bạn.}}
\loigiai{Lớp 7A có $40\cdot 30\%=12$ bạn, lớp 7B có $30\cdot 40\%=12$ bạn thích bơi. Hai lớp bằng nhau. Tỉ lệ lớn hơn chưa chắc số bạn nhiều hơn khi tổng số khác nhau.}
\end{ex}

\begin{exfb}
%@ N = chon(20, 25, 50)
%@ u = 100/N
%@ i = ngaunhien(5, 8)
%@ j = ngaunhien(2, 5)
%@ k = ngaunhien(2, 4)
Hỏi ${{N}}$ bạn, mỗi bạn chọn một câu lạc bộ. Trên biểu đồ hình quạt tròn, phần Cờ vua chiếm ${{u*i}}\%$, phần Bơi chiếm ${{u*j}}\%$. Sau đó có ${{k}}$ bạn đổi từ Cờ vua sang Bơi. Vẽ lại biểu đồ thì phần Bơi chiếm bao nhiêu phần trăm?
\goiy{Tính số bạn chọn Bơi lúc đầu và lúc sau.}
\shortans{{{u*(j+k)}}}
\saithuong{{{u*j+k}}}{Không cộng thẳng ${{k}}$ bạn vào tỉ lệ phần trăm. Phải đổi số bạn ra tỉ lệ.}
\loigiai{Lúc đầu Bơi có ${{N}}\cdot{{u*j}}\%={{j}}$ bạn, lúc sau có ${{j}}+{{k}}={{j+k}}$ bạn. Tổng số bạn vẫn là ${{N}}$ nên Bơi chiếm $\dfrac{ {{j+k}} }{ {{N}} }\cdot 100\%={{u*(j+k)}}\%$.}
\end{exfb}

\begin{extf}
Bạn Hùng hỏi $50$ bạn đứng ở cổng trường về câu lạc bộ yêu thích (mỗi bạn chọn một) rồi vẽ biểu đồ hình quạt tròn với Bóng đá $46\%$, Cầu lông $30\%$, Cờ vua $20\%$, Bơi $4\%$. Mỗi khẳng định sau đúng hay sai?
\goiy{Đổi tỉ lệ ra số bạn bằng cách nhân với $50$.}
\choiceTF{\True Có $2$ bạn chọn Bơi.}
{\True Có $23$ bạn chọn Bóng đá.}
{Hỏi thêm $50$ bạn khác thì chắc chắn vẫn có đúng $46\%$ chọn Bóng đá. \sai{Kết quả của một nhóm $50$ bạn không chắc chắn lặp lại ở nhóm khác.}}
{Số bạn chọn Cờ vua nhiều hơn số bạn chọn Bơi $16$ bạn. \sai{$16\%$ là hiệu hai tỉ lệ, ứng với $50\cdot 16\%=8$ bạn.}}
\loigiai{$50\cdot 4\%=2$; $50\cdot 46\%=23$. Cờ vua hơn Bơi $20\%-4\%=16\%$, ứng với $8$ bạn. Hỏi nhóm khác có thể ra tỉ lệ khác.}
\end{extf}
$ltt$, 502, 'Claude – cố vấn Toán', 'thi-dau', 'k7-c5')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c2-kho-thi-dau-chuong-2-hang-dang-thuc-dot-2', 'Kho Thi đấu · Chương 2. Hằng đẳng thức đáng nhớ và ứng dụng · đợt 2', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 2. Hằng đẳng thức đáng nhớ và ứng dụng · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
%@ a = ngaunhien(2, 5)
Đa thức $x^3+{{a^3}}$ có nhân tử nào sau đây?
\choice{\True $x+{{a}}$}
{$x-{{a}}$ \sai{$x^3+{{a^3}}$ là tổng hai lập phương, $(x+{{a}})(x^2-{{a}}x+{{a*a}})$. Nhân tử $x-{{a}}$ là của hiệu hai lập phương.}}
{$x^2+{{a}}x+{{a*a}}$ \sai{Thừa số thứ hai là $x^2-{{a}}x+{{a*a}}$, hạng tử giữa mang dấu trừ.}}
{$x+{{a^3}}$ \sai{${{a^3}}={{a}}^3$, nên $x^3+{{a^3}}$ là tổng lập phương của $x$ và ${{a}}$.}}
\loigiai{$x^3+{{a^3}}=x^3+{{a}}^3=(x+{{a}})(x^2-{{a}}x+{{a*a}})$, có nhân tử $x+{{a}}$.}
\end{ex}

\begin{ex}
Từ một tấm bìa hình vuông cạnh $x$, người ta cắt bỏ một hình vuông cạnh $y$ ở một góc (phần tô màu là phần còn lại). Biểu thức nào bằng diện tích phần còn lại?
\begin{tikzpicture}
\fill[gray!25] (0,0)--(5,0)--(5,3)--(3,3)--(3,5)--(0,5)--cycle;
\draw[thick] (0,0)--(5,0)--(5,3)--(3,3)--(3,5)--(0,5)--cycle;
\draw[dashed] (3,3) rectangle (5,5);
\node[below] at (2.5,0) {$x$};
\node[left] at (0,2.5) {$x$};
\node[above] at (4,5) {$y$};
\node[right] at (5,4) {$y$};
\end{tikzpicture}
\choice{\True $(x-y)(x+y)$}
{$(x-y)^2$ \sai{$(x-y)^2$ là diện tích hình vuông cạnh $x-y$. Phần còn lại có diện tích $x^2-y^2$.}}
{$x^2+y^2$ \sai{Phần hình vuông cạnh $y$ bị cắt bỏ nên phải trừ đi $y^2$.}}
{$x(x-y)$ \sai{Đó mới là diện tích hình chữ nhật kích thước $x$ và $x-y$, còn thiếu phần $y(x-y)$.}}
\loigiai{Diện tích phần còn lại là $x^2-y^2=(x-y)(x+y)$.}
\end{ex}

\begin{exfb}
%@ s = ngaunhien(5, 20)
%@ d = ngaunhien(2, 9)
%@ dieukien: d < s
Biết $x+y={{s}}$ và $x^2-y^2={{s*d}}$. Tính $x-y$.
\shortans{{{d}}}
\saithuong{{{s*s*d}}}{$x^2-y^2=(x-y)(x+y)$, nên $(x-y)\cdot{{s}}={{s*d}}$. Tìm thừa số chưa biết thì chia cho ${{s}}$, không nhân.}
\loigiai{$x^2-y^2=(x-y)(x+y)$, nên $(x-y)\cdot{{s}}={{s*d}}$, suy ra $x-y={{d}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(2, 9)
Nhân tử chung của hai đa thức $(x-{{a}})^2$ và $x^2-{{a*a}}$ là
\choice{\True $x-{{a}}$}
{$x+{{a}}$ \sai{$(x-{{a}})^2=(x-{{a}})(x-{{a}})$ không có nhân tử $x+{{a}}$.}}
{$(x-{{a}})^2$ \sai{$x^2-{{a*a}}=(x-{{a}})(x+{{a}})$ chỉ chứa $x-{{a}}$ một lần.}}
{$x^2$ \sai{$x^2-{{a*a}}$ không có nhân tử $x^2$. Hãy phân tích cả hai đa thức trước.}}
\loigiai{$(x-{{a}})^2=(x-{{a}})(x-{{a}})$ và $x^2-{{a*a}}=(x-{{a}})(x+{{a}})$. Nhân tử chung là $x-{{a}}$.}
\end{ex}

\begin{exfb}
%@ s = ngaunhien(2, 9)
%@ q = ngaunhien(3, 20)
%@ dieukien: 4*q >= s*s && q != s*s
Biết $a+b={{s}}$ và $a^2-ab+b^2={{q}}$. Tính $a^3+b^3$.
\shortans{{{s*q}}}
\saithuong{{{s^3}}}{$a^3+b^3$ không bằng $(a+b)^3$. Dùng $a^3+b^3=(a+b)(a^2-ab+b^2)$.}
\loigiai{$a^3+b^3=(a+b)(a^2-ab+b^2)={{s}}\cdot{{q}}={{s*q}}$.}
\end{exfb}

\begin{extf}
Mỗi đa thức sau có viết được dưới dạng bình phương của một tổng hoặc một hiệu không?
\choiceTF{\True $4x^2-4xy+y^2$ \sai{$4x^2-4xy+y^2=(2x)^2-2\cdot 2x\cdot y+y^2=(2x-y)^2$.}}
{\True $x^2y^2+2xy+1$ \sai{$x^2y^2=(xy)^2$, nên đa thức bằng $(xy+1)^2$.}}
{$x^2+2xy-y^2$ \sai{Hạng tử $-y^2$ mang dấu trừ, trong khi bình phương của tổng hay hiệu đều có $+y^2$.}}
{$9x^2+6x+4$ \sai{$(3x+2)^2=9x^2+12x+4$. Hạng tử giữa phải là $12x$.}}
\loigiai{$4x^2-4xy+y^2=(2x-y)^2$; $x^2y^2+2xy+1=(xy+1)^2$. Đa thức $x^2+2xy-y^2$ có $-y^2$ nên không có dạng đó; $9x^2+6x+4$ có hạng tử giữa $6x\ne 2\cdot 3x\cdot 2$.}
\end{extf}

\man{2}{Thông hiểu}

\begin{exmatch}
Nối mỗi đa thức với dạng phân tích thành nhân tử của nó.
\pair{$x^2-9$}{$(x-3)(x+3)$}
\pair{$x^2-6x+9$}{$(x-3)^2$}
\pair{$x^3-27$}{$(x-3)(x^2+3x+9)$}
\pair{$x^3-9x$}{$x(x-3)(x+3)$}
\loigiai{$x^2-9$ là hiệu hai bình phương; $x^2-6x+9$ là bình phương một hiệu; $x^3-27$ là hiệu hai lập phương; $x^3-9x=x(x^2-9)=x(x-3)(x+3)$.}
\end{exmatch}

\begin{extf}
Với mọi $x$, $y$, mỗi đẳng thức sau đúng hay sai?
\choiceTF{\True $x^3+y^3=(x+y)^3-3xy(x+y)$ \sai{$(x+y)^3=x^3+3x^2y+3xy^2+y^3=x^3+y^3+3xy(x+y)$.}}
{$x^3+y^3=(x+y)^3$ \sai{$(x+y)^3$ còn hai hạng tử $3x^2y$ và $3xy^2$.}}
{\True $x^3-y^3=(x-y)^3+3xy(x-y)$ \sai{$(x-y)^3=x^3-y^3-3x^2y+3xy^2=x^3-y^3-3xy(x-y)$.}}
{$(x-y)^3=x^3-y^3$ \sai{$(x-y)^3=x^3-3x^2y+3xy^2-y^3$, còn hai hạng tử ở giữa.}}
\loigiai{$(x+y)^3=x^3+y^3+3xy(x+y)$ và $(x-y)^3=x^3-y^3-3xy(x-y)$. Chuyển vế được hai đẳng thức đúng.}
\end{extf}

\begin{ex}
%@ a = ngaunhien(2, 5)
Bạn Bình viết $x^3+{{a^3}}=(x+{{a}})(x^2+{{a}}x+{{a*a}})$. Nhận xét nào đúng?
\choice{\True Bình sai dấu hạng tử giữa của ngoặc thứ hai, phải là $-{{a}}x$.}
{Bình sai ngoặc thứ nhất, phải là $x-{{a}}$. \sai{Tổng hai lập phương có nhân tử $x+{{a}}$, ngoặc thứ nhất đúng.}}
{Bình sai hạng tử giữa, phải là $-{{2*a}}x$. \sai{Hạng tử giữa là $-AB=-{{a}}x$, không có hệ số $2$.}}
{Bình viết đúng. \sai{Khai triển thử, $(x+{{a}})(x^2+{{a}}x+{{a*a}})=x^3+{{2*a}}x^2+{{2*a*a}}x+{{a^3}}$.}}
\loigiai{$A^3+B^3=(A+B)(A^2-AB+B^2)$, nên $x^3+{{a^3}}=(x+{{a}})(x^2-{{a}}x+{{a*a}})$.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(2, 9)
%@ s = ngaunhien(10, 20)
Tìm số tự nhiên $x$, biết $x^2+{{2*a}}x+{{a*a}}={{s*s}}$.
\shortans{{{s-a}}}
\saithuong{{{s+a}}}{Vế trái bằng $(x+{{a}})^2$. Từ $x+{{a}}={{s}}$ suy ra $x={{s}}-{{a}}$.}
\loigiai{$(x+{{a}})^2={{s}}^2$. Vì $x$ là số tự nhiên nên $x+{{a}}>0$, do đó $x+{{a}}={{s}}$, $x={{s-a}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(3, 9)
Phân tích $(x-{{a}})^3+(x-{{a}})^2$ thành nhân tử, ta được
\choice{\True $(x-{{a}})^2(x-{{a-1}})$}
{$(x-{{a}})^5$ \sai{Cộng hai lũy thừa không được cộng số mũ. Hãy đặt nhân tử chung $(x-{{a}})^2$.}}
{$(x-{{a}})^2(x-{{a}})$ \sai{Còn hạng tử $1$ vì $(x-{{a}})^2=(x-{{a}})^2\cdot 1$, nên ngoặc sau là $x-{{a}}+1$.}}
{$(x-{{a}})(x-{{a-1}})$ \sai{Nhân tử chung lớn nhất là $(x-{{a}})^2$, không phải $x-{{a}}$.}}
\loigiai{$(x-{{a}})^3+(x-{{a}})^2=(x-{{a}})^2\big[(x-{{a}})+1\big]=(x-{{a}})^2(x-{{a-1}})$.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(2, 9)
Đa thức nào bằng $(x^2-{{a}})^2$ với mọi $x$?
\choice{\True $x^4-{{2*a}}x^2+{{a*a}}$}
{$x^4-{{a*a}}$ \sai{Bình phương một hiệu còn hạng tử $-2AB$ ở giữa.}}
{$x^4-{{2*a}}x+{{a*a}}$ \sai{Ở đây $A=x^2$, nên $2AB=2\cdot x^2\cdot{{a}}={{2*a}}x^2$.}}
{$x^2-{{2*a}}x+{{a*a}}$ \sai{$A=x^2$ nên $A^2=(x^2)^2=x^4$.}}
\loigiai{Với $A=x^2$, $B={{a}}$, ta có $(x^2-{{a}})^2=x^4-2\cdot x^2\cdot{{a}}+{{a*a}}=x^4-{{2*a}}x^2+{{a*a}}$.}
\end{ex}

\man{3}{Vận dụng}

\begin{exsx}
%@ a = ngaunhien(2, 9)
Phân tích $x^3-{{a}}x^2+x-{{a}}$ thành nhân tử. Sắp xếp các bước thành lời giải đúng.
\buoc{$x^3-{{a}}x^2+x-{{a}}=(x^3-{{a}}x^2)+(x-{{a}})$}
\buoc{$=x^2(x-{{a}})+(x-{{a}})$}
\buoc{$=(x-{{a}})(x^2+1)$}
\nhieu{$=x^2(x-{{a}})-(x-{{a}})$}{Nhóm thứ hai là $+(x-{{a}})$, không đổi dấu.}
\nhieu{$=(x-{{a}})\cdot x^2$}{Còn nhóm $(x-{{a}})=(x-{{a}})\cdot 1$, nên ngoặc sau là $x^2+1$.}
\loigiai{Vậy $x^3-{{a}}x^2+x-{{a}}=(x-{{a}})(x^2+1)$.}
\end{exsx}

\begin{exfb}
%@ a = ngaunhien(2, 5)
%@ b = ngaunhien(1, 4)
%@ dieukien: b < a
Khai triển $({{a}}x-{{b}})^3$ thành đa thức. Tổng các hệ số của đa thức đó là bao nhiêu?
\shortans{{{(a-b)^3}}}
\saithuong{{{a^3-b^3}}}{$({{a}}x-{{b}})^3$ còn hai hạng tử ở giữa. Tổng các hệ số bằng giá trị của đa thức tại $x=1$.}
\loigiai{$({{a}}x-{{b}})^3={{a^3}}x^3-{{3*a*a*b}}x^2+{{3*a*b*b}}x-{{b^3}}$. Tổng các hệ số là ${{a^3}}-{{3*a*a*b}}+{{3*a*b*b}}-{{b^3}}={{(a-b)^3}}$. Cách nhanh hơn là thay $x=1$ vào đa thức, vì khi đó mỗi hạng tử chỉ còn đúng hệ số của nó; nên tổng các hệ số bằng $({{a}}\cdot 1-{{b}})^3=({{a}}-{{b}})^3={{(a-b)^3}}$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(1, 3)
%@ c = ngaunhien(2, 9)
Viết $x^3+{{3*a}}x^2+{{3*a*a}}x+{{a^3+c}}$ dưới dạng $(x+m)^3+n$ với $m$, $n$ là số, ta được
\choice{\True $(x+{{a}})^3+{{c}}$}
{$(x+{{a}})^3+{{a^3+c}}$ \sai{$(x+{{a}})^3$ đã chứa ${{a^3}}$, chỉ còn thừa ${{c}}$.}}
{$(x+{{3*a}})^3+{{c}}$ \sai{Hạng tử thứ hai của $(x+m)^3$ là $3mx^2$, nên $3m={{3*a}}$, $m={{a}}$.}}
{$(x+{{a}})^3-{{c}}$ \sai{${{a^3+c}}={{a^3}}+{{c}}$, phần thừa ra là $+{{c}}$.}}
\loigiai{$(x+{{a}})^3=x^3+{{3*a}}x^2+{{3*a*a}}x+{{a^3}}$, nên đa thức đã cho bằng $(x+{{a}})^3+{{c}}$.}
\end{ex}

\begin{extf}
Cho đa thức $A=x^3-x$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $A=(x-1)x(x+1)$ \sai{$A=x(x^2-1)=x(x-1)(x+1)$.}}
{\True Với mọi số nguyên $x$, $A$ chia hết cho $6$. \sai{$A=(x-1)x(x+1)$ là tích ba số nguyên liên tiếp, nên chia hết cho $2$ và cho $3$.}}
{$A=x(x-1)^2$ \sai{$x^2-1=(x-1)(x+1)$, không phải $(x-1)^2$.}}
{Với mọi $x\ge 0$ thì $A\ge 0$. \sai{Với $0<x<1$ thì $x-1<0$ nên $A<0$, ví dụ $x=\dfrac12$ thì $A=-\dfrac38$.}}
\loigiai{$A=x(x^2-1)=(x-1)x(x+1)$. Với $x$ nguyên, đây là tích ba số nguyên liên tiếp nên có một thừa số chia hết cho $2$, một thừa số chia hết cho $3$, do đó $A$ chia hết cho $6$. Với $x=\dfrac12$ thì $A=\dfrac18-\dfrac12=-\dfrac38<0$.}
\end{extf}

\begin{exfb}
%@ a = ngaunhien(1, 5)
%@ x0 = ngaunhien(3, 15)
Một hình vuông có cạnh $x$ (cm). Nếu tăng cạnh thêm ${{a}}$ cm thì diện tích tăng thêm ${{2*a*x0+a*a}}$ $\text{cm}^2$. Tìm $x$.
\shortans{{{x0}}}
\saithuong{{{x0+a}}}{Đó là cạnh sau khi tăng. Đề hỏi cạnh ban đầu $x$.}
\loigiai{Diện tích tăng thêm là $(x+{{a}})^2-x^2={{2*a}}x+{{a*a}}$. Từ ${{2*a}}x+{{a*a}}={{2*a*x0+a*a}}$ suy ra ${{2*a}}x={{2*a*x0}}$, $x={{x0}}$.}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{ex}
Có bao nhiêu cặp số nguyên dương $(x;y)$ thỏa mãn $x^2-y^2=15$?
\goiy{$(x-y)(x+y)=15$ với $0<x-y<x+y$.}
\choice{\True $2$}
{$1$ \sai{Ngoài cặp ứng với $x-y=1$, $x+y=15$ còn cặp ứng với $x-y=3$, $x+y=5$.}}
{$4$ \sai{Chỉ lấy cách viết $15$ thành tích hai số dương mà thừa số đầu nhỏ hơn, có hai cách $1\cdot 15$ và $3\cdot 5$.}}
{$0$ \sai{Thử $x=4$, $y=1$ thì $16-1=15$.}}
\loigiai{$(x-y)(x+y)=15$ và $0<x-y<x+y$. Có hai trường hợp, $x-y=1$, $x+y=15$ cho $(8;7)$; $x-y=3$, $x+y=5$ cho $(4;1)$. Vậy có $2$ cặp.}
\end{ex}

\begin{ex}
Bạn Nam "chứng minh" $2=1$ như sau. Cho $a=b\ne 0$. Khi đó (1) $a^2-b^2=ab-b^2$; (2) $(a-b)(a+b)=b(a-b)$; (3) $a+b=b$; (4) $2b=b$, nên $2=1$. Nam sai ở bước nào?
\goiy{Ở mỗi bước, Nam đã làm phép biến đổi gì với hai vế? Phép biến đổi đó có được phép khi $a=b$ không?}
\choice{\True Bước (3)}
{Bước (1) \sai{Từ $a=b$ có $a^2=ab$, trừ hai vế cho $b^2$ được bước (1), đúng.}}
{Bước (2) \sai{Bước (2) chỉ phân tích hai vế thành nhân tử, đúng.}}
{Bước (4) \sai{Thay $a=b$ vào $a+b=b$ được $2b=b$; nếu bước (3) đúng thì chia cho $b\ne 0$ là được phép.}}
\loigiai{Ở bước (3), Nam chia hai vế cho $a-b$. Nhưng $a=b$ nên $a-b=0$, không được chia cho $0$.}
\end{ex}

\begin{exfb}
%@ s = ngaunhien(2, 6)
Biết $x+y={{s}}$. Tính giá trị của $A=x^3+y^3+{{3*s}}xy$.
\goiy{Viết $x^3+y^3$ theo $x+y$ và $xy$.}
\shortans{{{s^3}}}
\saithuong{{{s*s}}}{Biểu thức có bậc $3$. Dùng $x^3+y^3=(x+y)^3-3xy(x+y)$.}
\loigiai{$x^3+y^3=(x+y)^3-3xy(x+y)={{s^3}}-{{3*s}}xy$. Vậy $A={{s^3}}-{{3*s}}xy+{{3*s}}xy={{s^3}}$.}
\end{exfb}
$ltt$, 202, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c2')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c3-kho-thi-dau-chuong-3-tu-giac-dot-1', 'Kho Thi đấu · Chương 3. Tứ giác · đợt 1', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 3. Tứ giác · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Bộ bốn số đo nào sau đây có thể là số đo bốn góc của một tứ giác lồi?
\choice{\True $65^\circ$, $95^\circ$, $110^\circ$, $90^\circ$}
{$70^\circ$, $80^\circ$, $100^\circ$, $120^\circ$ \sai{Tổng bằng $370^\circ$, khác $360^\circ$.}}
{$60^\circ$, $60^\circ$, $60^\circ$, $180^\circ$ \sai{Tổng đúng $360^\circ$ nhưng góc $180^\circ$ thì ba đỉnh thẳng hàng, không tạo thành tứ giác.}}
{$30^\circ$, $40^\circ$, $50^\circ$, $60^\circ$ \sai{Tổng bằng $180^\circ$. Đó là tổng ba góc của tam giác, tổng bốn góc của tứ giác là $360^\circ$.}}
\loigiai{Tổng các góc của một tứ giác bằng $360^\circ$ và mỗi góc của tứ giác lồi nhỏ hơn $180^\circ$. Chỉ bộ $65^\circ+95^\circ+110^\circ+90^\circ=360^\circ$ thỏa mãn.}
\end{ex}

\begin{ex}
Hình nào sau đây luôn có hai đường chéo vuông góc với nhau?
\choice{\True Hình thoi}
{Hình chữ nhật \sai{Hai đường chéo của hình chữ nhật bằng nhau, chỉ vuông góc khi đó là hình vuông.}}
{Hình bình hành \sai{Hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường, chưa chắc vuông góc.}}
{Hình thang cân \sai{Hai đường chéo của hình thang cân bằng nhau, chưa chắc vuông góc.}}
\loigiai{Trong hình thoi, hai đường chéo vuông góc với nhau. Hình chữ nhật, hình bình hành, hình thang cân không có tính chất này.}
\end{ex}

\begin{exfb}
%@ x = ngaunhien(50, 130)
%@ dieukien: x != 90
Tứ giác lồi $ABCD$ có góc kề bù với góc $D$ bằng ${{x}}^\circ$. Tính tổng $\widehat{A}+\widehat{B}+\widehat{C}$ (đơn vị độ).
\shortans{{{180+x}}}
\saithuong{{{180-x}}}{Đó là số đo góc $D$. Đề hỏi tổng ba góc còn lại.}
\loigiai{$\widehat{D}=180^\circ-{{x}}^\circ={{180-x}}^\circ$. Tổng các góc của tứ giác bằng $360^\circ$ nên $\widehat{A}+\widehat{B}+\widehat{C}=360^\circ-{{180-x}}^\circ={{180+x}}^\circ$.}
\end{exfb}

\begin{ex}
Hình thang $ABCD$ có $AB\parallel CD$. Cặp góc nào sau đây luôn bù nhau?
\choice{\True $\widehat{A}$ và $\widehat{D}$}
{$\widehat{A}$ và $\widehat{B}$ \sai{$\widehat{A}$, $\widehat{B}$ là hai góc kề đáy $AB$, chỉ bằng nhau khi là hình thang cân, không luôn bù nhau.}}
{$\widehat{A}$ và $\widehat{C}$ \sai{Đây là hai góc đối, chỉ bù nhau trong một số trường hợp riêng.}}
{$\widehat{B}$ và $\widehat{D}$ \sai{Đây là hai góc đối, chỉ bù nhau trong một số trường hợp riêng.}}
\loigiai{$AB\parallel CD$ nên $\widehat{A}$ và $\widehat{D}$ là hai góc trong cùng phía tạo bởi cạnh bên $AD$, do đó $\widehat{A}+\widehat{D}=180^\circ$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hình chữ nhật là hình bình hành.}
{Hình thang cân là hình bình hành.}
{\True Hình vuông vừa là hình chữ nhật, vừa là hình thoi.}
{Hình thoi là hình chữ nhật.}
\loigiai{Hình chữ nhật có các cạnh đối song song nên là hình bình hành. Hình thang cân thường chỉ có một cặp cạnh đối song song nên không là hình bình hành. Hình vuông có bốn góc vuông và bốn cạnh bằng nhau nên vừa là hình chữ nhật, vừa là hình thoi. Hình thoi chưa chắc có góc vuông nên không là hình chữ nhật.}
\end{extf}

\begin{ex}
Tứ giác $ABCD$ có các kí hiệu như hình vẽ. Tên gọi chính xác nhất của tứ giác $ABCD$ là
\begin{tikzpicture}
\coordinate (A) at (0,0); \coordinate (B) at (3,0); \coordinate (C) at (3,3); \coordinate (D) at (0,3);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (0.3,0)--(0.3,0.3)--(0,0.3);
\draw (1.5,-0.12)--(1.5,0.12); \draw (2.88,1.5)--(3.12,1.5); \draw (1.5,2.88)--(1.5,3.12); \draw (-0.12,1.5)--(0.12,1.5);
\node[below left] at (A) {$A$}; \node[below right] at (B) {$B$}; \node[above right] at (C) {$C$}; \node[above left] at (D) {$D$};
\end{tikzpicture}
\choice{\True hình vuông}
{hình thoi \sai{Bốn cạnh bằng nhau nên là hình thoi, nhưng hình thoi này còn có một góc vuông.}}
{hình chữ nhật \sai{Hình còn có bốn cạnh bằng nhau, nên có tên gọi chính xác hơn.}}
{hình bình hành \sai{Chưa dùng hết các kí hiệu: bốn cạnh bằng nhau và một góc vuông.}}
\loigiai{Các kí hiệu cho biết bốn cạnh bằng nhau nên $ABCD$ là hình thoi. Hình thoi có một góc vuông là hình vuông.}
\end{ex}

\man{2}{Thông hiểu}

\begin{exfb}
%@ d = chon(20, 30, 40, 50, 60, 70)
Hình thang $ABCD$ ($AB\parallel CD$) có $\widehat{A}-\widehat{D}={{d}}^\circ$. Tính số đo góc $A$ (đơn vị độ).
\shortans{{{(180+d)/2}}}
\saithuong{{{(180-d)/2}}}{Đó là số đo góc $D$. Góc $A$ lớn hơn góc $D$.}
\loigiai{$AB\parallel CD$ nên $\widehat{A}+\widehat{D}=180^\circ$. Kết hợp $\widehat{A}-\widehat{D}={{d}}^\circ$ được $\widehat{A}=(180^\circ+{{d}}^\circ):2={{(180+d)/2}}^\circ$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(25, 60)
%@ b = ngaunhien(25, 60)
%@ dieukien: a != b && a + b < 150 && a + b != 90 && 180 - a - b != a && 180 - a - b != b
Hình bình hành $ABCD$ có $\widehat{BAC}={{a}}^\circ$ và $\widehat{CAD}={{b}}^\circ$. Số đo góc $ACD$ bằng
\choice{\True ${{a}}^\circ$}
{${{b}}^\circ$ \sai{$\widehat{CAD}$ so le trong với $\widehat{ACB}$ (vì $AD\parallel BC$), không phải với $\widehat{ACD}$.}}
{${{a+b}}^\circ$ \sai{Đó là số đo góc $BAD$.}}
{${{180-a-b}}^\circ$ \sai{Đó là số đo góc $ADC$.}}
\loigiai{$AB\parallel CD$ nên $\widehat{ACD}=\widehat{BAC}={{a}}^\circ$ (hai góc so le trong).}
\end{ex}

\begin{ex}
%@ a = ngaunhien(20, 40)
%@ dieukien: a != 30
Hình thang cân $ABCD$ ($AB\parallel CD$) có $\widehat{ACD}={{a}}^\circ$. Số đo góc $BDC$ bằng
\choice{\True ${{a}}^\circ$}
{${{2*a}}^\circ$ \sai{Hai góc này bằng nhau vì $\triangle ADC=\triangle BCD$, không gấp đôi nhau.}}
{${{90-a}}^\circ$ \sai{Hai đường chéo hình thang cân không nhất thiết vuông góc.}}
{${{180-2*a}}^\circ$ \sai{Đó là số đo góc tạo bởi hai đường chéo, $\widehat{DOC}$ với $O$ là giao điểm của $AC$ và $BD$.}}
\loigiai{$\triangle ADC$ và $\triangle BCD$ có $AD=BC$, $\widehat{ADC}=\widehat{BCD}$, $DC$ chung nên $\triangle ADC=\triangle BCD$ (c.g.c). Suy ra $\widehat{BDC}=\widehat{ACD}={{a}}^\circ$.}
\end{ex}

\begin{exmatch}
Tứ giác $ABCD$ có hai đường chéo cắt nhau tại $O$. Nối mỗi điều kiện với tên gọi chính xác nhất của $ABCD$.
\pair{$OA=OC$, $OB=OD$}{Hình bình hành}
\pair{$OA=OB=OC=OD$}{Hình chữ nhật}
\pair{$OA=OC$, $OB=OD$, $AC\perp BD$}{Hình thoi}
\pair{$OA=OB=OC=OD$, $AC\perp BD$}{Hình vuông}
\loigiai{Hai đường chéo cắt nhau tại trung điểm mỗi đường thì $ABCD$ là hình bình hành. Thêm hai đường chéo bằng nhau ($OA=OB=OC=OD$) thì là hình chữ nhật. Hình bình hành có hai đường chéo vuông góc là hình thoi. Hình chữ nhật có hai đường chéo vuông góc là hình vuông.}
\end{exmatch}

\begin{exfb}
%@ a = ngaunhien(60, 100)
%@ c = ngaunhien(40, 90)
%@ dieukien: (360 - a - c) % 2 == 0 && a != c
Tứ giác $ABCD$ có $AB=AD$, $CB=CD$, $\widehat{BAD}={{a}}^\circ$ và $\widehat{BCD}={{c}}^\circ$. Tính số đo góc $ABC$ (đơn vị độ).
\shortans{{{(360-a-c)/2}}}
\saithuong{{{360-a-c}}}{Đó là tổng $\widehat{ABC}+\widehat{ADC}$. Hai góc này bằng nhau.}
\loigiai{$\triangle ABC=\triangle ADC$ (c.c.c) nên $\widehat{ABC}=\widehat{ADC}$. Tổng các góc của tứ giác bằng $360^\circ$ nên $\widehat{ABC}+\widehat{ADC}=360^\circ-{{a}}^\circ-{{c}}^\circ={{360-a-c}}^\circ$. Vậy $\widehat{ABC}={{(360-a-c)/2}}^\circ$.}
\end{exfb}

\begin{ex}
%@ p = ngaunhien(8, 15)
%@ c = ngaunhien(5, 14)
%@ dieukien: c < p && p != 2*c
Hình bình hành $ABCD$ có chu vi ${{2*p}}$ cm và đường chéo $AC={{c}}$ cm. Chu vi tam giác $ABC$ bằng
\choice{\True ${{p+c}}$ cm}
{${{2*p+c}}$ cm \sai{Chu vi hình bình hành gồm bốn cạnh. Tam giác $ABC$ chỉ có $AB+BC$, bằng nửa chu vi.}}
{${{p}}$ cm \sai{Đó mới là $AB+BC$, còn thiếu cạnh $AC$.}}
{${{2*p-c}}$ cm \sai{Chu vi tam giác là tổng ba cạnh $AB+BC+CA$, phải cộng $AC$.}}
\loigiai{Hai cạnh đối của hình bình hành bằng nhau nên $AB+BC={{2*p}}:2={{p}}$ (cm). Chu vi tam giác $ABC$ bằng $AB+BC+AC={{p}}+{{c}}={{p+c}}$ (cm).}
\end{ex}

\man{3}{Vận dụng}

\begin{exfb}
%@ b = ngaunhien(4, 9)
%@ d = ngaunhien(2, 6)
%@ dieukien: b != d
Hình bình hành $ABCD$ có $AB={{b+d}}$ cm, $AD={{b}}$ cm. Tia phân giác của góc $A$ cắt cạnh $CD$ tại $E$. Tính độ dài $EC$ (đơn vị cm).
\shortans{{{d}}}
\saithuong{{{b}}}{Đó là độ dài $DE$. Đề hỏi $EC$.}
\loigiai{$AB\parallel CD$ nên $\widehat{DEA}=\widehat{EAB}$ (so le trong). Mà $\widehat{EAB}=\widehat{DAE}$ (tia phân giác) nên $\widehat{DEA}=\widehat{DAE}$, tam giác $ADE$ cân tại $D$, $DE=AD={{b}}$ cm. Vậy $EC=CD-DE={{b+d}}-{{b}}={{d}}$ (cm).}
\end{exfb}

\begin{extf}
%@ a = ngaunhien(3, 12)
Hình thoi $ABCD$ có chu vi ${{4*a}}$ cm và $\widehat{BAD}=60^\circ$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Tam giác $ABD$ là tam giác đều.}
{\True $BD={{a}}$ cm.}
{$AC={{2*a}}$ cm.}
{\True $\widehat{ABC}=120^\circ$.}
\loigiai{Cạnh hình thoi bằng ${{4*a}}:4={{a}}$ (cm). Tam giác $ABD$ cân tại $A$ ($AB=AD$) có góc $60^\circ$ nên là tam giác đều, $BD=AB={{a}}$ cm. Gọi $O$ là giao điểm hai đường chéo, tam giác $AOB$ vuông tại $O$ nên $AO<AB={{a}}$ cm, do đó $AC=2AO<{{2*a}}$ cm. Hai góc kề một cạnh bù nhau nên $\widehat{ABC}=180^\circ-60^\circ=120^\circ$.}
\end{extf}

\begin{extf}
Mỗi khẳng định sau về dấu hiệu nhận biết đúng hay sai?
\choiceTF{\True Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường và bằng nhau là hình chữ nhật.}
{Tứ giác có hai đường chéo vuông góc với nhau là hình thoi.}
{\True Tứ giác có hai đường chéo vuông góc với nhau tại trung điểm của mỗi đường là hình thoi.}
{Hình thang có hai đường chéo bằng nhau là hình chữ nhật.}
\loigiai{Hai đường chéo cắt nhau tại trung điểm mỗi đường thì tứ giác là hình bình hành; hình bình hành có hai đường chéo bằng nhau là hình chữ nhật, có hai đường chéo vuông góc là hình thoi. Chỉ biết hai đường chéo vuông góc thì chưa có hình bình hành (ví dụ tứ giác có $AB=AD$, $CB=CD$, $AB\ne CB$). Hình thang có hai đường chéo bằng nhau là hình thang cân, chưa chắc là hình chữ nhật.}
\end{extf}

\begin{exsd}
Cho hình bình hành $ABCD$ có hai đường chéo cắt nhau tại $O$. Một đường thẳng đi qua $O$ cắt cạnh $AB$ tại $E$ và cắt cạnh $CD$ tại $F$. Chứng minh tứ giác $AECF$ là hình bình hành.
\begin{tikzpicture}
\coordinate (A) at (0,0); \coordinate (B) at (4,0); \coordinate (C) at (5.2,2.6); \coordinate (D) at (1.2,2.6);
\coordinate (O) at (2.6,1.3); \coordinate (E) at (1.6,0); \coordinate (F) at (3.6,2.6);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (A)--(C); \draw (B)--(D); \draw (E)--(F);
\draw[dashed] (E)--(C); \draw[dashed] (A)--(F);
\fill (O) circle (1.5pt);
\node[below left] at (A) {$A$}; \node[below right] at (B) {$B$}; \node[above right] at (C) {$C$}; \node[above left] at (D) {$D$};
\node[below] at (E) {$E$}; \node[above] at (F) {$F$}; \node[right] at (2.68,1.2) {$O$};
\end{tikzpicture}
\nut{1}{$AECF$ là hình bình hành}{tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường}
\nut{2}[1]{$OA=OC$}{hai đường chéo của hình bình hành $ABCD$ cắt nhau tại trung điểm mỗi đường}
\nut{3}[1]{$OE=OF$}{hai cạnh tương ứng}
\nut{4}[3]{$\triangle OBE=\triangle ODF$}{g.c.g}
\nut{5}[4]{$\widehat{OBE}=\widehat{ODF}$}{so le trong, $AB\parallel CD$}
\nut{6}[4]{$OB=OD$}{hai đường chéo của hình bình hành $ABCD$ cắt nhau tại trung điểm mỗi đường}
\nut{7}[4]{$\widehat{BOE}=\widehat{DOF}$}{hai góc đối đỉnh}
\an{3,5}
\anly{1,4}
\nhieu{$OE=OB$}{Không có lí do để $OE=OB$. Cần $OE=OF$ để $O$ là trung điểm của $EF$.}
\nhieu{$\widehat{OBE}=\widehat{OFD}$}{Cặp góc so le trong (cát tuyến $BD$ cắt $AB$, $CD$) là $\widehat{OBE}$ và $\widehat{ODF}$.}
\nhieuly{c.g.c}{Ở đây có một cạnh $OB=OD$ và hai góc kề cạnh đó, đó là trường hợp g.c.g.}
\nhieuly{tứ giác có hai cạnh đối song song}{Đó chưa phải dấu hiệu hình bình hành. Ở đây hai đường chéo $AC$, $EF$ cắt nhau tại trung điểm $O$ của mỗi đường.}
\loigiai{$\triangle OBE=\triangle ODF$ (g.c.g) nên $OE=OF$. Lại có $OA=OC$, nên hai đường chéo $AC$, $EF$ của tứ giác $AECF$ cắt nhau tại trung điểm $O$ của mỗi đường. Vậy $AECF$ là hình bình hành.}
\end{exsd}

\begin{ex}
Cho hình bình hành $ABCD$, $E$ và $F$ lần lượt là trung điểm của $AB$ và $CD$. Vẽ thêm các đoạn thẳng $EF$, $DE$, $BF$ như hình. Trong hình có bao nhiêu hình bình hành?
\begin{tikzpicture}
\coordinate (A) at (0,0); \coordinate (B) at (5,0); \coordinate (C) at (6.2,2.6); \coordinate (D) at (1.2,2.6);
\coordinate (E) at (2.5,0); \coordinate (F) at (3.7,2.6);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (E)--(F); \draw (D)--(E); \draw (B)--(F);
\node[below left] at (A) {$A$}; \node[below right] at (B) {$B$}; \node[above right] at (C) {$C$}; \node[above left] at (D) {$D$};
\node[below] at (E) {$E$}; \node[above] at (F) {$F$};
\end{tikzpicture}
\choice{\True $4$}
{$3$ \sai{Còn tứ giác $EBFD$ có $EB=DF$ và $EB\parallel DF$.}}
{$2$ \sai{Còn sót. Các tứ giác $ABCD$, $AEFD$, $EBCF$, $EBFD$ đều là hình bình hành.}}
{$5$ \sai{Tứ giác $ABFD$ và $EBCD$ chỉ có một cặp cạnh đối song song, hai cạnh đó không bằng nhau, nên chỉ là hình thang.}}
\loigiai{$AE=EB=DF=FC=\dfrac{1}{2}AB$ và $AB\parallel CD$. Các tứ giác $AEFD$, $EBCF$, $EBFD$ có một cặp cạnh đối song song và bằng nhau nên là hình bình hành. Cùng với $ABCD$, có $4$ hình bình hành.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ a = ngaunhien(3, 9)
%@ b = ngaunhien(4, 26)
%@ dieukien: b > a && b < 3*a
Hình thang cân $ABCD$ ($AB\parallel CD$, $AB<CD$) có $AB={{a}}$ cm, $CD={{b}}$ cm và đường chéo $DB$ là tia phân giác của góc $ADC$. Tính chu vi hình thang (đơn vị cm).
\goiy{Tìm một tam giác cân có cạnh $AB$.}
\shortans{{{3*a+b}}}
\saithuong{{{a+3*b}}}{Tam giác cân là $ABD$ (cân tại $A$) nên $AD=AB$, không phải $AD=CD$.}
\saithuong{{{2*a+b}}}{Còn cạnh bên $BC$. Hình thang cân có $BC=AD$.}
\loigiai{$AB\parallel CD$ nên $\widehat{ABD}=\widehat{BDC}$ (so le trong). Mà $\widehat{BDC}=\widehat{ADB}$ (tia phân giác) nên $\widehat{ABD}=\widehat{ADB}$, tam giác $ABD$ cân tại $A$, $AD=AB={{a}}$ cm. Hình thang cân nên $BC=AD={{a}}$ cm. Chu vi bằng ${{a}}+{{a}}+{{a}}+{{b}}={{3*a+b}}$ (cm).}
\end{exfb}

\begin{exfb}
Hình bình hành $ABCD$ có $AB=2AD$. Gọi $M$ là trung điểm của $AB$. Tính số đo góc $DMC$ (đơn vị độ).
\goiy{So sánh $AM$ với $AD$, và $MB$ với $BC$.}
\shortans{90}
\saithuong{60}{Tam giác $ADM$ chỉ cân tại $A$, chưa chắc đều. Hãy tính tổng $\widehat{AMD}+\widehat{BMC}$.}
\loigiai{$AM=AD$ nên tam giác $ADM$ cân tại $A$, $\widehat{AMD}=(180^\circ-\widehat{A}):2$. $MB=BC$ nên tam giác $BMC$ cân tại $B$, $\widehat{BMC}=(180^\circ-\widehat{B}):2$. Vì $\widehat{A}+\widehat{B}=180^\circ$ nên $\widehat{AMD}+\widehat{BMC}=(360^\circ-180^\circ):2=90^\circ$. Do đó $\widehat{DMC}=180^\circ-90^\circ=90^\circ$.}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(3, 10)
%@ m = ngaunhien(1, 5)
%@ dieukien: a != 2*m && a != m
Hình thang cân $ABCD$ ($AB\parallel CD$) có $AB={{a}}$ cm, $CD={{a+2*m}}$ cm và $\widehat{ADC}=60^\circ$. Độ dài cạnh bên $AD$ bằng
\goiy{Qua $B$ kẻ đường thẳng song song với $AD$.}
\choice{\True ${{2*m}}$ cm}
{${{m}}$ cm \sai{Đó là nửa hiệu hai đáy. Tam giác tạo thành là tam giác đều có cạnh bằng cả hiệu hai đáy.}}
{${{a}}$ cm \sai{Cạnh bên không nhất thiết bằng đáy nhỏ.}}
{${{a+2*m}}$ cm \sai{Đó là đáy lớn $CD$.}}
\loigiai{Qua $B$ kẻ $BE\parallel AD$ ($E$ thuộc $CD$). Tứ giác $ABED$ có các cạnh đối song song nên là hình bình hành, $DE=AB={{a}}$ cm, $BE=AD$. Suy ra $EC={{2*m}}$ cm. $\widehat{BEC}=\widehat{ADC}=60^\circ$ (đồng vị) và $\widehat{BCE}=\widehat{ADC}=60^\circ$ (hình thang cân), nên tam giác $BEC$ đều, $BC=EC={{2*m}}$ cm. Vậy $AD=BC={{2*m}}$ cm.}
\end{ex}
$ltt$, 301, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c3')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c3-kho-thi-dau-chuong-3-tu-giac-dot-2', 'Kho Thi đấu · Chương 3. Tứ giác · đợt 2', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 3. Tứ giác · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Hình thang cân $ABCD$ ($AB\parallel CD$) có $\widehat{A}=90^\circ$. Tứ giác $ABCD$ là
\choice{\True hình chữ nhật}
{hình vuông \sai{Chưa biết hai cạnh kề có bằng nhau không.}}
{hình thoi \sai{Chưa biết bốn cạnh có bằng nhau không.}}
{hình thang cân nhưng không phải hình chữ nhật \sai{$\widehat{B}=\widehat{A}=90^\circ$ và $\widehat{D}=180^\circ-\widehat{A}=90^\circ$, tứ giác có ba góc vuông.}}
\loigiai{Hai góc kề đáy $AB$ bằng nhau nên $\widehat{B}=\widehat{A}=90^\circ$. $AB\parallel CD$ nên $\widehat{D}=180^\circ-\widehat{A}=90^\circ$. Tứ giác có ba góc vuông là hình chữ nhật.}
\end{ex}

\begin{ex}
Tứ giác có bốn góc bằng nhau là
\choice{\True hình chữ nhật}
{hình vuông \sai{Bốn góc bằng nhau chỉ cho biết bốn góc vuông, chưa cho biết bốn cạnh bằng nhau.}}
{hình thoi \sai{Hình thoi có bốn cạnh bằng nhau, các góc chưa chắc bằng nhau.}}
{tứ giác có bốn cạnh bằng nhau \sai{Hình chữ nhật có hai cạnh kề thường không bằng nhau.}}
\loigiai{Tổng bốn góc bằng $360^\circ$, bốn góc bằng nhau nên mỗi góc bằng $90^\circ$. Tứ giác có bốn góc vuông là hình chữ nhật.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(5, 15)
%@ b = ngaunhien(3, 12)
%@ dieukien: a != b
Hình chữ nhật $ABCD$ có chu vi ${{2*(a+b)}}$ cm và $AB={{a}}$ cm. Tính độ dài cạnh $BC$ (đơn vị cm).
\shortans{{{b}}}
\saithuong{{{a+2*b}}}{Chu vi gồm bốn cạnh. Lấy nửa chu vi $AB+BC$ rồi mới trừ $AB$.}
\loigiai{$AB+BC={{2*(a+b)}}:2={{a+b}}$ (cm) nên $BC={{a+b}}-{{a}}={{b}}$ (cm).}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(40, 80)
%@ dieukien: a != 60
Hình thoi $ABCD$ có $\widehat{A}={{a}}^\circ$. Tổng $\widehat{A}+\widehat{B}+\widehat{C}$ bằng
\choice{\True ${{180+a}}^\circ$}
{${{3*a}}^\circ$ \sai{Ba góc không bằng nhau. $\widehat{B}=180^\circ-\widehat{A}$.}}
{${{360-a}}^\circ$ \sai{Lấy $360^\circ$ trừ góc còn lại là $\widehat{D}$, không trừ $\widehat{A}$.}}
{$180^\circ$ \sai{Đó là tổng hai góc kề một cạnh $\widehat{A}+\widehat{B}$, còn thiếu $\widehat{C}$.}}
\loigiai{Hình thoi là hình bình hành nên $\widehat{C}=\widehat{A}={{a}}^\circ$ và $\widehat{A}+\widehat{B}=180^\circ$. Tổng bằng $180^\circ+{{a}}^\circ={{180+a}}^\circ$.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 12)
%@ b = ngaunhien(2, 9)
%@ dieukien: (a*b) % 4 == 0 && a != b && a*b != 4*(a+b) && a*b != 8*(a+b) && a*b != 2*(a+b)
Hình chữ nhật $ABCD$ có $AB={{a}}$ cm, $BC={{b}}$ cm. Diện tích tam giác $ABC$ bằng
\choice{\True ${{a*b/2}}$ cm$^2$}
{${{a*b}}$ cm$^2$ \sai{Đó là diện tích cả hình chữ nhật. Đường chéo $AC$ chia nó thành hai tam giác bằng nhau.}}
{${{a*b/4}}$ cm$^2$ \sai{Đó là diện tích tam giác $OAB$ ($O$ là giao điểm hai đường chéo).}}
{${{2*(a+b)}}$ cm$^2$ \sai{Đó là số đo chu vi hình chữ nhật, không phải diện tích.}}
\loigiai{Tam giác $ABC$ vuông tại $B$ nên diện tích bằng $\dfrac{1}{2}\cdot AB\cdot BC=\dfrac{1}{2}\cdot{{a}}\cdot{{b}}={{a*b/2}}$ (cm$^2$).}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về đường chéo đúng hay sai?
\choiceTF{\True Trong hình thoi, mỗi đường chéo là đường phân giác của hai góc có đỉnh là hai đầu đường chéo đó.}
{Trong hình thoi, hai đường chéo bằng nhau.}
{Trong hình chữ nhật, hai đường chéo vuông góc với nhau.}
{\True Trong hình chữ nhật, hai đường chéo bằng nhau và cắt nhau tại trung điểm của mỗi đường.}
\loigiai{Hai đường chéo hình thoi vuông góc, cắt nhau tại trung điểm mỗi đường và là đường phân giác các góc, nhưng chưa chắc bằng nhau. Hai đường chéo hình chữ nhật bằng nhau, cắt nhau tại trung điểm mỗi đường, nhưng chỉ vuông góc khi là hình vuông.}
\end{extf}

\man{2}{Thông hiểu}

\begin{exfb}
%@ a = ngaunhien(2, 9)
%@ b = ngaunhien(2, 9)
%@ dieukien: a != b
Hình thoi $ABCD$ có hai đường chéo cắt nhau tại $O$, $OA={{a}}$ cm, $OB={{b}}$ cm. Tính diện tích hình thoi (đơn vị cm$^2$).
\shortans{{{2*a*b}}}
\saithuong{{{a*b}}}{$AC=2\cdot OA$, $BD=2\cdot OB$. Diện tích bằng nửa tích hai đường chéo $AC\cdot BD$.}
\saithuong{{{4*a*b}}}{Đó là tích hai đường chéo, còn phải chia cho $2$.}
\loigiai{$AC=2\cdot{{a}}={{2*a}}$ (cm), $BD=2\cdot{{b}}={{2*b}}$ (cm). Diện tích hình thoi bằng $\dfrac{1}{2}\cdot{{2*a}}\cdot{{2*b}}={{2*a*b}}$ (cm$^2$).}
\end{exfb}

\begin{exmatch}
Nối mỗi tứ giác với tên gọi chính xác nhất của nó.
\pair{Hình bình hành có một góc vuông}{Hình chữ nhật}
\pair{Hình bình hành có hai đường chéo vuông góc}{Hình thoi}
\pair{Hình chữ nhật có hai cạnh kề bằng nhau}{Hình vuông}
\pair{Hình thang có hai đường chéo bằng nhau}{Hình thang cân}
\loigiai{Đây là các dấu hiệu nhận biết trong SGK. Hình bình hành có một góc vuông là hình chữ nhật. Hình bình hành có hai đường chéo vuông góc là hình thoi. Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông. Hình thang có hai đường chéo bằng nhau là hình thang cân.}
\end{exmatch}

\begin{exfb}
%@ a = ngaunhien(50, 130)
%@ dieukien: a != 90
Tứ giác $ABCD$ có $AB=CD$, $AD=BC$ và $\widehat{A}={{a}}^\circ$. Tính số đo góc $B$ (đơn vị độ).
\shortans{{{180-a}}}
\saithuong{{{a}}}{$\widehat{A}$, $\widehat{B}$ là hai góc kề cạnh $AB$, không phải hai góc đối.}
\loigiai{Tứ giác có các cạnh đối bằng nhau là hình bình hành. Trong hình bình hành, hai góc kề một cạnh bù nhau nên $\widehat{B}=180^\circ-{{a}}^\circ={{180-a}}^\circ$.}
\end{exfb}

\begin{ex}
Để kiểm tra khung cửa tứ giác $ABCD$ có phải hình chữ nhật không, bác thợ đo được $AB=CD$, $AD=BC$ và hai đường chéo $AC=BD$. Kết luận nào đúng?
\choice{\True Khung cửa là hình chữ nhật.}
{Chưa kết luận được vì chưa đo góc. \sai{Các cạnh đối bằng nhau nên đó là hình bình hành; hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.}}
{Khung cửa là hình vuông. \sai{Chưa biết hai cạnh kề có bằng nhau không.}}
{Khung cửa là hình thoi. \sai{Chưa biết bốn cạnh có bằng nhau không.}}
\loigiai{Tứ giác có các cạnh đối bằng nhau là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.}
\end{ex}

\begin{extf}
%@ a = chon(4, 6, 8, 10, 12)
Hình vuông $ABCD$ có cạnh ${{a}}$ cm, hai đường chéo cắt nhau tại $O$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Chu vi hình vuông bằng ${{4*a}}$ cm.}
{\True Diện tích tam giác $ABD$ bằng ${{a*a/2}}$ cm$^2$.}
{$AC={{2*a}}$ cm.}
{\True $\widehat{OAB}=45^\circ$.}
\loigiai{Chu vi bằng $4\cdot{{a}}={{4*a}}$ (cm). Đường chéo $BD$ chia hình vuông thành hai tam giác bằng nhau nên $S_{ABD}={{a*a}}:2={{a*a/2}}$ (cm$^2$). Trong tam giác $ABC$ có $AC<AB+BC={{2*a}}$ cm. Đường chéo $AC$ là phân giác của góc vuông $A$ nên $\widehat{OAB}=45^\circ$.}
\end{extf}

\begin{extf}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Có hình thoi không phải là hình vuông.}
{\True Có hình chữ nhật có hai đường chéo vuông góc với nhau.}
{Có hình bình hành có hai đường chéo bằng nhau nhưng không phải là hình chữ nhật.}
{Có hình thoi có một góc vuông nhưng không phải là hình vuông.}
\loigiai{Hình thoi có góc $60^\circ$ không phải hình vuông. Hình vuông là hình chữ nhật có hai đường chéo vuông góc. Hình bình hành có hai đường chéo bằng nhau luôn là hình chữ nhật. Hình thoi có một góc vuông luôn là hình vuông.}
\end{extf}

\man{3}{Vận dụng}

\begin{ex}
Bạn Mai viết: "Hình bình hành $ABCD$ có $AC\perp BD$ nên $ABCD$ là hình vuông." Nhận xét nào đúng?
\choice{\True Sai, chỉ kết luận được $ABCD$ là hình thoi.}
{Đúng, vì hình vuông có hai đường chéo vuông góc. \sai{Đó là tính chất của hình vuông (chiều ngược lại), không phải dấu hiệu nhận biết.}}
{Sai, chỉ kết luận được $ABCD$ là hình chữ nhật. \sai{Hình bình hành có hai đường chéo bằng nhau mới là hình chữ nhật.}}
{Đúng, vì hai đường chéo vuông góc tại trung điểm của mỗi đường. \sai{Điều đó chỉ cho hình thoi. Cần thêm một góc vuông hoặc hai đường chéo bằng nhau mới là hình vuông.}}
\loigiai{Hình bình hành có hai đường chéo vuông góc là hình thoi. Hình thoi chưa chắc có góc vuông nên chưa kết luận được là hình vuông.}
\end{ex}

\begin{exfb}
%@ k = ngaunhien(1, 6)
Hình thoi $ABCD$ có $AC={{8*k}}$ cm, $BD={{6*k}}$ cm và cạnh $AB={{5*k}}$ cm. Tính khoảng cách từ $D$ đến đường thẳng $AB$ (đơn vị cm).
\shortans{{{24*k/5}}}
\saithuong{{{48*k/5}}}{Diện tích hình thoi bằng nửa tích hai đường chéo, quên chia $2$.}
\loigiai{Diện tích hình thoi bằng $\dfrac{1}{2}\cdot{{8*k}}\cdot{{6*k}}={{24*k*k}}$ (cm$^2$). Hình thoi là hình bình hành nên diện tích cũng bằng $AB\cdot h$, với $h$ là khoảng cách từ $D$ đến $AB$. Vậy $h={{24*k*k}}:{{5*k}}={{24*k/5}}$ (cm).}
\end{exfb}

\begin{exsd}
Cho hình chữ nhật $ABCD$. Gọi $E$, $F$, $G$, $H$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Chứng minh $EFGH$ là hình thoi.
\begin{tikzpicture}
\coordinate (A) at (0,0); \coordinate (B) at (5,0); \coordinate (C) at (5,3); \coordinate (D) at (0,3);
\coordinate (E) at (2.5,0); \coordinate (F) at (5,1.5); \coordinate (G) at (2.5,3); \coordinate (H) at (0,1.5);
\draw (A)--(B)--(C)--(D)--cycle;
\draw (E)--(F)--(G)--(H)--cycle;
\node[below left] at (A) {$A$}; \node[below right] at (B) {$B$}; \node[above right] at (C) {$C$}; \node[above left] at (D) {$D$};
\node[below] at (E) {$E$}; \node[right] at (F) {$F$}; \node[above] at (G) {$G$}; \node[left] at (H) {$H$};
\end{tikzpicture}
\nut{1}{$EFGH$ là hình thoi}{tứ giác có bốn cạnh bằng nhau}
\nut{2}[1]{$EH=EF$}{hai cạnh tương ứng}
\nut{3}[1]{$EH=GH$}{hai cạnh tương ứng}
\nut{4}[1]{$GH=GF$}{hai cạnh tương ứng}
\nut{5}[2]{$\triangle AEH=\triangle BEF$}{c.g.c (hai cạnh góc vuông)}
\nut{6}[3]{$\triangle AEH=\triangle DGH$}{c.g.c (hai cạnh góc vuông)}
\nut{7}[4]{$\triangle DGH=\triangle CGF$}{c.g.c (hai cạnh góc vuông)}
\an{3,5}
\anly{1,6}
\nhieu{$\triangle AEH=\triangle BFE$}{Sai thứ tự đỉnh. $E$ ứng với $E$, $H$ ứng với $F$, phải viết $\triangle AEH=\triangle BEF$.}
\nhieu{$EG=HF$}{Hai đoạn này thường không bằng nhau ($EG=AD$, $HF=AB$) và không giúp suy ra bốn cạnh bằng nhau.}
\nhieuly{g.c.g}{Ở đây có hai cạnh và góc xen giữa bằng nhau, đó là c.g.c.}
\nhieuly{hình bình hành có hai đường chéo bằng nhau}{Đó là dấu hiệu nhận biết hình chữ nhật, không phải hình thoi.}
\loigiai{Các tam giác vuông $AEH$, $BEF$, $DGH$, $CGF$ có hai cạnh góc vuông lần lượt bằng $\dfrac{1}{2}AB$ và $\dfrac{1}{2}AD$, nên $\triangle AEH=\triangle BEF$, $\triangle AEH=\triangle DGH$, $\triangle DGH=\triangle CGF$ (c.g.c). Suy ra $EH=EF$, $EH=GH$, $GH=GF$, tức là $HE=EF=FG=GH$. Tứ giác có bốn cạnh bằng nhau là hình thoi.}
\end{exsd}

\begin{ex}
%@ a = ngaunhien(15, 40)
%@ dieukien: a != 30
Hình vuông $ABCD$ có điểm $E$ thuộc đường chéo $AC$ ($E$ khác $A$ và $C$) sao cho $\widehat{ABE}={{a}}^\circ$. Số đo góc $ADE$ bằng
\choice{\True ${{a}}^\circ$}
{${{90-a}}^\circ$ \sai{Đó là số đo góc $EBC$.}}
{${{2*a}}^\circ$ \sai{Hai tam giác $ABE$, $ADE$ bằng nhau nên hai góc này bằng nhau, không gấp đôi.}}
{$45^\circ$ \sai{Đó là số đo góc $DAE$ (đường chéo là phân giác góc vuông).}}
\loigiai{$\triangle ABE$ và $\triangle ADE$ có $AB=AD$, $\widehat{BAE}=\widehat{DAE}=45^\circ$, $AE$ chung nên bằng nhau (c.g.c). Suy ra $\widehat{ADE}=\widehat{ABE}={{a}}^\circ$.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 15)
Hình bình hành $ABCD$ có $AB={{a}}$ cm và đường chéo $AC$ là tia phân giác của góc $BAD$. Chu vi của $ABCD$ bằng
\choice{\True ${{4*a}}$ cm}
{${{2*a}}$ cm \sai{Chu vi gồm bốn cạnh.}}
{${{3*a}}$ cm \sai{Hình thoi có bốn cạnh bằng nhau, chu vi bằng $4$ lần cạnh.}}
{Chưa tính được vì chưa biết $AD$. \sai{Hình bình hành có một đường chéo là phân giác của một góc là hình thoi, nên $AD=AB$.}}
\loigiai{Hình bình hành có một đường chéo là đường phân giác của một góc là hình thoi. Vậy bốn cạnh bằng ${{a}}$ cm, chu vi bằng ${{4*a}}$ cm.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ t = ngaunhien(10, 35)
%@ dieukien: t != 15
Hình vuông $ABCD$ có điểm $E$ nằm trong hình vuông sao cho $AE=AB$ và $\widehat{BAE}={{2*t}}^\circ$. Tính số đo góc $ADE$ (đơn vị độ).
\goiy{Tam giác $ADE$ có hai cạnh nào bằng nhau?}
\shortans{{{45+t}}}
\saithuong{{{90-2*t}}}{Đó là số đo góc $DAE$.}
\saithuong{{{90-t}}}{Đó là số đo góc $ABE$, tính trong tam giác $ABE$.}
\loigiai{$\widehat{DAE}=90^\circ-{{2*t}}^\circ={{90-2*t}}^\circ$. $AD=AB=AE$ nên tam giác $ADE$ cân tại $A$, $\widehat{ADE}=(180^\circ-{{90-2*t}}^\circ):2={{45+t}}^\circ$.}
\end{exfb}

\begin{ex}
Hình bình hành $ABCD$ có $AC=BD$ và đường chéo $AC$ là tia phân giác của góc $BAD$. Tên gọi chính xác nhất của tứ giác $ABCD$ là
\choice{\True hình vuông}
{hình chữ nhật \sai{Đúng là hình chữ nhật (hai đường chéo bằng nhau), nhưng còn đường chéo là phân giác của một góc.}}
{hình thoi \sai{Đúng là hình thoi (đường chéo là phân giác), nhưng còn hai đường chéo bằng nhau.}}
{Không có hình bình hành nào như vậy. \sai{Hình vuông có cả hai tính chất này.}}
\loigiai{Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật. Hình chữ nhật có một đường chéo là đường phân giác của một góc là hình vuông.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(15, 40)
Hình vuông $ABCD$ có điểm $E$ thuộc cạnh $AB$, điểm $F$ thuộc cạnh $BC$ sao cho $AE=BF$ và $\widehat{ADE}={{a}}^\circ$. Tính số đo góc $AFB$ (đơn vị độ).
\goiy{Tìm hai tam giác vuông bằng nhau.}
\shortans{{{90-a}}}
\saithuong{{{a}}}{Đó là số đo góc $BAF$. Đề hỏi góc $AFB$.}
\loigiai{$\triangle DAE$ và $\triangle ABF$ có $DA=AB$, $\widehat{DAE}=\widehat{ABF}=90^\circ$, $AE=BF$ nên bằng nhau (c.g.c). Suy ra $\widehat{BAF}=\widehat{ADE}={{a}}^\circ$. Trong tam giác $ABF$ vuông tại $B$, $\widehat{AFB}=90^\circ-{{a}}^\circ={{90-a}}^\circ$.}
\end{exfb}
$ltt$, 302, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c3')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c4-kho-thi-dau-chuong-4-dinh-li-thales-dot-1', 'Kho Thi đấu · Chương 4. Định lí Thalès · đợt 1', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Định lí Thalès · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Tam giác $ABC$ có $AB<AC$, $AD$ là đường phân giác của góc $A$ ($D$ thuộc cạnh $BC$). Khẳng định nào đúng?
\choice{\True $DB<DC$}
{$DB>DC$ \sai{$\dfrac{DB}{DC}=\dfrac{AB}{AC}<1$ nên $DB$ nhỏ hơn.}}
{$DB=DC$ \sai{Chỉ khi $AB=AC$ thì $D$ mới là trung điểm của $BC$.}}
{Chưa so sánh được $DB$ và $DC$. \sai{Tính chất đường phân giác cho $\dfrac{DB}{DC}=\dfrac{AB}{AC}$, so sánh được.}}
\loigiai{Theo tính chất đường phân giác, $\dfrac{DB}{DC}=\dfrac{AB}{AC}$. Vì $AB<AC$ nên $\dfrac{DB}{DC}<1$, tức là $DB<DC$.}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(1, 5)
%@ q = ngaunhien(1, 5)
%@ k = ngaunhien(2, 5)
%@ dieukien: p != q && ucln(p, q) == 1
Điểm $M$ thuộc đoạn thẳng $AB$ sao cho $\dfrac{MA}{MB}={{ps(p, q)}}$. Biết $AB={{k*(p+q)}}$ cm. Tính $MA$ (đơn vị cm).
\shortans{{{k*p}}}
\saithuong{{{k*q}}}{Đó là độ dài $MB$.}
\loigiai{$MA$ ứng với ${{p}}$ phần, $MB$ ứng với ${{q}}$ phần, $AB$ ứng với ${{p+q}}$ phần. Mỗi phần dài ${{k*(p+q)}}:{{p+q}}={{k}}$ (cm), nên $MA={{p}}\cdot{{k}}={{k*p}}$ (cm).}
\end{exfb}

\begin{ex}
Tam giác $ABC$ có $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$. Điều kiện nào sau đây đủ để suy ra $\dfrac{AM}{MB}=\dfrac{AN}{NC}$ theo định lí Thalès?
\choice{\True $MN\parallel BC$}
{$AM=AN$ \sai{Định lí Thalès cần đường thẳng $MN$ song song với cạnh $BC$.}}
{$M$ là trung điểm của $AB$ \sai{Chưa có thông tin gì về vị trí của $N$.}}
{$AB=AC$ \sai{Tam giác cân chưa cho biết $MN$ có song song với $BC$ không.}}
\loigiai{Định lí Thalès: nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ. Vậy cần $MN\parallel BC$.}
\end{ex}

\begin{ex}
%@ a = ngaunhien(3, 12)
Tam giác $ABC$ có $BC={{2*a}}$ cm, $M$ là trung điểm của $AB$. Đường thẳng qua $M$ song song với $BC$ cắt $AC$ tại $N$. Độ dài $MN$ bằng
\choice{\True ${{a}}$ cm}
{${{2*a}}$ cm \sai{$MN$ là đường trung bình nên chỉ bằng nửa $BC$.}}
{${{4*a}}$ cm \sai{Đường trung bình bằng nửa cạnh thứ ba, không gấp đôi.}}
{Chưa tính được vì chưa biết $N$ là trung điểm của $AC$. \sai{$MN\parallel BC$ và $\dfrac{AM}{MB}=1$ nên theo định lí Thalès $\dfrac{AN}{NC}=1$, $N$ là trung điểm của $AC$.}}
\loigiai{$MN\parallel BC$ nên $\dfrac{AN}{NC}=\dfrac{AM}{MB}=1$, $N$ là trung điểm của $AC$. Do đó $MN$ là đường trung bình của tam giác $ABC$, $MN=\dfrac{1}{2}BC={{a}}$ cm.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(2, 8)
%@ b = ngaunhien(5, 15)
%@ dieukien: b > a && b != 2*a
Tam giác $ABC$ cân tại $A$ có $AB=AC={{b}}$ cm, $BC={{2*a}}$ cm, $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$). Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $DB=DC={{a}}$ cm.}
{\True $AD$ vuông góc với $BC$.}
{$\dfrac{DB}{DC}={{ps(b, 2*a)}}$.}
{\True $AD$ cũng là đường trung tuyến của tam giác $ABC$.}
\loigiai{$\dfrac{DB}{DC}=\dfrac{AB}{AC}=1$ nên $DB=DC={{a}}$ cm, $AD$ là đường trung tuyến. Trong tam giác cân, đường phân giác xuất phát từ đỉnh cũng là đường cao nên $AD\perp BC$. Tỉ số ${{ps(b, 2*a)}}$ là $\dfrac{AB}{BC}$, không phải $\dfrac{DB}{DC}$.}
\end{extf}

\begin{extf}
Mỗi khẳng định sau về đường trung bình đúng hay sai?
\choiceTF{\True Đường trung bình của tam giác thì song song với cạnh thứ ba và bằng nửa cạnh đó.}
{Đoạn thẳng nối hai điểm nằm trên hai cạnh của một tam giác và bằng nửa cạnh thứ ba là đường trung bình của tam giác đó.}
{\True Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm của cạnh thứ ba.}
{Nếu $MN$ là đường trung bình của tam giác $ABC$ ($M$ thuộc $AB$, $N$ thuộc $AC$) thì $AM=AN$.}
\loigiai{Đường trung bình nối trung điểm hai cạnh, song song với cạnh thứ ba và bằng nửa cạnh đó. Chỉ biết độ dài bằng nửa cạnh thứ ba thì chưa chắc hai đầu là trung điểm. Đường thẳng qua trung điểm một cạnh, song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba (định lí Thalès). $AM=\dfrac{1}{2}AB$, $AN=\dfrac{1}{2}AC$ chỉ bằng nhau khi $AB=AC$.}
\end{extf}

\man{2}{Thông hiểu}

\begin{exmatch}
Tam giác $ABC$ có $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$, $MN\parallel BC$, $AM=3$ cm, $MB=5$ cm, $AN=6$ cm. Nối mỗi đại lượng với giá trị của nó.
\pair{$NC$}{$10$ cm}
\pair{$AC$}{$16$ cm}
\pair{$\dfrac{AM}{AB}$}{$\dfrac{3}{8}$}
\pair{$\dfrac{NC}{AN}$}{$\dfrac{5}{3}$}
\loigiai{$MN\parallel BC$ nên $\dfrac{AN}{NC}=\dfrac{AM}{MB}=\dfrac{3}{5}$, suy ra $NC=6\cdot\dfrac{5}{3}=10$ (cm), $AC=6+10=16$ (cm), $\dfrac{NC}{AN}=\dfrac{10}{6}=\dfrac{5}{3}$. $AB=3+5=8$ (cm) nên $\dfrac{AM}{AB}=\dfrac{3}{8}$.}
\end{exmatch}

\begin{ex}
Tam giác $ABC$ có $AD$ là đường phân giác của góc $A$ ($D$ thuộc cạnh $BC$) và $D$ là trung điểm của $BC$. Khẳng định nào đúng?
\choice{\True Tam giác $ABC$ cân tại $A$.}
{Tam giác $ABC$ vuông tại $A$. \sai{Từ $DB=DC$ chỉ suy ra được $AB=AC$.}}
{Tam giác $ABC$ đều. \sai{Chỉ suy ra $AB=AC$, chưa biết $BC$ có bằng $AB$ không.}}
{$AB=BC$ \sai{Tính chất phân giác liên hệ $AB$ với $AC$ (hai cạnh kề góc $A$), không với $BC$.}}
\loigiai{$\dfrac{AB}{AC}=\dfrac{DB}{DC}=1$ nên $AB=AC$, tam giác $ABC$ cân tại $A$.}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(2, 6)
%@ q = ngaunhien(2, 6)
%@ r = ngaunhien(2, 6)
%@ l = ngaunhien(2, 4)
%@ dieukien: p != q
Tam giác $ABC$ có $M$, $P$ thuộc cạnh $AB$ ($M$ nằm giữa $A$ và $P$), $N$, $Q$ thuộc cạnh $AC$ sao cho $MN\parallel BC$ và $PQ\parallel BC$. Biết $AM={{p}}$ cm, $MP={{q}}$ cm, $PB={{r}}$ cm và $AC={{(p+q+r)*l}}$ cm. Tính $NQ$ (đơn vị cm).
\shortans{{{q*l}}}
\saithuong{{{q}}}{$NQ$ không bằng $MP$. Hai cạnh $AB$, $AC$ có độ dài khác nhau.}
\saithuong{{{p*l}}}{Đó là độ dài $AN$.}
\loigiai{$AB={{p+q+r}}$ cm. Theo định lí Thalès, $\dfrac{AN}{AC}=\dfrac{AM}{AB}$ nên $AN={{p*l}}$ cm; $\dfrac{AQ}{AC}=\dfrac{AP}{AB}$ nên $AQ={{(p+q)*l}}$ cm. Vậy $NQ={{(p+q)*l}}-{{p*l}}={{q*l}}$ (cm).}
\end{exfb}

\begin{ex}
Để chia đoạn thẳng $AB$ thành ba phần bằng nhau, bạn Lan vẽ tia $Ax$, đặt liên tiếp trên $Ax$ ba đoạn bằng nhau $AC_1=C_1C_2=C_2C_3$, nối $C_3$ với $B$, rồi qua $C_1$, $C_2$ kẻ các đường thẳng song song với $C_3B$, cắt $AB$ lần lượt tại $D_1$, $D_2$. Vì sao $AD_1=D_1D_2=D_2B$?
\choice{\True Theo định lí Thalès trong các tam giác $AC_3B$ và $AC_2D_2$.}
{Theo tính chất đường phân giác của tam giác. \sai{Hình không có đường phân giác nào.}}
{Theo định lí Thalès đảo. \sai{Định lí đảo dùng để chứng minh hai đường thẳng song song. Ở đây đã kẻ song song, cần suy ra các đoạn tỉ lệ.}}
{Vì $AB=AC_3$. \sai{Không có lí do để $AB=AC_3$; tia $Ax$ vẽ tùy ý.}}
\loigiai{Trong tam giác $AC_3B$ có $C_2D_2\parallel C_3B$ nên $\dfrac{AD_2}{D_2B}=\dfrac{AC_2}{C_2C_3}=2$. Trong tam giác $AC_2D_2$ có $C_1D_1\parallel C_2D_2$ nên $\dfrac{AD_1}{D_1D_2}=\dfrac{AC_1}{C_1C_2}=1$. Do đó $AD_1=D_1D_2=D_2B$.}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(2, 7)
%@ q = ngaunhien(2, 7)
%@ u = ngaunhien(1, 3)
%@ dieukien: p != q && ucln(p, q) == 1 && p < 3*q && q < 3*p
Tam giác $ABC$ có $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$), $DB={{p*u}}$ cm, $DC={{q*u}}$ cm và $AB+AC={{2*u*(p+q)}}$ cm. Tính $AB$ (đơn vị cm).
\shortans{{{2*u*p}}}
\saithuong{{{2*u*q}}}{Đó là $AC$. Cạnh $AB$ kề với đoạn $DB$.}
\loigiai{$\dfrac{AB}{AC}=\dfrac{DB}{DC}={{ps(p, q)}}$, nên $AB$ ứng với ${{p}}$ phần, $AC$ ứng với ${{q}}$ phần, tổng ${{p+q}}$ phần dài ${{2*u*(p+q)}}$ cm. Mỗi phần dài ${{2*u}}$ cm, nên $AB={{2*u*p}}$ cm.}
\end{exfb}

\begin{ex}
Tam giác $ABC$ cân tại $A$; $M$, $N$ lần lượt là trung điểm của $AB$, $AC$. Tứ giác $BMNC$ là
\choice{\True hình thang cân}
{hình bình hành \sai{$MN=\dfrac{1}{2}BC$ nên $MN\ne BC$, hai cạnh $MB$, $NC$ không song song.}}
{hình chữ nhật \sai{Góc $B$ của tam giác cân không phải góc vuông.}}
{hình thang nhưng không cân \sai{Hai góc kề đáy $BC$ bằng nhau ($\widehat{B}=\widehat{C}$).}}
\loigiai{$MN$ là đường trung bình nên $MN\parallel BC$, $BMNC$ là hình thang. Hai góc kề đáy $BC$ bằng nhau ($\widehat{B}=\widehat{C}$) nên đó là hình thang cân.}
\end{ex}

\man{3}{Vận dụng}

\begin{ex}
%@ p = ngaunhien(2, 6)
%@ q = ngaunhien(1, 5)
%@ k = ngaunhien(1, 5)
%@ l = ngaunhien(1, 5)
%@ dieukien: p > q && ucln(p, q) == 1 && k != l && p*k != (p+q)*l && q*k != (p+q)*l
Tam giác $ABC$ có $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$, $MN\parallel BC$, $AN={{p*l}}$ cm, $NC={{q*l}}$ cm và $AM-MB={{(p-q)*k}}$ cm. Độ dài $AB$ bằng
\choice{\True ${{(p+q)*k}}$ cm}
{${{p*k}}$ cm \sai{Đó là độ dài $AM$.}}
{${{q*k}}$ cm \sai{Đó là độ dài $MB$.}}
{${{(p+q)*l}}$ cm \sai{Đó là độ dài $AC$.}}
\loigiai{$\dfrac{AM}{MB}=\dfrac{AN}{NC}={{ps(p, q)}}$. $AM$ ứng với ${{p}}$ phần, $MB$ ứng với ${{q}}$ phần, hiệu ${{p-q}}$ phần dài ${{(p-q)*k}}$ cm, mỗi phần ${{k}}$ cm. Vậy $AB={{p+q}}\cdot{{k}}={{(p+q)*k}}$ (cm).}
\end{ex}

\begin{exfb}
%@ p = ngaunhien(2, 6)
%@ q = ngaunhien(3, 9)
%@ s = ngaunhien(2, 4)
%@ t = ngaunhien(1, 3)
%@ dieukien: q > p && ucln(p, q) == 1 && 2*t < s && (q-p)*s < 2*(p+q)*t && q != 3*p
Tam giác $ABC$ có $AB={{p*s}}$ cm, $AC={{q*s}}$ cm, $BC={{2*(p+q)*t}}$ cm. $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$), $M$ là trung điểm của $BC$. Tính $DM$ (đơn vị cm).
\shortans{{{t*(q-p)}}}
\saithuong{{{2*p*t}}}{Đó là độ dài $DB$. Còn phải so với $BM$.}
\loigiai{$\dfrac{DB}{DC}=\dfrac{AB}{AC}={{ps(p, q)}}$ nên $DB=\dfrac{ {{p}} }{ {{p+q}} }\cdot{{2*(p+q)*t}}={{2*p*t}}$ (cm). $BM={{2*(p+q)*t}}:2={{(p+q)*t}}$ (cm). Vậy $DM={{(p+q)*t}}-{{2*p*t}}={{t*(q-p)}}$ (cm).}
\end{exfb}

\begin{exsd}
Cho tứ giác $ABCD$. Gọi $E$, $F$, $G$, $H$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Chứng minh $EFGH$ là hình bình hành.
\begin{tikzpicture}
\coordinate (A) at (0,0); \coordinate (B) at (5,0.4); \coordinate (C) at (5.6,3.2); \coordinate (D) at (1,3);
\coordinate (E) at (2.5,0.2); \coordinate (F) at (5.3,1.8); \coordinate (G) at (3.3,3.1); \coordinate (H) at (0.5,1.5);
\draw (A)--(B)--(C)--(D)--cycle;
\draw[dashed] (A)--(C);
\draw (E)--(F)--(G)--(H)--cycle;
\node[below left] at (A) {$A$}; \node[below right] at (B) {$B$}; \node[above right] at (C) {$C$}; \node[above left] at (D) {$D$};
\node[below] at (E) {$E$}; \node[right] at (F) {$F$}; \node[above] at (G) {$G$}; \node[left] at (H) {$H$};
\end{tikzpicture}
\nut{1}{$EFGH$ là hình bình hành}{tứ giác có hai cạnh đối song song và bằng nhau}
\nut{2}[1]{$EF\parallel HG$ và $EF=HG$}{cùng song song với $AC$ và cùng bằng $\dfrac{1}{2}AC$}
\nut{3}[2]{$EF\parallel AC$, $EF=\dfrac{1}{2}AC$}{$EF$ là đường trung bình của $\triangle ABC$}
\nut{4}[2]{$HG\parallel AC$, $HG=\dfrac{1}{2}AC$}{$HG$ là đường trung bình của $\triangle ADC$}
\nut{5}[3]{$E$, $F$ là trung điểm của $AB$, $BC$}{giả thiết}
\nut{6}[4]{$H$, $G$ là trung điểm của $AD$, $DC$}{giả thiết}
\an{3}
\anly{1,4}
\nhieu{$EF\parallel BD$, $EF=\dfrac{1}{2}BD$}{$EF$ nối trung điểm của $AB$ và $BC$ nên là đường trung bình của $\triangle ABC$, song song với $AC$.}
\nhieu{$HG\parallel AC$, $HG=AC$}{Đường trung bình chỉ bằng nửa cạnh thứ ba.}
\nhieuly{$HG$ là đường trung bình của $\triangle ABD$}{$H$, $G$ là trung điểm của $AD$, $DC$ nên $HG$ là đường trung bình của $\triangle ADC$.}
\nhieuly{tứ giác có hai cạnh đối song song}{Tứ giác có hai cạnh đối song song mới là hình thang. Cần thêm hai cạnh đó bằng nhau.}
\loigiai{$EF$, $HG$ lần lượt là đường trung bình của $\triangle ABC$, $\triangle ADC$ nên cùng song song với $AC$ và cùng bằng $\dfrac{1}{2}AC$. Tứ giác $EFGH$ có hai cạnh đối $EF$, $HG$ song song và bằng nhau nên là hình bình hành.}
\end{exsd}

\begin{ex}
%@ a = ngaunhien(2, 9)
%@ b = ngaunhien(4, 16)
%@ dieukien: b > a && (a + b) % 2 == 0
Hình thang $ABCD$ ($AB\parallel CD$) có $AB={{a}}$ cm, $CD={{b}}$ cm. Gọi $E$, $F$, $I$ lần lượt là trung điểm của $AD$, $BC$, $AC$. Tổng $EI+IF$ bằng
\choice{\True ${{(a+b)/2}}$ cm}
{${{a+b}}$ cm \sai{$EI$, $IF$ là đường trung bình của hai tam giác nên mỗi đoạn chỉ bằng nửa một đáy.}}
{${{(b-a)/2}}$ cm \sai{Đó là hiệu $EI-IF$.}}
{${{b}}$ cm \sai{$EI=\dfrac{1}{2}CD$, không bằng $CD$; còn phải cộng $IF$.}}
\loigiai{$EI$ là đường trung bình của $\triangle ADC$ nên $EI=\dfrac{1}{2}CD=\dfrac{ {{b}} }{2}$ cm. $IF$ là đường trung bình của $\triangle CAB$ nên $IF=\dfrac{1}{2}AB=\dfrac{ {{a}} }{2}$ cm. Vậy $EI+IF=\dfrac{ {{a+b}} }{2}={{(a+b)/2}}$ (cm).}
\end{ex}

\begin{extf}
%@ s = ngaunhien(3, 15)
Tam giác $ABC$ có diện tích ${{4*s}}$ cm$^2$. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $AB$, $AC$, $BC$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Bốn tam giác $AMN$, $MBP$, $NPC$, $MNP$ có diện tích bằng nhau.}
{\True Diện tích tam giác $MNP$ bằng ${{s}}$ cm$^2$.}
{Diện tích tam giác $AMN$ bằng ${{2*s}}$ cm$^2$.}
{\True Diện tích tứ giác $BMNC$ bằng ${{3*s}}$ cm$^2$.}
\loigiai{Theo tính chất đường trung bình, mỗi tam giác $AMN$, $MBP$, $NPC$, $MNP$ có ba cạnh lần lượt bằng nửa $AB$, nửa $AC$, nửa $BC$, nên bốn tam giác bằng nhau (c.c.c), mỗi tam giác có diện tích ${{4*s}}:4={{s}}$ (cm$^2$). Tứ giác $BMNC$ gồm ba tam giác $MBP$, $NPC$, $MNP$, có diện tích ${{3*s}}$ cm$^2$.}
\end{extf}

\man{4}{Vận dụng cao}

\begin{exfb}
%@ k = ngaunhien(2, 9)
Tam giác $ABC$ có $AC={{3*k}}$ cm, $M$ là trung điểm của $BC$, $I$ là trung điểm của $AM$. Đường thẳng $BI$ cắt $AC$ tại $D$. Tính $AD$ (đơn vị cm).
\goiy{Gọi $E$ là trung điểm của $DC$, xét đường trung bình $ME$ của tam giác $BCD$.}
\shortans{{{k}}}
\saithuong{{{3*k/2}}}{$D$ không phải trung điểm của $AC$.}
\saithuong{{{2*k}}}{Đó là độ dài $DC$.}
\loigiai{Gọi $E$ là trung điểm của $DC$. $ME$ là đường trung bình của $\triangle BCD$ nên $ME\parallel BD$, tức $ID\parallel ME$. Trong $\triangle AME$, $I$ là trung điểm của $AM$ và $ID\parallel ME$ nên $D$ là trung điểm của $AE$. Vậy $AD=DE=EC={{3*k}}:3={{k}}$ (cm).}
\end{exfb}

\begin{exfb}
%@ p = ngaunhien(1, 5)
%@ q = ngaunhien(1, 5)
%@ k = ngaunhien(1, 4)
%@ l = ngaunhien(1, 4)
%@ dieukien: p != q && ucln(p, q) == 1
Tam giác $ABC$ có $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$, $P$ thuộc cạnh $BC$ sao cho $MN\parallel BC$ và $NP\parallel AB$. Biết $AM={{p*k}}$ cm, $MB={{q*k}}$ cm và $BC={{(p+q)*l}}$ cm. Tính $BP$ (đơn vị cm).
\goiy{Dùng định lí Thalès hai lần.}
\shortans{{{p*l}}}
\saithuong{{{q*l}}}{Đó là độ dài $PC$.}
\loigiai{$MN\parallel BC$ nên $\dfrac{AN}{NC}=\dfrac{AM}{MB}={{ps(p, q)}}$. Trong tam giác $CAB$ có $NP\parallel AB$ nên $\dfrac{BP}{PC}=\dfrac{AN}{NC}={{ps(p, q)}}$. Vậy $BP=\dfrac{ {{p}} }{ {{p+q}} }\cdot{{(p+q)*l}}={{p*l}}$ (cm).}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(4, 10)
%@ b = ngaunhien(4, 10)
%@ c = ngaunhien(3, 10)
%@ dieukien: a < b + c && b < a + c && c < a + b && a != b && (b+c)*b != a*c && a*b != c*(b+c) && a*a != c*(b+c) && c*a != b*(b+c)
Tam giác $ABC$ có $AB={{c}}$ cm, $AC={{b}}$ cm, $BC={{a}}$ cm. Đường phân giác $AD$ ($D$ thuộc $BC$) cắt đường phân giác của góc $B$ tại $I$. Tỉ số $\dfrac{AI}{ID}$ bằng
\goiy{Trong tam giác $ABD$, $BI$ là đường phân giác.}
\choice{\True ${{ps(b+c, a)}}$}
{${{ps(a, b+c)}}$ \sai{Viết ngược tỉ số. $\dfrac{AI}{ID}=\dfrac{BA}{BD}$, mà $BD<BC<BA+AC$.}}
{${{ps(c, b)}}$ \sai{Đó là tỉ số $\dfrac{DB}{DC}$.}}
{${{ps(c, a)}}$ \sai{$\dfrac{AI}{ID}=\dfrac{BA}{BD}$, phải dùng $BD$ chứ không dùng $BC$.}}
\loigiai{$\dfrac{DB}{DC}=\dfrac{AB}{AC}=\dfrac{ {{c}} }{ {{b}} }$ nên $BD=\dfrac{ {{c}} }{ {{b+c}} }\cdot{{a}}$. Trong tam giác $ABD$, $BI$ là đường phân giác nên $\dfrac{AI}{ID}=\dfrac{BA}{BD}={{c}}:\dfrac{ {{c*a}} }{ {{b+c}} }={{ps(b+c, a)}}$.}
\end{ex}
$ltt$, 401, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c4-kho-thi-dau-chuong-4-dinh-li-thales-dot-2', 'Kho Thi đấu · Chương 4. Định lí Thalès · đợt 2', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 4. Định lí Thalès · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
%@ n = ngaunhien(5, 9)
%@ k = ngaunhien(2, 7)
%@ dieukien: k <= n - 2 && 2*k != n
Đoạn thẳng $AB$ được chia thành ${{n}}$ đoạn nhỏ bằng nhau. Điểm $C$ là điểm chia thứ ${{k}}$ kể từ $A$. Tỉ số $\dfrac{AC}{CB}$ bằng
\choice{\True ${{ps(k, n-k)}}$}
{${{ps(k, n)}}$ \sai{Đó là tỉ số $\dfrac{AC}{AB}$.}}
{${{ps(n-k, k)}}$ \sai{Đó là tỉ số $\dfrac{CB}{AC}$, viết ngược.}}
{${{ps(n-k, n)}}$ \sai{Đó là tỉ số $\dfrac{CB}{AB}$.}}
\loigiai{$AC$ gồm ${{k}}$ đoạn nhỏ, $CB$ gồm ${{n}}-{{k}}={{n-k}}$ đoạn nhỏ. Vậy $\dfrac{AC}{CB}={{ps(k, n-k)}}$.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về tỉ số của hai đoạn thẳng đúng hay sai?
\choiceTF{Tỉ số của hai đoạn thẳng luôn nhỏ hơn $1$.}
{\True Nếu $\dfrac{AB}{CD}=1$ thì $AB=CD$.}
{Nếu $\dfrac{AB}{CD}=\dfrac{2}{3}$ thì $AB=2$ cm và $CD=3$ cm.}
{\True Nếu $\dfrac{AB}{CD}=\dfrac{2}{3}$ thì $\dfrac{CD}{AB}=\dfrac{3}{2}$.}
\loigiai{Tỉ số $\dfrac{AB}{CD}$ lớn hơn $1$ khi $AB>CD$. Tỉ số bằng $1$ khi hai đoạn bằng nhau. $\dfrac{AB}{CD}=\dfrac{2}{3}$ chỉ cho biết $AB$ bằng $\dfrac{2}{3}$ của $CD$, ví dụ $AB=4$ cm, $CD=6$ cm. Nghịch đảo tỉ số thì được $\dfrac{CD}{AB}=\dfrac{3}{2}$.}
\end{extf}

\begin{exfb}
%@ k = chon(1000, 2000, 5000)
%@ a = ngaunhien(2, 9)
Trên một bản vẽ, tỉ số giữa độ dài đoạn thẳng trên bản vẽ và độ dài thật tương ứng là $\dfrac{1}{ {{k}} }$. Hai điểm $A$, $B$ trên bản vẽ cách nhau ${{a}}$ cm. Khoảng cách thật giữa hai điểm đó là bao nhiêu mét?
\shortans{{{a*k/100}}}
\saithuong{{{a*k}}}{Đó là số xăng-ti-mét. Đề hỏi số mét ($1$ m $=100$ cm).}
\loigiai{Độ dài thật bằng ${{a}}\cdot{{k}}={{a*k}}$ (cm), tức ${{a*k/100}}$ m.}
\end{exfb}

\begin{exfb}
%@ a = ngaunhien(3, 9)
%@ c = ngaunhien(20, 60)
%@ dieukien: c > 4*a + 2
Tam giác $ABC$ có chu vi ${{c}}$ cm. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $AC$; biết $MN={{a}}$ cm. Tính $AB+AC$ (đơn vị cm).
\shortans{{{c-2*a}}}
\saithuong{{{c-a}}}{$MN$ chỉ bằng nửa $BC$, nên $BC={{2*a}}$ cm.}
\loigiai{$MN$ là đường trung bình nên $BC=2MN={{2*a}}$ (cm). Vậy $AB+AC={{c}}-{{2*a}}={{c-2*a}}$ (cm).}
\end{exfb}

\begin{ex}
Trong hình vẽ, $M$ là trung điểm của $AB$, $MN\parallel BC$ và $AN=3$ cm. Độ dài $AC$ bằng
\begin{tikzpicture}
\coordinate (B) at (0,0); \coordinate (C) at (5.5,0); \coordinate (A) at (2,3);
\coordinate (M) at (1,1.5); \coordinate (N) at (3.75,1.5);
\draw (A)--(B)--(C)--cycle;
\draw (M)--(N);
\draw (1.4,2.32)--(1.6,2.18); \draw (0.4,0.82)--(0.6,0.68);
\node[above] at (A) {$A$}; \node[below left] at (B) {$B$}; \node[below right] at (C) {$C$};
\node[left] at (M) {$M$}; \node[right] at (N) {$N$};
\node[right] at (2.9,2.35) {$3$ cm};
\end{tikzpicture}
\choice{\True $6$ cm}
{$3$ cm \sai{Đó là độ dài $AN$, mới là một nửa $AC$.}}
{$1{,}5$ cm \sai{$N$ là trung điểm nên $AC=2AN$, không phải $AN:2$.}}
{$9$ cm \sai{$AN=NC$ nên $NC=3$ cm, không phải $6$ cm.}}
\loigiai{Đường thẳng qua trung điểm $M$ của $AB$ và song song với $BC$ thì đi qua trung điểm của $AC$. Vậy $N$ là trung điểm của $AC$, $AC=2\cdot 3=6$ (cm).}
\end{ex}

\begin{ex}
%@ k = ngaunhien(2, 10)
Tam giác $ABC$ có $BC={{8*k}}$ cm. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $AC$; $P$, $Q$ lần lượt là trung điểm của $AM$, $AN$. Độ dài $PQ$ bằng
\choice{\True ${{2*k}}$ cm}
{${{4*k}}$ cm \sai{Đó là độ dài $MN$.}}
{${{k}}$ cm \sai{Chỉ lấy nửa hai lần. $MN=\dfrac{1}{2}BC$, $PQ=\dfrac{1}{2}MN$.}}
{Chưa tính được vì chưa biết $AB$, $AC$. \sai{$PQ$ là đường trung bình của tam giác $AMN$, chỉ cần biết $MN$.}}
\loigiai{$MN$ là đường trung bình của tam giác $ABC$ nên $MN=\dfrac{1}{2}\cdot{{8*k}}={{4*k}}$ (cm). $PQ$ là đường trung bình của tam giác $AMN$ nên $PQ=\dfrac{1}{2}\cdot{{4*k}}={{2*k}}$ (cm).}
\end{ex}

\man{2}{Thông hiểu}

\begin{exmatch}
Tam giác $ABC$ có $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$, $D$ thuộc cạnh $BC$. Nối mỗi suy luận với định lí hoặc tính chất được dùng.
\pair{$MN\parallel BC\Rightarrow\dfrac{AM}{MB}=\dfrac{AN}{NC}$}{Định lí Thalès}
\pair{$\dfrac{AM}{MB}=\dfrac{AN}{NC}\Rightarrow MN\parallel BC$}{Định lí Thalès đảo}
\pair{$AM=MB$, $AN=NC\Rightarrow MN=\dfrac{1}{2}BC$}{Tính chất đường trung bình}
\pair{$\widehat{BAD}=\widehat{DAC}\Rightarrow\dfrac{DB}{DC}=\dfrac{AB}{AC}$}{Tính chất đường phân giác}
\loigiai{Định lí Thalès đi từ song song đến tỉ lệ; định lí đảo đi từ tỉ lệ đến song song. $M$, $N$ là trung điểm thì $MN$ là đường trung bình. $AD$ là phân giác góc $A$ thì $D$ chia $BC$ theo tỉ số $\dfrac{AB}{AC}$.}
\end{exmatch}

\begin{ex}
%@ p = ngaunhien(2, 5)
%@ q = ngaunhien(2, 5)
%@ k = ngaunhien(1, 4)
%@ l = ngaunhien(1, 4)
%@ g = ngaunhien(40, 80)
%@ dieukien: p != q
Tam giác $ABC$ có $\widehat{ABC}={{g}}^\circ$. Lấy $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$ sao cho $AM={{p*k}}$ cm, $MB={{q*k}}$ cm, $AN={{p*l}}$ cm, $NC={{q*l}}$ cm. Số đo góc $AMN$ bằng
\choice{\True ${{g}}^\circ$}
{${{180-g}}^\circ$ \sai{$\widehat{AMN}$ và $\widehat{ABC}$ là cặp góc đồng vị, bằng nhau.}}
{số đo góc $ACB$ \sai{$\widehat{ACB}$ đồng vị với $\widehat{ANM}$, không phải với $\widehat{AMN}$.}}
{Chưa tính được vì đề không cho $MN\parallel BC$. \sai{$\dfrac{AM}{MB}=\dfrac{AN}{NC}$ nên theo định lí Thalès đảo, $MN\parallel BC$.}}
\loigiai{$\dfrac{AM}{MB}={{ps(p, q)}}=\dfrac{AN}{NC}$ nên $MN\parallel BC$ (định lí Thalès đảo). Do đó $\widehat{AMN}=\widehat{ABC}={{g}}^\circ$ (đồng vị).}
\end{ex}

\begin{ex}
Tam giác $ABC$ vuông tại $A$; $M$, $N$, $P$ lần lượt là trung điểm của $AB$, $AC$, $BC$. Tứ giác $AMPN$ là
\choice{\True hình chữ nhật}
{hình vuông \sai{Chỉ là hình vuông khi $AB=AC$.}}
{hình thoi \sai{$AM=\dfrac{1}{2}AB$, $AN=\dfrac{1}{2}AC$ chưa chắc bằng nhau.}}
{hình thang cân nhưng không phải hình bình hành \sai{$PM\parallel AC$ và $PN\parallel AB$ nên các cạnh đối song song.}}
\loigiai{$PM$, $PN$ là đường trung bình nên $PM\parallel AC$, $PN\parallel AB$. Tứ giác $AMPN$ có các cạnh đối song song nên là hình bình hành, lại có $\widehat{A}=90^\circ$ nên là hình chữ nhật.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(3, 12)
Tam giác $ABC$ vuông tại $A$ có $BC={{2*a}}$ cm. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $AB$, $AC$, $BC$. Tính $AP+MN$ (đơn vị cm).
\shortans{{{2*a}}}
\saithuong{{{3*a}}}{$AP$ là đường trung tuyến ứng với cạnh huyền nên chỉ bằng nửa $BC$.}
\loigiai{Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên $AP={{a}}$ cm. $MN$ là đường trung bình nên $MN=\dfrac{1}{2}BC={{a}}$ cm. Vậy $AP+MN={{2*a}}$ cm.}
\end{exfb}

\begin{extf}
%@ a = ngaunhien(2, 6)
%@ b = ngaunhien(2, 6)
%@ c = ngaunhien(2, 6)
%@ dieukien: a < b + c && b < a + c && c < a + b
Tam giác $ABC$ có $AB={{3*a}}$ cm, $AC={{3*b}}$ cm, $BC={{3*c}}$ cm. Lấy $M$ trên cạnh $AB$, $N$ trên cạnh $AC$, $P$ trên cạnh $BC$ sao cho $AM={{a}}$ cm, $AN={{b}}$ cm, $BP={{2*c}}$ cm. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $MN\parallel BC$.}
{\True $MP\parallel AC$.}
{$NP\parallel AB$.}
{\True $\dfrac{AM}{MB}=\dfrac{AN}{NC}$.}
\loigiai{$\dfrac{AM}{MB}=\dfrac{ {{a}} }{ {{2*a}} }=\dfrac{1}{2}=\dfrac{AN}{NC}$ nên $MN\parallel BC$. $\dfrac{BM}{MA}=2=\dfrac{BP}{PC}$ nên $MP\parallel AC$. $\dfrac{CN}{NA}=2$ nhưng $\dfrac{CP}{PB}=\dfrac{1}{2}$ nên $NP$ không song song với $AB$ (nếu song song thì theo định lí Thalès hai tỉ số này phải bằng nhau).}
\end{extf}

\begin{ex}
Tam giác $ABC$ có $MN\parallel BC$ ($M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$). Bạn Nam viết $\dfrac{AM}{MB}=\dfrac{AN}{AC}$. Nhận xét nào đúng?
\choice{\True Sai, phải là $\dfrac{AM}{MB}=\dfrac{AN}{NC}$.}
{Đúng, theo định lí Thalès. \sai{Hai vế phải lấy các đoạn tương ứng, $AM$ ứng với $AN$, $MB$ ứng với $NC$.}}
{Sai, phải là $\dfrac{AM}{MB}=\dfrac{NC}{AN}$. \sai{Viết ngược tỉ số ở vế phải.}}
{Sai, phải là $\dfrac{AM}{MB}=\dfrac{MN}{BC}$. \sai{$MN$, $BC$ không nằm trên hai cạnh $AB$, $AC$; định lí Thalès nói về các đoạn trên hai cạnh đó.}}
\loigiai{Theo định lí Thalès, $MN\parallel BC$ thì $\dfrac{AM}{MB}=\dfrac{AN}{NC}$ (hoặc $\dfrac{AM}{AB}=\dfrac{AN}{AC}$). Nam đã ghép $MB$ (một phần của $AB$) với $AC$ (cả cạnh).}
\end{ex}

\man{3}{Vận dụng}

\begin{ex}
%@ m = ngaunhien(1, 5)
Tam giác $ABC$ có $AB={{6*m}}$ cm và $G$ là trọng tâm. Đường thẳng qua $G$ song song với $BC$ cắt $AB$ tại $E$. Độ dài $AE$ bằng
\choice{\True ${{4*m}}$ cm}
{${{2*m}}$ cm \sai{Đó là độ dài $EB$.}}
{${{3*m}}$ cm \sai{$G$ không phải trung điểm của đường trung tuyến; $AG=\dfrac{2}{3}AM$.}}
{Chưa tính được vì chưa biết $BC$. \sai{Chỉ cần tỉ số $\dfrac{AG}{AM}$ của trọng tâm.}}
\loigiai{Gọi $M$ là trung điểm của $BC$, $G$ thuộc $AM$ và $AG=\dfrac{2}{3}AM$. Trong tam giác $ABM$ có $GE\parallel BM$ nên $\dfrac{AE}{AB}=\dfrac{AG}{AM}=\dfrac{2}{3}$. Vậy $AE=\dfrac{2}{3}\cdot{{6*m}}={{4*m}}$ (cm).}
\end{ex}

\begin{exsd}
Cho tam giác $ABC$ có $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$). Qua $D$ kẻ đường thẳng song song với $AB$ cắt $AC$ tại $E$. Chứng minh $\dfrac{ED}{EC}=\dfrac{AB}{AC}$.
\begin{tikzpicture}
\coordinate (A) at (1,3); \coordinate (B) at (0,0); \coordinate (C) at (6,0);
\coordinate (D) at (2.11,0); \coordinate (E) at (2.76,1.95);
\draw (A)--(B)--(C)--cycle;
\draw (A)--(D); \draw (D)--(E);
\node[above] at (A) {$A$}; \node[below left] at (B) {$B$}; \node[below right] at (C) {$C$};
\node[below] at (D) {$D$}; \node[above right] at (E) {$E$};
\end{tikzpicture}
\nut{1}{$\dfrac{ED}{EC}=\dfrac{AB}{AC}$}{bắc cầu và thay $EA$ bởi $ED$}
\nut{2}[1]{$EA=ED$}{$\triangle AED$ cân tại $E$}
\nut{3}[2]{$\widehat{EDA}=\widehat{EAD}$}{cùng bằng $\widehat{DAB}$}
\nut{4}[3]{$\widehat{EDA}=\widehat{DAB}$}{so le trong, $DE\parallel AB$}
\nut{5}[3]{$\widehat{EAD}=\widehat{DAB}$}{$AD$ là phân giác của góc $A$}
\nut{6}[1]{$\dfrac{EA}{EC}=\dfrac{DB}{DC}$}{định lí Thalès, $DE\parallel AB$}
\nut{7}[1]{$\dfrac{DB}{DC}=\dfrac{AB}{AC}$}{tính chất đường phân giác}
\an{2,6}
\anly{4,7}
\nhieu{$\dfrac{EA}{EC}=\dfrac{DC}{DB}$}{Trong tam giác $CAB$ có $DE\parallel AB$, nên đoạn $EA$ ứng với $DB$, đoạn $EC$ ứng với $DC$.}
\nhieu{$ED=EC$}{Không có lí do để $ED=EC$. Tam giác cân là $AED$, cân tại $E$.}
\nhieuly{đồng vị, $DE\parallel AB$}{$\widehat{EDA}$ và $\widehat{DAB}$ nằm ở hai phía của cát tuyến $AD$, đó là cặp góc so le trong.}
\nhieuly{định lí Thalès đảo}{Ở đây đã có $DE\parallel AB$ và cần suy ra tỉ số, đó là định lí Thalès.}
\loigiai{$\triangle AED$ cân tại $E$ nên $EA=ED$. Theo định lí Thalès và tính chất đường phân giác, $\dfrac{EA}{EC}=\dfrac{DB}{DC}=\dfrac{AB}{AC}$. Thay $EA$ bởi $ED$ được $\dfrac{ED}{EC}=\dfrac{AB}{AC}$.}
\end{exsd}

\begin{extf}
%@ p = ngaunhien(3, 9)
%@ q = ngaunhien(3, 9)
%@ dieukien: p != q
Tứ giác $ABCD$ có $AC={{2*p}}$ cm, $BD={{2*q}}$ cm. Gọi $E$, $F$, $G$, $H$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True $EF={{p}}$ cm.}
{$FG={{p}}$ cm.}
{\True Chu vi tứ giác $EFGH$ bằng ${{2*(p+q)}}$ cm.}
{$EFGH$ là hình thoi.}
\loigiai{$EF$, $HG$ là đường trung bình của các tam giác $ABC$, $ADC$ nên bằng $\dfrac{1}{2}AC={{p}}$ cm. $FG$, $EH$ là đường trung bình của các tam giác $BCD$, $BAD$ nên bằng $\dfrac{1}{2}BD={{q}}$ cm. Chu vi $EFGH$ bằng $2\cdot({{p}}+{{q}})={{2*(p+q)}}$ (cm). Hai cạnh kề $EF\ne FG$ nên $EFGH$ không là hình thoi.}
\end{extf}

\begin{exfb}
%@ p = ngaunhien(1, 5)
%@ q = ngaunhien(1, 5)
%@ k = ngaunhien(1, 4)
%@ l = ngaunhien(1, 4)
%@ dieukien: p != q && ucln(p, q) == 1
Hình thang $ABCD$ ($AB\parallel CD$) có $E$ thuộc cạnh $AD$, $F$ thuộc cạnh $BC$ sao cho $EF\parallel AB$. Biết $AE={{p*k}}$ cm, $ED={{q*k}}$ cm và $BC={{(p+q)*l}}$ cm. Tính $BF$ (đơn vị cm).
\shortans{{{p*l}}}
\saithuong{{{q*l}}}{Đó là độ dài $FC$.}
\loigiai{Gọi $I$ là giao điểm của $EF$ và $AC$. Trong tam giác $ADC$ có $EI\parallel DC$ nên $\dfrac{AI}{IC}=\dfrac{AE}{ED}={{ps(p, q)}}$. Trong tam giác $CAB$ có $IF\parallel AB$ nên $\dfrac{BF}{FC}=\dfrac{AI}{IC}={{ps(p, q)}}$. Vậy $BF=\dfrac{ {{p}} }{ {{p+q}} }\cdot{{(p+q)*l}}={{p*l}}$ (cm).}
\end{exfb}

\begin{ex}
%@ a = ngaunhien(40, 110)
%@ dieukien: a != 90
Tam giác $ABC$ có $\widehat{BAC}={{a}}^\circ$. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $AB$, $AC$, $BC$. Số đo góc $MPN$ bằng
\choice{\True ${{a}}^\circ$}
{${{180-a}}^\circ$ \sai{$\widehat{MPN}$ và $\widehat{MAN}$ là hai góc đối của hình bình hành $AMPN$, không phải hai góc kề.}}
{$90^\circ$ \sai{Tam giác $ABC$ không vuông tại $A$ nên $AMPN$ không phải hình chữ nhật.}}
{Chưa tính được vì chưa biết góc $B$, góc $C$. \sai{$AMPN$ là hình bình hành nên chỉ cần góc $A$.}}
\loigiai{$PM\parallel AC$, $PN\parallel AB$ (đường trung bình) nên $AMPN$ là hình bình hành. Hai góc đối bằng nhau nên $\widehat{MPN}=\widehat{MAN}={{a}}^\circ$.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
Tam giác $ABC$ có $BD$ là đường phân giác của góc $B$ ($D$ thuộc $AC$), $CE$ là đường phân giác của góc $C$ ($E$ thuộc $AB$). Khi nào thì $DE\parallel BC$?
\goiy{Tính $\dfrac{AD}{DC}$ và $\dfrac{AE}{EB}$ theo các cạnh của tam giác.}
\choice{\True Khi và chỉ khi $AB=AC$.}
{Khi và chỉ khi $AB=BC$. \sai{Khi đó $\dfrac{AD}{DC}=1$ nhưng $\dfrac{AE}{EB}=\dfrac{AC}{BC}$ chưa chắc bằng $1$.}}
{Khi và chỉ khi $AC=BC$. \sai{Khi đó $\dfrac{AE}{EB}=1$ nhưng $\dfrac{AD}{DC}=\dfrac{AB}{BC}$ chưa chắc bằng $1$.}}
{Khi và chỉ khi $\widehat{A}=90^\circ$. \sai{Góc $A$ vuông không làm cho $\dfrac{AD}{DC}=\dfrac{AE}{EB}$.}}
\loigiai{$\dfrac{AD}{DC}=\dfrac{AB}{BC}$ và $\dfrac{AE}{EB}=\dfrac{AC}{BC}$. Theo định lí Thalès và định lí đảo, $DE\parallel BC$ khi và chỉ khi $\dfrac{AE}{EB}=\dfrac{AD}{DC}$, tức là $AC=AB$.}
\end{ex}

\begin{exfb}
%@ b = ngaunhien(5, 16)
%@ c = ngaunhien(3, 14)
%@ dieukien: c < b && (b + c) % 2 == 0
Tam giác $ABC$ có $AB={{c}}$ cm, $AC={{b}}$ cm, $AD$ là đường phân giác của góc $A$ ($D$ thuộc $BC$), $M$ là trung điểm của $BC$. Đường thẳng qua $M$ song song với $AD$ cắt cạnh $AC$ tại $E$. Tính $CE$ (đơn vị cm).
\goiy{Tính $\dfrac{CD}{CB}$, rồi dùng định lí Thalès trong tam giác $CAD$.}
\shortans{{{(b+c)/2}}}
\saithuong{{{b/2}}}{$M$ là trung điểm của $BC$ nhưng $E$ không phải trung điểm của $AC$, vì $ME$ song song với $AD$ chứ không song song với $AB$.}
\loigiai{$\dfrac{DB}{DC}=\dfrac{ {{c}} }{ {{b}} }$ nên $CD=\dfrac{ {{b}} }{ {{b+c}} }CB$, còn $CM=\dfrac{1}{2}CB$. Trong tam giác $CAD$ có $ME\parallel AD$ nên $\dfrac{CE}{CA}=\dfrac{CM}{CD}=\dfrac{ {{b+c}} }{ {{2*b}} }$. Vậy $CE=\dfrac{ {{b+c}} }{ {{2*b}} }\cdot{{b}}={{(b+c)/2}}$ (cm).}
\end{exfb}

\begin{exfb}
%@ a = ngaunhien(2, 10)
%@ b = ngaunhien(6, 20)
%@ dieukien: b > a && (b - a) % 2 == 0
Hình thang $ABCD$ ($AB\parallel CD$) có $AB={{a}}$ cm, $CD={{b}}$ cm. Gọi $I$, $K$ lần lượt là trung điểm của hai đường chéo $AC$, $BD$. Tính $IK$ (đơn vị cm).
\goiy{Gọi $E$ là trung điểm của $AD$, xét các đoạn $EI$ và $EK$.}
\shortans{{{(b-a)/2}}}
\saithuong{{{(a+b)/2}}}{Đó là độ dài đoạn nối trung điểm hai cạnh bên. $I$, $K$ nằm giữa đoạn đó.}
\loigiai{Gọi $E$ là trung điểm của $AD$. $EK$ là đường trung bình của $\triangle ABD$ nên $EK\parallel AB$, $EK=\dfrac{ {{a}} }{2}$ cm. $EI$ là đường trung bình của $\triangle ADC$ nên $EI\parallel CD$, $EI=\dfrac{ {{b}} }{2}$ cm. Vì $AB\parallel CD$ nên $E$, $K$, $I$ thẳng hàng và $IK=EI-EK=\dfrac{ {{b-a}} }{2}={{(b-a)/2}}$ (cm).}
\end{exfb}
$ltt$, 402, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c4')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c5-kho-thi-dau-chuong-5-du-lieu-va-bieu-do-dot-1', 'Kho Thi đấu · Chương 5. Dữ liệu và biểu đồ · đợt 1', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Dữ liệu và biểu đồ · đợt 1}

\man{1}{Nhận biết}

\begin{ex}
Dãy dữ liệu nào gồm toàn số liệu liên tục?
\choice{\True Chiều cao (cm), cân nặng (kg), thời gian chạy $100$ m (giây)}
{Chiều cao (cm), số anh chị em, cân nặng (kg) \sai{Số anh chị em chỉ nhận các giá trị $0; 1; 2; \ldots$ nên là số liệu rời rạc.}}
{Số bàn thắng, số học sinh vắng, nhiệt độ ($^\circ$C) \sai{Số bàn thắng và số học sinh vắng là số liệu rời rạc.}}
{Quãng đường (km), màu áo, thời gian ngủ (giờ) \sai{Màu áo là dữ liệu không là số.}}
\loigiai{Chiều cao, cân nặng, thời gian đều có thể nhận giá trị tùy ý trong một khoảng nên là số liệu liên tục.}
\end{ex}

\begin{ex}
Biểu đồ cột dưới đây biểu diễn số cây năm lớp khối 8 trồng được.
\begin{tikzpicture}
\draw[->] (0,0) -- (6.05,0);
\draw[->] (0,0) -- (0,3.7) node[above] {\small Số cây};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.8) {\small $10$};
\node[left] at (0,1.6) {\small $20$};
\node[left] at (0,2.4) {\small $30$};
\node[left] at (0,3.2) {\small $40$};
\fill[blue!35] (0.82,0) rectangle (1.38,2);
\draw (0.82,0) rectangle (1.38,2);
\node[above] at (1.1,2) {\small $25$};
\node[below, align=center] at (1.1,0) {\small 8A};
\fill[blue!35] (1.92,0) rectangle (2.48,2.8);
\draw (1.92,0) rectangle (2.48,2.8);
\node[above] at (2.2,2.8) {\small $35$};
\node[below, align=center] at (2.2,0) {\small 8B};
\fill[blue!35] (3.02,0) rectangle (3.58,2.4);
\draw (3.02,0) rectangle (3.58,2.4);
\node[above] at (3.3,2.4) {\small $30$};
\node[below, align=center] at (3.3,0) {\small 8C};
\fill[blue!35] (4.12,0) rectangle (4.68,3.2);
\draw (4.12,0) rectangle (4.68,3.2);
\node[above] at (4.4,3.2) {\small $40$};
\node[below, align=center] at (4.4,0) {\small 8D};
\fill[blue!35] (5.22,0) rectangle (5.78,1.6);
\draw (5.22,0) rectangle (5.78,1.6);
\node[above] at (5.5,1.6) {\small $20$};
\node[below, align=center] at (5.5,0) {\small 8E};
\end{tikzpicture}
Có bao nhiêu lớp trồng được nhiều hơn $30$ cây?
\choice{\True $2$ lớp}
{$3$ lớp \sai{Lớp 8C trồng đúng $30$ cây, không nhiều hơn $30$ cây.}}
{$4$ lớp \sai{Lớp 8A ($25$ cây) và lớp 8E ($20$ cây) trồng ít hơn $30$ cây.}}
{$1$ lớp \sai{Còn lớp 8B ($35$ cây) cũng trồng nhiều hơn $30$ cây.}}
\loigiai{Chỉ lớp 8B ($35$ cây) và lớp 8D ($40$ cây) trồng nhiều hơn $30$ cây.}
\end{ex}

\begin{ex}
Trường thống kê số học sinh tham gia bốn câu lạc bộ Bóng đá, Cờ vua, Âm nhạc, Mĩ thuật, mỗi bạn tham gia đúng một câu lạc bộ. Biểu diễn dữ liệu này bằng dạng nào sau đây là không thích hợp?
\choice{\True Biểu đồ đoạn thẳng}
{Biểu đồ cột \sai{Biểu đồ cột so sánh được số học sinh của các câu lạc bộ, thích hợp.}}
{Biểu đồ hình quạt tròn \sai{Mỗi câu lạc bộ là một phần của tổng số học sinh tham gia nên biểu diễn được tỉ lệ bằng biểu đồ hình quạt tròn.}}
{Biểu đồ tranh \sai{Biểu đồ tranh biểu diễn được số lượng của từng câu lạc bộ.}}
\loigiai{Biểu đồ đoạn thẳng dùng cho dữ liệu thay đổi theo thời gian. Các câu lạc bộ không phải là các mốc thời gian nên không thích hợp.}
\end{ex}

\begin{exmatch}
Nối mỗi dữ liệu với loại của nó.
\pair{Số bàn thắng của mỗi đội}{Số liệu rời rạc}
\pair{Thời gian chạy $100$ m}{Số liệu liên tục}
\pair{Mức độ hài lòng (tốt, khá, kém)}{Không là số, có thứ tự}
\pair{Môn thể thao yêu thích}{Không là số, không có thứ tự}
\loigiai{Số bàn thắng chỉ là $0; 1; 2; \ldots$ nên rời rạc. Thời gian nhận giá trị tùy ý trong một khoảng nên liên tục. Mức độ hài lòng không là số nhưng xếp được thứ tự; môn thể thao không là số và không có thứ tự.}
\end{exmatch}

\begin{ex}
%@ y = chon(2020, 2021, 2022, 2023)
Muốn có lượng mưa (mm) của từng tháng ở Hà Nội năm ${{y}}$, cách thu thập và loại dữ liệu thu được là
\choice{\True gián tiếp; số liệu liên tục}
{trực tiếp; số liệu liên tục \sai{Không tự đo lại được lượng mưa của năm ${{y}}$; phải lấy số liệu có sẵn của cơ quan khí tượng.}}
{gián tiếp; số liệu rời rạc \sai{Lượng mưa nhận giá trị tùy ý trong một khoảng nên là số liệu liên tục.}}
{trực tiếp; số liệu rời rạc \sai{Phải lấy số liệu có sẵn (gián tiếp), và lượng mưa là số liệu liên tục.}}
\loigiai{Lượng mưa năm ${{y}}$ đã được cơ quan khí tượng ghi lại, ta lấy số liệu có sẵn: thu thập gián tiếp. Lượng mưa là số liệu liên tục.}
\end{ex}

\begin{extf}
Để tìm hiểu cân nặng của trẻ sơ sinh ở một bệnh viện năm 2023, Hà lấy số liệu từ sổ ghi chép của bệnh viện. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Hà thu thập dữ liệu gián tiếp.}
{\True Cân nặng của trẻ sơ sinh là số liệu liên tục.}
{Số trẻ sinh ra mỗi tháng là số liệu liên tục. \sai{Số trẻ chỉ nhận các giá trị $0; 1; 2; \ldots$ nên là số liệu rời rạc.}}
{Giới tính của trẻ là số liệu rời rạc. \sai{Giới tính (nam, nữ) không phải là số.}}
\loigiai{Hà dùng số liệu bệnh viện đã ghi sẵn: gián tiếp. Cân nặng là số liệu liên tục, số trẻ là số liệu rời rạc, giới tính là dữ liệu không là số.}
\end{extf}

\man{2}{Thông hiểu}

\begin{exfb}
%@ N = chon(200, 300, 400, 500)
%@ p = ngaunhien(20, 40)
%@ d = ngaunhien(2, 8)
Trường có ${{N}}$ học sinh. Trên biểu đồ hình quạt tròn năm học trước, phần học sinh đạt mức Tốt chiếm ${{p}}\%$; năm nay phần đó chiếm ${{p+d}}\%$. Số học sinh của trường không đổi. Số học sinh đạt mức Tốt tăng thêm bao nhiêu em?
\shortans{{{N*d/100}}}
\saithuong{{{d}}}{${{d}}\%$ là tỉ lệ tăng thêm, chưa đổi ra số học sinh.}
\loigiai{Tỉ lệ tăng ${{p+d}}\%-{{p}}\%={{d}}\%$, ứng với ${{N}}\cdot{{d}}\%={{N*d/100}}$ (học sinh).}
\end{exfb}

\begin{ex}
Biểu đồ cột kép dưới đây biểu diễn số học sinh nam và số học sinh nữ của bốn lớp khối 8.
\begin{tikzpicture}
\draw[->] (0,0) -- (5.85,0);
\draw[->] (0,0) -- (0,3.5) node[above] {\small Số học sinh};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.6) {\small $5$};
\node[left] at (0,1.2) {\small $10$};
\node[left] at (0,1.8) {\small $15$};
\node[left] at (0,2.4) {\small $20$};
\node[left] at (0,3) {\small $25$};
\fill[blue!35] (0.8,0) rectangle (1.3,2.4);
\draw (0.8,0) rectangle (1.3,2.4);
\node[above] at (1.05,2.4) {\small $20$};
\fill[orange!50] (1.3,0) rectangle (1.8,1.92);
\draw (1.3,0) rectangle (1.8,1.92);
\node[above] at (1.55,1.92) {\small $16$};
\node[below] at (1.3,0) {\small 8A};
\fill[blue!35] (2.1,0) rectangle (2.6,1.68);
\draw (2.1,0) rectangle (2.6,1.68);
\node[above] at (2.35,1.68) {\small $14$};
\fill[orange!50] (2.6,0) rectangle (3.1,2.28);
\draw (2.6,0) rectangle (3.1,2.28);
\node[above] at (2.85,2.28) {\small $19$};
\node[below] at (2.6,0) {\small 8B};
\fill[blue!35] (3.4,0) rectangle (3.9,2.52);
\draw (3.4,0) rectangle (3.9,2.52);
\node[above] at (3.65,2.52) {\small $21$};
\fill[orange!50] (3.9,0) rectangle (4.4,1.68);
\draw (3.9,0) rectangle (4.4,1.68);
\node[above] at (4.15,1.68) {\small $14$};
\node[below] at (3.9,0) {\small 8C};
\fill[blue!35] (4.7,0) rectangle (5.2,2.04);
\draw (4.7,0) rectangle (5.2,2.04);
\node[above] at (4.95,2.04) {\small $17$};
\fill[orange!50] (5.2,0) rectangle (5.7,2.64);
\draw (5.2,0) rectangle (5.7,2.64);
\node[above] at (5.45,2.64) {\small $22$};
\node[below] at (5.2,0) {\small 8D};
\fill[blue!35] (1.2,3.9) rectangle (1.5,4.15); \node[right] at (1.5,4.02) {\small Nam};
\fill[orange!50] (3.0,3.9) rectangle (3.3,4.15); \node[right] at (3.3,4.02) {\small Nữ};
\end{tikzpicture}
Lớp nào có số học sinh nam và số học sinh nữ chênh lệch nhiều nhất?
\choice{\True Lớp 8C}
{Lớp 8D \sai{Lớp 8D chênh lệch $22-17=5$ học sinh.}}
{Lớp 8B \sai{Lớp 8B chênh lệch $19-14=5$ học sinh.}}
{Lớp 8A \sai{Lớp 8A chênh lệch $20-16=4$ học sinh.}}
\loigiai{Chênh lệch của các lớp 8A, 8B, 8C, 8D lần lượt là $4$; $5$; $7$; $5$. Lớp 8C chênh lệch nhiều nhất ($21-14=7$).}
\end{ex}

\begin{exfb}
%@ u = chon(2, 4, 5, 10)
%@ k = ngaunhien(3, 8)
%@ j = ngaunhien(2, 9)
%@ dieukien: j != k
Một biểu đồ cột bị mất các số ghi trên trục đứng, chỉ còn các vạch chia đều bắt đầu từ vạch $0$. Cột của lớp 8A cao đúng ${{k}}$ vạch chia (tính từ vạch $0$) và biểu diễn ${{k*u}}$ học sinh. Cột của lớp 8B cao đúng ${{j}}$ vạch chia (tính từ vạch $0$). Lớp 8B có bao nhiêu học sinh?
\shortans{{{j*u}}}
\saithuong{{{j}}}{Đó là số vạch. Cần biết mỗi vạch ứng với bao nhiêu học sinh.}
\loigiai{${{k}}$ vạch ứng với ${{k*u}}$ học sinh nên mỗi vạch ứng với ${{k*u}}:{{k}}={{u}}$ học sinh. Lớp 8B có ${{j}}\cdot{{u}}={{j*u}}$ (học sinh).}
\end{exfb}

\begin{exfb}
Biểu đồ cột dưới đây biểu diễn môn thể thao yêu thích của các bạn lớp 8B, mỗi bạn chọn một môn.
\begin{tikzpicture}
\draw[->] (0,0) -- (5.4,0);
\draw[->] (0,0) -- (0,3.5) node[above] {\small Số bạn};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,1) {\small $5$};
\node[left] at (0,2) {\small $10$};
\node[left] at (0,3) {\small $15$};
\fill[blue!35] (0.92,0) rectangle (1.48,2.4);
\draw (0.92,0) rectangle (1.48,2.4);
\node[above] at (1.2,2.4) {\small $12$};
\node[below, align=center] at (1.2,0) {\small Bóng\\đá};
\fill[blue!35] (2.12,0) rectangle (2.68,1.6);
\draw (2.12,0) rectangle (2.68,1.6);
\node[above] at (2.4,1.6) {\small $8$};
\node[below, align=center] at (2.4,0) {\small Cầu\\lông};
\fill[blue!35] (3.32,0) rectangle (3.88,3);
\draw (3.32,0) rectangle (3.88,3);
\node[above] at (3.6,3) {\small $15$};
\node[below, align=center] at (3.6,0) {\small Bơi};
\fill[blue!35] (4.52,0) rectangle (5.08,1);
\draw (4.52,0) rectangle (5.08,1);
\node[above] at (4.8,1) {\small $5$};
\node[below, align=center] at (4.8,0) {\small Cờ\\vua};
\end{tikzpicture}
Nếu biểu diễn dữ liệu này bằng biểu đồ hình quạt tròn thì phần Cầu lông chiếm bao nhiêu phần trăm?
\shortans{20}
\saithuong{8}{Đó là số bạn chọn Cầu lông. Phải chia cho tổng số bạn của lớp.}
\loigiai{Lớp có $12+8+15+5=40$ bạn. Cầu lông chiếm $\dfrac{8}{40}\cdot 100\%=20\%$.}
\end{exfb}

\begin{ex}
%@ N = chon(20, 25, 50)
%@ a = ngaunhien(3, 8)
%@ b = ngaunhien(2, 7)
%@ dieukien: a != b && N - a - b > 0 && 100*b/N != b
Hỏi ${{N}}$ bạn về đồ uống yêu thích, có ${{a}}$ bạn chọn sữa, ${{b}}$ bạn chọn nước cam, các bạn còn lại chọn trà chanh. Bạn An vẽ biểu đồ hình quạt tròn ghi Sữa ${{100*a/N}}\%$, Nước cam ${{b}}\%$, Trà chanh ${{100*(N-a-b)/N}}\%$. Phần nào An ghi sai?
\choice{\True Nước cam}
{Sữa \sai{$\dfrac{ {{a}} }{ {{N}} }\cdot 100\%={{100*a/N}}\%$, An ghi đúng.}}
{Trà chanh \sai{Có ${{N-a-b}}$ bạn chọn trà chanh, $\dfrac{ {{N-a-b}} }{ {{N}} }\cdot 100\%={{100*(N-a-b)/N}}\%$, An ghi đúng.}}
{Không phần nào sai \sai{Cộng ba tỉ lệ An ghi được ${{100*a/N+b+100*(N-a-b)/N}}\%$, khác $100\%$.}}
\loigiai{Nước cam có ${{b}}$ bạn nên chiếm $\dfrac{ {{b}} }{ {{N}} }\cdot 100\%={{100*b/N}}\%$. An đã ghi số bạn thay cho tỉ lệ phần trăm.}
\end{ex}

\begin{ex}
Biểu đồ đoạn thẳng dưới đây biểu diễn số khách tham quan một bảo tàng (nghìn lượt) từ tháng 1 (Th1) đến tháng 6 (Th6).
\begin{tikzpicture}
\draw[->] (0,0) -- (5.85,0);
\draw[->] (0,0) -- (0,3.65) node[above] {\small Số khách};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.45) {\small $10$};
\node[left] at (0,0.9) {\small $20$};
\node[left] at (0,1.35) {\small $30$};
\node[left] at (0,1.8) {\small $40$};
\node[left] at (0,2.25) {\small $50$};
\node[left] at (0,2.7) {\small $60$};
\node[left] at (0,3.15) {\small $70$};
\draw[thick, blue] (0.9,1.35) -- (1.8,2.02) -- (2.7,2.25) -- (3.6,2.92) -- (4.5,2.48) -- (5.4,1.8);
\fill[blue] (0.9,1.35) circle (1.6pt);
\node[below] at (0.9,1.35) {\small $30$};
\node[below] at (0.9,0) {\small Th1};
\fill[blue] (1.8,2.02) circle (1.6pt);
\node[above] at (1.8,2.02) {\small $45$};
\node[below] at (1.8,0) {\small Th2};
\fill[blue] (2.7,2.25) circle (1.6pt);
\node[above] at (2.7,2.25) {\small $50$};
\node[below] at (2.7,0) {\small Th3};
\fill[blue] (3.6,2.92) circle (1.6pt);
\node[above] at (3.6,2.92) {\small $65$};
\node[below] at (3.6,0) {\small Th4};
\fill[blue] (4.5,2.48) circle (1.6pt);
\node[above] at (4.5,2.48) {\small $55$};
\node[below] at (4.5,0) {\small Th5};
\fill[blue] (5.4,1.8) circle (1.6pt);
\node[below] at (5.4,1.8) {\small $40$};
\node[below] at (5.4,0) {\small Th6};
\end{tikzpicture}
Nhận xét nào đúng về xu hướng của số khách?
\choice{\True Tăng liên tục đến tháng 4 rồi giảm liên tục}
{Tăng liên tục từ tháng 1 đến tháng 6 \sai{Từ tháng 4 đến tháng 6 các đoạn thẳng đi xuống.}}
{Giảm liên tục đến tháng 4 rồi tăng liên tục \sai{Các đoạn từ tháng 1 đến tháng 4 đi lên, không đi xuống.}}
{Tháng tăng, tháng giảm xen kẽ \sai{Bốn tháng đầu tăng liên tiếp, hai tháng cuối giảm liên tiếp.}}
\loigiai{$30<45<50<65$ nên tăng liên tục đến tháng 4; $65>55>40$ nên giảm liên tục từ tháng 4 đến tháng 6.}
\end{ex}

\man{3}{Vận dụng}

\begin{ex}
%@ N = chon(200, 400, 500)
%@ p = chon(10, 20, 30, 40)
%@ u = chon(10, 20)
%@ dieukien: (N*p/100) % u == 0
Kết quả khảo sát ${{N}}$ người được biểu diễn bằng biểu đồ hình quạt tròn, phần "Đồng ý" chiếm ${{p}}\%$. Vẽ lại bằng biểu đồ cột, trục đứng mỗi vạch chia ứng với ${{u}}$ người. Cột "Đồng ý" cao đến vạch thứ mấy (tính từ vạch $0$)?
\choice{\True Vạch thứ ${{N*p/100/u}}$}
{Vạch thứ ${{p}}$ \sai{${{p}}$ là tỉ lệ phần trăm, phải đổi ra số người trước.}}
{Vạch thứ ${{N*p/100}}$ \sai{Đó là số người. Mỗi vạch ứng với ${{u}}$ người.}}
\loigiai{Số người đồng ý là ${{N}}\cdot{{p}}\%={{N*p/100}}$. Cột cao ${{N*p/100}}:{{u}}={{N*p/100/u}}$ vạch.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(20, 40)
%@ d = ngaunhien(3, 9)
Biểu đồ đoạn thẳng cho thấy số học sinh câu lạc bộ Robot tăng đều qua các năm, mỗi năm thêm cùng một số bạn. Năm 2020 có ${{a}}$ bạn, năm 2023 có ${{a+3*d}}$ bạn. Nếu xu hướng này giữ nguyên thì năm 2025 dự đoán có bao nhiêu bạn?
\shortans{{{a+5*d}}}
\saithuong{{{a+4*d}}}{Đó là dự đoán cho năm 2024.}
\saithuong{{{a+6*d}}}{Từ năm 2023 đến năm 2025 chỉ có $2$ lần tăng.}
\loigiai{Từ năm 2020 đến năm 2023 có $3$ lần tăng, tăng ${{3*d}}$ bạn, mỗi năm tăng ${{d}}$ bạn. Năm 2025 có ${{a+3*d}}+2\cdot{{d}}={{a+5*d}}$ (bạn).}
\end{exfb}

\begin{extf}
Biểu đồ đoạn thẳng dưới đây biểu diễn số khách của một nhà hàng từ tháng 1 (Th1) đến tháng 6 (Th6).
\begin{tikzpicture}
\draw[->] (0,0) -- (5.85,0);
\draw[->] (0,0) -- (0,3.7) node[above] {\small Số khách};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.8) {\small $20$};
\node[left] at (0,1.6) {\small $40$};
\node[left] at (0,2.4) {\small $60$};
\node[left] at (0,3.2) {\small $80$};
\draw[thick, blue] (0.9,1.6) -- (1.8,2.2) -- (2.7,2) -- (3.6,2.8) -- (4.5,3.2) -- (5.4,2.4);
\fill[blue] (0.9,1.6) circle (1.6pt);
\node[below] at (0.9,1.6) {\small $40$};
\node[below] at (0.9,0) {\small Th1};
\fill[blue] (1.8,2.2) circle (1.6pt);
\node[above] at (1.8,2.2) {\small $55$};
\node[below] at (1.8,0) {\small Th2};
\fill[blue] (2.7,2) circle (1.6pt);
\node[below] at (2.7,2) {\small $50$};
\node[below] at (2.7,0) {\small Th3};
\fill[blue] (3.6,2.8) circle (1.6pt);
\node[above] at (3.6,2.8) {\small $70$};
\node[below] at (3.6,0) {\small Th4};
\fill[blue] (4.5,3.2) circle (1.6pt);
\node[above] at (4.5,3.2) {\small $80$};
\node[below] at (4.5,0) {\small Th5};
\fill[blue] (5.4,2.4) circle (1.6pt);
\node[below] at (5.4,2.4) {\small $60$};
\node[below] at (5.4,0) {\small Th6};
\end{tikzpicture}
Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Số khách tháng 5 gấp đôi tháng 1.}
{Số khách giảm trong hai tháng liên tiếp. \sai{Số khách chỉ giảm ở tháng 3 và tháng 6, hai tháng không liền nhau.}}
{\True Từ tháng 1 đến tháng 6, số khách tăng $20$ người.}
{Tháng 2 là tháng tăng nhiều nhất so với tháng liền trước. \sai{Tháng 2 tăng $15$ người, còn tháng 4 tăng $20$ người.}}
\loigiai{$80=2\cdot 40$. Các mức thay đổi là $+15$; $-5$; $+20$; $+10$; $-20$. Từ tháng 1 đến tháng 6 tăng $60-40=20$ (người).}
\end{extf}

\begin{exsx}
%@ t = ngaunhien(2, 6)
%@ j = ngaunhien(2, 9)
%@ dieukien: t != 5
Biểu đồ cột cho biết câu lạc bộ đọc sách có ${{20*t}}$ bạn năm 2023 và ${{20*t+t*j}}$ bạn năm 2024. Số bạn năm 2024 tăng bao nhiêu phần trăm so với năm 2023? Sắp xếp các bước thành lời giải đúng.
\buoc{Số bạn tăng thêm là ${{20*t+t*j}}-{{20*t}}={{t*j}}$.}
\buoc{Tỉ số phần trăm của số bạn tăng thêm so với năm 2023 là $\dfrac{ {{t*j}} }{ {{20*t}} }\cdot 100\%$}
\buoc{$={{5*j}}\%$.}
\buoc{Vậy số bạn năm 2024 tăng ${{5*j}}\%$ so với năm 2023.}
\nhieu{Tỉ số phần trăm của số bạn tăng thêm so với năm 2023 là $\dfrac{ {{t*j}} }{ {{20*t+t*j}} }\cdot 100\%$}{So với năm 2023 thì chia cho số bạn năm 2023, không chia cho số bạn năm 2024.}
\nhieu{Vậy số bạn năm 2024 tăng ${{t*j}}\%$ so với năm 2023.}{${{t*j}}$ là số bạn tăng thêm, chưa phải tỉ lệ phần trăm.}
\loigiai{Thử lại, ${{20*t}}\cdot{{5*j}}\%={{t*j}}$ bạn tăng thêm.}
\end{exsx}

\begin{exfb}
%@ n = ngaunhien(32, 42)
%@ e = ngaunhien(4, 8)
%@ b = ngaunhien(6, 12)
%@ c = ngaunhien(6, 12)
%@ dieukien: n - e - b - c >= 5 && b != 2*e && c != 2*e && n - e - b - c != 2*e
Lớp 8A có ${{n}}$ học sinh, mỗi bạn chọn đúng một trong bốn môn học yêu thích. Biểu đồ cột vẽ được có Toán ${{2*e}}$ bạn, Ngữ văn ${{b}}$ bạn, Tiếng Anh ${{c}}$ bạn, Tin học ${{n-e-b-c}}$ bạn. Biết đúng một cột bị ghi nhầm thành gấp đôi số thật. Số thật của cột đó là bao nhiêu?
\shortans{{{e}}}
\saithuong{{{2*e}}}{Đó là số đã ghi nhầm, gấp đôi số thật.}
\loigiai{Tổng các cột là ${{n+e}}$, nhiều hơn sĩ số ${{e}}$ bạn. Cột ghi gấp đôi thì thừa ra đúng bằng số thật, nên số thật là ${{e}}$. Đó là cột Toán (ghi ${{2*e}}$).}
\end{exfb}

\man{4}{Vận dụng cao}

\begin{ex}
Biểu đồ đoạn thẳng dưới đây biểu diễn số máy tính của một trường qua các năm.
\begin{tikzpicture}
\draw[->] (0,0) -- (6.17,0);
\draw[->] (0,0) -- (0,3.65) node[above] {\small Số máy tính};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.45) {\small $10$};
\node[left] at (0,0.9) {\small $20$};
\node[left] at (0,1.35) {\small $30$};
\node[left] at (0,1.8) {\small $40$};
\node[left] at (0,2.25) {\small $50$};
\node[left] at (0,2.7) {\small $60$};
\node[left] at (0,3.15) {\small $70$};
\draw[thick, blue] (0.95,0.9) -- (1.9,1.35) -- (2.85,1.8) -- (3.8,2.25) -- (4.75,2.7) -- (5.7,3.15);
\fill[blue] (0.95,0.9) circle (1.6pt);
\node[below] at (0.95,0.9) {\small $20$};
\node[below] at (0.95,0) {\small 2000};
\fill[blue] (1.9,1.35) circle (1.6pt);
\node[above] at (1.9,1.35) {\small $30$};
\node[below] at (1.9,0) {\small 2010};
\fill[blue] (2.85,1.8) circle (1.6pt);
\node[above] at (2.85,1.8) {\small $40$};
\node[below] at (2.85,0) {\small 2020};
\fill[blue] (3.8,2.25) circle (1.6pt);
\node[above] at (3.8,2.25) {\small $50$};
\node[below] at (3.8,0) {\small 2021};
\fill[blue] (4.75,2.7) circle (1.6pt);
\node[above] at (4.75,2.7) {\small $60$};
\node[below] at (4.75,0) {\small 2022};
\fill[blue] (5.7,3.15) circle (1.6pt);
\node[above] at (5.7,3.15) {\small $70$};
\node[below] at (5.7,0) {\small 2023};
\end{tikzpicture}
Nhận xét nào đúng?
\goiy{Xem khoảng cách giữa các mốc năm trên trục ngang.}
\choice{\True Các mốc năm không cách đều nên đường trông như tăng đều, thật ra từ năm 2020 số máy tính tăng nhanh hơn nhiều}
{Số máy tính tăng đều, mỗi năm thêm $10$ chiếc \sai{Từ năm 2000 đến năm 2010 phải $10$ năm mới tăng $10$ chiếc.}}
{Từ năm 2000 đến năm 2010 tăng nhanh như từ năm 2020 đến năm 2021 \sai{Cùng tăng $10$ chiếc nhưng một bên trong $10$ năm, một bên trong $1$ năm.}}
{Biểu đồ vẽ đúng, không gây hiểu lầm \sai{Khoảng $10$ năm và khoảng $1$ năm được vẽ dài bằng nhau trên trục ngang nên dễ gây hiểu lầm.}}
\loigiai{Từ năm 2000 đến năm 2020 mỗi $10$ năm tăng $10$ chiếc; từ năm 2020 mỗi năm tăng $10$ chiếc. Trục ngang vẽ $10$ năm và $1$ năm dài bằng nhau nên đường gấp khúc trông thẳng đều, gây hiểu lầm.}
\end{ex}

\begin{extf}
%@ a = ngaunhien(40, 60)
%@ d = ngaunhien(5, 9)
%@ e = ngaunhien(12, 18)
Biểu đồ đoạn thẳng biểu diễn số khách (nghìn lượt) của một khu du lịch có ba điểm ứng với năm 2021, 2022, 2023 lần lượt là ${{a}}$; ${{a+d}}$; ${{a+d-e}}$. Mỗi khẳng định sau đúng hay sai?
\goiy{So sánh mức tăng và mức giảm của hai đoạn thẳng.}
\choiceTF{\True Từ năm 2021 đến năm 2023, số khách giảm tất cả ${{e-d}}$ nghìn lượt.}
{Hai đoạn thẳng dốc như nhau. \sai{Đoạn đầu tăng ${{d}}$ nghìn lượt, đoạn sau giảm ${{e}}$ nghìn lượt, nên đoạn sau dốc hơn.}}
{\True Điểm của năm 2023 thấp hơn điểm của năm 2021.}
{Năm 2022 là năm có số khách ít nhất. \sai{Năm 2022 có nhiều khách nhất (${{a+d}}$ nghìn lượt); ít nhất là năm 2023.}}
\loigiai{${{a}}<{{a+d}}$ nên đoạn đầu đi lên; ${{a+d-e}}<{{a+d}}$ nên đoạn sau đi xuống. Giảm ${{e}}$ nhiều hơn tăng ${{d}}$ nên đoạn sau dốc hơn và năm 2023 (${{a+d-e}}$) thấp hơn năm 2021 (${{a}}$).}
\end{extf}

\begin{exfb}
%@ N = chon(120, 160, 200)
%@ p = chon(30, 35, 40, 45)
%@ a = ngaunhien(10, 20)
%@ b = ngaunhien(10, 20)
%@ dieukien: N*p/100 - a - b >= 5 && N*p/100 - a - b != a && N*p/100 - a - b != b
Khối 8 có ${{N}}$ học sinh thuộc ba lớp 8A, 8B, 8C. Biểu đồ hình quạt tròn về phương tiện đến trường của cả khối cho biết phần "Xe đạp" chiếm ${{p}}\%$. Biểu đồ cột về số bạn đi xe đạp của từng lớp có cột 8A ứng với ${{a}}$ bạn, cột 8B ứng với ${{b}}$ bạn, còn cột 8C bị mờ. Cột 8C ứng với bao nhiêu bạn?
\goiy{Từ biểu đồ hình quạt tròn, tính số bạn đi xe đạp của cả khối.}
\shortans{{{N*p/100-a-b}}}
\saithuong{{{N*p/100}}}{Đó là số bạn đi xe đạp của cả khối. Còn phải trừ hai lớp 8A, 8B.}
\saithuong{{{N*p/100-a}}}{Còn phải trừ cả số bạn lớp 8B.}
\loigiai{Cả khối có ${{N}}\cdot{{p}}\%={{N*p/100}}$ bạn đi xe đạp. Lớp 8C có ${{N*p/100}}-{{a}}-{{b}}={{N*p/100-a-b}}$ (bạn).}
\end{exfb}
$ltt$, 501, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c5')
on conflict (slug) do nothing;

insert into public.ltt_topics (slug, title, grade, status, source, sort, nguon, phan, chuong)
values ('lop8-c5-kho-thi-dau-chuong-5-du-lieu-va-bieu-do-dot-2', 'Kho Thi đấu · Chương 5. Dữ liệu và biểu đồ · đợt 2', '8', 'draft', $ltt$\chude{Kho Thi đấu · Chương 5. Dữ liệu và biểu đồ · đợt 2}

\man{1}{Nhận biết}

\begin{ex}
Cách thu thập dữ liệu nào sau đây là thu thập gián tiếp?
\choice{\True Lấy số liệu dân số các tỉnh từ trang web của cơ quan thống kê}
{Đứng ở cổng trường đếm số xe đạp đi qua \sai{Tự quan sát và đếm là thu thập trực tiếp.}}
{Phát phiếu hỏi các bạn trong lớp \sai{Tự hỏi các bạn là thu thập trực tiếp.}}
{Đun nước và bấm giờ đến khi nước sôi \sai{Tự làm thí nghiệm là thu thập trực tiếp.}}
\loigiai{Thu thập gián tiếp là lấy dữ liệu có sẵn (sách, báo, Internet, cơ quan thống kê). Ba cách còn lại là tự quan sát, tự hỏi, tự làm thí nghiệm.}
\end{ex}

\begin{exfb}
Biểu đồ đoạn thẳng dưới đây biểu diễn nhiệt độ trung bình ở một thành phố từ tháng 1 (Th1) đến tháng 6 (Th6).
\begin{tikzpicture}
\draw[gray!35] (0,0.4) -- (5.65,0.4);
\draw[gray!35] (0,0.8) -- (5.65,0.8);
\draw[gray!35] (0,1.2) -- (5.65,1.2);
\draw[gray!35] (0,1.6) -- (5.65,1.6);
\draw[gray!35] (0,2) -- (5.65,2);
\draw[gray!35] (0,2.4) -- (5.65,2.4);
\draw[gray!35] (0,2.8) -- (5.65,2.8);
\draw[gray!35] (0,3.2) -- (5.65,3.2);
\draw[->] (0,0) -- (5.85,0);
\draw[->] (0,0) -- (0,3.7) node[above] {\small Nhiệt độ ($^\circ$C)};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.4) {\small $4$};
\node[left] at (0,0.8) {\small $8$};
\node[left] at (0,1.2) {\small $12$};
\node[left] at (0,1.6) {\small $16$};
\node[left] at (0,2) {\small $20$};
\node[left] at (0,2.4) {\small $24$};
\node[left] at (0,2.8) {\small $28$};
\node[left] at (0,3.2) {\small $32$};
\draw[thick, blue] (0.9,1.6) -- (1.8,1.7) -- (2.7,2) -- (3.6,2.4) -- (4.5,2.8) -- (5.4,3);
\fill[blue] (0.9,1.6) circle (1.6pt);
\node[below] at (0.9,0) {\small Th1};
\fill[blue] (1.8,1.7) circle (1.6pt);
\node[below] at (1.8,0) {\small Th2};
\fill[blue] (2.7,2) circle (1.6pt);
\node[below] at (2.7,0) {\small Th3};
\fill[blue] (3.6,2.4) circle (1.6pt);
\node[below] at (3.6,0) {\small Th4};
\fill[blue] (4.5,2.8) circle (1.6pt);
\node[below] at (4.5,0) {\small Th5};
\fill[blue] (5.4,3) circle (1.6pt);
\node[below] at (5.4,0) {\small Th6};
\end{tikzpicture}
Nhiệt độ trung bình tháng 4 là bao nhiêu độ C?
\shortans{24}
\saithuong{28}{Đó là nhiệt độ tháng 5. Dóng từ mốc tháng 4.}
\saithuong{20}{Đó là nhiệt độ tháng 3.}
\loigiai{Điểm của tháng 4 nằm ngang vạch $24$ trên trục đứng, nên nhiệt độ trung bình tháng 4 là $24^\circ$C.}
\end{exfb}

\begin{ex}
%@ y = ngaunhien(2010, 2016)
%@ n = ngaunhien(5, 9)
Một biểu đồ đoạn thẳng có ${{n}}$ điểm, biểu diễn số liệu của ${{n}}$ năm liên tiếp, điểm đầu tiên ứng với năm ${{y}}$. Điểm cuối cùng ứng với năm nào?
\choice{\True Năm ${{y+n-1}}$}
{Năm ${{y+n}}$ \sai{Năm ${{y}}$ đã là điểm thứ nhất nên điểm thứ ${{n}}$ là năm ${{y}}+{{n-1}}$.}}
{Năm ${{y+n-2}}$ \sai{Đếm lại, điểm thứ hai là năm ${{y+1}}$.}}
{Năm ${{y+n+1}}$ \sai{Năm ${{y}}$ đã là điểm thứ nhất, không cộng thêm.}}
\loigiai{Điểm thứ nhất là năm ${{y}}$, điểm thứ ${{n}}$ là năm ${{y}}+{{n-1}}={{y+n-1}}$.}
\end{ex}

\begin{exmatch}
Nối mỗi dữ liệu cần tìm với cách thu thập phù hợp.
\pair{Số xe máy qua ngã tư trong $15$ phút}{Quan sát, đếm}
\pair{Độ dài lò xo khi treo vật nặng}{Làm thí nghiệm}
\pair{Ý kiến của phụ huynh về giờ vào học}{Lập phiếu hỏi}
\pair{Diện tích các tỉnh của Việt Nam}{Lấy từ nguồn có sẵn}
\loigiai{Số xe đếm bằng quan sát; độ dài lò xo đo bằng thí nghiệm; ý kiến hỏi bằng phiếu; diện tích các tỉnh lấy từ số liệu có sẵn.}
\end{exmatch}

\begin{ex}
Số liệu nào sau đây chắc chắn không hợp lí?
\choice{\True Tỉ lệ học sinh đeo kính của lớp 8A là $120\%$}
{Cân nặng của một bạn lớp 8 là $48{,}5$ kg \sai{Học sinh lớp 8 nặng khoảng $48{,}5$ kg là bình thường.}}
{Hôm nay lớp 8B có $0$ bạn vắng mặt \sai{Cả lớp đi học đủ là có thể.}}
{Tỉ lệ học sinh đi xe đạp của trường là $45\%$ \sai{Tỉ lệ $45\%$ nằm trong khoảng từ $0\%$ đến $100\%$, có thể xảy ra.}}
\loigiai{Số học sinh đeo kính không vượt quá sĩ số lớp nên tỉ lệ không thể lớn hơn $100\%$.}
\end{ex}

\begin{exfb}
%@ p = chon(10, 40, 55, 70)
Một biểu đồ hình quạt tròn có bốn phần. Phần A chiếm ${{p}}\%$, ba phần B, C, D bằng nhau. Mỗi phần B, C, D chiếm bao nhiêu phần trăm?
\shortans{{{(100-p)/3}}}
\saithuong{{{100-p}}}{Đó là tổng ba phần B, C, D. Chia đều cho $3$.}
\saithuong{25}{Bốn phần không bằng nhau vì phần A chiếm ${{p}}\%$.}
\loigiai{Ba phần B, C, D chiếm $100\%-{{p}}\%={{100-p}}\%$. Mỗi phần chiếm ${{100-p}}\%:3={{(100-p)/3}}\%$.}
\end{exfb}

\man{2}{Thông hiểu}

\begin{ex}
Bạn Nam ghi thời gian ngủ mỗi đêm của bốn bạn, làm tròn đến giờ, được $7$; $8$; $9$; $8$ (giờ). Dữ liệu thời gian ngủ là
\choice{\True số liệu liên tục}
{số liệu rời rạc \sai{Làm tròn chỉ là cách ghi. Thời gian ngủ vẫn có thể nhận giá trị tùy ý trong một khoảng, chẳng hạn $7{,}5$ giờ.}}
{dữ liệu không là số \sai{Thời gian ngủ được ghi bằng số.}}
\loigiai{Thời gian có thể nhận giá trị tùy ý trong một khoảng nên là số liệu liên tục, dù được ghi làm tròn.}
\end{ex}

\begin{exfb}
Biểu đồ cột kép dưới đây biểu diễn số học sinh nam và số học sinh nữ của ba lớp.
\begin{tikzpicture}
\draw[->] (0,0) -- (5.6,0);
\draw[->] (0,0) -- (0,3.5) node[above] {\small Số học sinh};
\node[left] at (0,0) {\small $0$};
\node[left] at (0,0.75) {\small $5$};
\node[left] at (0,1.5) {\small $10$};
\node[left] at (0,2.25) {\small $15$};
\node[left] at (0,3) {\small $20$};
\fill[blue!35] (1.1,0) rectangle (1.6,2.7);
\draw (1.1,0) rectangle (1.6,2.7);
\node[above] at (1.35,2.7) {\small $18$};
\fill[orange!50] (1.6,0) rectangle (2.1,2.25);
\draw (1.6,0) rectangle (2.1,2.25);
\node[above] at (1.85,2.25) {\small $15$};
\node[below] at (1.6,0) {\small 8A};
\fill[blue!35] (2.7,0) rectangle (3.2,3);
\draw (2.7,0) rectangle (3.2,3);
\node[above] at (2.95,3) {\small $20$};
\fill[orange!50] (3.2,0) rectangle (3.7,2.55);
\draw (3.2,0) rectangle (3.7,2.55);
\node[above] at (3.45,2.55) {\small $17$};
\node[below] at (3.2,0) {\small 8B};
\fill[blue!35] (4.3,0) rectangle (4.8,2.4);
\draw (4.3,0) rectangle (4.8,2.4);
\node[above] at (4.55,2.4) {\small $16$};
\fill[orange!50] (4.8,0) rectangle (5.3,2.85);
\draw (4.8,0) rectangle (5.3,2.85);
\node[above] at (5.05,2.85) {\small $19$};
\node[below] at (4.8,0) {\small 8C};
\fill[blue!35] (1.2,3.9) rectangle (1.5,4.15); \node[right] at (1.5,4.02) {\small Nam};
\fill[orange!50] (3.0,3.9) rectangle (3.3,4.15); \node[right] at (3.3,4.02) {\small Nữ};
\end{tikzpicture}
Tổng số học sinh nam của ba lớp nhiều hơn tổng số học sinh nữ của ba lớp bao nhiêu em?
\shortans{3}
\saithuong{54}{Đó là tổng số học sinh nam. Đề hỏi nhiều hơn bao nhiêu.}
\saithuong{105}{Đó là tổng số học sinh của ba lớp.}
\loigiai{Nam có $18+20+16=54$ em, nữ có $15+17+19=51$ em. Nam nhiều hơn nữ $54-51=3$ (em).}
\end{exfb}

\begin{ex}
Muốn biểu diễn tỉ lệ phần trăm học sinh đạt mức Tốt của một trường qua năm năm học liên tiếp, biểu đồ nào thích hợp nhất?
\choice{\True Biểu đồ đoạn thẳng}
{Biểu đồ hình quạt tròn \sai{Tỉ lệ của năm năm học không phải là các phần của một tổng thể. Dữ liệu thay đổi theo thời gian.}}
{Biểu đồ cột kép \sai{Ở đây chỉ có một bộ số liệu.}}
\loigiai{Dữ liệu là một đại lượng thay đổi theo thời gian (các năm học) nên dùng biểu đồ đoạn thẳng, dù số liệu là tỉ lệ phần trăm.}
\end{ex}

\begin{extf}
Mỗi khẳng định sau về chuyển dữ liệu từ dạng biểu diễn này sang dạng khác đúng hay sai?
\choiceTF{\True Từ biểu đồ hình quạt tròn có ghi tổng số đối tượng, lập được bảng số lượng của từng phần.}
{Từ biểu đồ hình quạt tròn không ghi tổng số đối tượng, tính được số lượng của từng phần. \sai{Biết tỉ lệ mà không biết tổng số thì không tính được số lượng.}}
{\True Từ biểu đồ cột về số học sinh chọn mỗi môn (mỗi bạn chọn một môn), lập được biểu đồ hình quạt tròn.}
{Biểu đồ đoạn thẳng về nhiệt độ các tháng chuyển được thành biểu đồ hình quạt tròn có ý nghĩa. \sai{Nhiệt độ các tháng không phải là các phần của một tổng thể.}}
\loigiai{Số lượng của một phần bằng tổng số nhân với tỉ lệ, nên cần biết tổng số. Từ biểu đồ cột tính được tổng và tỉ lệ từng phần. Biểu đồ hình quạt tròn chỉ dùng cho các phần của một tổng thể.}
\end{extf}

\begin{ex}
%@ q = 5*ngaunhien(2, 6)
%@ k = ngaunhien(2, 4)
%@ dieukien: k*q + q < 100
Trên một biểu đồ hình quạt tròn, phần A chiếm ${{k*q}}\%$, phần B chiếm ${{q}}\%$. Vẽ lại dữ liệu bằng biểu đồ cột với trục đứng bắt đầu từ $0$. Cột A cao gấp mấy lần cột B?
\choice{\True ${{k}}$ lần}
{${{k*q-q}}$ lần \sai{Đó là hiệu hai tỉ lệ. "Gấp mấy lần" thì lấy thương.}}
{Không tính được vì chưa biết tổng số \sai{Hai phần cùng một tổng số nên tỉ số số lượng bằng tỉ số hai tỉ lệ phần trăm.}}
\loigiai{Số lượng của mỗi phần bằng tổng số nhân tỉ lệ, nên A gấp B là ${{k*q}}\%:{{q}}\%={{k}}$ (lần). Cột A cao gấp ${{k}}$ lần cột B.}
\end{ex}

\begin{exfb}
%@ a = ngaunhien(14, 18)
%@ d = ngaunhien(10, 14)
%@ e = ngaunhien(6, 12)
Biểu đồ đoạn thẳng biểu diễn nhiệt độ trung bình các tháng ở một thành phố. Tháng 1 là ${{a}}^\circ$C; tháng 7 cao hơn tháng 1 là ${{d}}^\circ$C; tháng 12 thấp hơn tháng 7 là ${{e}}^\circ$C. Nhiệt độ trung bình tháng 12 là bao nhiêu độ C?
\shortans{{{a+d-e}}}
\saithuong{{{a+d+e}}}{Tháng 12 thấp hơn tháng 7 nên phải trừ.}
\saithuong{{{a-e}}}{Phải so với tháng 7, không so với tháng 1.}
\loigiai{Tháng 7 là ${{a}}+{{d}}={{a+d}}$ ($^\circ$C). Tháng 12 là ${{a+d}}-{{e}}={{a+d-e}}$ ($^\circ$C).}
\end{exfb}

\man{3}{Vận dụng}

\begin{ex}
%@ N = chon(120, 140, 160)
%@ a = ngaunhien(28, 45)
%@ b = ngaunhien(28, 45)
%@ d = 3*N/4 - a - b
%@ dieukien: a != N/4 && b != N/4 && d != N/4 && d >= 25 && d <= 50
Biểu đồ cột cho biết số học sinh bốn lớp 8A, 8B, 8C, 8D lần lượt là ${{a}}$; ${{b}}$; ${{N/4}}$; ${{d}}$. Chuyển sang biểu đồ hình quạt tròn biểu diễn tỉ lệ học sinh mỗi lớp trong khối. Lớp nào chiếm đúng $25\%$?
\choice{\True Lớp 8C}
{Lớp 8A \sai{$25\%$ là một phần tư tổng số. ${{a}}$ khác ${{N}}:4={{N/4}}$.}}
{Lớp 8B \sai{$25\%$ là một phần tư tổng số. ${{b}}$ khác ${{N}}:4={{N/4}}$.}}
{Lớp 8D \sai{$25\%$ là một phần tư tổng số. ${{d}}$ khác ${{N}}:4={{N/4}}$.}}
\loigiai{Tổng số học sinh là ${{a}}+{{b}}+{{N/4}}+{{d}}={{N}}$. $25\%$ của ${{N}}$ là ${{N/4}}$, đúng bằng số học sinh lớp 8C.}
\end{ex}

\begin{exfb}
%@ p = chon(20, 25, 40)
%@ N = 20*ngaunhien(5, 15)
Một cửa hàng hỏi ý kiến khách về chất lượng phục vụ rồi vẽ biểu đồ hình quạt tròn. Có ${{N*p/100}}$ khách chọn "Rất tốt", phần này chiếm ${{p}}\%$ cả hình tròn. Cửa hàng đã hỏi bao nhiêu khách?
\shortans{{{N}}}
\saithuong{{{N*p*p/10000}}}{Biết ${{p}}\%$ của một số là ${{N*p/100}}$ thì tìm số đó bằng phép chia cho ${{p}}\%$, không nhân.}
\loigiai{Số khách được hỏi là ${{N*p/100}}:{{p}}\%={{N*p/100}}\cdot\dfrac{100}{ {{p}} }={{N}}$.}
\end{exfb}

\begin{extf}
%@ N = chon(50, 200, 400)
%@ p = chon(70, 80, 90)
Một công ty quảng cáo "${{p}}\%$ khách hàng hài lòng", dựa trên khảo sát ${{N}}$ khách do chính công ty chọn. Mỗi khẳng định sau đúng hay sai?
\choiceTF{\True Có ${{N*p/100}}$ khách được hỏi trả lời hài lòng.}
{\True Mẫu do công ty tự chọn nên có thể không đại diện cho mọi khách hàng.}
{Chắc chắn ${{p}}\%$ khách hàng của công ty hài lòng. \sai{Kết quả chỉ đúng với ${{N}}$ khách được chọn; mẫu chưa chắc đại diện.}}
{Có ${{100-p}}$ khách được hỏi không hài lòng. \sai{Số khách không hài lòng là ${{N}}\cdot{{100-p}}\%={{N*(100-p)/100}}$.}}
\loigiai{${{N}}\cdot{{p}}\%={{N*p/100}}$ khách hài lòng, ${{N*(100-p)/100}}$ khách không hài lòng. Công ty tự chọn khách để hỏi nên kết luận cho mọi khách hàng chưa đáng tin.}
\end{extf}

\begin{exsx}
%@ n1 = chon(40, 50)
%@ n2 = chon(20, 25)
%@ a = ngaunhien(10, 20)
%@ b = ngaunhien(5, 12)
%@ dieukien: a > b && (100*a) % n1 == 0 && (100*b) % n2 == 0 && 100*a/n1 < 100*b/n2
Lớp 8A có ${{n1}}$ học sinh, trong đó ${{a}}$ bạn đạt mức Tốt; lớp 8B có ${{n2}}$ học sinh, trong đó ${{b}}$ bạn đạt mức Tốt. Lớp nào có tỉ lệ học sinh đạt mức Tốt cao hơn? Sắp xếp các bước thành lời giải đúng.
\buoc[1]{Tỉ lệ của lớp 8A là $\dfrac{ {{a}} }{ {{n1}} }\cdot 100\%={{100*a/n1}}\%$.}
\buoc[1]{Tỉ lệ của lớp 8B là $\dfrac{ {{b}} }{ {{n2}} }\cdot 100\%={{100*b/n2}}\%$.}
\buoc{Ta có ${{100*a/n1}}\%<{{100*b/n2}}\%$.}
\buoc{Vậy lớp 8B có tỉ lệ đạt mức Tốt cao hơn.}
\nhieu{Vì ${{a}}>{{b}}$ nên lớp 8A có tỉ lệ cao hơn.}{Hai lớp có sĩ số khác nhau, phải so sánh tỉ lệ chứ không so sánh số bạn.}
\nhieu{Tỉ lệ của lớp 8A là $\dfrac{ {{a}} }{ {{n2}} }\cdot 100\%$.}{Phải chia cho sĩ số của chính lớp 8A là ${{n1}}$.}
\loigiai{Lớp 8A nhiều bạn đạt mức Tốt hơn nhưng tỉ lệ thấp hơn vì sĩ số đông hơn.}
\end{exsx}

\begin{ex}
%@ a = ngaunhien(1, 4)
%@ b = ngaunhien(0, 3)
%@ d = ngaunhien(1, 5)
Biểu đồ đoạn thẳng biểu diễn số học sinh vắng mặt của lớp 8C từ thứ Hai đến thứ Năm có các điểm ứng với ${{a}}$; ${{b}}$; $2{,}5$; ${{d}}$. Nhận xét nào đúng?
\choice{\True Điểm của thứ Tư không hợp lí vì số học sinh vắng là số liệu rời rạc}
{Biểu đồ hợp lí vì $2{,}5$ không lớn hơn sĩ số lớp \sai{Số học sinh chỉ nhận các giá trị $0; 1; 2; \ldots$, không thể là $2{,}5$.}}
{Điểm của thứ Hai không hợp lí \sai{${{a}}$ học sinh vắng là có thể xảy ra.}}
{Không được dùng biểu đồ đoạn thẳng cho số học sinh vắng các ngày \sai{Số học sinh vắng thay đổi theo ngày nên dùng biểu đồ đoạn thẳng được.}}
\loigiai{Số học sinh vắng là số liệu rời rạc, chỉ nhận giá trị $0; 1; 2; \ldots$ nên điểm ứng với $2{,}5$ (thứ Tư) không hợp lí, có thể đã ghi nhầm.}
\end{ex}

\man{4}{Vận dụng cao}

\begin{ex}
Bạn Minh hỏi các bạn "Em thích những môn thể thao nào? (được chọn nhiều môn)" rồi tính tỉ lệ bạn chọn mỗi môn, được Bóng đá $55\%$, Cầu lông $45\%$, Bơi $35\%$. Tổng ba tỉ lệ là $135\%$. Nhận xét nào đúng?
\goiy{Một bạn có thể được đếm ở nhiều môn.}
\choice{\True Số liệu có thể đúng, nhưng không biểu diễn bằng biểu đồ hình quạt tròn được; nên dùng biểu đồ cột}
{Số liệu chắc chắn sai vì tổng lớn hơn $100\%$ \sai{Mỗi bạn được chọn nhiều môn nên một bạn được đếm nhiều lần; tổng có thể vượt $100\%$.}}
{Vẽ được biểu đồ hình quạt tròn gồm ba phần $55\%$, $45\%$, $35\%$ \sai{Cả hình tròn chỉ là $100\%$. Các nhóm chồng lên nhau nên không vẽ thành các hình quạt được.}}
{Chia mỗi tỉ lệ cho $1{,}35$ rồi vẽ biểu đồ hình quạt tròn \sai{Làm vậy thì các số không còn là tỉ lệ bạn thích mỗi môn.}}
\loigiai{Câu hỏi cho chọn nhiều môn nên các nhóm không tách rời, tổng tỉ lệ có thể vượt $100\%$. Biểu đồ hình quạt tròn chỉ dùng cho các phần không chồng lên nhau của một tổng thể; ở đây dùng biểu đồ cột để so sánh các môn.}
\end{ex}

\begin{exfb}
%@ j = ngaunhien(2, 8)
Lớp 8D có $40$ học sinh, mỗi bạn chọn đúng một môn học yêu thích. Trên biểu đồ hình quạt tròn, phần Toán chiếm ${{5*j}}\%$. Lớp nhận thêm $10$ bạn mới và cả $10$ bạn đều chọn Toán. Vẽ lại biểu đồ cho cả lớp thì phần Toán chiếm bao nhiêu phần trăm?
\goiy{Sĩ số mới của lớp là bao nhiêu?}
\shortans{{{4*j+20}}}
\saithuong{{{5*j+10}}}{Không cộng thẳng $10$ bạn vào tỉ lệ phần trăm.}
\saithuong{{{5*j+25}}}{$10$ bạn mới phải so với sĩ số mới là $50$, không phải $40$.}
\loigiai{Lúc đầu có $40\cdot{{5*j}}\%={{2*j}}$ bạn chọn Toán, lúc sau có ${{2*j+10}}$ bạn trong $50$ bạn. Phần Toán chiếm $\dfrac{ {{2*j+10}} }{50}\cdot 100\%={{4*j+20}}\%$.}
\end{exfb}

\begin{extf}
Năm 2023, trường khảo sát $200$ học sinh, phần chọn bóng đá trên biểu đồ hình quạt tròn chiếm $40\%$. Năm 2024, trường khảo sát $300$ học sinh, phần chọn bóng đá chiếm $30\%$. Mỗi khẳng định sau đúng hay sai?
\goiy{Đổi tỉ lệ ra số học sinh của từng năm.}
\choiceTF{\True Tỉ lệ học sinh chọn bóng đá năm 2024 giảm so với năm 2023.}
{Số học sinh chọn bóng đá năm 2024 ít hơn năm 2023. \sai{Năm 2023 có $200\cdot 40\%=80$ em, năm 2024 có $300\cdot 30\%=90$ em, nhiều hơn.}}
{\True Năm 2024 có $90$ học sinh chọn bóng đá.}
{Chỉ cần hai biểu đồ hình quạt tròn, không cần biết số học sinh được hỏi, là biết số học sinh chọn bóng đá tăng hay giảm. \sai{Tỉ lệ giảm nhưng số học sinh vẫn có thể tăng, vì tổng số khác nhau.}}
\loigiai{Tỉ lệ giảm từ $40\%$ xuống $30\%$ nhưng số học sinh tăng từ $80$ lên $90$ vì năm 2024 hỏi nhiều học sinh hơn.}
\end{extf}
$ltt$, 502, 'Claude – cố vấn Toán', 'thi-dau', 'k8-c5')
on conflict (slug) do nothing;

commit;

-- Đối chiếu: cột "khop" phải là true ở mọi dòng.
select c.slug, t.status, md5(t.source) = c.md5 as khop
from (values ('lop6-c4-kho-thi-dau-chuong-4-hinh-phang-dot-1', '25f1ed04206a908d501c7f6ade19a7b6'),
  ('lop6-c4-kho-thi-dau-chuong-4-hinh-phang-dot-2', '926afa34589c1795b9f0a1eb4ff1871b'),
  ('lop6-c5-kho-thi-dau-chuong-5-tinh-doi-xung-dot-1', 'd9e5d792c292f010a3e91122740331a2'),
  ('lop6-c5-kho-thi-dau-chuong-5-tinh-doi-xung-dot-2', '91e9afc22609082b8e5d375fe4348a66'),
  ('lop7-c1-kho-thi-dau-chuong-1-so-huu-ti-dot-1', 'ec6f86f3cd9030b6e3456eb30c456ef8'),
  ('lop7-c1-kho-thi-dau-chuong-1-so-huu-ti-dot-2', 'e5e7cbfa9c1e55f869b1f797a9259f45'),
  ('lop7-c2-kho-thi-dau-chuong-2-so-thuc-dot-1', 'a03cc10316c747696e25ca52210496f0'),
  ('lop7-c2-kho-thi-dau-chuong-2-so-thuc-dot-2', 'a6e35ea1603bcf3873cf58335d3ba6cf'),
  ('lop7-c3-kho-thi-dau-chuong-3-goc-va-duong-thang-song-song-dot-1', '390efabae6562885e42e4fbff64c31ae'),
  ('lop7-c3-kho-thi-dau-chuong-3-goc-va-duong-thang-song-song-dot-2', 'c5dabb26d761611e5f6ded4b0da26e97'),
  ('lop7-c4-kho-thi-dau-chuong-4-tam-giac-bang-nhau-dot-1', 'a676e299954c9560e6809d00b59289f2'),
  ('lop7-c4-kho-thi-dau-chuong-4-tam-giac-bang-nhau-dot-2', '08c1e72dac131fc143982c2d939ad26e'),
  ('lop7-c5-kho-thi-dau-chuong-5-du-lieu-dot-1', 'b735760640092396dc285f8d3bd442c3'),
  ('lop7-c5-kho-thi-dau-chuong-5-du-lieu-dot-2', '0bcb62869e1951aed826e77e53f9b864'),
  ('lop8-c2-kho-thi-dau-chuong-2-hang-dang-thuc-dot-2', '4442cfef8b1d854c9ca4fe5955730798'),
  ('lop8-c3-kho-thi-dau-chuong-3-tu-giac-dot-1', 'c14e4adb1836655f4b1b703f2a2774d3'),
  ('lop8-c3-kho-thi-dau-chuong-3-tu-giac-dot-2', 'b5c4f186450fcc3802b08256bfb9a400'),
  ('lop8-c4-kho-thi-dau-chuong-4-dinh-li-thales-dot-1', 'b8bdff93bd959c00b70356bf7696ebec'),
  ('lop8-c4-kho-thi-dau-chuong-4-dinh-li-thales-dot-2', 'd553519fa199d98f3fabb9d8333309df'),
  ('lop8-c5-kho-thi-dau-chuong-5-du-lieu-va-bieu-do-dot-1', '423c2e96273273fa6a4a8b2383ff956f'),
  ('lop8-c5-kho-thi-dau-chuong-5-du-lieu-va-bieu-do-dot-2', 'ea04926924c1edf70dcc13d319654d2b')) as c(slug, md5)
left join public.ltt_topics t on t.slug = c.slug order by c.slug;
