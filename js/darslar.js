addChapter({
  n: 1,
  title: "Pythonga kiriş",
  desc: "Python nima, birinçi dastur, özgaruvçilar, ma'lumot turlari, operatorlar, kiritiş-çiqariş va şartli operatorlar.",
  lessons: [
    {
      t: "Python nima?",
      s: "Til tarixi, xususiyatlari va qöllaniliş sohalari",
      b: r`
        **Python** — yuqori darajali, umumiy maqsadli dasturlaş tili. Uni 1991-yilda gollandiyalik dasturçi **Guido van Rossum** yaratgan. Tilning asosiy ğoyasi — kodni öqiş oson va tuşunarli bölişi.

        Python **interpretatsiya qilinadigan** til: dastur oldindan maşina kodiga kompilyatsiya qilinmaydi, balki interpretator uni qatorma-qator öqib bajaradi. Şuning uçun xatoni tez topiş va kodni darhol sinab köriş mumkin.

        ### Pythonning asosiy xususiyatlari
        - **Sodda sintaksis** — kod ingliz tilidagi gaplarga öxşaydi, ortiqça belgilar kam.
        - **Dinamik tiplaş** — özgaruvçining turini oldindan yoziş şart emas.
        - **Boy standart kutubxona** — fayllar, sana, matematika, internet bilan işlaş uçun tayyor modullar.
        - **Kross-platforma** — bir xil kod Windows, macOS va Linuxda işlaydi.
        - **Katta hamjamiyat** — PyPI omborida 500 mingdan ortiq tayyor kutubxona bor.

        ### Python qayerda işlatiladi?
        | Soha | Maşhur kutubxonalar |
        |---|---|
        | Veb-dasturlaş | Django, Flask, FastAPI |
        | Ma'lumotlar tahlili | pandas, NumPy, Matplotlib |
        | Sun'iy intellekt | scikit-learn, PyTorch, TensorFlow |
        | Avtomatlaştiriş | os, pathlib, Selenium |
        | Öyinlar va GUI | Pygame, Tkinter, PyQt |

        Bitta vazifani turli tillarda soliştirsak, Pythonning qisqaligini körasiz: C++ da ekranga matn çiqariş uçun bir neçta qator kerak bölsa, Pythonda bitta qator yetarli.
      `,
      code: r`
        # Bu sizning birinçi Python kodingiz!
        print("Salom, dunyo!")
        print("Python — öqiş oson bölgan dasturlaş tili")
      `,
      check: ["Python qanday turdagi til hisoblanadi?", ["Faqat kompilyatsiya qilinadigan", "Interpretatsiya qilinadigan", "Faqat maşina tili", "Belgilaş tili (HTML kabi)"], 1, "Python kodi interpretator tomonidan qatorma-qator bajariladi."]
    },
    {
      t: "Birinçi dastur va izohlar",
      s: "print() funksiyasi, interaktiv va skript rejimi, izohlar",
      b: r`
        Pythonda ekranga biror narsa çiqariş uçun ~print()~ funksiyasidan foydalanamiz. Qavs içiga yozilgan qiymat ekranda paydo böladi. Matn **qöştirnoq** içida yoziladi: ~"..."~ yoki ~'...'~ — ikkalasi ham bir xil işlaydi.

        Pythonda kod ikki xil rejimda bajariladi:
        - **Interaktiv rejim** — terminalda ~python~ deb yozasiz va ~>>>~ belgisidan keyin buyruqlarni birma-bir kiritasiz. Tez sinab köriş uçun qulay.
        - **Skript rejimi** — kod ~.py~ kengaytmali faylga yoziladi va ~python main.py~ buyruği bilan töliq işga tuşiriladi.

        ### Izohlar
        **Izoh** (comment) — kompyuter bajarmaydigan, faqat odamlar uçun yozilgan tuşuntiriş. Pythonda izoh ~#~ belgisi bilan boşlanadi va qator oxirigaça davom etadi.

        > Yaxşi izoh kod **nima** qilayotganini emas, **nega** şunday qilinganini tuşuntiradi.

        Bir neçta qatorli tuşuntiriş uçun uçta qöştirnoq (~"""..."""~) işlatiladi — bu aslida satr, lekin heç qayerga berilmasa, izoh kabi qolib ketadi.
      `,
      code: r`
        # Bu bir qatorli izoh — kompyuter uni ötkazib yuboradi
        print("Birinçi qator")
        print('Ikkinçi qator')   # izohni kod oxiriga ham yoziş mumkin

        """
        Bu köp qatorli izoh.
        Odatda fayl yoki funksiya boşida yoziladi.
        """
        print("Uçinçi qator")
        print(2026)              # sonlar qöştirnoqsiz yoziladi
      `,
      check: ["Pythonda bir qatorli izoh qaysi belgi bilan boşlanadi?", ["~//~", "~#~", "~--~", "~/*~"], 1, "~#~ belgisidan keyingi hamma narsa izoh hisoblanadi."]
    },
    {
      t: "Özgaruvçilar",
      s: "Qiymat beriş, dinamik tiplaş, nomlaş qoidalari, kalit sözlar",
      b: r`
        **Özgaruvçi** — xotiradagi qiymatga berilgan nom. Uni ma'lumot saqlanadigan «yorliqli quti» deb tasavvur qiliş mumkin. Pythonda özgaruvçi ~=~ belgisi yordamida yaratiladi: çapda nom, öngda qiymat.

        Python **dinamik tiplaşgan** til: özgaruvçining turini e'lon qiliş şart emas, u berilgan qiymatga qarab avtomatik aniqlanadi. Bir özgaruvçiga avval son, keyin matn berilsa ham böladi.

        ### Nomlaş qoidalari
        - Nom harf yoki ~_~ bilan boşlanadi, raqam bilan boşlanmaydi: ~yoş2~ — töğri, ~2yoş~ — xato.
        - Faqat harflar, raqamlar va ~_~ işlatiladi, böşliq va ~-~ mumkin emas.
        - Katta-kiçik harf farqlanadi: ~ism~, ~Ism~ va ~ISM~ — uç xil özgaruvçi.
        - **Kalit sözlarni** (~if~, ~for~, ~class~, ~True~ va h.k.) nom sifatida işlatib bölmaydi.

        +> Pythonda özgaruvçilar **snake_case** uslubida nomlanadi: ~talaba_ismi~, ~umumiy_ball~. Nom ma'noli bölsin: ~x~ emas, ~narx~.

        Bir qatorda bir neçta özgaruvçiga qiymat beriş ham mumkin: ~a, b, c = 1, 2, 3~. Ikki özgaruvçi qiymatini almaştiriş esa juda oddiy: ~a, b = b, a~.
      `,
      code: r`
        ism = "Aziza"
        yoş = 19
        boy = 1.65
        print(ism, yoş, boy)

        # Dinamik tiplaş: özgaruvçi turi özgarişi mumkin
        qiymat = 10
        print(qiymat, type(qiymat))
        qiymat = "ön"
        print(qiymat, type(qiymat))

        # Bir neçta özgaruvçi va almaştiriş
        a, b = 5, 8
        a, b = b, a
        print("a =", a, "b =", b)
      `,
      check: ["Quyidagilardan qaysi biri **töğri** özgaruvçi nomi?", ["~2ism~", "~talaba-ismi~", "~talaba_ismi~", "~class~"], 2, "Nom raqam bilan boşlanmaydi, ~-~ va kalit sözlar mumkin emas. ~talaba_ismi~ — töğri."]
    },
    {
      t: "Ma'lumot turlari",
      s: "int, float, bool, str, None, type() va turlarni özgartiriş",
      b: r`
        Har bir qiymatning **turi** bor. Tur qiymat bilan qanday amallar bajariş mumkinligini belgilaydi.

        | Tur | Nomi | Misol |
        |---|---|---|
        | ~int~ | butun son | ~42~, ~-7~, ~1_000_000~ |
        | ~float~ | haqiqiy son | ~3.14~, ~-0.5~, ~2e3~ |
        | ~complex~ | kompleks son | ~2 + 3j~ |
        | ~bool~ | mantiqiy qiymat | ~True~, ~False~ |
        | ~str~ | satr (matn) | ~"Salom"~ |
        | ~NoneType~ | «heç narsa» | ~None~ |

        Qiymat turini biliş uçun ~type()~, ma'lum turga tegişliligini tekşiriş uçun ~isinstance()~ işlatiladi.

        ### Turlarni özgartiriş
        ~int()~, ~float()~, ~str()~, ~bool()~ funksiyalari qiymatni boşqa turga aylantiradi. Bu ayniqsa ~input()~ bilan işlaşda kerak, çunki u doim **satr** qaytaradi.

        !> ~0.1 + 0.2~ natijasi aniq ~0.3~ emas, ~0.30000000000000004~ böladi. Bu xato emas — haqiqiy sonlar kompyuterda ikkilik sanoq tizimida taxminan saqlanadi. Pul hisob-kitobida ~round()~ yoki ~decimal~ modulidan foydalaning.
      `,
      code: r`
        print(type(25))          # int
        print(type(25.0))        # float
        print(type("25"))        # str
        print(type(True))        # bool
        print(type(None))        # NoneType

        print(isinstance(3.5, float))

        # Turlarni özgartiriş
        print(int("17") + 3)     # satr -> son
        print(str(17) + "3")     # son -> satr
        print(int(9.99))         # kasr qismi taşlanadi
        print(bool(0), bool(5), bool(""))

        print(0.1 + 0.2)
        print(round(0.1 + 0.2, 2))
      `,
      check: ["~int(\"7\") + 3~ ifodasining natijasi nima?", ["~\"73\"~", "~10~", "~73~", "Xatolik"], 1, "~int(\"7\")~ satrni ~7~ soniga aylantiradi, ~7 + 3 = 10~."]
    },
    {
      t: "Operatorlar",
      s: "Arifmetik, taqqoslaş, mantiqiy va qiymat beriş operatorlari",
      b: r`
        **Operator** — qiymatlar ustida amal bajaruvçi belgi.

        ### Arifmetik operatorlar
        | Operator | Ma'nosi | Misol | Natija |
        |---|---|---|---|
        | ~+~ ~-~ ~*~ | qöşiş, ayiriş, köpaytiriş | ~7 * 3~ | ~21~ |
        | ~/~ | böliş (doim float) | ~7 / 2~ | ~3.5~ |
        | ~//~ | butun böliş | ~7 // 2~ | ~3~ |
        | ~%~ | qoldiq | ~7 % 2~ | ~1~ |
        | ~**~ | daraja | ~2 ** 10~ | ~1024~ |

        ### Taqqoslaş va mantiqiy operatorlar
        Taqqoslaş (~==~, ~!=~, ~<~, ~>~, ~<=~, ~>=~) natijasi doim ~True~ yoki ~False~ böladi. Mantiqiy operatorlar şartlarni birlaştiradi: ~and~ (ikkalasi ham töğri), ~or~ (kamida bittasi töğri), ~not~ (teskarisi).

        ### Qiymat beriş operatorlari
        ~x += 5~ yozuvi ~x = x + 5~ ning qisqa şakli. Xuddi şunday ~-=~, ~*=~, ~/=~, ~//=~, ~%=~ ham bor.

        ### is va in
        ~in~ element ketma-ketlikda borligini tekşiradi: ~"a" in "olma"~ → ~True~. ~is~ esa ikki özgaruvçi **aynan bitta obyektga** işora qilayotganini tekşiradi va asosan ~x is None~ şaklida işlatiladi.

        > **Ustuvorlik:** avval qavs, keyin ~**~, keyin ~* / // %~, söng ~+ -~, undan keyin taqqoslaş, eng oxirida ~not~, ~and~, ~or~.
      `,
      code: r`
        a, b = 17, 5
        print("Qöşiş:", a + b)
        print("Böliş:", a / b)
        print("Butun böliş:", a // b)
        print("Qoldiq:", a % b)
        print("Daraja:", 2 ** 8)

        yoş = 20
        print(yoş >= 18 and yoş < 30)
        print(not yoş > 18)

        ball = 70
        ball += 15
        print("Yangi ball:", ball)

        print("y" in "Python")
        print(2 + 3 * 4, (2 + 3) * 4)
      `,
      check: ["~17 % 5~ ifodasi nimaga teng?", ["~3~", "~3.4~", "~2~", "~85~"], 2, "~%~ — qoldiq operatori: 17 ni 5 ga bölganda qoldiq 2."]
    },
    {
      t: "Kiritiş va çiqariş",
      s: "input() bilan ma'lumot oliş, print() parametrlari, f-satr",
      b: r`
        ~input()~ funksiyasi foydalanuvçidan ma'lumot oladi. Qavs içiga yozilgan matn — sörov (prompt) bölib ekranga çiqadi. Muhim: ~input()~ **doim satr** qaytaradi, son kerak bölsa ~int()~ yoki ~float()~ bilan özgartiriş lozim.

        ~print()~ ning foydali parametrlari:
        - ~sep~ — qiymatlar orasidagi ajratkiç (standart: böşliq);
        - ~end~ — qator oxiridagi belgi (standart: yangi qator).

        Matn va özgaruvçilarni birlaştiriş uçun eng qulay usul — **f-satr**: satr oldiga ~f~ qöyiladi va özgaruvçilar ~{}~ içiga yoziladi.

        +> Saytdagi muharrirda ~input()~ işlatilsa, pastda **Kiritiş** maydoni paydo böladi. Har bir qiymatni alohida qatorga yozing — ular navbatma-navbat ~input()~ ga beriladi.
      `,
      code: r`
        ism = input("Ismingiz: ")
        eni = float(input("Törtburçak eni: "))
        boyi = float(input("Törtburçak böyi: "))

        yuza = eni * boyi
        perimetr = 2 * (eni + boyi)

        print(f"Salom, {ism}!")
        print(f"Yuzasi: {yuza}, perimetri: {perimetr}")
        print("2026", "12", "09", sep="-")
        print("Bir qatorda", end=" | ")
        print("davomi")
      `,
      stdin: "Sardor\n4\n6.5",
      check: ["~input()~ funksiyasi qanday turdagi qiymat qaytaradi?", ["~int~", "~float~", "~str~", "Kiritilgan qiymatga qarab turliça"], 2, "~input()~ doim ~str~ qaytaradi, şuning uçun sonlarni ~int()~ / ~float()~ bilan aylantiramiz."]
    },
    {
      t: "Şartli operatorlar",
      s: "if, elif, else, çekiniş, içma-iç şartlar va ternar operator",
      b: r`
        Dastur ba'zan vaziyatga qarab turli yöldan borişi kerak. Buning uçun **şart operatori** ~if~ işlatiladi.

        - ~if şart:~ — şart ~True~ bölsa, ostidagi blok bajariladi;
        - ~elif boşqa_şart:~ — oldingi şartlar bajarilmasa, yangi şart tekşiriladi (bir neçta bölişi mumkin);
        - ~else:~ — heç bir şart bajarilmaganda işlaydi.

        ### Çekiniş (indentation)
        Pythonda kod bloklari jingalak qavs bilan emas, **çekiniş** bilan ajratiladi. Odatda 4 ta böşliq işlatiladi. Bitta blokdagi barça qatorlar bir xil çekinişda bölişi şart.

        !> Çekiniş xato bölsa, Python ~IndentationError~ xatosini beradi. Tab va böşliqni aralaştirmang.

        ### Ternar operator
        Oddiy ~if-else~ ni bir qatorda yoziş mumkin: ~natija = "juft" if son % 2 == 0 else "toq"~.
      `,
      code: r`
        ball = 78

        if ball >= 86:
            baho = "A'lo"
        elif ball >= 71:
            baho = "Yaxşi"
        elif ball >= 56:
            baho = "Qoniqarli"
        else:
            baho = "Qoniqarsiz"
        print(f"{ball} ball -> {baho}")

        # Içma-iç şart
        yoş, guvohnoma = 20, True
        if yoş >= 18:
            if guvohnoma:
                print("Maşina haydaşi mumkin")
            else:
                print("Avval guvohnoma oliş kerak")

        # Ternar operator
        son = 7
        print("juft" if son % 2 == 0 else "toq")
      `,
      check: ["Pythonda ~if~ blokini nima belgilaydi?", ["Jingalak qavslar ~{ }~", "~begin~ / ~end~ sözlari", "Çekiniş (böşliqlar)", "Nuqtali vergul ~;~"], 2, "Pythonda blok çekiniş orqali ajratiladi."]
    },
    {
      t: "match-case va PEP 8",
      s: "Qiymatni şablonlar bilan soliştiriş va toza kod qoidalari",
      b: r`
        Python 3.10 dan boşlab ~match-case~ operatori bor. U bitta qiymatni bir neçta variant bilan soliştirişda ~if-elif~ zanjiridan ança tozaroq köriniş beradi.

        - ~case 1:~ — aniq qiymat bilan soliştiriş;
        - ~case "ha" | "yes":~ — bir neçta variantdan biri;
        - ~case _:~ — boşqa barça holatlar (xuddi ~else~ kabi).

        ### PEP 8 — Python kod yoziş uslubi
        **PEP 8** — Python hamjamiyati qabul qilgan kod yoziş qoidalari. Ularga amal qilingan kodni boşqalar oson öqiydi.
        - Çekiniş — 4 ta böşliq;
        - Operatorlar atrofida böşliq: ~x = a + b~, ~x=a+b~ emas;
        - Özgaruvçi va funksiya nomlari ~snake_case~ da, sinflar ~CamelCase~ da;
        - Qator uzunligi 79 belgidan oşmasin;
        - Ma'noli nomlar: ~n~ emas, ~talabalar_soni~.
      `,
      code: r`
        kun = 3

        match kun:
            case 1:
                print("Duşanba")
            case 2:
                print("Seşanba")
            case 3:
                print("Çorşanba")
            case 6 | 7:
                print("Dam oliş kuni")
            case _:
                print("Boşqa kun")

        buyruq = "yordam"
        match buyruq:
            case "boşla" | "start":
                print("Dastur boşlandi")
            case "yordam":
                print("Mavjud buyruqlar: boşla, yordam")
            case _:
                print("Noma'lum buyruq")
      `,
      check: ["~match~ operatorida «boşqa barça holatlar» qaysi şablon bilan yoziladi?", ["~case else:~", "~case _:~", "~default:~", "~case *:~"], 1, "~case _:~ — joker şablon, oldingi variantlar mos kelmasa işlaydi."]
    }
  ],
  quiz: [
    ["Kodning natijasini toping:\nprint(3 + 4 * 5)", ["35", "23", "60", "12"], 1, "Avval köpaytiriş: 4 * 5 = 20, söng 3 + 20 = 23."],
    ["~print(15 // 4)~ nima çiqaradi?", ["3.75", "4", "3", "15"], 2, "~//~ butun böliş: 15 ni 4 ga bölganda butun qism 3."],
    ["Quyidagilardan qaysi biri Pythonning kalit sözi?", ["~print~", "~input~", "~while~", "~len~"], 2, "~print~, ~input~, ~len~ — funksiyalar, ~while~ esa kalit söz."],
    ["~type(3.0)~ natijasi qaysi?", ["~int~", "~float~", "~str~", "~complex~"], 1, "Nuqtali son ~float~ turiga tegişli."],
    ["Kod natijasini toping:\nx = 8\ny = 6\nprint(x < y)", ["True", "False", "8", "Xatolik"], 1, "8 < 6 yolğon, natija ~False~."],
    ["~bool(\"\")~ nimaga teng?", ["~True~", "~False~", "~None~", "Xatolik"], 1, "Böş satr mantiqiy kontekstda ~False~ hisoblanadi."],
    ["Kod nima çiqaradi?\na = 5\na += 3\na *= 2\nprint(a)", ["16", "13", "11", "10"], 0, "a = 5 + 3 = 8, keyin 8 * 2 = 16."],
    ["~input()~ dan olingan ~\"12\"~ qiymatini songa aylantiriş uçun nima işlatiladi?", ["~str(\"12\")~", "~int(\"12\")~", "~num(\"12\")~", "~type(\"12\")~"], 1, "~int()~ satrni butun songa aylantiradi."],
    ["Natijani aniqlang:\nson = 9\nprint(\"juft\" if son % 2 == 0 else \"toq\")", ["juft", "toq", "True", "9"], 1, "9 % 2 = 1, şart yolğon, ~else~ qismi — \"toq\"."],
    ["~print(\"a\", \"b\", \"c\", sep=\"-\")~ nima çiqaradi?", ["a b c", "abc", "a-b-c", "a-b-c-"], 2, "~sep~ qiymatlar orasiga qöyiladi: a-b-c."]
  ]
});

;
addChapter({
  n: 2,
  title: "Sikllar, satrlar, funksiyalar",
  desc: "while va for sikllari, satrlar bilan işlaş, formatlaş, funksiyalar, argumentlar, köriniş sohasi, lambda va rekursiya.",
  lessons: [
    {
      t: "while sikli",
      s: "Şart töğri ekan, takrorlaş",
      b: r`
        **Sikl** — bir xil amalni köp marta takrorlaş usuli. ~while~ sikli şart ~True~ bölgunça öz blokini qayta-qayta bajaradi.

        Siklni yozişda uçta narsa muhim:
        1. Boşlanğiç qiymat (masalan, ~i = 1~);
        2. Şart (~while i <= 5:~);
        3. Qiymatni özgartiriş (~i += 1~) — aks holda sikl heç qaçon tugamaydi.

        !> Agar şart doim ~True~ bölib qolsa, **çeksiz sikl** hosil böladi. Saytdagi muharrir bunday kodni 12 soniyadan keyin töxtatadi.

        ~while~ ayniqsa takrorlar soni oldindan noma'lum bölganda qulay: masalan, foydalanuvçi töğri parol kiritgunça söraş.
      `,
      code: r`
        # 1 dan 5 gaça sanaş
        i = 1
        while i <= 5:
            print("Qadam", i)
            i += 1

        # Sonning raqamlari yiğindisi
        son = 2026
        yigindi = 0
        while son > 0:
            yigindi += son % 10   # oxirgi raqam
            son //= 10            # oxirgi raqamni taşlaş
        print("Raqamlar yiğindisi:", yigindi)
      `,
      check: ["Quyidagi kod nima çiqaradi?\ni = 0\nwhile i < 3:\n    i += 1\nprint(i)", ["0", "2", "3", "Çeksiz sikl"], 2, "Sikl i = 3 bölganda töxtaydi va ~print~ 3 ni çiqaradi."]
    },
    {
      t: "for sikli va range()",
      s: "Ketma-ketlik elementlari böylab yuriş",
      b: r`
        ~for~ sikli ketma-ketlikning (satr, röyxat, ~range~ va h.k.) har bir elementi böylab birma-bir yuradi. Takrorlar soni ma'lum bölganda ~for~ eng qulay tanlov.

        ~range()~ funksiyasi sonlar ketma-ketligini hosil qiladi:
        | Yozuv | Natija |
        |---|---|
        | ~range(5)~ | 0, 1, 2, 3, 4 |
        | ~range(2, 6)~ | 2, 3, 4, 5 |
        | ~range(0, 10, 3)~ | 0, 3, 6, 9 |
        | ~range(5, 0, -1)~ | 5, 4, 3, 2, 1 |

        > ~range(a, b)~ da oxirgi qiymat ~b~ **kirmaydi** — bu Pythondagi umumiy qoida.
      `,
      code: r`
        for harf in "KIUT":
            print(harf)

        for i in range(1, 6):
            print(i, "ning kvadrati:", i ** 2)

        # 1 dan 100 gaça juft sonlar yiğindisi
        jami = 0
        for son in range(2, 101, 2):
            jami += son
        print("Juft sonlar yiğindisi:", jami)
      `,
      check: ["~range(1, 10, 3)~ qaysi sonlarni beradi?", ["1, 4, 7", "1, 4, 7, 10", "1, 3, 6, 9", "3, 6, 9"], 0, "1 dan boşlab 3 qadam bilan, 10 kirmaydi: 1, 4, 7."]
    },
    {
      t: "break, continue va içma-iç sikllar",
      s: "Siklni boşqariş va siklda else",
      b: r`
        - ~break~ — siklni **darhol töxtatadi** va undan çiqadi.
        - ~continue~ — joriy qadamning qolgan qismini **ötkazib yuboradi** va keyingi qadamga ötadi.
        - ~else~ — sikl ~break~ siz, oxirigaça bajarilsa işlaydi. Bu qidiriş masalalarida juda qulay.

        **Içma-iç sikl** — sikl içidagi sikl. Taşqi siklning har bir qadamida içki sikl töliq bajariladi. Köpaytiriş jadvali — klassik misol.
      `,
      code: r`
        for i in range(1, 10):
            if i == 7:
                break          # 7 ga yetganda töxtaydi
            if i % 2 == 0:
                continue       # juft sonlarni ötkazib yuboradi
            print(i, end=" ")
        print()

        # Tub sonni tekşiriş: for ... else
        n = 29
        for d in range(2, n):
            if n % d == 0:
                print(n, "tub emas")
                break
        else:
            print(n, "— tub son")

        # Köpaytiriş jadvali (3x3)
        for a in range(1, 4):
            for b in range(1, 4):
                print(f"{a}x{b}={a*b}", end="\t")
            print()
      `,
      check: ["Siklning joriy qadamini ötkazib, keyingisiga ötadigan operator qaysi?", ["~break~", "~pass~", "~continue~", "~return~"], 2, "~continue~ qolgan kodni ötkazib, keyingi iteratsiyaga ötadi."]
    },
    {
      t: "Satrlar: indekslaş va kesiş",
      s: "Satr yaratiş, maxsus belgilar, slicing",
      b: r`
        **Satr** (~str~) — belgilar ketma-ketligi. U bittalik, ikkitalik yoki uçtalik qöştirnoqda yoziladi. Uçtalik qöştirnoq köp qatorli matn uçun işlatiladi.

        **Maxsus belgilar:** ~\n~ — yangi qator, ~\t~ — tabulyatsiya, ~\\~ — teskari çiziq, ~\"~ — qöştirnoq.

        ### Indekslaş
        Har bir belgining tartib raqami (**indeksi**) bor. Indeks **0 dan** boşlanadi. Manfiy indeks oxiridan sanaydi: ~s[-1]~ — oxirgi belgi.

        ### Kesiş (slicing)
        ~s[boş:oxir:qadam]~ satrning bir qismini qaytaradi; ~oxir~ indeksi kirmaydi. ~s[::-1]~ — satrni teskari aylantiradi.

        !> Satrlar **özgarmas** (immutable): ~s[0] = "X"~ xato beradi. Özgartiriş uçun yangi satr yasaladi.
      `,
      code: r`
        s = "Python"
        print(s[0], s[-1])      # P n
        print(s[0:3])           # Pyt
        print(s[2:])            # thon
        print(s[::-1])          # nohtyP
        print(len(s))           # 6

        # Satrni "özgartiriş" — yangisini yasaş
        s2 = "J" + s[1:]
        print(s2)

        matn = "Birinçi qator\nIkkinçi qator\tTab bilan"
        print(matn)
        print("Salom " * 3)
        print("th" in s)
      `,
      check: ["~\"Dasturlaş\"[1:4]~ nima qaytaradi?", ["~\"Das\"~", "~\"ast\"~", "~\"astu\"~", "~\"Dast\"~"], 1, "1-indeksdan (a) boşlab 4 gaça (kirmaydi): \"ast\"."]
    },
    {
      t: "Satr metodlari",
      s: "upper, find, replace, strip, split, join va boşqalar",
      b: r`
        Satrlar bilan işlaş uçun köplab tayyor **metodlar** bor. Metod nuqta orqali çaqiriladi: ~matn.upper()~. Ular asl satrni özgartirmaydi, **yangi satr** qaytaradi.

        | Metod | Vazifasi |
        |---|---|
        | ~upper()~, ~lower()~, ~title()~ | registrni özgartiriş |
        | ~find(x)~, ~count(x)~ | qidiriş, sanaş |
        | ~startswith(x)~, ~endswith(x)~ | boşi/oxirini tekşiriş |
        | ~replace(a, b)~ | almaştiriş |
        | ~strip()~ | çetdagi böşliqlarni olib taşlaş |
        | ~split(sep)~ | satrni röyxatga böliş |
        | ~sep.join(röyxat)~ | röyxatni satrga birlaştiriş |
        | ~isdigit()~, ~isalpha()~ | tarkibni tekşiriş |
      `,
      code: r`
        matn = "  Python dasturlaş tili  "
        toza = matn.strip()
        print(toza.upper())
        print(toza.title())
        print(toza.find("dastur"))       # indeks
        print(toza.count("t"))
        print(toza.replace("Python", "Kotlin"))

        sozlar = toza.split()
        print(sozlar)
        print("-".join(sozlar))

        print("2026".isdigit(), "abc".isalpha())

        # Palindromni tekşiriş
        soz = "Kiyik"
        print(soz.lower() == soz.lower()[::-1])
      `,
      check: ["~\"a,b,c\".split(\",\")~ natijasi nima?", ["~\"abc\"~", "~[\"a\", \"b\", \"c\"]~", "~(\"a\", \"b\", \"c\")~", "~[\"a,b,c\"]~"], 1, "~split~ satrni ajratkiç böyiça bölib, röyxat qaytaradi."]
    },
    {
      t: "Satrlarni formatlaş",
      s: "f-satrlar va format spetsifikatorlari",
      b: r`
        Pythonda satrni formatlaşning uç usuli bor: ~%~ operatori (eski), ~str.format()~ va **f-satrlar** (eng zamonaviy va qulay).

        f-satrda ~{}~ içiga istalgan ifoda yoziladi: ~f"{a + b}"~. Ikki nuqtadan keyin **format spetsifikatori** beriladi:

        | Yozuv | Ma'nosi | Natija |
        |---|---|---|
        | ~{x:.2f}~ | 2 xona kasr | ~3.14~ |
        | ~{x:,}~ | minglik ajratkiç | ~1,250,000~ |
        | ~{x:%}~ | foiz | ~85.000000%~ |
        | ~{s:>10}~ | öngga tekislaş | ~      matn~ |
        | ~{s:^10}~ | markazga | ~   matn   ~ |
        | ~{n:05}~ | nollar bilan töldiriş | ~00042~ |
      `,
      code: r`
        ism = "Dilnoza"
        ball = 87.456
        narx = 1250000

        print("Ism: %s, ball: %.1f" % (ism, ball))      # eski usul
        print("Ism: {}, ball: {:.1f}".format(ism, ball))
        print(f"Ism: {ism}, ball: {ball:.1f}")           # f-satr

        print(f"Narxi: {narx:,} söm")
        print(f"Uluş: {0.853:.1%}")
        print(f"|{ism:<10}|{ism:^10}|{ism:>10}|")
        print(f"ID: {42:05}")
        print(f"2 + 3 = {2 + 3}")
      `,
      check: ["~f\"{3.14159:.2f}\"~ natijasi nima?", ["~3.14159~", "~3.1~", "~3.14~", "~3.15~"], 2, "~.2f~ — ikki xona kasr bilan: 3.14."]
    },
    {
      t: "Funksiyalar: yaratiş va return",
      s: "def, parametr va argument, qiymat qaytariş",
      b: r`
        **Funksiya** — nom berilgan, qayta-qayta çaqiriladigan kod bloki. Funksiyalar takrorlanuvçi kodni kamaytiradi va dasturni mantiqiy qismlarga böladi.

        Funksiya ~def~ kalit sözi bilan yaratiladi:
        - **parametr** — funksiya e'lonidagi özgaruvçi (~def kvadrat(x):~ da ~x~);
        - **argument** — çaqirişda berilgan qiymat (~kvadrat(5)~ da ~5~);
        - ~return~ — natijani qaytaradi va funksiyani tugatadi.

        Funksiya bir neçta qiymatni kortej sifatida qaytarişi mumkin: ~return a, b~. Agar ~return~ yozilmasa, funksiya ~None~ qaytaradi.

        > Pythonda köplab **içki funksiyalar** tayyor: ~len()~, ~sum()~, ~max()~, ~min()~, ~abs()~, ~round()~, ~sorted()~.
      `,
      code: r`
        def salomlas(ism):
            print(f"Salom, {ism}!")

        def kvadrat(x):
            return x * x

        def min_max(sonlar):
            return min(sonlar), max(sonlar)

        salomlas("Jasur")
        print(kvadrat(7))

        kiçik, katta = min_max([4, 9, 1, 7])
        print("Eng kiçik:", kiçik, "Eng katta:", katta)

        natija = salomlas("Malika")
        print("return yöq bölsa:", natija)
      `,
      check: ["~return~ yozilmagan funksiya nima qaytaradi?", ["~0~", "~False~", "~None~", "Böş satr"], 2, "~return~ bölmasa, funksiya ~None~ qaytaradi."]
    },
    {
      t: "Argumentlar: standart qiymat, *args, **kwargs",
      s: "Pozitsion va kalitli argumentlar",
      b: r`
        - **Pozitsion argumentlar** tartib böyiça beriladi: ~f(1, 2)~.
        - **Kalitli argumentlar** nom bilan beriladi, tartib muhim emas: ~f(b=2, a=1)~.
        - **Standart qiymat** — argument berilmasa işlatiladigan qiymat: ~def f(a, b=10):~.
        - ~*args~ — ixtiyoriy sondagi pozitsion argumentlarni **kortej** sifatida oladi.
        - ~**kwargs~ — ixtiyoriy sondagi kalitli argumentlarni **luğat** sifatida oladi.

        Parametrlar tartibi: oddiy → standart qiymatli → ~*args~ → ~**kwargs~.

        !> Standart qiymat sifatida özgaruvçan obyekt (~[]~, ~{}~) bermang: u barça çaqirişlar uçun **bitta** bölib qoladi. Töğri usul: ~def f(x, royxat=None):~ va içida ~if royxat is None: royxat = []~.
      `,
      code: r`
        def taqdim(ism, yoş=18, şahar="Toşkent"):
            print(f"{ism}, {yoş} yoş, {şahar}")

        taqdim("Ali")
        taqdim("Vali", 21)
        taqdim(şahar="Samarqand", ism="Gulnora")

        def yigindi(*sonlar):
            print("Kelgan sonlar:", sonlar)
            return sum(sonlar)

        print(yigindi(1, 2, 3, 4))

        def profil(**malumot):
            for kalit, qiymat in malumot.items():
                print(f"{kalit}: {qiymat}")

        profil(ism="Bobur", kurs=2, guruh="ISEE-21")
      `,
      check: ["~def f(*args)~ da ~args~ qanday turdagi obyekt böladi?", ["röyxat (~list~)", "kortej (~tuple~)", "luğat (~dict~)", "töplam (~set~)"], 1, "~*args~ argumentlarni kortej sifatida yiğadi, ~**kwargs~ esa luğat sifatida."]
    },
    {
      t: "Köriniş sohasi: global va nonlocal",
      s: "LEGB qoidasi",
      b: r`
        Özgaruvçi qayerda yaratilgan bölsa, faqat öşa joyda «körinadi». Python nomni **LEGB** tartibida qidiradi:
        1. **L**ocal — funksiya içi;
        2. **E**nclosing — taşqi (örab turgan) funksiya;
        3. **G**lobal — modul darajasi;
        4. **B**uilt-in — Pythonning içki nomlari (~print~, ~len~).

        Funksiya içida global özgaruvçini **özgartiriş** uçun ~global~ kalit sözi, taşqi funksiya özgaruvçisini özgartiriş uçun ~nonlocal~ işlatiladi.

        +> ~global~ dan kam foydalaning: funksiya kerakli qiymatni parametr orqali olib, ~return~ bilan qaytargani yaxşiroq.
      `,
      code: r`
        hisob = 0          # global özgaruvçi

        def oşir():
            global hisob
            hisob += 1

        oşir(); oşir()
        print("hisob =", hisob)

        def taşqi():
            x = "taşqi"
            def içki():
                nonlocal x
                x = "özgartirildi"
            içki()
            print("x =", x)

        taşqi()

        def local_misol():
            y = 5          # faqat şu funksiya içida mavjud
            return y * 2
        print(local_misol())
      `,
      check: ["Python nomlarni qaysi tartibda qidiradi?", ["Global → Local → Built-in", "Local → Enclosing → Global → Built-in", "Built-in → Global → Local", "Enclosing → Local → Global"], 1, "LEGB: Local, Enclosing, Global, Built-in."]
    },
    {
      t: "lambda, map, filter va rekursiya",
      s: "Funksional uslub va özini çaqiradigan funksiyalar",
      b: r`
        **lambda** — bir qatorli, nomsiz funksiya: ~lambda x: x * 2~. U asosan boşqa funksiyaga argument sifatida beriladi.

        - ~map(f, ketma_ketlik)~ — har bir elementga ~f~ ni qöllaydi;
        - ~filter(f, ketma_ketlik)~ — ~f~ ~True~ qaytargan elementlarni qoldiradi;
        - ~sorted(..., key=f)~ — ~f~ natijasi böyiça saralaydi.

        Pythonda funksiya ham **obyekt**: uni özgaruvçiga beriş, boşqa funksiyaga uzatiş mumkin.

        ### Rekursiya
        **Rekursiv funksiya** — özini özi çaqiradigan funksiya. Unda albatta **asosiy holat** (töxtaş şarti) bölişi kerak, aks holda ~RecursionError~ yuz beradi.
      `,
      code: r`
        kvadrat = lambda x: x ** 2
        print(kvadrat(9))

        sonlar = [3, 8, 1, 6, 10, 5]
        print(list(map(lambda x: x * 10, sonlar)))
        print(list(filter(lambda x: x % 2 == 0, sonlar)))

        talabalar = [("Ali", 78), ("Zarina", 92), ("Bek", 85)]
        print(sorted(talabalar, key=lambda t: t[1], reverse=True))

        def faktorial(n):
            if n <= 1:            # asosiy holat
                return 1
            return n * faktorial(n - 1)

        def fib(n):
            return n if n < 2 else fib(n - 1) + fib(n - 2)

        print("5! =", faktorial(5))
        print([fib(i) for i in range(10)])
      `,
      check: ["~list(map(lambda x: x + 1, [1, 2, 3]))~ natijasi?", ["~[1, 2, 3]~", "~[2, 3, 4]~", "~[2, 4, 6]~", "~6~"], 1, "Har bir elementga 1 qöşiladi."]
    }
  ],
  quiz: [
    ["Kod nima çiqaradi?\nfor i in range(3):\n    print(i, end=\"\")", ["123", "012", "0 1 2", "0123"], 1, "~range(3)~ — 0, 1, 2; ~end=\"\"~ ularni ajratmasdan çiqaradi."],
    ["~\"Python\"[-2]~ nima qaytaradi?", ["~\"n\"~", "~\"o\"~", "~\"h\"~", "Xatolik"], 1, "-1 oxirgi (n), -2 undan oldingi (o)."],
    ["~len(\"Salom dunyo\")~ nimaga teng?", ["10", "11", "12", "2"], 1, "Böşliq ham belgi: 5 + 1 + 5 = 11."],
    ["Kod natijasini toping:\nn = 0\nfor i in range(1, 5):\n    if i == 3:\n        break\n    n += i\nprint(n)", ["3", "6", "10", "1"], 0, "i = 1 va 2 qöşiladi (n = 3), i = 3 da sikl töxtaydi."],
    ["~\"-\".join([\"a\", \"b\", \"c\"])~ natijasi?", ["~\"abc\"~", "~\"a-b-c\"~", "~\"-a-b-c\"~", "~[\"a-b-c\"]~"], 1, "~join~ elementlar orasiga ajratkiçni qöyadi."],
    ["Funksiya nima qaytaradi?\ndef f(a, b=2):\n    return a * b\nprint(f(5))", ["5", "7", "10", "Xatolik"], 2, "~b~ standart qiymati 2: 5 * 2 = 10."],
    ["~\"Salom\".replace(\"a\", \"o\")~ natijasi?", ["~\"Solom\"~", "~\"Salom\"~", "~\"Sooom\"~", "~\"Slom\"~"], 0, "Barça ~a~ harflari ~o~ ga almaşadi: Solom."],
    ["~f\"{7/2:.1f}\"~ qanday satr hosil qiladi?", ["~\"3\"~", "~\"3.5\"~", "~\"3.50\"~", "~\"4\"~"], 1, "7 / 2 = 3.5, bitta xona kasr bilan \"3.5\"."],
    ["Satr haqidagi qaysi fikr töğri?", ["Satr elementini ~s[0] = \"A\"~ bilan özgartiriş mumkin", "Satrlar özgarmas — özgartiriş uçun yangi satr yasaladi", "Satr indeksi 1 dan boşlanadi", "Satrlarni ~*~ bilan köpaytirib bölmaydi"], 1, "Satrlar immutable — ularni joyida özgartirib bölmaydi."],
    ["Rekursiv funksiyada nima albatta bölişi kerak?", ["~global~ özgaruvçi", "Asosiy holat (töxtaş şarti)", "~while~ sikli", "~lambda~ ifodasi"], 1, "Asosiy holat bölmasa, funksiya özini çeksiz çaqiradi va ~RecursionError~ böladi."]
  ]
});

;
addChapter({
  n: 3,
  title: "Röyxatlar va kortejlar",
  desc: "Kolleksiya turlari, röyxat metodlari, saralaş, list comprehension, matritsa, nusxa oliş, stek va navbat, kortejlar.",
  lessons: [
    {
      t: "Kolleksiyalar va röyxat yaratiş",
      s: "list, indekslaş, kesiş, özgaruvçanlik",
      b: r`
        **Kolleksiya** — bir neçta qiymatni bitta özgaruvçida saqlaydigan tuzilma. Pythonda törtta asosiy kolleksiya bor:

        | Tur | Yozuvi | Tartibli | Özgaruvçan | Takror |
        |---|---|---|---|---|
        | ~list~ — röyxat | ~[1, 2, 3]~ | ha | ha | mumkin |
        | ~tuple~ — kortej | ~(1, 2, 3)~ | ha | yöq | mumkin |
        | ~set~ — töplam | ~{1, 2, 3}~ | yöq | ha | yöq |
        | ~dict~ — luğat | ~{"a": 1}~ | ha | ha | kalit — yöq |

        **Röyxat** kvadrat qavsda yoziladi va turli turdagi qiymatlarni saqlay oladi. Indekslaş va kesiş xuddi satrlardagidek işlaydi: ~r[0]~, ~r[-1]~, ~r[1:3]~.

        Satrdan farqli, röyxat **özgaruvçan** (mutable): elementni joyida almaştiriş mumkin — ~r[0] = 99~.
      `,
      code: r`
        mevalar = ["olma", "anor", "uzum", "behi"]
        aralaş = [1, "ikki", 3.0, True, None]
        boş = []

        print(mevalar[0], mevalar[-1])
        print(mevalar[1:3])
        print(len(mevalar), len(boş))

        mevalar[1] = "nok"          # elementni almaştiriş
        print(mevalar)

        print(list("KIUT"))          # satrdan röyxat
        print(list(range(1, 6)))     # range dan röyxat
      `,
      check: ["Qaysi kolleksiya **özgarmas** (immutable)?", ["~list~", "~tuple~", "~set~", "~dict~"], 1, "Kortej yaratilgandan keyin özgartirib bölmaydi."]
    },
    {
      t: "Element qöşiş va öçiriş",
      s: "append, extend, insert, remove, pop, del",
      b: r`
        | Metod | Vazifasi |
        |---|---|
        | ~append(x)~ | oxiriga bitta element qöşadi |
        | ~extend(royxat)~ | oxiriga boşqa röyxat elementlarini qöşadi |
        | ~insert(i, x)~ | ~i~ indeksga element qöyadi |
        | ~remove(x)~ | ~x~ qiymatli **birinçi** elementni öçiradi |
        | ~pop(i)~ | ~i~ indeksdagi elementni olib taşlaydi va qaytaradi (standart: oxirgisi) |
        | ~del r[i]~ | indeks yoki kesim böyiça öçiradi |
        | ~clear()~ | röyxatni böşatadi |

        !> ~append([4, 5])~ röyxat oxiriga **bitta** element — içma-iç röyxat qöşadi. Elementlarni alohida qöşiş uçun ~extend([4, 5])~ işlating.

        ~remove()~ röyxatda yöq qiymatni öçirmoqçi bölsa, ~ValueError~ beradi. Avval ~if x in r:~ bilan tekşiring.
      `,
      code: r`
        r = [10, 20, 30]
        r.append(40)
        print("append:", r)

        r.extend([50, 60])
        print("extend:", r)

        r.insert(0, 5)
        print("insert:", r)

        r.remove(30)
        print("remove:", r)

        oxirgi = r.pop()
        print("pop:", oxirgi, r)

        del r[0]
        print("del:", r)

        a = [1, 2]; a.append([3, 4]); print(a)
        b = [1, 2]; b.extend([3, 4]); print(b)
      `,
      check: ["~r = [1, 2]~, ~r.append([3])~ dan keyin ~len(r)~ neçaga teng?", ["2", "3", "4", "1"], 1, "~append~ butun röyxatni bitta element sifatida qöşadi: ~[1, 2, [3]]~."]
    },
    {
      t: "Qidiriş, sanaş va saralaş",
      s: "in, index, count, sort, sorted, reverse",
      b: r`
        - ~x in r~ — element borligini tekşiradi;
        - ~r.index(x)~ — birinçi uçragan indeksini qaytaradi;
        - ~r.count(x)~ — neça marta uçrayotganini sanaydi;
        - ~sum(r)~, ~min(r)~, ~max(r)~, ~len(r)~ — sonli röyxatlar uçun foydali funksiyalar.

        ### sort() va sorted() farqi
        ~r.sort()~ röyxatni **joyida** saralaydi va ~None~ qaytaradi. ~sorted(r)~ esa asl röyxatni özgartirmay, **yangi** saralangan röyxat qaytaradi. Ikkalasi ham ~reverse=True~ (kamayiş tartibi) va ~key=~ (saralaş mezoni) parametrlarini qabul qiladi.

        ~r.reverse()~ yoki ~r[::-1]~ tartibni teskari aylantiradi.
      `,
      code: r`
        ballar = [78, 92, 65, 88, 92, 71]

        print(92 in ballar, ballar.index(92), ballar.count(92))
        print("Örtaça:", sum(ballar) / len(ballar))

        yangi = sorted(ballar)
        print("sorted:", yangi, "| asl:", ballar)

        ballar.sort(reverse=True)
        print("sort(reverse=True):", ballar)

        ismlar = ["Zuhra", "ali", "Bekzod", "dilnoza"]
        print(sorted(ismlar))                    # katta harflar oldin
        print(sorted(ismlar, key=str.lower))     # harf registrisiz
        print(sorted(ismlar, key=len))           # uzunlik böyiça
      `,
      check: ["~r.sort()~ nima qaytaradi?", ["Saralangan yangi röyxat", "~None~", "~True~", "Röyxat uzunligi"], 1, "~sort()~ joyida saralaydi va ~None~ qaytaradi; yangi röyxat kerak bölsa ~sorted()~."]
    },
    {
      t: "Röyxat böylab sikl, enumerate va zip",
      s: "Elementlar bilan birga indeks va parallel yuriş",
      b: r`
        ~for~ sikli röyxat elementlari böylab yuradi. Indeks ham kerak bölsa ~enumerate()~ işlatiladi — u ~(indeks, element)~ juftligini beradi.

        ~zip()~ bir neçta röyxatni **parallel** yuradi: har qadamda har biridan bittadan element oladi. Röyxatlar uzunligi har xil bölsa, eng qisqasi tugaganda töxtaydi.

        !> Sikl içida röyxatdan element öçirmang — elementlar suriladi va ba'zilari ötkazib yuboriladi. Buning örniga yangi röyxat yasang (keyingi darsdagi comprehension bilan).
      `,
      code: r`
        fanlar = ["Python", "Matematika", "Fizika"]
        for i, fan in enumerate(fanlar, start=1):
            print(f"{i}. {fan}")

        ismlar = ["Anvar", "Laylo", "Temur"]
        ballar = [85, 93, 77]
        for ism, ball in zip(ismlar, ballar):
            print(f"{ism:<6} -> {ball}")

        # Har bir elementni özgartiriş: indeks orqali
        narxlar = [1000, 2500, 4000]
        for i in range(len(narxlar)):
            narxlar[i] = narxlar[i] * 2
        print(narxlar)
      `,
      check: ["~list(enumerate([\"a\", \"b\"]))~ natijasi?", ["~[\"a\", \"b\"]~", "~[(0, \"a\"), (1, \"b\")]~", "~[(1, \"a\"), (2, \"b\")]~", "~{0: \"a\", 1: \"b\"}~"], 1, "~enumerate~ standart holatda indeksni 0 dan boşlaydi."]
    },
    {
      t: "List comprehension",
      s: "Röyxatni bir qatorda yasaş",
      b: r`
        **List comprehension** — sikl yordamida yangi röyxat yasaşning qisqa şakli:

        ~[ifoda for element in ketma_ketlik if şart]~

        Masalan, ~[x * x for x in range(5)]~ — ~[0, 1, 4, 9, 16]~. ~if~ qismi ixtiyoriy va elementlarni filtrlaydi.

        Bu oddiy siklga teng:
        - böş röyxat yaratiladi;
        - har bir element uçun şart tekşiriladi;
        - ifoda natijasi ~append~ qilinadi.

        +> Comprehension qisqa va tez, lekin juda murakkab bölib ketsa, oddiy ~for~ sikli öqişga osonroq.
      `,
      code: r`
        kvadratlar = [x ** 2 for x in range(1, 8)]
        print(kvadratlar)

        juftlar = [x for x in range(20) if x % 2 == 0]
        print(juftlar)

        sozlar = ["python", "java", "go", "kotlin"]
        print([s.upper() for s in sozlar if len(s) > 2])

        # if-else ifoda qismida
        print(["juft" if x % 2 == 0 else "toq" for x in range(5)])

        # Xuddi şu narsa oddiy sikl bilan:
        natija = []
        for x in range(1, 8):
            natija.append(x ** 2)
        print(natija == kvadratlar)
      `,
      check: ["~[x for x in range(6) if x % 3 == 0]~ natijasi?", ["~[0, 3]~", "~[3, 6]~", "~[0, 3, 6]~", "~[1, 2, 4, 5]~"], 0, "0 dan 5 gaça 3 ga qoldiqsiz bölinadiganlari: 0 va 3."]
    },
    {
      t: "Matritsa, havola va nusxa",
      s: "Içma-iç röyxatlar, yuzaki va çuqur nusxa",
      b: r`
        **Içma-iç röyxat** — elementlari ham röyxat bölgan röyxat. U jadval yoki **matritsa** sifatida işlatiladi: ~m[qator][ustun]~.

        ### Havola va nusxa
        ~b = a~ yozuvi röyxatdan nusxa olmaydi — ikkala nom **bitta** röyxatga işora qiladi. ~b~ özgarsa, ~a~ ham özgaradi.

        Nusxa oliş usullari:
        - **yuzaki nusxa:** ~a.copy()~, ~a[:]~, ~list(a)~ — taşqi röyxat yangi, lekin içidagi röyxatlar umumiy;
        - **çuqur nusxa:** ~copy.deepcopy(a)~ — barça darajalar töliq nusxalanadi.
      `,
      code: r`
        m = [[1, 2, 3],
             [4, 5, 6],
             [7, 8, 9]]
        print("Markaz:", m[1][1])
        for qator in m:
            print(*qator)
        print("Transponirlangan:", [[m[j][i] for j in range(3)] for i in range(3)])

        a = [1, 2, 3]
        b = a                 # havola, nusxa emas!
        b.append(4)
        print("a =", a)

        c = a.copy()          # nusxa
        c.append(5)
        print("a =", a, "c =", c)

        import copy
        x = [[1, 2], [3, 4]]
        yuzaki = x.copy()
        cuqur = copy.deepcopy(x)
        x[0][0] = 99
        print("yuzaki:", yuzaki, "çuqur:", cuqur)
      `,
      check: ["Kod nima çiqaradi?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)", ["~[1, 2]~", "~[1, 2, 3]~", "~[3]~", "Xatolik"], 1, "~b = a~ havola: ikkalasi bitta röyxat, şuning uçun ~a~ ham özgaradi."]
    },
    {
      t: "Stek va navbat",
      s: "Röyxatni LIFO va FIFO tuzilma sifatida işlatiş",
      b: r`
        **Stek** (stack) — «oxirgi kirgan birinçi çiqadi» (**LIFO**) tamoyili. Likopçalar taxlami kabi: oxirgi qöyilgani birinçi olinadi. Pythonda röyxatning ~append()~ va ~pop()~ metodlari bilan oson yasaladi.

        **Navbat** (queue) — «birinçi kirgan birinçi çiqadi» (**FIFO**). Kassadagi navbat kabi. Röyxatda ~pop(0)~ sekin işlaydi (barça elementlar suriladi), şuning uçun navbat uçun ~collections.deque~ işlatiladi.

        | Amal | Stek | Navbat (deque) |
        |---|---|---|
        | Qöşiş | ~append(x)~ | ~append(x)~ |
        | Oliş | ~pop()~ | ~popleft()~ |
      `,
      code: r`
        # Stek: brauzerdagi "orqaga" tugmasi
        tarix = []
        for sahifa in ["boş", "kurslar", "python", "test"]:
            tarix.append(sahifa)
        print("Hozir:", tarix[-1])
        print("Orqaga:", tarix.pop(), "->", tarix[-1])

        # Navbat: deque bilan
        from collections import deque
        navbat = deque(["Ali", "Vali", "Gani"])
        navbat.append("Sobir")
        print("Xizmat körsatildi:", navbat.popleft())
        print("Navbatda:", list(navbat))
      `,
      check: ["Stek qaysi tamoyil asosida işlaydi?", ["FIFO — birinçi kirgan birinçi çiqadi", "LIFO — oxirgi kirgan birinçi çiqadi", "Tasodifiy tartib", "Saralangan tartib"], 1, "Stekda oxirgi qöşilgan element birinçi olinadi."]
    },
    {
      t: "Kortejlar",
      s: "tuple, oçib oliş, namedtuple",
      b: r`
        **Kortej** (~tuple~) — özgarmas, tartiblangan kolleksiya. Odatda oddiy qavsda yoziladi: ~(1, 2, 3)~. Bitta elementli kortejda vergul şart: ~(5,)~ — aks holda bu oddiy son.

        Kortej qaçon kerak?
        - özgarmasligi kerak bölgan ma'lumotlar uçun (koordinata, sana, RGB rang);
        - funksiyadan bir neçta qiymat qaytariş uçun;
        - luğat kaliti sifatida (röyxat kalit böla olmaydi).

        **Oçib oliş** (unpacking): ~x, y = (3, 4)~. Yulduzça bilan qolganini yiğiş mumkin: ~birinci, *qolgan = (1, 2, 3, 4)~.

        ~collections.namedtuple~ — elementlariga nom bilan murojaat qilinadigan kortej: ~nuqta.x~.
      `,
      code: r`
        nuqta = (3, 7)
        rang = (255, 128, 0)
        bitta = (5,)
        print(type(bitta), len(rang))

        x, y = nuqta
        print("x =", x, "y =", y)

        birinci, *qolgan = (10, 20, 30, 40)
        print(birinci, qolgan)

        def statistika(sonlar):
            return min(sonlar), max(sonlar), sum(sonlar) / len(sonlar)
        kiçik, katta, ortaça = statistika([4, 8, 15, 16, 23])
        print(kiçik, katta, ortaça)

        from collections import namedtuple
        Talaba = namedtuple("Talaba", ["ism", "kurs", "ball"])
        t = Talaba("Nodira", 2, 91)
        print(t.ism, t.ball, t)

        talabalar = [("Ali", 85), ("Sevara", 97), ("Jamol", 74)]
        print(sorted(talabalar, key=lambda p: p[1], reverse=True))
      `,
      check: ["Bitta elementli kortej qanday yoziladi?", ["~(5)~", "~(5,)~", "~[5]~", "~tuple 5~"], 1, "~(5)~ — bu şunçaki son, kortej uçun vergul kerak: ~(5,)~."]
    }
  ],
  quiz: [
    ["~r = [3, 1, 2]~; ~r.sort()~; ~print(r)~ nima çiqaradi?", ["~[3, 1, 2]~", "~[1, 2, 3]~", "~None~", "~[3, 2, 1]~"], 1, "~sort()~ röyxatni joyida ösiş tartibida saralaydi."],
    ["~print(sorted([3, 1, 2], reverse=True))~ natijasi?", ["~[1, 2, 3]~", "~[3, 2, 1]~", "~[2, 1, 3]~", "~None~"], 1, "~reverse=True~ — kamayiş tartibi."],
    ["Kod nima çiqaradi?\nr = [1, 2, 3, 4, 5]\nprint(r[1:4])", ["~[1, 2, 3]~", "~[2, 3, 4]~", "~[2, 3, 4, 5]~", "~[1, 2, 3, 4]~"], 1, "1-indeksdan 4 gaça (kirmaydi): 2, 3, 4."],
    ["~[1, 2] + [3]~ ifodasining natijasi?", ["~[1, 2, 3]~", "~[4, 2]~", "~[[1, 2], 3]~", "Xatolik"], 0, "~+~ röyxatlarni birlaştiradi."],
    ["~r.pop()~ nima qiladi?", ["Birinçi elementni öçiradi", "Oxirgi elementni olib taşlaydi va qaytaradi", "Röyxatni böşatadi", "Elementni qöşadi"], 1, "Argumentsiz ~pop()~ oxirgi elementni qaytaradi va öçiradi."],
    ["~len([[1, 2], [3, 4, 5]])~ nimaga teng?", ["2", "5", "3", "4"], 0, "Taşqi röyxatda ikkita element bor (ikkita içki röyxat)."],
    ["Kod nima çiqaradi?\nt = (1, 2, 3)\nt[0] = 10", ["~(10, 2, 3)~", "~TypeError~ xatosi", "~(1, 2, 3)~", "~[10, 2, 3]~"], 1, "Kortej özgarmas — elementini almaştirib bölmaydi."],
    ["~[x * 2 for x in [1, 2, 3]]~ natijasi?", ["~[1, 2, 3, 1, 2, 3]~", "~[2, 4, 6]~", "~[1, 4, 9]~", "~12~"], 1, "Har bir element 2 ga köpaytiriladi."],
    ["Navbat (FIFO) uçun qaysi tuzilma eng mos?", ["~list~ va ~pop(0)~", "~collections.deque~", "~tuple~", "~str~"], 1, "~deque.popleft()~ boşidan tez oladi, ~list.pop(0)~ esa sekin."],
    ["~a, *b = [1, 2, 3, 4]~ dan keyin ~b~ nimaga teng?", ["~4~", "~[2, 3, 4]~", "~(2, 3, 4)~", "~[1, 2, 3]~"], 1, "Yulduzçali özgaruvçi qolgan elementlarni röyxat qilib yiğadi."]
  ]
});

;
addChapter({
  n: 4,
  title: "Töplamlar va luğatlar",
  desc: "set va dict: yaratiş, metodlar, töplam amallari, luğat böylab sikl, comprehension, Counter, defaultdict va kolleksiya tanlaş.",
  lessons: [
    {
      t: "Töplam yaratiş va metodlari",
      s: "set — takrorsiz elementlar töplami",
      b: r`
        **Töplam** (~set~) — **takrorlanmaydigan** elementlardan iborat, **tartibsiz** kolleksiya. Jingalak qavsda yoziladi: ~{1, 2, 3}~.

        - Takroriy qiymatlar avtomatik olib taşlanadi;
        - Indeks yöq: ~s[0]~ xato beradi;
        - Böş töplam faqat ~set()~ bilan yaratiladi — ~{}~ bu böş **luğat**.

        | Metod | Vazifasi |
        |---|---|
        | ~add(x)~ | element qöşiş |
        | ~remove(x)~ | öçiriş (yöq bölsa — ~KeyError~) |
        | ~discard(x)~ | öçiriş (yöq bölsa ham xato bermaydi) |
        | ~pop()~ | ixtiyoriy elementni olib taşlaş |
        | ~clear()~ | böşatiş |
      `,
      code: r`
        ranglar = {"qizil", "yaşil", "kök", "qizil"}
        print(ranglar, len(ranglar))     # takror olib taşlandi

        sonlar = [1, 2, 2, 3, 3, 3, 4]
        print("Takrorsiz:", set(sonlar))

        ranglar.add("sariq")
        ranglar.discard("binafşa")       # yöq, lekin xato yöq
        ranglar.remove("kök")
        print(ranglar)

        print("yaşil" in ranglar)
        print(type({}), type(set()))
      `,
      check: ["~len({1, 2, 2, 3, 3})~ nimaga teng?", ["5", "3", "2", "Xatolik"], 1, "Töplamda takrorlar bölmaydi: {1, 2, 3}."]
    },
    {
      t: "Töplamlar ustida amallar",
      s: "Birlaşma, kesişma, ayirma, frozenset, set comprehension",
      b: r`
        Töplamlar matematikadagi töplamlar kabi işlaydi:

        | Amal | Operator | Metod | Ma'nosi |
        |---|---|---|---|
        | Birlaşma | ~a \| b~ | ~a.union(b)~ | ikkalasidagi barça elementlar |
        | Kesişma | ~a & b~ | ~a.intersection(b)~ | umumiy elementlar |
        | Ayirma | ~a - b~ | ~a.difference(b)~ | ~a~ da bor, ~b~ da yöq |
        | Simmetrik ayirma | ~a ^ b~ | ~a.symmetric_difference(b)~ | faqat bittasida bor |

        ~in~ operatori töplamda **juda tez** işlaydi — elementlar soni millionta bölsa ham. Şuning uçun «bormi-yöqmi» tekşiruvlari uçun töplam eng yaxşi tanlov.

        ~frozenset~ — özgarmas töplam (luğat kaliti böla oladi). **Set comprehension:** ~{x % 3 for x in range(10)}~.
      `,
      code: r`
        python = {"Ali", "Vali", "Laylo", "Bek"}
        java = {"Laylo", "Bek", "Sardor"}

        print("Ikkalasi ham:", python & java)
        print("Hammasi:", python | java)
        print("Faqat Python:", python - java)
        print("Faqat bittasi:", python ^ java)

        print({"Ali", "Bek"} <= python)       # qism töplammi?

        qoldiqlar = {x % 3 for x in range(10)}
        print(qoldiqlar)

        muzlatilgan = frozenset([1, 2, 3])
        print(muzlatilgan)
      `,
      check: ["~{1, 2, 3} & {2, 3, 4}~ natijasi?", ["~{1, 2, 3, 4}~", "~{2, 3}~", "~{1, 4}~", "~{1}~"], 1, "~&~ — kesişma: ikkala töplamda ham bor elementlar."]
    },
    {
      t: "Luğat yaratiş va murojaat",
      s: "dict, kalit va qiymat, get()",
      b: r`
        **Luğat** (~dict~) — **kalit: qiymat** juftliklaridan iborat kolleksiya. Real luğat kabi: söz (kalit) böyiça ma'nosini (qiymat) topamiz.

        - Kalit takrorlanmaydi va **özgarmas** bölişi kerak (satr, son, kortej);
        - Qiymat istalgan turda böla oladi;
        - Python 3.7 dan boşlab qöşiliş tartibi saqlanadi.

        Qiymatga kalit orqali murojaat qilinadi: ~d["ism"]~. Agar bunday kalit bölmasa, ~KeyError~ xatosi çiqadi. Xavfsiz usul — ~d.get("kalit", standart)~: kalit yöq bölsa, xato örniga standart qiymat qaytadi.
      `,
      code: r`
        talaba = {
            "ism": "Madina",
            "yoş": 20,
            "kurs": 2,
            "fanlar": ["Python", "Fizika"],
        }
        print(talaba["ism"])
        print(talaba.get("guruh"))              # None
        print(talaba.get("guruh", "nomalum"))   # standart qiymat

        # Boşqa yaratiş usullari
        d1 = dict(şahar="Toşkent", aholi=3_000_000)
        d2 = dict([("a", 1), ("b", 2)])
        d3 = dict(zip(["x", "y"], [10, 20]))
        print(d1, d2, d3)

        print("yoş" in talaba)       # kalitlar içida qidiradi
      `,
      check: ["~d = {\"a\": 1}~. ~d.get(\"b\", 0)~ nima qaytaradi?", ["~KeyError~", "~None~", "~0~", "~1~"], 2, "Kalit yöq, şuning uçun standart qiymat 0 qaytadi."]
    },
    {
      t: "Luğatni özgartiriş va metodlari",
      s: "Qöşiş, yangilaş, öçiriş, keys, values, items",
      b: r`
        - ~d["kalit"] = qiymat~ — yangi juftlik qöşadi yoki mavjudini yangilaydi;
        - ~d.update(boşqa)~ — bir neçta juftlikni birdan qöşadi;
        - ~d.pop("kalit")~ — öçiradi va qiymatni qaytaradi;
        - ~del d["kalit"]~ — öçiradi;
        - ~d.setdefault(k, v)~ — kalit yöq bölsa qöşadi.

        ### Luğat böylab sikl
        | Usul | Nima beradi |
        |---|---|
        | ~for k in d:~ | kalitlar |
        | ~d.keys()~ | kalitlar |
        | ~d.values()~ | qiymatlar |
        | ~d.items()~ | ~(kalit, qiymat)~ juftliklari |

        Ikki luğatni birlaştiriş: ~{**a, **b}~ yoki Python 3.9+ da ~a | b~.
      `,
      code: r`
        narxlar = {"non": 4000, "sut": 12000}
        narxlar["tuxum"] = 18000          # qöşiş
        narxlar["non"] = 4500             # yangilaş
        narxlar.update({"çoy": 25000, "sut": 13000})
        öçirildi = narxlar.pop("tuxum")
        print(narxlar, "| öçirildi:", öçirildi)

        for mahsulot, narx in narxlar.items():
            print(f"{mahsulot:<6} {narx:>7,} söm")

        print(list(narxlar.keys()))
        print(sum(narxlar.values()))

        a = {"x": 1, "y": 2}
        b = {"y": 20, "z": 30}
        print(a | b)
      `,
      check: ["Luğatning ~(kalit, qiymat)~ juftliklarini qaysi metod beradi?", ["~keys()~", "~values()~", "~items()~", "~pairs()~"], 2, "~items()~ juftliklar ketma-ketligini qaytaradi."]
    },
    {
      t: "Dict comprehension, saralaş va içma-iç luğatlar",
      s: "Luğatni qisqa yasaş va murakkab tuzilmalar",
      b: r`
        **Dict comprehension:** ~{kalit: qiymat for ... in ...}~. Masalan, ~{x: x**2 for x in range(5)}~.

        Luğatni qiymat böyiça saralaş uçun ~sorted(d.items(), key=lambda p: p[1])~ işlatiladi. Natija — juftliklar röyxati; uni yana ~dict()~ ga aylantiriş mumkin.

        **Içma-iç luğat** — qiymati ham luğat bölgan luğat. Real ma'lumotlarda (JSON, API javoblari) juda köp uçraydi: ~guruh["Ali"]["ball"]~.

        > Kalit faqat **özgarmas** (hashable) obyekt böla oladi: ~int~, ~str~, ~tuple~. Röyxat kalit böla olmaydi.
      `,
      code: r`
        kvadrat = {x: x ** 2 for x in range(1, 6)}
        print(kvadrat)

        matn = "olma anor olma uzum anor olma"
        sanoq = {}
        for soz in matn.split():
            sanoq[soz] = sanoq.get(soz, 0) + 1
        print(sanoq)

        tartiblangan = dict(sorted(sanoq.items(), key=lambda p: p[1], reverse=True))
        print(tartiblangan)

        guruh = {
            "Ali": {"ball": 85, "fanlar": ["Python", "Fizika"]},
            "Zebo": {"ball": 94, "fanlar": ["Python"]},
        }
        print(guruh["Zebo"]["ball"])
        for ism, info in guruh.items():
            print(ism, "->", ", ".join(info["fanlar"]))
      `,
      check: ["~{x: x * 2 for x in range(3)}~ natijasi?", ["~{0: 0, 1: 2, 2: 4}~", "~[0, 2, 4]~", "~{0, 2, 4}~", "~{1: 2, 2: 4, 3: 6}~"], 0, "Har bir x kalit, x * 2 esa qiymat böladi."]
    },
    {
      t: "Counter, defaultdict va deque",
      s: "collections modulining foydali tuzilmalari",
      b: r`
        ~collections~ moduli tayyor, qulay kolleksiyalarni beradi:

        - **Counter** — elementlarni sanaydi. ~most_common(n)~ eng köp uçraganlarni qaytaradi.
        - **defaultdict** — yöq kalitga murojaat qilinganda avtomatik standart qiymat yaratadi: ~defaultdict(list)~, ~defaultdict(int)~.
        - **deque** — ikki tomonlama navbat: ikkala uçidan ham tez qöşiş va oliş.

        Bu tuzilmalar oddiy luğat va röyxat bilan yoziladigan kodni ança qisqartiradi.
      `,
      code: r`
        from collections import Counter, defaultdict, deque

        baholar = ["A", "B", "A", "C", "B", "A", "D"]
        c = Counter(baholar)
        print(c)
        print("Eng köp:", c.most_common(2))
        print(Counter("mississippi"))

        guruhlar = defaultdict(list)
        talabalar = [("Ali", "ISEE-21"), ("Vali", "ISEE-22"), ("Gul", "ISEE-21")]
        for ism, guruh in talabalar:
            guruhlar[guruh].append(ism)      # kalit yöq bölsa ham xato yöq
        print(dict(guruhlar))

        d = deque([2, 3])
        d.appendleft(1); d.append(4)
        print(d, d.popleft(), d.pop())
      `,
      check: ["~Counter(\"aab\")~ natijasi qanday?", ["~{\"a\": 1, \"b\": 1}~", "~Counter({\"a\": 2, \"b\": 1})~", "~[\"a\", \"a\", \"b\"]~", "~3~"], 1, "Counter har bir belgi neça marta uçraganini sanaydi."]
    },
    {
      t: "Qaysi kolleksiyani tanlaş kerak?",
      s: "Tezlik va qöllaniliş böyiça soliştiriş",
      b: r`
        | Vazifa | Eng mos tuzilma |
        |---|---|
        | Tartibli, özgaradigan ma'lumotlar | ~list~ |
        | Özgarmas yozuv (koordinata, sana) | ~tuple~ |
        | Takrorlarni olib taşlaş, tez «bormi?» | ~set~ |
        | Nom (kalit) böyiça qidiriş | ~dict~ |
        | Sanaş | ~Counter~ |
        | Ikki uçli navbat | ~deque~ |

        ### Amallar tezligi
        Röyxatda ~x in r~ har bir elementni birma-bir tekşiradi (**O(n)**). Töplam va luğatda esa xeş-jadval işlatiladi, qidiriş deyarli bir zumda (**O(1)**) böladi. Million elementli ma'lumotda bu farq juda sezilarli.
      `,
      code: r`
        import time

        n = 200_000
        royxat = list(range(n))
        toplam = set(royxat)

        t = time.perf_counter()
        for _ in range(200):
            (n - 1) in royxat
        print(f"list:  {time.perf_counter() - t:.4f} s")

        t = time.perf_counter()
        for _ in range(200):
            (n - 1) in toplam
        print(f"set:   {time.perf_counter() - t:.6f} s")

        # Talabalar jurnali — luğat va röyxat birga
        jurnal = {"Ali": [85, 90], "Zebo": [95, 88, 92]}
        jurnal.setdefault("Bek", []).append(78)
        for ism, ballar in jurnal.items():
            print(f"{ism}: örtaça {sum(ballar) / len(ballar):.1f}")
      `,
      check: ["Element «bor yoki yöq»ligini eng tez qaysi tuzilma tekşiradi?", ["~list~", "~tuple~", "~set~", "~str~"], 2, "Töplam xeş-jadvalga asoslangan, qidiriş O(1)."]
    }
  ],
  quiz: [
    ["~{1, 2, 3} | {3, 4}~ natijasi?", ["~{3}~", "~{1, 2, 3, 4}~", "~{1, 2, 4}~", "~{1, 2}~"], 1, "~|~ — birlaşma."],
    ["~{1, 2, 3} - {2}~ natijasi?", ["~{1, 3}~", "~{2}~", "~{1, 2, 3}~", "Xatolik"], 0, "Ayirma: birinçi töplamdan ikkinçisidagilar olib taşlanadi."],
    ["Böş töplam qanday yaratiladi?", ["~{}~", "~set()~", "~[]~", "~()~"], 1, "~{}~ böş luğat yaratadi."],
    ["Kod nima çiqaradi?\nd = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 5\nprint(d)", ["~{\"a\": 1, \"b\": 2}~", "~{\"a\": 5, \"b\": 2}~", "~{\"a\": 1, \"b\": 2, \"a\": 5}~", "Xatolik"], 1, "Mavjud kalitga yangi qiymat berilsa, u yangilanadi."],
    ["~d = {\"x\": 1}~; ~d[\"y\"]~ nima beradi?", ["~None~", "~0~", "~KeyError~", "~\"y\"~"], 2, "Yöq kalitga ~[]~ bilan murojaat ~KeyError~ beradi."],
    ["~len({\"a\": 1, \"b\": 2, \"c\": 3})~ nimaga teng?", ["3", "6", "2", "1"], 0, "Luğat uzunligi — juftliklar soni."],
    ["Quyidagilardan qaysi biri luğat kaliti **böla olmaydi**?", ["~\"ism\"~", "~42~", "~(1, 2)~", "~[1, 2]~"], 3, "Röyxat özgaruvçan, şuning uçun kalit böla olmaydi."],
    ["~Counter([\"a\", \"b\", \"a\"]).most_common(1)~ natijasi?", ["~[(\"a\", 2)]~", "~[(\"b\", 1)]~", "~\"a\"~", "~2~"], 0, "Eng köp uçragani — \"a\", 2 marta."],
    ["~defaultdict(int)~ da yöq kalitga murojaat qilinsa nima böladi?", ["~KeyError~", "Kalit 0 qiymat bilan yaratiladi", "~None~ qaytadi", "Dastur töxtaydi"], 1, "~int()~ 0 qaytaradi — bu standart qiymat böladi."],
    ["Kod nima çiqaradi?\nd = {\"a\": 1, \"b\": 2}\nfor k in d:\n    print(k, end=\"\")", ["12", "ab", "a1b2", "('a', 1)('b', 2)"], 1, "Luğat böylab sikl kalitlarni beradi."]
  ]
});

;
addChapter({
  n: 5,
  title: "OOP: sinflar va obyektlar",
  desc: "Obyektga yönaltirilgan dasturlaş asoslari: sinf, obyekt, __init__, self, atributlar, inkapsulyatsiya, property, classmethod va staticmethod.",
  lessons: [
    {
      t: "OOP nima?",
      s: "Paradigmalar, sinf va obyekt, OOP ning tört tamoyili",
      b: r`
        **Dasturlaş paradigmasi** — dastur yoziş uslubi. Hozirgaça biz **protsedurali** uslubda yozdik: ma'lumotlar alohida, ular bilan işlaydigan funksiyalar alohida. Dastur kattalaşgan sari bunday kodni boşqariş qiyinlaşadi.

        **Obyektga yönaltirilgan dasturlaş** (OOP) ma'lumotlarni va ular bilan işlaydigan funksiyalarni bitta birlikka — **obyektga** birlaştiradi.

        - **Sinf** (class) — obyekt yasaş uçun çizma, şablon. Masalan, «Talaba» tuşunçasi.
        - **Obyekt** (nusxa, instance) — sinf asosida yaratilgan aniq narsa. Masalan, «Ali, 2-kurs».
        - **Atribut** — obyektning xususiyati (ism, kurs).
        - **Metod** — obyekt bajara oladigan amal (öqiş, imtihon topşiriş).

        ### OOP ning tört tamoyili
        1. **Inkapsulyatsiya** — ma'lumotni yaşiriş va faqat metodlar orqali boşqariş.
        2. **Meros** — mavjud sinf asosida yangi sinf yaratiş.
        3. **Polimorfizm** — bir xil nomli metodning turli sinflarda turliça işlaşi.
        4. **Abstraksiya** — keraksiz tafsilotlarni yaşirib, faqat muhimini körsatiş.
      `,
      code: r`
        # Protsedurali uslub: ma'lumot va funksiya alohida
        talaba = {"ism": "Ali", "ballar": [80, 90]}
        def ortaca(t):
            return sum(t["ballar"]) / len(t["ballar"])
        print(ortaca(talaba))

        # OOP uslubi: hammasi bitta sinfda
        class Talaba:
            def __init__(self, ism, ballar):
                self.ism = ism
                self.ballar = ballar

            def ortaca(self):
                return sum(self.ballar) / len(self.ballar)

        ali = Talaba("Ali", [80, 90])
        print(ali.ism, ali.ortaca())
      `,
      check: ["Sinf va obyekt orasidagi munosabatni töğri ifodalovçi javob?", ["Obyekt — sinfning çizmasi", "Sinf — şablon, obyekt — undan yaratilgan aniq nusxa", "Ular bir xil narsa", "Sinf faqat bitta obyekt yarata oladi"], 1, "Sinf — çizma, undan istalgança obyekt yaratiş mumkin."]
    },
    {
      t: "Sinf yaratiş, __init__ va self",
      s: "Konstruktor va nusxa atributlari",
      b: r`
        Sinf ~class~ kalit sözi bilan yaratiladi. Nomi **CamelCase** uslubida yoziladi: ~class BankHisobi:~.

        ~__init__~ — **konstruktor**: obyekt yaratilganda avtomatik çaqiriladigan maxsus metod. Unda obyektning boşlanğiç atributlari belgilanadi.

        **self** — metod qaysi obyekt uçun çaqirilayotganini bildiruvçi parametr. U har doim birinçi parametr bölib yoziladi, lekin çaqirişda berilmaydi — Python uni özi uzatadi: ~ali.salom()~ aslida ~Talaba.salom(ali)~ ga teng.

        Har bir obyekt **mustaqil**: bir obyektning atributini özgartiriş boşqasiga ta'sir qilmaydi.
      `,
      code: r`
        class Maşina:
            def __init__(self, marka, rang, yil):
                self.marka = marka
                self.rang = rang
                self.yil = yil
                self.yurgan_km = 0          # boşlanğiç qiymat

        m1 = Maşina("Chevrolet", "oq", 2022)
        m2 = Maşina("BYD", "qora", 2025)

        m1.yurgan_km = 15000
        print(m1.marka, m1.rang, m1.yurgan_km)
        print(m2.marka, m2.rang, m2.yurgan_km)   # m2 ga ta'sir qilmadi

        print(type(m1))
        print(isinstance(m2, Maşina))
      `,
      check: ["~__init__~ metodi qaçon çaqiriladi?", ["Dastur boşlanganda", "Obyekt yaratilganda avtomatik", "Faqat qöl bilan çaqirilganda", "Obyekt öçirilganda"], 1, "Konstruktor har bir yangi obyekt yaratilganda işlaydi."]
    },
    {
      t: "Metodlar",
      s: "Obyekt bajaradigan amallar",
      b: r`
        **Metod** — sinf içida e'lon qilingan funksiya. U ~self~ orqali obyektning atributlarini öqiy va özgartira oladi.

        Metod boşqa metodni ham ~self.metod()~ orqali çaqira oladi. Metodlar obyekt holatini özgartirişi (masalan, hisobga pul qöşiş) yoki hisoblangan natijani qaytarişi mumkin.

        !> Metod e'lonida ~self~ ni unutsangiz, çaqirganda ~TypeError: takes 0 positional arguments but 1 was given~ xatosi çiqadi.
      `,
      code: r`
        class Doira:
            PI = 3.14159

            def __init__(self, radius):
                self.radius = radius

            def yuza(self):
                return self.PI * self.radius ** 2

            def perimetr(self):
                return 2 * self.PI * self.radius

            def kattalaştir(self, k):
                self.radius *= k

            def malumot(self):
                return f"r={self.radius}: S={self.yuza():.2f}, P={self.perimetr():.2f}"

        d = Doira(3)
        print(d.malumot())
        d.kattalaştir(2)
        print(d.malumot())
      `,
      check: ["Metod içida obyektning ~ism~ atributiga qanday murojaat qilinadi?", ["~ism~", "~this.ism~", "~self.ism~", "~obj.ism~"], 2, "Pythonda obyektga ~self~ orqali murojaat qilinadi."]
    },
    {
      t: "Sinf atributi va nusxa atributi",
      s: "Umumiy va xususiy ma'lumotlar, tuzoq",
      b: r`
        - **Nusxa atributi** — ~self.x~ orqali ~__init__~ da yaratiladi, har bir obyektda **alohida**.
        - **Sinf atributi** — sinf içida, metodlardan taşqarida yoziladi, barça obyektlar uçun **umumiy**.

        Sinf atributi köpinça konstantalar yoki barça obyektlar uçun umumiy hisoblagiç sifatida işlatiladi: ~Talaba.soni~.

        !> **Tuzoq:** sinf atributi özgaruvçan (masalan, röyxat) bölsa va obyekt orqali özgartirilsa, barça obyektlarda özgarib ketadi. Har bir obyektga alohida röyxat kerak bölsa, uni ~__init__~ da yarating.
      `,
      code: r`
        class Talaba:
            universitet = "KIUT"     # sinf atributi
            soni = 0

            def __init__(self, ism):
                self.ism = ism        # nusxa atributi
                Talaba.soni += 1

        a = Talaba("Ali")
        b = Talaba("Laylo")
        print(a.universitet, b.universitet, "| jami:", Talaba.soni)

        # Tuzoq
        class Yomon:
            fanlar = []               # barça obyektlar uçun BITTA röyxat!
        x, y = Yomon(), Yomon()
        x.fanlar.append("Python")
        print("y.fanlar:", y.fanlar)

        # Töğri usul
        class Yaxşi:
            def __init__(self):
                self.fanlar = []      # har biriga alohida
        p, q = Yaxşi(), Yaxşi()
        p.fanlar.append("Python")
        print("q.fanlar:", q.fanlar)
      `,
      check: ["Barça obyektlar uçun umumiy bölgan atribut qayerda e'lon qilinadi?", ["~__init__~ içida ~self.x~ bilan", "Sinf içida, metodlardan taşqarida", "Global özgaruvçi sifatida", "Faqat ~@property~ bilan"], 1, "Sinf darajasida yozilgan atribut — sinf atributi, u umumiy."]
    },
    {
      t: "__str__ va __repr__",
      s: "Obyektni çiroyli körsatiş",
      b: r`
        Obyektni ~print()~ qilsak, standart holatda ~<__main__.Talaba object at 0x...>~ kabi tuşunarsiz yozuv çiqadi. Buni maxsus metodlar bilan özgartiramiz:

        - ~__str__~ — foydalanuvçi uçun «çiroyli» köriniş; ~print()~ va ~str()~ uni işlatadi.
        - ~__repr__~ — dasturçi uçun aniq köriniş; interaktiv rejim va röyxat içidagi obyektlar uni körsatadi. Odatda obyektni qayta yaratiş mumkin bölgan şaklda yoziladi.

        Agar faqat ~__repr__~ yozilsa, ~print()~ ham undan foydalanadi.

        Atributlar bilan dinamik işlaş uçun ~hasattr(obj, "x")~, ~getattr(obj, "x", standart)~ va ~setattr(obj, "x", qiymat)~ funksiyalari bor.
      `,
      code: r`
        class Kitob:
            def __init__(self, nomi, muallif, yil):
                self.nomi = nomi
                self.muallif = muallif
                self.yil = yil

            def __str__(self):
                return f"«{self.nomi}» — {self.muallif} ({self.yil})"

            def __repr__(self):
                return f"Kitob({self.nomi!r}, {self.muallif!r}, {self.yil})"

        k = Kitob("Ötkan kunlar", "Abdulla Qodiriy", 1926)
        print(k)                 # __str__
        print(repr(k))           # __repr__
        print([k])               # röyxat içida __repr__

        print(hasattr(k, "yil"), getattr(k, "narx", "nomalum"))
      `,
      check: ["~print(obj)~ qaysi maxsus metodni birinçi bölib işlatadi?", ["~__init__~", "~__str__~", "~__print__~", "~__show__~"], 1, "~print()~ ~__str__~ ni çaqiradi, u bölmasa ~__repr__~ ni."]
    },
    {
      t: "Inkapsulyatsiya",
      s: "Yopiq atributlar, getter va setter",
      b: r`
        **Inkapsulyatsiya** — obyektning içki ma'lumotlarini taşqi aralaşuvdan himoya qiliş. Masalan, bank hisobi balansini töğridan-töğri ~-1000~ qilib qöyiş mumkin bölmasligi kerak.

        Pythonda kiriş darajalari kelişuv asosida belgilanadi:
        | Yozuv | Ma'nosi |
        |---|---|
        | ~self.nom~ | ommaviy (public) |
        | ~self._nom~ | himoyalangan — «içki, tegmang» degan kelişuv |
        | ~self.__nom~ | yopiq (private) — nomi özgartiriladi (~_Sinf__nom~) |

        Yopiq atributni öqiş va özgartiriş uçun **getter** va **setter** metodlari yoziladi: setter qiymatni tekşirib, faqat töğri bölsa qabul qiladi.
      `,
      code: r`
        class Hisob:
            def __init__(self, egasi, balans=0):
                self.egasi = egasi
                self.__balans = balans        # yopiq atribut

            def get_balans(self):             # getter
                return self.__balans

            def set_balans(self, qiymat):     # setter
                if qiymat < 0:
                    print("Xato: balans manfiy böla olmaydi")
                    return
                self.__balans = qiymat

        h = Hisob("Aziz", 500_000)
        print(h.get_balans())
        h.set_balans(-100)
        h.set_balans(750_000)
        print(h.get_balans())

        try:
            print(h.__balans)
        except AttributeError as e:
            print("Taşqaridan kirib bölmaydi:", e)
      `,
      check: ["Pythonda yopiq (private) atribut qanday yoziladi?", ["~self.private_x~", "~self._x~", "~self.__x~", "~private self.x~"], 2, "Ikki pastki çiziq bilan boşlangan atribut yopiq hisoblanadi."]
    },
    {
      t: "@property",
      s: "Atribut kabi işlaydigan metodlar",
      b: r`
        Getter va setter metodlarini ~h.get_balans()~ deb çaqiriş noqulay. **@property** dekoratori metodni oddiy atribut kabi işlatiş imkonini beradi: ~h.balans~.

        - ~@property~ — öqiş (getter);
        - ~@nom.setter~ — yoziş (setter), tekşiruv bilan;
        - setter yozilmasa, xossa **faqat öqiladigan** böladi.

        Property **hisoblanadigan xossalar** uçun ham juda qulay: masalan, törtburçakning yuzi saqlanmaydi, har safar eni va böyidan hisoblanadi.
      `,
      code: r`
        class Harorat:
            def __init__(self, selsiy):
                self.selsiy = selsiy          # setter orqali tekşiriladi

            @property
            def selsiy(self):
                return self._selsiy

            @selsiy.setter
            def selsiy(self, qiymat):
                if qiymat < -273.15:
                    raise ValueError("Absolyut noldan past harorat yöq")
                self._selsiy = qiymat

            @property
            def farengeyt(self):              # hisoblanadigan, faqat öqiladi
                return self._selsiy * 9 / 5 + 32

        t = Harorat(25)
        print(t.selsiy, "°C =", t.farengeyt, "°F")
        t.selsiy = 100
        print(t.farengeyt)

        try:
            t.selsiy = -300
        except ValueError as e:
            print("Xato:", e)
      `,
      check: ["Setteri bölmagan ~@property~ xossasiga qiymat berilsa nima böladi?", ["Qiymat saqlanadi", "~AttributeError~ xatosi", "Qiymat e'tiborsiz qoldiriladi", "Yangi atribut yaratiladi"], 1, "Setter bölmasa xossa faqat öqiladigan, yozişga uriniş ~AttributeError~ beradi."]
    },
    {
      t: "@classmethod va @staticmethod",
      s: "Uç xil metod turi",
      b: r`
        | Metod turi | Birinçi parametr | Nimaga kiriş bor |
        |---|---|---|
        | oddiy metod | ~self~ | obyekt va sinf |
        | ~@classmethod~ | ~cls~ | faqat sinf |
        | ~@staticmethod~ | yöq | heç biri (oddiy funksiya) |

        **classmethod** köpinça **muqobil konstruktor** sifatida işlatiladi: masalan, ~Talaba.satrdan("Ali,2")~ — satrdan obyekt yasaydi.

        **staticmethod** sinf bilan mantiqan boğliq, lekin obyekt ma'lumotlariga muhtoj bölmagan yordamçi funksiya: masalan, ~Sana.kabisa_yilmi(2028)~.
      `,
      code: r`
        class Talaba:
            def __init__(self, ism, kurs):
                self.ism = ism
                self.kurs = kurs

            def __repr__(self):
                return f"Talaba({self.ism}, {self.kurs}-kurs)"

            @classmethod
            def satrdan(cls, matn):           # muqobil konstruktor
                ism, kurs = matn.split(",")
                return cls(ism.strip(), int(kurs))

            @staticmethod
            def kurs_togrimi(kurs):           # yordamçi funksiya
                return 1 <= kurs <= 4

        t = Talaba.satrdan("Şahzoda, 3")
        print(t)
        print(Talaba.kurs_togrimi(5), Talaba.kurs_togrimi(2))
      `,
      check: ["~@classmethod~ ning birinçi parametri odatda qanday nomlanadi?", ["~self~", "~cls~", "~class~", "Parametr bölmaydi"], 1, "classmethod sinfning özini ~cls~ parametri orqali oladi."]
    },
    {
      t: "Obyektlarning özaro işlaşi",
      s: "Obyektlar röyxati va bank hisobi misoli",
      b: r`
        Real dasturlarda obyektlar bir-biri bilan ma'lumot almaşadi: bir obyekt boşqa obyektning metodini çaqiradi yoki uni atribut sifatida saqlaydi.

        Quyidagi misolda ~Bank~ obyekti bir neçta ~Hisob~ obyektini röyxatda saqlaydi va ular orasida pul ötkazadi. Bu — OOP ning kuçi: har bir sinf öz vazifasiga javob beradi.

        > Sinflar orasidagi boğlanişlarni **UML sinf diagrammasi** bilan çizib oliş loyihalaşni osonlaştiradi.
      `,
      code: r`
        class Hisob:
            def __init__(self, egasi, balans=0):
                self.egasi = egasi
                self.balans = balans

            def kiritiş(self, summa):
                self.balans += summa

            def yeçiş(self, summa):
                if summa > self.balans:
                    return False
                self.balans -= summa
                return True

            def __str__(self):
                return f"{self.egasi}: {self.balans:,} söm"

        class Bank:
            def __init__(self, nomi):
                self.nomi = nomi
                self.hisoblar = []

            def oçiş(self, egasi, balans=0):
                h = Hisob(egasi, balans)
                self.hisoblar.append(h)
                return h

            def ötkaziş(self, kimdan, kimga, summa):
                if kimdan.yeçiş(summa):
                    kimga.kiritiş(summa)
                    print(f"✓ {summa:,} söm ötkazildi")
                else:
                    print("✗ Mablağ yetarli emas")

        bank = Bank("KIUT Bank")
        a = bank.oçiş("Ali", 1_000_000)
        b = bank.oçiş("Zebo", 200_000)
        bank.ötkaziş(a, b, 300_000)
        bank.ötkaziş(b, a, 900_000)
        for h in bank.hisoblar:
            print(h)
      `,
      check: ["Yuqoridagi misolda ~Bank~ va ~Hisob~ sinflari qanday boğlangan?", ["~Bank~ ~Hisob~ dan meros oladi", "~Bank~ obyekti ~Hisob~ obyektlarini röyxatda saqlaydi", "Ular boğlanmagan", "~Hisob~ ~Bank~ ning metodi"], 1, "Bank hisoblar röyxatini saqlaydi va ularning metodlarini çaqiradi."]
    }
  ],
  quiz: [
    ["Pythonda sinf qaysi kalit söz bilan yaratiladi?", ["~def~", "~class~", "~object~", "~new~"], 1, "Sinf ~class~ kalit sözi bilan e'lon qilinadi."],
    ["Metodning birinçi parametri ~self~ nimani bildiradi?", ["Sinfning özini", "Metod çaqirilayotgan obyektni", "Global özgaruvçini", "Ota sinfni"], 1, "~self~ — joriy obyekt."],
    ["Kod nima çiqaradi?\nclass A:\n    x = 5\na = A()\nb = A()\nA.x = 10\nprint(b.x)", ["5", "10", "~None~", "Xatolik"], 1, "Sinf atributi umumiy: uni özgartirsak, barça obyektlarda yangi qiymat körinadi."],
    ["Obyekt yaratiş töğri yozilgan qator?", ["~t = new Talaba(\"Ali\")~", "~t = Talaba(\"Ali\")~", "~t = Talaba.create(\"Ali\")~", "~Talaba t = \"Ali\"~"], 1, "Pythonda obyekt sinf nomini funksiya kabi çaqirib yaratiladi."],
    ["~__repr__~ va ~__str__~ dan qaysi biri ~print()~ uçun birinçi işlatiladi?", ["~__repr__~", "~__str__~", "Ikkalasi ham bir vaqtda", "Heç qaysi"], 1, "~print()~ avval ~__str__~ ni qidiradi."],
    ["~self.__balans~ atributiga sinf taşqarisidan ~obj.__balans~ bilan murojaat qilinsa?", ["Qiymat qaytadi", "~AttributeError~", "~None~", "~0~"], 1, "Ikki pastki çiziqli nom özgartiriladi (name mangling), şuning uçun topilmaydi."],
    ["~@staticmethod~ haqida qaysi fikr töğri?", ["U ~self~ ni oladi", "U ~cls~ ni oladi", "U na ~self~, na ~cls~ ni oladi", "U faqat ~__init__~ da işlatiladi"], 2, "Statik metod oddiy funksiya kabi, sinf içida joylaşgan."],
    ["Muqobil konstruktor yaratiş uçun eng mos vosita?", ["~@property~", "~@classmethod~", "~@staticmethod~", "~__str__~"], 1, "classmethod ~cls(...)~ orqali yangi obyekt qaytara oladi."],
    ["Kod nima çiqaradi?\nclass K:\n    def __init__(self):\n        self.n = 0\n    def oş(self):\n        self.n += 1\n        return self\nk = K()\nk.oş().oş().oş()\nprint(k.n)", ["0", "1", "3", "Xatolik"], 2, "Har bir ~oş()~ ~self~ ni qaytaradi, şuning uçun zanjir 3 marta işlaydi."],
    ["OOP tamoyillaridan qaysi biri «ma'lumotni yaşiriş»ni anglatadi?", ["Meros", "Polimorfizm", "Inkapsulyatsiya", "Rekursiya"], 2, "Inkapsulyatsiya — içki holatni yaşirib, metodlar orqali boşqariş."]
  ]
});

;
addChapter({
  n: 6,
  title: "OOP: meros va polimorfizm",
  desc: "Meros, super(), metodni qayta yoziş, köplik meros va MRO, mixin, polimorfizm, abstrakt sinflar, maxsus metodlar, kompozitsiya va dataclass.",
  lessons: [
    {
      t: "Meros asoslari",
      s: "Takrorlanuvçi koddan qutuliş",
      b: r`
        Tasavvur qiling: ~Talaba~ va ~Öqituvçi~ sinflarida ~ism~, ~yoş~ atributlari va ~taniştir()~ metodi bir xil. Bir xil kodni ikki marta yoziş — xato manbai.

        **Meros** (inheritance) — yangi sinf mavjud sinfning barça atribut va metodlarini «meros» qilib olişi. Mavjud sinf **ota sinf** (base, parent), yangisi **voris sinf** (child, subclass) deyiladi.

        Sintaksis: ~class Voris(Ota):~. Voris sinf ota sinfning hamma narsasini oladi va unga öz atribut-metodlarini qöşadi.

        ~isinstance(obj, Ota)~ voris obyekti uçun ham ~True~ qaytaradi, ~issubclass(Voris, Ota)~ esa sinflar orasidagi munosabatni tekşiradi.
      `,
      code: r`
        class Odam:
            def __init__(self, ism, yoş):
                self.ism = ism
                self.yoş = yoş

            def taniştir(self):
                return f"Men {self.ism}, {self.yoş} yoşdaman"

        class Talaba(Odam):          # Odam dan meros
            pass

        class Öqituvçi(Odam):
            def dars_ber(self, fan):
                return f"{self.ism} {fan} fanidan dars bermoqda"

        t = Talaba("Ali", 19)
        o = Öqituvçi("Karimov", 45)
        print(t.taniştir())
        print(o.taniştir())
        print(o.dars_ber("Python"))
        print(isinstance(t, Odam), issubclass(Öqituvçi, Odam))
      `,
      check: ["~class B(A):~ yozuvi nimani bildiradi?", ["A sinfi B dan meros oladi", "B sinfi A dan meros oladi", "A va B bir xil sinf", "B — A ning obyekti"], 1, "Qavs içidagi sinf — ota sinf, B esa voris."]
    },
    {
      t: "super() va metodni qayta yoziş",
      s: "Ota sinfga murojaat va overriding",
      b: r`
        Voris sinf ota sinf metodini **qayta yozişi** (override) mumkin — bir xil nomli metod e'lon qilinsa, voris versiyasi işlaydi.

        ~super()~ — ota sinfga murojaat. U eng köp ~__init__~ da işlatiladi: ota sinf atributlarini yaratib, keyin voris özining yangi atributlarini qöşadi.

        !> Voris sinf ~__init__~ yozib, ~super().__init__(...)~ ni çaqirmasa, ota sinf atributlari yaratilmaydi va keyin ~AttributeError~ çiqadi.

        Qayta yozilgan metod içida ham ~super().metod()~ bilan ota versiyasini çaqirib, natijani **kengaytiriş** mumkin.
      `,
      code: r`
        class Odam:
            def __init__(self, ism):
                self.ism = ism

            def taniştir(self):
                return f"Men {self.ism}"

        class Talaba(Odam):
            def __init__(self, ism, kurs):
                super().__init__(ism)        # ota konstruktori
                self.kurs = kurs              # yangi atribut

            def taniştir(self):              # qayta yozildi va kengaytirildi
                asos = super().taniştir()
                return f"{asos}, {self.kurs}-kurs talabasiman"

        t = Talaba("Madina", 2)
        print(t.taniştir())
        print(t.ism, t.kurs)
      `,
      check: ["Voris sinfning ~__init__~ içida ota konstruktorini çaqiriş usuli?", ["~parent.__init__()~", "~super().__init__(...)~", "~self.__init__()~", "~base()~"], 1, "~super()~ ota sinfga murojaat qiladi."]
    },
    {
      t: "Köp bosqiçli va köplik meros, MRO",
      s: "Meros zanjiri va bir neçta ota sinf",
      b: r`
        - **Köp bosqiçli meros:** ~A → B → C~ — C sinfi B dan, B esa A dan meros oladi. C ikkalasining imkoniyatlariga ega.
        - **Köplik meros:** ~class C(A, B):~ — bir sinf bir vaqtda bir neçta ota sinfdan meros oladi.

        Pythonda barça sinflar oxir-oqibat **object** sinfidan meros oladi — ~__str__~, ~__init__~ kabi standart metodlar şundan keladi.

        ### MRO — metodlarni qidiriş tartibi
        Köplik merosda bir xil nomli metod bir neçta ota sinfda bölsa, Python **MRO** (Method Resolution Order) böyiça qidiradi: avval sinfning özi, keyin ota sinflar çapdan öngga. Tartibni ~Sinf.__mro__~ yoki ~Sinf.mro()~ körsatadi.
      `,
      code: r`
        class Jonzot:
            def nafas(self):
                return "nafas oladi"

        class Hayvon(Jonzot):
            def harakat(self):
                return "yuradi"

        class It(Hayvon):              # köp bosqiçli: Jonzot -> Hayvon -> It
            def ovoz(self):
                return "Vov!"

        it = It()
        print(it.nafas(), "|", it.harakat(), "|", it.ovoz())

        class Uçuvçi:
            def harakat(self):
                return "uçadi"

        class Suzuvçi:
            def harakat(self):
                return "suzadi"

        class Ördak(Uçuvçi, Suzuvçi):   # köplik meros
            pass

        print(Ördak().harakat())           # MRO: birinçi Uçuvçi
        print([k.__name__ for k in Ördak.__mro__])
      `,
      check: ["~class C(A, B)~ da A va B ning ikkalasida ~f()~ bor. ~C().f()~ qaysi birini çaqiradi?", ["B ning ~f()~", "A ning ~f()~", "Xatolik beradi", "Ikkalasini ham"], 1, "MRO böyiça çapdagi ota sinf (A) birinçi tekşiriladi."]
    },
    {
      t: "Mixin sinflar",
      s: "Kiçik, qayta işlatiladigan imkoniyatlar",
      b: r`
        **Mixin** — mustaqil işlatilmaydigan, boşqa sinflarga bitta aniq imkoniyat qöşiş uçun yozilgan kiçik sinf. Masalan, ~JsonMixin~ istalgan sinfga «JSON ga aylantiriş» metodini qöşadi.

        Mixinlar köplik meros orqali qöşiladi va odatda asosiy ota sinfdan **oldin** yoziladi: ~class Talaba(JsonMixin, LogMixin, Odam):~.

        +> Mixin nomi odatda ~...Mixin~ bilan tugaydi va unda ~__init__~ bölmaydi — u faqat metodlar beradi.
      `,
      code: r`
        import json

        class JsonMixin:
            def to_json(self):
                return json.dumps(self.__dict__, ensure_ascii=False)

        class TaqqoslaşMixin:
            def tengmi(self, boşqa):
                return self.__dict__ == boşqa.__dict__

        class Mahsulot(JsonMixin, TaqqoslaşMixin):
            def __init__(self, nomi, narx):
                self.nomi = nomi
                self.narx = narx

        a = Mahsulot("Daftar", 8000)
        b = Mahsulot("Daftar", 8000)
        print(a.to_json())
        print(a.tengmi(b))
      `,
      check: ["Mixin sinfning asosiy vazifasi nima?", ["Obyektlarni öçiriş", "Boşqa sinflarga bitta aniq imkoniyat qöşiş", "Dasturni tezlaştiriş", "Ota sinf örnini egallaş"], 1, "Mixin — qayta işlatiladigan kiçik imkoniyatlar töplami."]
    },
    {
      t: "Polimorfizm va duck typing",
      s: "Bir xil interfeys — turliça xatti-harakat",
      b: r`
        **Polimorfizm** («köp şakllilik») — turli sinflardagi bir xil nomli metodlar öz sinfiga mos ravişda işlaşi. Bu bizga turli obyektlarni bir xil usulda boşqariş imkonini beradi.

        Pythonda polimorfizm hamma joyda: ~len()~ satr, röyxat va luğat uçun işlaydi; ~+~ sonlarni qöşadi, satrlarni esa birlaştiradi.

        ### Duck typing
        «Agar u ördakdek yursa va ördakdek ğaqillasa — demak, u ördak». Python obyektning **turini emas**, kerakli **metodi borligini** tekşiradi. Funksiya ~.ovoz()~ metodi bor istalgan obyekt bilan işlay oladi — umumiy ota sinf şart emas.
      `,
      code: r`
        class It:
            def ovoz(self): return "Vov-vov"

        class Muşuk:
            def ovoz(self): return "Miyov"

        class Robot:                       # hayvon emas, lekin ovoz() bor
            def ovoz(self): return "Bip-bip"

        def gapir(obyekt):                 # duck typing
            print(type(obyekt).__name__, "->", obyekt.ovoz())

        for x in [It(), Muşuk(), Robot()]:
            gapir(x)

        # Pythondagi içki polimorfizm
        print(len("salom"), len([1, 2, 3]), len({"a": 1}))
        print(2 + 3, "2" + "3", [2] + [3])
      `,
      check: ["«Duck typing» ning ma'nosi qaysi?", ["Obyekt turi qat'iy tekşiriladi", "Obyektda kerakli metod bölsa, turi muhim emas", "Faqat ördak sinflari uçun", "Meros majburiy"], 1, "Python obyekt nima qila olişiga qaraydi, kimligiga emas."]
    },
    {
      t: "Abstrakt sinflar",
      s: "abc moduli va @abstractmethod",
      b: r`
        **Abstrakt sinf** — obyekti yaratilmaydigan, faqat boşqa sinflar uçun **majburiy qoida** belgilaydigan sinf. Masalan, ~Shakl~ ning yuzini hisoblab bölmaydi, lekin har bir aniq şakl (~Doira~, ~Kvadrat~) ~yuza()~ metodiga ega bölişi şart.

        Pythonda ~abc~ moduli işlatiladi:
        - sinf ~ABC~ dan meros oladi;
        - majburiy metodlar ~@abstractmethod~ bilan belgilanadi.

        Qoidalar:
        - abstrakt sinfdan obyekt yaratib bölmaydi (~TypeError~);
        - voris sinf **barça** abstrakt metodlarni yozmagunça, undan ham obyekt yaratilmaydi.
      `,
      code: r`
        from abc import ABC, abstractmethod
        import math

        class Shakl(ABC):
            @abstractmethod
            def yuza(self):
                pass

            def tavsif(self):                 # oddiy metod ham bölişi mumkin
                return f"{type(self).__name__}: yuzasi {self.yuza():.2f}"

        class Doira(Shakl):
            def __init__(self, r): self.r = r
            def yuza(self): return math.pi * self.r ** 2

        class Törtburçak(Shakl):
            def __init__(self, a, b): self.a, self.b = a, b
            def yuza(self): return self.a * self.b

        for s in [Doira(2), Törtburçak(3, 4)]:
            print(s.tavsif())

        try:
            Shakl()
        except TypeError as e:
            print("Xato:", e)
      `,
      check: ["Abstrakt sinfdan obyekt yaratilsa nima böladi?", ["Obyekt yaratiladi", "~TypeError~", "~None~ qaytadi", "Ogohlantiriş çiqadi, lekin işlaydi"], 1, "Abstrakt metodlari bor sinfdan obyekt yaratib bölmaydi."]
    },
    {
      t: "Maxsus metodlar",
      s: "Operatorlarni qayta yuklaş (__add__, __eq__, __len__ ...)",
      b: r`
        **Maxsus metodlar** (dunder — ikki pastki çiziqli) sinflarga Pythonning içki imkoniyatlarini beradi: operatorlar, taqqoslaş, ~len()~, indekslaş va h.k.

        | Metod | Qaçon işlaydi |
        |---|---|
        | ~__add__~, ~__sub__~, ~__mul__~ | ~a + b~, ~a - b~, ~a * b~ |
        | ~__eq__~, ~__lt__~, ~__le__~ | ~a == b~, ~a < b~, ~a <= b~ |
        | ~__len__~ | ~len(a)~ |
        | ~__getitem__~ | ~a[i]~ |
        | ~__contains__~ | ~x in a~ |
        | ~__iter__~ | ~for x in a~ |

        ~__lt__~ yozilgan sinf obyektlarini ~sorted()~ bilan saralaş mumkin böladi.
      `,
      code: r`
        class Vektor:
            def __init__(self, x, y):
                self.x, self.y = x, y
            def __add__(self, b):
                return Vektor(self.x + b.x, self.y + b.y)
            def __mul__(self, k):
                return Vektor(self.x * k, self.y * k)
            def __eq__(self, b):
                return (self.x, self.y) == (b.x, b.y)
            def __repr__(self):
                return f"Vektor({self.x}, {self.y})"

        a, b = Vektor(1, 2), Vektor(3, 4)
        print(a + b, a * 3, a == Vektor(1, 2))

        class Guruh:
            def __init__(self, nomi, talabalar):
                self.nomi = nomi
                self.talabalar = talabalar
            def __len__(self): return len(self.talabalar)
            def __getitem__(self, i): return self.talabalar[i]
            def __contains__(self, ism): return ism in self.talabalar

        g = Guruh("ISEE-21", ["Ali", "Zebo", "Bek"])
        print(len(g), g[0], "Zebo" in g)
        for t in g:
            print("-", t)
      `,
      check: ["~a + b~ ifodasi işlaşi uçun sinfda qaysi metod bölişi kerak?", ["~__plus__~", "~__add__~", "~__sum__~", "~add()~"], 1, "~+~ operatori ~__add__~ metodini çaqiradi."]
    },
    {
      t: "Kompozitsiya va @dataclass",
      s: "«bor» munosabati va qisqa sinflar",
      b: r`
        Meros **«…dir»** munosabatini bildiradi: «Talaba — odam*dir*». **Kompozitsiya** esa **«…ga ega»** munosabati: «Maşina dvigatel*ga ega*». Kompozitsiyada bir obyekt boşqa obyektni atribut sifatida saqlaydi.

        +> Umumiy qoida: «kompozitsiyani merosdan afzal köring». Meros qattiq boğlaydi, kompozitsiya esa qismlarni oson almaştiriş imkonini beradi.

        ### @dataclass
        Ma'lumot saqlaydigan sinflar uçun ~dataclasses~ moduli ~__init__~, ~__repr__~ va ~__eq__~ ni **avtomatik** yaratadi. ~@dataclass(order=True)~ saralaşni, ~frozen=True~ esa özgarmaslikni qöşadi.
      `,
      code: r`
        from dataclasses import dataclass, field

        class Dvigatel:
            def __init__(self, quvvat):
                self.quvvat = quvvat
            def işga_tuşir(self):
                return f"{self.quvvat} ot kuçli dvigatel işladi"

        class Maşina:                          # kompozitsiya: dvigatelga EGA
            def __init__(self, marka, quvvat):
                self.marka = marka
                self.dvigatel = Dvigatel(quvvat)
            def yur(self):
                return f"{self.marka}: {self.dvigatel.işga_tuşir()}"

        print(Maşina("Malibu", 250).yur())

        @dataclass(order=True)
        class Xodim:
            maoş: int
            ism: str
            lavozim: str = "muhandis"
            konikmalar: list = field(default_factory=list)

        x1 = Xodim(9_000_000, "Ali")
        x2 = Xodim(12_000_000, "Laylo", "boşliq")
        print(x1)
        print(x1 == Xodim(9_000_000, "Ali"))
        print([x.ism for x in sorted([x2, x1])])
      `,
      check: ["«Kompyuter protsessorga ega» munosabati uçun qaysi usul mos?", ["Meros", "Kompozitsiya", "Polimorfizm", "Abstrakt sinf"], 1, "«…ga ega» — kompozitsiya: kompyuter protsessor obyektini atribut sifatida saqlaydi."]
    }
  ],
  quiz: [
    ["Pythonda barça sinflar oxir-oqibat qaysi sinfdan meros oladi?", ["~type~", "~object~", "~base~", "~class~"], 1, "Har bir sinfning eng yuqori ota sinfi — ~object~."],
    ["Kod nima çiqaradi?\nclass A:\n    def f(self): return \"A\"\nclass B(A):\n    def f(self): return \"B\"\nprint(B().f())", ["A", "B", "AB", "Xatolik"], 1, "B sinfi ~f~ ni qayta yozgan, şuning uçun \"B\"."],
    ["Kod nima çiqaradi?\nclass A:\n    def f(self): return \"A\"\nclass B(A):\n    def f(self): return super().f() + \"B\"\nprint(B().f())", ["A", "B", "AB", "BA"], 2, "~super().f()~ \"A\" ni qaytaradi va unga \"B\" qöşiladi."],
    ["MRO nimani belgilaydi?", ["Obyektlar yaratiliş tartibini", "Metodlarni qidiriş tartibini", "Xotirani tozalaşni", "Modullarni yuklaşni"], 1, "Method Resolution Order — metodlarni qaysi sinflarda qanday tartibda qidiriş."],
    ["Abstrakt metodni belgilaş uçun qaysi dekorator işlatiladi?", ["~@abstract~", "~@abstractmethod~", "~@virtual~", "~@interface~"], 1, "~abc~ modulidagi ~@abstractmethod~."],
    ["~len(obj)~ işlaşi uçun sinfda qaysi metod kerak?", ["~__size__~", "~__len__~", "~__count__~", "~length()~"], 1, "~len()~ ~__len__~ ni çaqiradi."],
    ["~a < b~ taqqoslaşi qaysi metodni çaqiradi?", ["~__lt__~", "~__less__~", "~__cmp__~", "~__gt__~"], 0, "lt — less than (kiçik)."],
    ["~@dataclass~ avtomatik yaratmaydigan metod qaysi?", ["~__init__~", "~__repr__~", "~__eq__~", "~yuza()~ kabi öz metodlaringiz"], 3, "dataclass standart maxsus metodlarni yaratadi, lekin sizning mantiqiy metodlaringizni emas."],
    ["Polimorfizmga eng yaxşi misol?", ["Bitta sinfdan bitta obyekt yaratiş", "Turli sinflardagi ~ovoz()~ metodining turliça işlaşi", "Özgaruvçini global qiliş", "Röyxatni saralaş"], 1, "Bir xil nomli metod har sinfda öziça işlaydi."],
    ["«Talaba — odamdir» munosabati qaysi usul bilan ifodalanadi?", ["Kompozitsiya", "Meros", "Mixin", "Dekorator"], 1, "«…dir» munosabati — meros."]
  ]
});

;
addChapter({
  n: 7,
  title: "Modullar va paketlar",
  desc: "Modul yaratiş va import, standart kutubxona (math, random, datetime, os, json), paketlar, pip va virtual muhit, Django va Pygame bilan tanişuv.",
  lessons: [
    {
      t: "Modul nima va import qiliş",
      s: "import, from ... import, as, __name__",
      b: r`
        **Modul** — Python kodi yozilgan oddiy ~.py~ fayl. Katta dasturni modullarga bölib, har birida tegişli funksiya va sinflarni saqlaymiz. Boşqa fayldagi kodni işlatiş uçun uni **import** qilamiz.

        | Yozuv | Ma'nosi |
        |---|---|
        | ~import math~ | butun modul: ~math.sqrt(16)~ |
        | ~from math import sqrt, pi~ | faqat kerakli nomlar: ~sqrt(16)~ |
        | ~import numpy as np~ | taxallus (qisqa nom) |
        | ~from math import *~ | hamma nomlar — **tavsiya etilmaydi** |

        !> ~from modul import *~ nomlarni aralaştirib yuboradi: sizning özgaruvçingiz modul içidagi nom bilan ustma-ust tuşişi mumkin.

        ### __name__ == "__main__"
        Har bir modulda ~__name__~ özgaruvçisi bor. Fayl **töğridan-töğri** işga tuşirilsa, uning qiymati ~"__main__"~, import qilinsa — modul nomi böladi. Şuning uçun sinov kodi ~if __name__ == "__main__":~ bloki içiga yoziladi.

        Modul faqat **bir marta** yuklanadi: ikkinçi ~import~ uni qayta bajarmaydi.
      `,
      code: r`
        import math
        from random import randint, choice
        import datetime as dt

        print(math.sqrt(144), math.pi)
        print(randint(1, 6), choice(["toş", "qaçi", "qoğoz"]))
        print(dt.date.today())

        print("Bu faylning nomi:", __name__)

        # Öz modulimizni yaratib, import qilamiz
        with open("hisob.py", "w", encoding="utf-8") as f:
            f.write("def kvadrat(x):\n    return x * x\n\nPI = 3.14\n")

        import hisob
        print(hisob.kvadrat(9), hisob.PI)
        print(dir(hisob)[-2:])
      `,
      check: ["Fayl töğridan-töğri işga tuşirilganda ~__name__~ qiymati qanday böladi?", ["Fayl nomi", "~\"__main__\"~", "~None~", "~\"module\"~"], 1, "Töğridan-töğri işga tuşirilgan faylda ~__name__ == \"__main__\"~."]
    },
    {
      t: "math, random va datetime",
      s: "Standart kutubxonaning eng köp işlatiladigan modullari",
      b: r`
        Python **standart kutubxonasi** — örnatiş talab qilmaydigan yuzlab tayyor modullar.

        **math** — matematik funksiyalar: ~sqrt~, ~pow~, ~floor~, ~ceil~, ~factorial~, ~gcd~, ~sin~, ~log~, konstantalar ~pi~ va ~e~.

        **random** — tasodifiy qiymatlar: ~random()~ (0–1 oraliğida), ~randint(a, b)~, ~choice(royxat)~, ~shuffle(royxat)~, ~sample(royxat, k)~. Bir xil natija uçun ~random.seed(42)~.

        **datetime** — sana va vaqt: ~date.today()~, ~datetime.now()~, ~timedelta(days=7)~ bilan sana qöşiş/ayiriş, ~strftime("%d.%m.%Y")~ bilan formatlaş.
      `,
      code: r`
        import math, random
        from datetime import date, datetime, timedelta

        print(math.floor(4.7), math.ceil(4.2), math.factorial(6), math.gcd(36, 48))
        print(round(math.log(100, 10)), round(math.sin(math.pi / 2)))

        random.seed(7)
        sonlar = list(range(1, 11))
        random.shuffle(sonlar)
        print(sonlar, random.sample(sonlar, 3))

        bugun = date.today()
        imtihon = bugun + timedelta(days=14)
        print("Bugun:", bugun.strftime("%d.%m.%Y"))
        print("Imtihon:", imtihon.strftime("%d.%m.%Y"))
        tugilgan = date(2006, 5, 17)
        print("Yaşagan kunlar:", (bugun - tugilgan).days)
      `,
      check: ["~random.randint(1, 6)~ qaysi qiymatlarni qaytara oladi?", ["0 dan 6 gaça", "1 dan 5 gaça", "1 dan 6 gaça (ikkalasi ham kiradi)", "Faqat 1 va 6"], 2, "~randint(a, b)~ — ~a~ va ~b~ ham kiradi."]
    },
    {
      t: "os, pathlib, json va boşqalar",
      s: "Fayl tizimi, JSON va statistika",
      b: r`
        - **os** va **pathlib** — fayl va papkalar bilan işlaş. ~pathlib.Path~ zamonaviy va qulay: ~Path("data") / "fayl.txt"~, ~.exists()~, ~.mkdir()~, ~.glob("*.py")~.
        - **json** — ma'lumotlarni JSON formatiga aylantiriş: ~json.dumps(obj)~ (satrga), ~json.loads(satr)~ (satrdan), ~json.dump~ / ~json.load~ (fayl bilan).
        - **statistics** — örtaça (~mean~), mediana (~median~), moda (~mode~), standart oğiş (~stdev~).
        - **time** — ~time.time()~, ~time.sleep(s)~, ~perf_counter()~ bilan vaqtni ölçaş.
      `,
      code: r`
        from pathlib import Path
        import json, statistics, os

        papka = Path("loyiha")
        papka.mkdir(exist_ok=True)
        (papka / "a.txt").write_text("salom", encoding="utf-8")
        (papka / "b.py").write_text("print(1)", encoding="utf-8")
        print([p.name for p in papka.iterdir()])
        print([p.name for p in papka.glob("*.py")])
        print("Joriy papka:", os.getcwd())

        talaba = {"ism": "Gulnoza", "ballar": [88, 92, 79], "faol": True}
        matn = json.dumps(talaba, ensure_ascii=False, indent=2)
        print(matn)
        qayta = json.loads(matn)
        print(qayta["ballar"])

        b = qayta["ballar"]
        print(statistics.mean(b), statistics.median(b), round(statistics.stdev(b), 2))
      `,
      check: ["Python luğatini JSON satrga aylantiruvçi funksiya?", ["~json.loads()~", "~json.dumps()~", "~json.parse()~", "~str()~"], 1, "dumps — «dump string»: obyekt → JSON satr."]
    },
    {
      t: "Paketlar",
      s: "__init__.py, absolyut va nisbiy import, __all__",
      b: r`
        **Paket** — modullar saqlanadigan papka. Paket içida odatda ~__init__.py~ fayli böladi: u paket import qilinganda bajariladi va paket «yuzini» belgilaydi.

        ~~~
        geometriya/
            __init__.py
            doira.py
            kvadrat.py
            olchov/
                __init__.py
                birliklar.py
        ~~~

        - **Absolyut import:** ~from geometriya.doira import yuza~ — loyiha ildizidan töliq yöl.
        - **Nisbiy import:** ~from .doira import yuza~ — faqat paket **içida**, nuqta joriy paketni bildiradi.
        - ~__all__ = ["yuza"]~ — ~from paket import *~ qaysi nomlarni berişini belgilaydi.

        Quyidagi misol paketni kod orqali yaratadi va darhol import qiladi — siz uni bevosita işga tuşirib körasiz.
      `,
      code: r`
        from pathlib import Path

        p = Path("geometriya")
        p.mkdir(exist_ok=True)
        (p / "doira.py").write_text(
            "import math\ndef yuza(r):\n    return math.pi * r * r\n", encoding="utf-8")
        (p / "kvadrat.py").write_text(
            "def yuza(a):\n    return a * a\n", encoding="utf-8")
        (p / "__init__.py").write_text(
            "from .doira import yuza as doira_yuzasi\n"
            "from .kvadrat import yuza as kvadrat_yuzasi\n"
            "__all__ = ['doira_yuzasi', 'kvadrat_yuzasi']\n"
            "print('geometriya paketi yuklandi')\n", encoding="utf-8")

        import geometriya
        from geometriya.kvadrat import yuza

        print(round(geometriya.doira_yuzasi(2), 2))
        print(geometriya.kvadrat_yuzasi(5), yuza(3))
      `,
      check: ["Nisbiy import ~from .doira import yuza~ dagi nuqta nimani bildiradi?", ["Joriy paketni", "Ildiz papkani", "Standart kutubxonani", "Xato yozuv"], 0, "Bitta nuqta — joriy paket, ikki nuqta — ota paket."]
    },
    {
      t: "pip va virtual muhit",
      s: "Taşqi kutubxonalarni örnatiş",
      b: r`
        Standart kutubxonadan taşqari, **PyPI** (pypi.org) omborida 500 mingdan ortiq kutubxona bor. Ular **pip** yordamida örnatiladi.

        | Buyruq | Vazifasi |
        |---|---|
        | ~pip install requests~ | kutubxonani örnatiş |
        | ~pip install "django>=5.0"~ | versiya bilan |
        | ~pip list~ | örnatilganlar röyxati |
        | ~pip uninstall requests~ | öçiriş |
        | ~pip freeze > requirements.txt~ | röyxatni faylga yoziş |
        | ~pip install -r requirements.txt~ | fayldagi hammasini örnatiş |

        ### Virtual muhit (venv)
        Har xil loyihalar bir kutubxonaning turli versiyalarini talab qilişi mumkin. **Virtual muhit** — har bir loyiha uçun alohida, izolyatsiyalangan Python muhiti.

        1. Yaratiş: ~python -m venv .venv~
        2. Faollaştiriş (Windows): ~.venv\Scripts\activate~, (macOS/Linux): ~source .venv/bin/activate~
        3. Kutubxonalarni örnatiş: ~pip install ...~
        4. Çiqiş: ~deactivate~

        +> ~.venv~ papkasini Git ga yuklamang — uning örniga ~requirements.txt~ ni saqlang.
      `,
      code: r`
        # Bu kod qaysi Python va qaysi kutubxonalar işlatilayotganini körsatadi
        import sys
        print("Python versiyasi:", sys.version.split()[0])
        print("Platforma:", sys.platform)

        import importlib.metadata as md
        paketlar = sorted(d.metadata["Name"] for d in md.distributions())
        print("Örnatilgan paketlar soni:", len(paketlar))
        print(paketlar[:8])
      `,
      check: ["Loyihaning barça kutubxonalarini ~requirements.txt~ dan örnatiş buyruği?", ["~pip get requirements.txt~", "~pip install -r requirements.txt~", "~python requirements.txt~", "~pip freeze~"], 1, "~-r~ — fayldagi röyxat böyiça örnatiş."]
    },
    {
      t: "Django va Pygame bilan tanişuv",
      s: "Taşqi kutubxonalar amalda",
      b: r`
        ### Django — veb-freymvork
        **Django** — Pythondagi eng maşhur veb-freymvork. U **MTV** arxitekturasiga asoslangan:
        - **Model** — ma'lumotlar tuzilmasi (baza jadvali), ORM orqali Python sinfi sifatida yoziladi;
        - **Template** — HTML şablon;
        - **View** — sörovni qayta işlab, javob qaytaradigan funksiya.

        Boşlaş: ~pip install django~ → ~django-admin startproject kiut_sayt~ → ~python manage.py runserver~.

        ### Pygame — öyinlar yaratiş
        **Pygame** 2D öyinlar uçun kutubxona. Har qanday öyinning asosi — **öyin sikli** (game loop): hodisalarni öqiş → holatni yangilaş → ekranga çiziş, va bu sekundiga 60 marta takrorlanadi.

        > Bu kutubxonalar oyna va server oçadi, şuning uçun misollarni kompyuteringizda işga tuşiring.
      `,
      code: [r`
        # Django: models.py va views.py namunasi
        from django.db import models
        from django.shortcuts import render

        class Talaba(models.Model):
            ism = models.CharField(max_length=100)
            kurs = models.IntegerField(default=1)

            def __str__(self):
                return self.ism

        def royxat(request):
            talabalar = Talaba.objects.order_by("ism")
            return render(request, "talabalar/royxat.html", {"talabalar": talabalar})
      `, r`
        # Pygame: harakatlanadigan doira
        import pygame
        pygame.init()
        ekran = pygame.display.set_mode((640, 400))
        soat = pygame.time.Clock()
        x, y = 320, 200

        işlayapti = True
        while işlayapti:                       # öyin sikli
            for hodisa in pygame.event.get():
                if hodisa.type == pygame.QUIT:
                    işlayapti = False
            tugmalar = pygame.key.get_pressed()
            x += (tugmalar[pygame.K_RIGHT] - tugmalar[pygame.K_LEFT]) * 5
            y += (tugmalar[pygame.K_DOWN] - tugmalar[pygame.K_UP]) * 5
            ekran.fill((20, 24, 40))
            pygame.draw.circle(ekran, (255, 200, 50), (x, y), 25)
            pygame.display.flip()
            soat.tick(60)
        pygame.quit()
      `],
      norun: true,
      check: ["Django ning MTV arxitekturasida «V» nimani anglatadi?", ["Variable", "View — sörovni qayta işlovçi funksiya", "Virtual muhit", "Vector"], 1, "MTV: Model, Template, View."]
    }
  ],
  quiz: [
    ["~from math import sqrt~ dan keyin ildizni qanday hisoblaymiz?", ["~math.sqrt(9)~", "~sqrt(9)~", "~math(9)~", "~import sqrt(9)~"], 1, "Nom töğridan-töğri import qilingan, modul nomisiz yoziladi."],
    ["~import numpy as np~ da ~np~ nima?", ["Yangi modul", "Taxallus (qisqa nom)", "Funksiya", "Xato yozuv"], 1, "~as~ modulga qisqa nom beradi."],
    ["Nega ~from modul import *~ tavsiya etilmaydi?", ["U sekin işlaydi", "Nomlar aralaşib, ustma-ust tuşişi mumkin", "U faqat Python 2 da işlaydi", "U modulni ikki marta yuklaydi"], 1, "Qaysi nom qayerdan kelgani noaniq bölib qoladi."],
    ["Paket papkasini belgilovçi maxsus fayl?", ["~main.py~", "~__init__.py~", "~setup.txt~", "~package.json~"], 1, "~__init__.py~ papkani Python paketiga aylantiradi."],
    ["~json.loads('{\"a\": 1}')[\"a\"]~ natijasi?", ["~\"1\"~", "~1~", "~{\"a\": 1}~", "Xatolik"], 1, "JSON satr luğatga aylanadi, ~a~ qiymati — 1."],
    ["Virtual muhit yaratiş buyruği?", ["~pip venv~", "~python -m venv .venv~", "~python install venv~", "~venv create~"], 1, "~venv~ moduli bilan: ~python -m venv nom~."],
    ["~datetime.timedelta(days=7)~ nima uçun işlatiladi?", ["Sana formatlaş uçun", "Sanaga kun qöşiş/ayiriş uçun", "Vaqt zonasini aniqlaş uçun", "Kalendar çiziş uçun"], 1, "timedelta — vaqt oraliği."],
    ["Modul ikkinçi marta import qilinsa nima böladi?", ["Qayta yuklanadi va bajariladi", "Xatolik beradi", "Qayta bajarilmaydi — keşdan olinadi", "Öçirib yuboriladi"], 2, "Python modulni bir marta yuklaydi va ~sys.modules~ da saqlaydi."],
    ["Pygame dasturining asosiy tuzilmasi nima deb ataladi?", ["Event handler", "Öyin sikli (game loop)", "Render tree", "MTV"], 1, "Hodisalarni öqiş, holatni yangilaş va çiziş takrorlanadigan sikl."],
    ["~pip freeze~ buyruği nima qiladi?", ["Pipni yangilaydi", "Örnatilgan paketlarni versiyalari bilan çiqaradi", "Paketlarni muzlatib qöyadi", "Virtual muhitni öçiradi"], 1, "Uning natijasi odatda ~requirements.txt~ ga yoziladi."]
  ]
});

;
addChapter({
  n: 8,
  title: "Fayllar bilan işlaş",
  desc: "open() rejimlari, with operatori, faylga yoziş va öqiş, kodlaş, fayl xatoliklari, CSV, JSON, binar fayllar, pickle, pathlib va shutil.",
  lessons: [
    {
      t: "Fayl yöllari, open() va with",
      s: "Fayl bilan işlaş bosqiçlari",
      b: r`
        Özgaruvçilar dastur tugaşi bilan yöqoladi. Ma'lumotni saqlab qoliş uçun uni **faylga** yozamiz.

        Fayl bilan işlaş uç bosqiçdan iborat: **oçiş → öqiş/yoziş → yopiş**.

        | Rejim | Ma'nosi |
        |---|---|
        | ~"r"~ | öqiş (standart). Fayl bölmasa — xato |
        | ~"w"~ | yoziş. Fayl bölmasa yaratiladi, bölsa **tozalanadi** |
        | ~"a"~ | oxiriga qöşib yoziş |
        | ~"x"~ | faqat yangi fayl yaratiş, bor bölsa — xato |
        | ~"b"~ | binar rejim (~"rb"~, ~"wb"~) |
        | ~"+"~ | ham öqiş, ham yoziş (~"r+"~) |

        ### with operatori
        ~with open(...) as f:~ blokidan çiqqanda fayl **avtomatik yopiladi** — hatto xatolik yuz bersa ham. Faylni har doim ~with~ bilan oçing.

        **Yöllar:** nisbiy (~"data/ballar.txt"~ — joriy papkaga nisbatan) va absolyut (~"C:/Users/Ali/ballar.txt"~). Windows yölida teskari çiziq örniga ~/~ yoki ~r"C:\papka"~ yozing.
      `,
      code: r`
        # Fayl yaratib yozamiz
        with open("salom.txt", "w", encoding="utf-8") as f:
            f.write("Salom, fayllar dunyosi!\n")
            f.write("Ikkinçi qator\n")

        # Endi öqiymiz
        with open("salom.txt", "r", encoding="utf-8") as f:
            print(f.read())

        print("Fayl yopildimi?", f.closed)
      `,
      check: ["~\"w\"~ rejimida mavjud fayl oçilsa nima böladi?", ["Xato beradi", "Oxiriga qöşib yozadi", "Fayl tozalanib, boşidan yoziladi", "Faqat öqiş mumkin böladi"], 2, "~\"w\"~ mavjud faylni böşatadi. Qöşib yoziş uçun ~\"a\"~ kerak."]
    },
    {
      t: "Faylga yoziş va kodlaş",
      s: "write, writelines, print(file=), \"a\" va \"x\" rejimlari",
      b: r`
        - ~f.write(satr)~ — satrni yozadi (yangi qatorni ~\n~ bilan özingiz qöşasiz);
        - ~f.writelines(royxat)~ — satrlar röyxatini ketma-ket yozadi;
        - ~print(..., file=f)~ — ~print~ ni faylga yönaltiradi, ~\n~ özi qöşiladi.

        ### Kodlaş (encoding)
        Matn faylga baytlar sifatida yoziladi. Özbekça harflar (ö, ğ, ş, ç) töğri saqlanişi uçun **har doim** ~encoding="utf-8"~ körsating. Aks holda Windowsda boşqa kodlaş tanlanib, harflar buzilişi (~UnicodeDecodeError~ yoki «krakozyabra») mumkin.
      `,
      code: r`
        talabalar = ["Ali 85", "Zebo 92", "Bek 78"]

        with open("ballar.txt", "w", encoding="utf-8") as f:
            for t in talabalar:
                f.write(t + "\n")

        with open("ballar.txt", "a", encoding="utf-8") as f:     # qöşib yoziş
            f.writelines(["Gulçehra 95\n", "Şohruh 81\n"])
            print("Jami: 5 ta talaba", file=f)

        with open("ballar.txt", encoding="utf-8") as f:
            print(f.read())

        try:
            with open("ballar.txt", "x") as f:    # fayl bor -> xato
                pass
        except FileExistsError:
            print("'x' rejimi: fayl allaqaçon mavjud, ustiga yozilmadi")
      `,
      check: ["Özbekça harflar buzilmasligi uçun ~open()~ ga qaysi parametr beriladi?", ["~mode=\"utf\"~", "~encoding=\"utf-8\"~", "~charset=\"uz\"~", "~lang=\"uz\"~"], 1, "~encoding=\"utf-8\"~ barça Unicode belgilarni töğri saqlaydi."]
    },
    {
      t: "Fayldan öqiş",
      s: "read, readline, readlines, qatorma-qator öqiş, seek va tell",
      b: r`
        | Usul | Natija |
        |---|---|
        | ~f.read()~ | butun fayl — bitta satr |
        | ~f.read(n)~ | ~n~ ta belgi |
        | ~f.readline()~ | keyingi bitta qator |
        | ~f.readlines()~ | barça qatorlar röyxati |
        | ~for qator in f:~ | qatorma-qator (katta fayllar uçun eng yaxşi) |

        Fayl içida **kursor** bor: har bir öqiş uni oldinga suradi. ~f.tell()~ — kursor joyi, ~f.seek(0)~ — kursorni boşiga qaytaradi.

        +> Gigabaytli fayllarni ~read()~ bilan öqimang — butun fayl xotiraga yuklanadi. ~for qator in f~ bir vaqtda faqat bitta qatorni xotirada saqlaydi.
      `,
      code: r`
        with open("baho.txt", "w", encoding="utf-8") as f:
            f.write("Ali 85\nZebo 92\nBek 78\nLola 64\n")

        with open("baho.txt", encoding="utf-8") as f:
            print(repr(f.readline()))
            print("Kursor:", f.tell())
            f.seek(0)
            print(f.readlines())

        # Qatorma-qator öqib tahlil qiliş
        jami, soni, eng = 0, 0, ("", -1)
        with open("baho.txt", encoding="utf-8") as f:
            for qator in f:
                ism, ball = qator.split()
                ball = int(ball)
                jami += ball; soni += 1
                if ball > eng[1]:
                    eng = (ism, ball)
        print(f"Örtaça: {jami / soni:.1f}, eng yuqori: {eng[0]} ({eng[1]})")
      `,
      check: ["Kursorni fayl boşiga qaytaruvçi metod?", ["~f.start()~", "~f.seek(0)~", "~f.reset()~", "~f.tell(0)~"], 1, "~seek(0)~ kursorni 0-pozitsiyaga qöyadi."]
    },
    {
      t: "Fayl xatoliklari",
      s: "FileNotFoundError, PermissionError va ularni uşlaş",
      b: r`
        Fayllar bilan işlaşda xatolar tez-tez uçraydi:

        | Istisno | Sababi |
        |---|---|
        | ~FileNotFoundError~ | fayl topilmadi |
        | ~FileExistsError~ | ~"x"~ rejimida fayl allaqaçon bor |
        | ~PermissionError~ | ruxsat yöq yoki fayl boşqa dasturda oçiq |
        | ~IsADirectoryError~ | fayl örniga papka berilgan |
        | ~UnicodeDecodeError~ | kodlaş notöğri |

        Ularni ~try / except~ bilan uşlab, foydalanuvçiga tuşunarli xabar beriş kerak. Barçasi ~OSError~ dan meros oladi.
      `,
      code: r`
        def faylni_oqi(nomi):
            try:
                with open(nomi, encoding="utf-8") as f:
                    return f.read()
            except FileNotFoundError:
                print(f"'{nomi}' topilmadi — yangi fayl yaratilmoqda")
                with open(nomi, "w", encoding="utf-8") as f:
                    f.write("boşlanğiç ma'lumot")
                return ""
            except PermissionError:
                print("Faylni öqişga ruxsat yöq")
            except OSError as e:
                print("Boşqa fayl xatosi:", e)

        print(repr(faylni_oqi("sozlamalar.txt")))
        print(repr(faylni_oqi("sozlamalar.txt")))
      `,
      check: ["Mavjud bölmagan faylni ~\"r\"~ rejimida oçiş qaysi xatoni beradi?", ["~ValueError~", "~FileNotFoundError~", "~KeyError~", "~EOFError~"], 1, "Fayl topilmasa ~FileNotFoundError~ yuz beradi."]
    },
    {
      t: "CSV va JSON fayllar",
      s: "csv moduli, DictReader/DictWriter, json.dump/load",
      b: r`
        **CSV** (Comma-Separated Values) — jadval ma'lumotlari uçun oddiy matn format: har bir qator — yozuv, ustunlar vergul bilan ajratilgan. Excel uni oça oladi.

        ~csv~ moduli:
        - ~csv.writer(f)~ va ~writerow(royxat)~ — yoziş;
        - ~csv.reader(f)~ — har bir qatorni röyxat sifatida öqiş;
        - ~csv.DictReader~ / ~csv.DictWriter~ — ustun nomlari bilan luğat sifatida işlaş.

        !> CSV yozganda ~open(..., newline="")~ körsating, aks holda Windowsda qatorlar orasida böş qatorlar paydo böladi. Excel uçun ~encoding="utf-8-sig"~ qulay.

        **JSON** — murakkab, içma-iç tuzilmalar uçun: ~json.dump(obj, f)~ va ~json.load(f)~.
      `,
      code: r`
        import csv, json

        talabalar = [
            {"ism": "Ali", "guruh": "ISEE-21", "ball": 85},
            {"ism": "Zebo", "guruh": "ISEE-22", "ball": 92},
            {"ism": "Bek", "guruh": "ISEE-21", "ball": 71},
        ]

        with open("talabalar.csv", "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=["ism", "guruh", "ball"])
            w.writeheader()
            w.writerows(talabalar)

        print(open("talabalar.csv", encoding="utf-8").read())

        with open("talabalar.csv", newline="", encoding="utf-8") as f:
            for qator in csv.DictReader(f):
                print(qator["ism"], "->", int(qator["ball"]) + 5)

        with open("data.json", "w", encoding="utf-8") as f:
            json.dump({"guruh": "ISEE-21", "talabalar": talabalar}, f, ensure_ascii=False, indent=2)
        with open("data.json", encoding="utf-8") as f:
            data = json.load(f)
        print(data["talabalar"][1]["ism"])
      `,
      check: ["CSV faylni ustun nomlari bilan luğat sifatida öqiydigan sinf?", ["~csv.reader~", "~csv.DictReader~", "~csv.JsonReader~", "~csv.load~"], 1, "DictReader har bir qatorni ~{ustun: qiymat}~ luğatiga aylantiradi."]
    },
    {
      t: "Binar fayllar, pickle, pathlib va shutil",
      s: "Baytlar, obyektlarni saqlaş, fayllarni boşqariş",
      b: r`
        **Binar fayllar** (rasm, audio, PDF) baytlar sifatida ~"rb"~ / ~"wb"~ rejimida öqiladi. Katta faylni bölaklab (~f.read(4096)~) nusxalaş xotirani tejaydi.

        **pickle** — Python obyektlarini (röyxat, luğat, sinf obyekti) faylga **binar** holda saqlaydi va qayta tiklaydi: ~pickle.dump(obj, f)~, ~pickle.load(f)~.

        !> Işonçsiz manbadan olingan pickle faylni heç qaçon öqimang — u xavfli kod bajarişi mumkin. Ma'lumot almaşiş uçun JSON xavfsizroq.

        **pathlib** va **shutil** — fayl tizimi bilan işlaş: nusxalaş (~shutil.copy~), köçiriş (~shutil.move~), papkani öçiriş (~shutil.rmtree~), fayllarni qidiriş (~Path.glob~).
      `,
      code: r`
        import pickle, shutil
        from pathlib import Path

        # Binar fayl: baytlarni yoziş va öqiş
        Path("rasm.bin").write_bytes(bytes(range(10)))
        print(Path("rasm.bin").read_bytes())

        # pickle bilan obyektni saqlaş
        holat = {"daraja": 3, "ballar": [10, 25, 40], "nom": "Ali"}
        with open("oyin.pkl", "wb") as f:
            pickle.dump(holat, f)
        with open("oyin.pkl", "rb") as f:
            print("Tiklandi:", pickle.load(f))

        # pathlib + shutil: hisobotlar papkasini tayyorlaş
        papka = Path("hisobotlar")
        papka.mkdir(exist_ok=True)
        for oy in ["yanvar", "fevral", "mart"]:
            (papka / f"{oy}.txt").write_text(f"{oy} hisoboti", encoding="utf-8")
        shutil.copy(papka / "mart.txt", papka / "mart_nusxa.txt")
        for p in sorted(papka.glob("*.txt")):
            print(f"{p.name:<16} {p.stat().st_size} bayt")
        shutil.rmtree(papka)
        print("Papka öçirildi:", not papka.exists())
      `,
      check: ["Python obyektini binar faylga saqlaş uçun qaysi modul?", ["~csv~", "~pickle~", "~math~", "~os~"], 1, "pickle obyektni baytlarga aylantirib saqlaydi."]
    }
  ],
  quiz: [
    ["Faylga **qöşib** yoziş rejimi qaysi?", ["~\"w\"~", "~\"r\"~", "~\"a\"~", "~\"x\"~"], 2, "~\"a\"~ — append, oxiriga qöşiş."],
    ["~with~ operatorining asosiy afzalligi nima?", ["Faylni tezroq öqiydi", "Faylni avtomatik yopadi", "Faylni şifrlaydi", "Faylni nusxalaydi"], 1, "Blokdan çiqqanda fayl, xatolik bölsa ham, yopiladi."],
    ["~f.readlines()~ nima qaytaradi?", ["Bitta satr", "Qatorlar röyxati", "Birinçi qator", "Qatorlar soni"], 1, "Har bir qator röyxatning alohida elementi böladi."],
    ["Kod nima çiqaradi?\nwith open(\"t.txt\", \"w\") as f:\n    f.write(\"ab\")\nwith open(\"t.txt\", \"w\") as f:\n    f.write(\"cd\")\nprint(open(\"t.txt\").read())", ["abcd", "cd", "ab", "Xatolik"], 1, "Ikkinçi ~\"w\"~ faylni tozalab, \"cd\" ni yozadi."],
    ["~\"x\"~ rejimida fayl allaqaçon bölsa qaysi xato çiqadi?", ["~FileNotFoundError~", "~FileExistsError~", "~PermissionError~", "~ValueError~"], 1, "~\"x\"~ faqat yangi fayl yaratadi."],
    ["CSV faylga yozganda böş qatorlar paydo bölmasligi uçun nima qilinadi?", ["~newline=\"\"~ beriladi", "~mode=\"csv\"~ beriladi", "~strip()~ çaqiriladi", "Heç narsa"], 0, "csv moduli qator oxirini özi boşqaradi, şuning uçun ~newline=\"\"~."],
    ["Katta faylni xotirani tejab öqişning eng yaxşi usuli?", ["~f.read()~", "~for qator in f:~", "~f.readlines()~", "~list(f)~"], 1, "Iteratsiya bir vaqtda faqat bitta qatorni yuklaydi."],
    ["~json.dump(obj, f)~ va ~json.dumps(obj)~ farqi?", ["Farqi yöq", "~dump~ faylga yozadi, ~dumps~ satr qaytaradi", "~dumps~ faylga yozadi", "~dump~ faqat röyxat uçun"], 1, "\"s\" — string: ~dumps~ satr qaytaradi."],
    ["Fayl kursori joyini qaysi metod körsatadi?", ["~f.seek()~", "~f.tell()~", "~f.pos()~", "~f.where()~"], 1, "~tell()~ joriy pozitsiyani qaytaradi."],
    ["Papkani içidagi barça fayllar bilan öçiruvçi funksiya?", ["~os.remove~", "~Path.unlink~", "~shutil.rmtree~", "~os.rmdir~"], 2, "~shutil.rmtree~ papkani töliq öçiradi; ~os.rmdir~ faqat böş papkani."]
  ]
});

;
addChapter({
  n: 9,
  title: "GUI: Tkinter",
  desc: "Grafik interfeys asoslari: oyna, vidjetlar, joylaştiriş (pack, grid, place), hodisalar, özgaruvçilar, xabar oynalari va kalkulyator loyihasi.",
  lessons: [
    {
      t: "GUI va birinçi oyna",
      s: "Tk(), mainloop() va hodisalarga asoslangan dasturlaş",
      b: r`
        **GUI** (Graphical User Interface) — tugmalar, matn maydonlari va menyular orqali boşqariladigan dastur. Hozirgaça biz faqat konsol dasturlarini yozdik.

        **Tkinter** — Python bilan birga keladigan standart GUI kutubxona. Örnatiş şart emas: ~import tkinter as tk~.

        Har bir Tkinter dasturi uç qismdan iborat:
        1. **Asosiy oyna** yaratiş: ~oyna = tk.Tk()~;
        2. **Vidjetlar** (tugma, yozuv, maydon) qöşiş va joylaştiriş;
        3. **Hodisalar sikli**: ~oyna.mainloop()~ — dastur foydalanuvçi harakatini kutib turadi.

        Bu **hodisalarga asoslangan dasturlaş** (event-driven): kod yuqoridan pastga bir marta bajarilib tugamaydi, balki foydalanuvçi tugmani bosganda tegişli funksiya çaqiriladi.

        > GUI kodi brauzerda işlamaydi — bu bobdagi misollarni nusxalab, kompyuteringizda (IDLE, VS Code yoki PyCharm) işga tuşiring.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Birinçi oynam")
        oyna.geometry("400x250")          # eni x böyi
        oyna.resizable(False, False)       # öçamini özgartirib bölmaydi
        oyna.configure(bg="#f6f3ec")

        yozuv = tk.Label(oyna, text="Salom, Tkinter!", font=("Arial", 20), bg="#f6f3ec")
        yozuv.pack(pady=40)

        oyna.mainloop()                    # hodisalar sikli
      `,
      norun: true,
      check: ["Tkinter oynasini oçiq uşlab, hodisalarni kutib turuvçi metod?", ["~oyna.run()~", "~oyna.mainloop()~", "~oyna.show()~", "~oyna.start()~"], 1, "~mainloop()~ — oyna yopilgunça işlaydigan hodisalar sikli."]
    },
    {
      t: "Asosiy vidjetlar",
      s: "Label, Button, Entry, Text, Checkbutton, Radiobutton, Listbox",
      b: r`
        **Vidjet** — oynadagi har bir element. Har bir vidjet birinçi argument sifatida **ota elementni** (oyna yoki ramka) oladi.

        | Vidjet | Vazifasi |
        |---|---|
        | ~Label~ | matn yoki rasm körsatiş |
        | ~Button~ | bosiladigan tugma (~command=~ funksiya) |
        | ~Entry~ | bir qatorli matn maydoni |
        | ~Text~ | köp qatorli matn maydoni |
        | ~Checkbutton~ | belgilaş katakçasi (ha/yöq) |
        | ~Radiobutton~ | bir neçta variantdan bittasini tanlaş |
        | ~Listbox~ | elementlar röyxati |
        | ~Frame~ | boşqa vidjetlarni guruhlaş uçun ramka |

        ~Entry~ dan matn oliş — ~entry.get()~, tozalaş — ~entry.delete(0, tk.END)~. Vidjet xossasini keyin özgartiriş: ~yozuv.config(text="yangi")~.

        !> ~command=salom~ deb yozing, ~command=salom()~ emas! Qavs bilan yozsangiz, funksiya tugma bosilganda emas, dastur boşlanişida bir marta çaqiriladi.
      `,
      code: r`
        import tkinter as tk

        def salomlash():
            ism = maydon.get().strip()
            natija.config(text=f"Salom, {ism}!" if ism else "Ismingizni kiriting")

        oyna = tk.Tk()
        oyna.title("Salomlaşuv")
        oyna.geometry("320x200")

        tk.Label(oyna, text="Ismingiz:").pack(pady=(15, 0))
        maydon = tk.Entry(oyna, width=25, font=("Arial", 12))
        maydon.pack(pady=5)

        tk.Button(oyna, text="Salomlaş", command=salomlash,
                  bg="#2d5ea8", fg="white", padx=12).pack(pady=5)

        natija = tk.Label(oyna, text="", font=("Arial", 14, "bold"))
        natija.pack(pady=10)

        oyna.mainloop()
      `,
      norun: true,
      check: ["Tugma bosilganda ~f~ funksiyasi çaqirilişi uçun töğri yozuv?", ["~Button(text=\"OK\", command=f())~", "~Button(text=\"OK\", command=f)~", "~Button(text=\"OK\", click=f)~", "~Button(text=\"OK\", onclick=\"f\")~"], 1, "Funksiyaning özi (qavssiz) uzatiladi — Tkinter uni keyin çaqiradi."]
    },
    {
      t: "Joylaştiriş: pack, grid, place",
      s: "Vidjetlarni oynada tartiblaş",
      b: r`
        Vidjet yaratilgandan keyin uni oynaga **joylaştiriş** kerak, aks holda u körinmaydi. Tkinterda uç xil joylaştiriş boşqaruvçisi bor:

        | Usul | Qanday işlaydi | Qaçon qulay |
        |---|---|---|
        | ~pack()~ | vidjetlarni ketma-ket taxlaydi (~side="left"~, ~fill~, ~expand~) | oddiy, vertikal/gorizontal tartib |
        | ~grid()~ | jadval: ~row~ va ~column~ böyiça | formalar, kalkulyator |
        | ~place()~ | aniq koordinata: ~x~, ~y~ | maxsus holatlar |

        !> Bitta ota element (oyna yoki ramka) içida ~pack~ va ~grid~ ni aralaştirmang — dastur qotib qoladi. Har xil usul kerak bölsa, alohida ~Frame~ lardan foydalaning.

        ~padx~, ~pady~ — taşqi boşliq; ~sticky="we"~ (grid) — vidjetni katak bölab çözadi.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Röyxatdan ötiş")

        forma = tk.Frame(oyna, padx=20, pady=20)
        forma.pack()

        maydonlar = ["Ism", "Familiya", "Guruh", "Telefon"]
        kirishlar = {}
        for i, nom in enumerate(maydonlar):
            tk.Label(forma, text=nom + ":").grid(row=i, column=0, sticky="e", pady=4)
            e = tk.Entry(forma, width=28)
            e.grid(row=i, column=1, pady=4, padx=(8, 0))
            kirishlar[nom] = e

        def saqla():
            print({k: v.get() for k, v in kirishlar.items()})

        tk.Button(forma, text="Saqlaş", command=saqla).grid(
            row=len(maydonlar), column=0, columnspan=2, sticky="we", pady=(12, 0))

        oyna.mainloop()
      `,
      norun: true,
      check: ["Jadval (qator va ustun) böyiça joylaştiruvçi usul?", ["~pack()~", "~grid()~", "~place()~", "~table()~"], 1, "~grid(row=..., column=...)~ — jadval şaklida joylaştiriş."]
    },
    {
      t: "Hodisalar va Tkinter özgaruvçilari",
      s: "bind(), StringVar, IntVar, BooleanVar",
      b: r`
        ~command=~ faqat tugma bosilişini uşlaydi. Boşqa hodisalar uçun ~bind()~ işlatiladi:

        | Hodisa | Qaçon |
        |---|---|
        | ~"<Button-1>"~ | siçqonçaning çap tugmasi bosilganda |
        | ~"<Return>"~ | Enter bosilganda |
        | ~"<KeyRelease>"~ | istalgan tugma qöyib yuborilganda |
        | ~"<Motion>"~ | siçqonça harakatlanganda |

        Hodisa funksiyasi ~event~ argumentini oladi: ~event.x~, ~event.y~, ~event.keysym~.

        ### Tkinter özgaruvçilari
        ~StringVar~, ~IntVar~, ~DoubleVar~, ~BooleanVar~ — vidjet bilan **avtomatik boğlanadigan** özgaruvçilar. ~var.set(...)~ qilinsa, vidjet darhol yangilanadi; ~var.get()~ joriy qiymatni beradi. ~Checkbutton~ va ~Radiobutton~ ular bilan işlaydi.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Hodisalar")
        oyna.geometry("360x260")

        matn = tk.StringVar()
        uzunlik = tk.StringVar(value="0 ta belgi")
        qoida = tk.BooleanVar(value=False)

        e = tk.Entry(oyna, textvariable=matn, width=30)
        e.pack(pady=10)
        tk.Label(oyna, textvariable=uzunlik).pack()

        def yozilganda(event):
            uzunlik.set(f"{len(matn.get())} ta belgi")
        e.bind("<KeyRelease>", yozilganda)
        e.bind("<Return>", lambda event: print("Enter:", matn.get()))

        tk.Checkbutton(oyna, text="Qoidalarga roziman", variable=qoida).pack(pady=8)

        daraja = tk.StringVar(value="boşlanğiç")
        for d in ["boşlanğiç", "örta", "yuqori"]:
            tk.Radiobutton(oyna, text=d, value=d, variable=daraja).pack(anchor="w", padx=120)

        tk.Button(oyna, text="Tekşir",
                  command=lambda: print(qoida.get(), daraja.get())).pack(pady=8)
        oyna.mainloop()
      `,
      norun: true,
      check: ["Enter tugmasi bosilişini uşlaş uçun qaysi hodisa nomi işlatiladi?", ["~\"<Enter>\"~", "~\"<Return>\"~", "~\"<Key-Enter>\"~", "~\"<Submit>\"~"], 1, "Tkinterda Enter tugmasi ~<Return>~ deb ataladi (~<Enter>~ — siçqonça vidjet ustiga kelişi)."]
    },
    {
      t: "messagebox, menyu va ttk",
      s: "Xabar oynalari, menyu satri va zamonaviy vidjetlar",
      b: r`
        **messagebox** — tayyor dialog oynalari:
        - ~showinfo~, ~showwarning~, ~showerror~ — xabar körsatiş;
        - ~askyesno~, ~askokcancel~ — savol berib, ~True/False~ qaytariş.

        **filedialog** — fayl tanlaş oynasi: ~askopenfilename()~, ~asksaveasfilename()~.

        **Menu** — oyna yuqorisidagi menyu satri: ~add_cascade~ bilan bölimlar, ~add_command~ bilan bandlar qöşiladi.

        **ttk** (themed Tkinter) — operatsion tizim uslubidagi zamonaviyroq vidjetlar: ~ttk.Button~, ~ttk.Combobox~ (oçiladigan röyxat), ~ttk.Progressbar~, ~ttk.Treeview~ (jadval).
      `,
      code: r`
        import tkinter as tk
        from tkinter import ttk, messagebox, filedialog

        oyna = tk.Tk()
        oyna.title("Menyu va dialoglar")
        oyna.geometry("420x240")

        def ochish():
            yol = filedialog.askopenfilename(filetypes=[("Matn", "*.txt")])
            if yol:
                messagebox.showinfo("Tanlandi", yol)

        def chiqish():
            if messagebox.askyesno("Çiqiş", "Haqiqatan ham çiqmoqçimisiz?"):
                oyna.destroy()

        menyu = tk.Menu(oyna)
        fayl = tk.Menu(menyu, tearoff=0)
        fayl.add_command(label="Oçiş...", command=ochish)
        fayl.add_separator()
        fayl.add_command(label="Çiqiş", command=chiqish)
        menyu.add_cascade(label="Fayl", menu=fayl)
        oyna.config(menu=menyu)

        ttk.Label(oyna, text="Fanni tanlang:").pack(pady=(25, 5))
        fan = ttk.Combobox(oyna, values=["Python", "Matematika", "Fizika"], state="readonly")
        fan.current(0)
        fan.pack()
        ttk.Button(oyna, text="Tasdiqlaş",
                   command=lambda: messagebox.showinfo("Fan", fan.get())).pack(pady=15)
        oyna.mainloop()
      `,
      norun: true,
      check: ["Foydalanuvçiga «Ha / Yöq» savolini beruvçi funksiya?", ["~messagebox.showinfo~", "~messagebox.askyesno~", "~messagebox.showerror~", "~filedialog.askyes~"], 1, "~askyesno~ ~True~ yoki ~False~ qaytaradi."]
    },
    {
      t: "Loyiha: kalkulyator",
      s: "Barça bilimlarni birlaştiramiz",
      b: r`
        Endi ~grid~, tugmalar, ~StringVar~ va hodisalarni birlaştirib, töliq işlaydigan kalkulyator yasaymiz.

        Asosiy ğoyalar:
        - tugmalar sikl içida yaratiladi — kod qisqa bölib qoladi;
        - ~lambda b=belgi: bosildi(b)~ — sikl özgaruvçisini tugmaga «muzlatib» uzatiş usuli;
        - natija ~eval()~ bilan hisoblanadi va ~try/except~ bilan xatolar uşlanadi.

        !> ~eval()~ ni foydalanuvçi kiritgan ixtiyoriy matnga işlatiş xavfli. Bu yerda faqat tugmalar orqali kiritiladigan raqam va amallarga ruxsat beramiz.
      `,
      code: r`
        import tkinter as tk

        oyna = tk.Tk()
        oyna.title("Kalkulyator")
        oyna.resizable(False, False)

        ifoda = tk.StringVar()
        tk.Entry(oyna, textvariable=ifoda, font=("Arial", 22), justify="right",
                 bd=8, relief="flat", width=14).grid(row=0, column=0, columnspan=4, pady=6)

        def bosildi(belgi):
            if belgi == "C":
                ifoda.set("")
            elif belgi == "=":
                try:
                    ifoda.set(str(eval(ifoda.get())))
                except (SyntaxError, ZeroDivisionError):
                    ifoda.set("Xato")
            else:
                ifoda.set(ifoda.get() + belgi)

        tugmalar = ["7", "8", "9", "/",
                    "4", "5", "6", "*",
                    "1", "2", "3", "-",
                    "C", "0", "=", "+"]
        for i, b in enumerate(tugmalar):
            rang = "#ffc933" if b == "=" else ("#e9e4d8" if b in "/*-+C" else "white")
            tk.Button(oyna, text=b, width=5, height=2, font=("Arial", 16), bg=rang,
                      command=lambda b=b: bosildi(b)).grid(row=1 + i // 4, column=i % 4, padx=2, pady=2)

        oyna.bind("<Return>", lambda e: bosildi("="))
        oyna.mainloop()
      `,
      norun: true,
      check: ["Nega siklda ~command=lambda b=b: bosildi(b)~ deb yoziladi?", ["Tezroq işlaşi uçun", "Har bir tugma öz belgisini «eslab qolişi» uçun", "lambda boşqa holatda işlamaydi", "Xotirani tejaş uçun"], 1, "~b=b~ joriy qiymatni standart argumentga saqlaydi; aks holda barça tugmalar oxirgi belgini oladi."]
    }
  ],
  quiz: [
    ["Tkinter asosiy oynasi qanday yaratiladi?", ["~tk.Window()~", "~tk.Tk()~", "~tk.Main()~", "~tk.Frame()~"], 1, "~Tk()~ — dasturning asosiy oynasi."],
    ["Bir qatorli matn kiritiş maydoni qaysi vidjet?", ["~Label~", "~Text~", "~Entry~", "~Listbox~"], 2, "~Entry~ — bir qatorli, ~Text~ — köp qatorli."],
    ["~Entry~ dagi matnni oliş metodi?", ["~e.text~", "~e.get()~", "~e.value()~", "~e.read()~"], 1, "~get()~ maydondagi joriy matnni qaytaradi."],
    ["Bitta ramka içida ~pack()~ va ~grid()~ ni birga işlatsa nima böladi?", ["Hammasi yaxşi işlaydi", "Dastur qotib qoliş xavfi bor", "~grid~ avtomatik ~pack~ ga aylanadi", "Sintaksis xatosi"], 1, "Ikki boşqaruvçi bir-biri bilan «kelişa olmay» qotib qoladi."],
    ["Label matnini dastur davomida özgartiriş usuli?", ["~label.text = \"x\"~", "~label.config(text=\"x\")~", "~label.set(\"x\")~", "~label.update(\"x\")~"], 1, "~config()~ (yoki ~configure()~) vidjet xossalarini özgartiradi."],
    ["Vidjet bilan avtomatik boğlanadigan matn özgaruvçisi?", ["~str~", "~tk.StringVar~", "~tk.TextVar~", "~tk.Label~"], 1, "~StringVar~ özgarsa, unga boğlangan vidjet ham yangilanadi."],
    ["~widget.bind(\"<Button-1>\", f)~ qaçon ~f~ ni çaqiradi?", ["Klaviaturada 1 bosilganda", "Siçqonçaning çap tugmasi bosilganda", "Birinçi tugma yaratilganda", "Oyna yopilganda"], 1, "~Button-1~ — siçqonçaning çap tugmasi."],
    ["Oçiladigan röyxat (dropdown) uçun qaysi ttk vidjeti?", ["~ttk.Listbox~", "~ttk.Combobox~", "~ttk.Menu~", "~ttk.Entry~"], 1, "~Combobox~ — oçiladigan tanlov röyxati."],
    ["Oynani dasturdan yopiş metodi?", ["~oyna.close()~", "~oyna.destroy()~", "~oyna.exit()~", "~oyna.quit_window()~"], 1, "~destroy()~ oynani va uning vidjetlarini yöq qiladi."],
    ["Tkinter dasturlari qaysi yondaşuvga asoslangan?", ["Protsedurali, yuqoridan pastga", "Hodisalarga asoslangan (event-driven)", "Parallel hisoblaş", "Funksional"], 1, "Dastur foydalanuvçi hodisalarini kutadi va ularga javob beradi."]
  ]
});

;
addChapter({
  n: 10,
  title: "GUI: PyQt6",
  desc: "PyQt6 bilan professional interfeyslar: QApplication, vidjetlar, layoutlar, signal va slotlar, QSS uslublar, Qt Designer va jadvallar.",
  lessons: [
    {
      t: "PyQt6 ga kiriş",
      s: "Örnatiş, QApplication va birinçi oyna",
      b: r`
        **PyQt6** — C++ da yozilgan kuçli **Qt** freymvorkining Python versiyasi. Tkinterga nisbatan zamonaviy köriniş, boy vidjetlar töplami va professional vositalar (Qt Designer) beradi. Telegram Desktop, VirtualBox kabi dasturlar Qt asosida yaratilgan.

        Örnatiş: ~pip install PyQt6~.

        Har bir PyQt dasturi:
        1. ~QApplication~ obyektini yaratadi (dasturda faqat bitta);
        2. oyna (~QWidget~ yoki ~QMainWindow~) yaratib, ~show()~ qiladi;
        3. ~app.exec()~ bilan hodisalar siklini işga tuşiradi.

        | | Tkinter | PyQt6 |
        |---|---|---|
        | Örnatiş | Python bilan birga | ~pip install PyQt6~ |
        | Köriniş | oddiy | zamonaviy, uslublanadigan |
        | Vidjetlar | asosiy | juda köp (jadval, daraxt, grafik) |
        | Vizual muharrir | yöq | Qt Designer |
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QWidget, QLabel

        app = QApplication(sys.argv)

        oyna = QWidget()
        oyna.setWindowTitle("Birinçi PyQt oynam")
        oyna.resize(420, 220)

        yozuv = QLabel("Salom, PyQt6!", oyna)
        yozuv.move(140, 90)

        oyna.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["PyQt dasturida hodisalar siklini işga tuşiruvçi qator?", ["~oyna.mainloop()~", "~app.exec()~", "~app.run()~", "~oyna.start()~"], 1, "~QApplication.exec()~ hodisalar siklini boşlaydi."]
    },
    {
      t: "Asosiy vidjetlar",
      s: "QLabel, QPushButton, QLineEdit, QTextEdit, QCheckBox, QComboBox, QSpinBox",
      b: r`
        | Vidjet | Vazifasi | Asosiy metodlar |
        |---|---|---|
        | ~QLabel~ | matn/rasm | ~setText()~, ~text()~ |
        | ~QPushButton~ | tugma | ~clicked~ signali |
        | ~QLineEdit~ | bir qatorli maydon | ~text()~, ~setPlaceholderText()~ |
        | ~QTextEdit~ | köp qatorli matn | ~toPlainText()~ |
        | ~QCheckBox~ | katakça | ~isChecked()~ |
        | ~QComboBox~ | oçiladigan röyxat | ~addItems()~, ~currentText()~ |
        | ~QSpinBox~ | son tanlaş | ~value()~, ~setRange()~ |
        | ~QMessageBox~ | xabar oynasi | ~information()~, ~question()~ |

        Odatda oyna ~QWidget~ yoki ~QMainWindow~ dan **meros olgan sinf** sifatida yoziladi — bu OOP bilimlarimizni amalda qöllaş.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QLabel, QLineEdit,
                                     QPushButton, QComboBox, QSpinBox, QVBoxLayout, QMessageBox)

        class Anketa(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Talaba anketasi")
                self.ism = QLineEdit(placeholderText="Ism familiya")
                self.fan = QComboBox()
                self.fan.addItems(["Python", "Ma'lumotlar bazasi", "Veb dasturlaş"])
                self.kurs = QSpinBox()
                self.kurs.setRange(1, 4)
                tugma = QPushButton("Yuboriş")
                tugma.clicked.connect(self.yubor)

                l = QVBoxLayout(self)
                for w in [QLabel("Ism:"), self.ism, QLabel("Fan:"), self.fan,
                          QLabel("Kurs:"), self.kurs, tugma]:
                    l.addWidget(w)

            def yubor(self):
                QMessageBox.information(self, "Qabul qilindi",
                    f"{self.ism.text()}, {self.kurs.value()}-kurs, {self.fan.currentText()}")

        app = QApplication(sys.argv)
        w = Anketa(); w.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["~QLineEdit~ dagi matnni oliş metodi?", ["~get()~", "~text()~", "~value()~", "~toPlainText()~"], 1, "~QLineEdit.text()~; köp qatorli ~QTextEdit~ uçun esa ~toPlainText()~."]
    },
    {
      t: "Layoutlar",
      s: "QVBoxLayout, QHBoxLayout, QGridLayout, QFormLayout",
      b: r`
        Vidjetlarni ~move(x, y)~ bilan qöl bilan joylaştiriş noqulay: oyna kattalaşganda tartib buziladi. **Layout** (joylaşuv) vidjetlarni avtomatik tartiblaydi va oyna öçamiga moslaştiradi.

        | Layout | Tartib |
        |---|---|
        | ~QVBoxLayout~ | vertikal (ustma-ust) |
        | ~QHBoxLayout~ | gorizontal (yonma-yon) |
        | ~QGridLayout~ | jadval: ~addWidget(w, qator, ustun)~ |
        | ~QFormLayout~ | «yozuv: maydon» juftliklari — formalar uçun |

        Layoutlarni bir-birining içiga joylaş mumkin: ~asosiy.addLayout(tugmalar_qatori)~. ~addStretch()~ böş joyni egallab, vidjetlarni çetga suradi.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QLineEdit, QPushButton,
                                     QFormLayout, QHBoxLayout, QVBoxLayout)

        app = QApplication(sys.argv)
        oyna = QWidget()
        oyna.setWindowTitle("Kiriş")

        forma = QFormLayout()
        forma.addRow("Login:", QLineEdit())
        parol = QLineEdit()
        parol.setEchoMode(QLineEdit.EchoMode.Password)
        forma.addRow("Parol:", parol)

        tugmalar = QHBoxLayout()
        tugmalar.addStretch()                  # tugmalarni öngga suradi
        tugmalar.addWidget(QPushButton("Bekor qiliş"))
        tugmalar.addWidget(QPushButton("Kiriş"))

        asosiy = QVBoxLayout(oyna)
        asosiy.addLayout(forma)
        asosiy.addLayout(tugmalar)

        oyna.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["«Yozuv: maydon» juftliklaridan iborat forma uçun eng qulay layout?", ["~QHBoxLayout~", "~QGridLayout~", "~QFormLayout~", "~QStackedLayout~"], 2, "~QFormLayout.addRow(\"Yozuv:\", maydon)~."]
    },
    {
      t: "Signal va slotlar",
      s: "Qt da hodisalarni boşqariş",
      b: r`
        Qt da hodisalar **signal va slot** mexanizmi orqali boşqariladi:
        - **signal** — vidjetda biror narsa yuz berganini bildiradi: ~clicked~, ~textChanged~, ~valueChanged~, ~currentIndexChanged~;
        - **slot** — signalga javoban çaqiriladigan funksiya yoki metod.

        Ular ~signal.connect(slot)~ bilan boğlanadi. Bitta signalni bir neçta slotga, bir neçta signalni bitta slotga ulaş mumkin.

        Signal ma'lumot ham uzatadi: ~textChanged~ yangi matnni, ~valueChanged~ yangi sonni slotga argument qilib beradi.

        Öz signalingizni ham yarata olasiz: ~pyqtSignal~ yordamida.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QWidget, QSlider, QLabel, QLineEdit, QVBoxLayout
        from PyQt6.QtCore import Qt

        class Demo(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Signal va slotlar")
                self.slayder = QSlider(Qt.Orientation.Horizontal)
                self.slayder.setRange(0, 100)
                self.qiymat = QLabel("0")
                self.maydon = QLineEdit(placeholderText="Biror narsa yozing...")
                self.teskari = QLabel("")

                self.slayder.valueChanged.connect(self.qiymat_ozgardi)
                self.maydon.textChanged.connect(lambda t: self.teskari.setText(t[::-1]))

                l = QVBoxLayout(self)
                for w in [self.slayder, self.qiymat, self.maydon, self.teskari]:
                    l.addWidget(w)

            def qiymat_ozgardi(self, v):          # slot: yangi qiymatni oladi
                self.qiymat.setText(f"{v}%")

        app = QApplication(sys.argv)
        d = Demo(); d.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Tugma bosilganda ~self.saqla~ metodini çaqiriş uçun töğri yozuv?", ["~btn.clicked(self.saqla)~", "~btn.clicked.connect(self.saqla)~", "~btn.connect(\"clicked\", self.saqla())~", "~btn.onClick = self.saqla~"], 1, "Signal ~connect()~ orqali slotga ulanadi; metod qavssiz uzatiladi."]
    },
    {
      t: "QMainWindow va QSS uslublar",
      s: "Menyu, asboblar paneli, holat satri va CSS-ga öxşaş uslublaş",
      b: r`
        **QMainWindow** — tayyor tuzilmaga ega asosiy oyna: menyu satri (~menuBar()~), asboblar paneli (~addToolBar()~), markaziy vidjet (~setCentralWidget()~) va holat satri (~statusBar()~).

        Menyu bandlari va asboblar paneli tugmalari **QAction** obyektlari orqali yaratiladi — bitta action bir vaqtda menyuda ham, panelda ham bölişi mumkin. ~setShortcut("Ctrl+S")~ bilan klaviatura yorliği beriladi.

        ### QSS — Qt Style Sheets
        Vidjetlar köriniş **CSS ga öxşaş** sintaksis bilan özgartiriladi: ~setStyleSheet("QPushButton { background: #2d5ea8; color: white; }")~. Holatlar ham bor: ~:hover~, ~:pressed~, ~:disabled~.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import QApplication, QMainWindow, QTextEdit, QFileDialog
        from PyQt6.QtGui import QAction

        class Muharrir(QMainWindow):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Mini muharrir")
                self.resize(640, 420)
                self.matn = QTextEdit()
                self.setCentralWidget(self.matn)

                saqla = QAction("Saqlaş", self)
                saqla.setShortcut("Ctrl+S")
                saqla.triggered.connect(self.saqla)

                fayl = self.menuBar().addMenu("Fayl")
                fayl.addAction(saqla)
                self.addToolBar("Asosiy").addAction(saqla)
                self.matn.textChanged.connect(
                    lambda: self.statusBar().showMessage(f"{len(self.matn.toPlainText())} belgi"))

            def saqla(self):
                yol, _ = QFileDialog.getSaveFileName(self, "Saqlaş", "", "Matn (*.txt)")
                if yol:
                    with open(yol, "w", encoding="utf-8") as f:
                        f.write(self.matn.toPlainText())
                    self.statusBar().showMessage("Saqlandi: " + yol, 3000)

        app = QApplication(sys.argv)
        app.setStyleSheet("""
            QMainWindow { background: #f6f3ec; }
            QTextEdit { font: 14px 'Consolas'; border: 1px solid #ccc; border-radius: 6px; }
            QToolBar QToolButton:hover { background: #ffc933; }
        """)
        m = Muharrir(); m.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["PyQt vidjetlarini uslublaş uçun qaysi usul işlatiladi?", ["~setColor()~", "~setStyleSheet()~ (QSS)", "~configure(bg=...)~", "~setTheme()~"], 1, "QSS — CSS ga öxşaş uslub jadvallari, ~setStyleSheet()~ bilan beriladi."]
    },
    {
      t: "Qt Designer va QTableWidget",
      s: "Vizual loyihalaş va jadval bilan işlaş",
      b: r`
        **Qt Designer** — interfeysni siçqonça bilan çizib loyihalaş vositasi (~pip install pyqt6-tools~ yoki Qt Creator bilan keladi). Natija ~.ui~ (XML) fayl bölib saqlanadi.

        ~.ui~ faylni işlatişning ikki usuli:
        1. **Dinamik yuklaş:** ~uic.loadUi("oyna.ui", self)~ — dastur işlayotganda;
        2. **Python kodiga aylantiriş:** ~pyuic6 oyna.ui -o oyna_ui.py~.

        **QTableWidget** — qator va ustunlardan iborat jadval:
        - ~setRowCount()~, ~setColumnCount()~, ~setHorizontalHeaderLabels()~;
        - katakni töldiriş: ~setItem(qator, ustun, QTableWidgetItem("matn"))~;
        - tanlangan qator: ~currentRow()~.

        Keyingi boblarda bu jadvalni SQLite bazasi bilan boğlaymiz.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QTableWidget, QTableWidgetItem,
                                     QPushButton, QVBoxLayout, QHeaderView)

        talabalar = [("Ali Valiyev", "ISEE-21", 85),
                     ("Zebo Karimova", "ISEE-22", 94),
                     ("Bek Toirov", "ISEE-21", 71)]

        class Jadval(QWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Talabalar")
                self.resize(520, 300)
                self.t = QTableWidget(len(talabalar), 3)
                self.t.setHorizontalHeaderLabels(["Ism", "Guruh", "Ball"])
                self.t.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Stretch)
                for i, qator in enumerate(talabalar):
                    for j, qiymat in enumerate(qator):
                        self.t.setItem(i, j, QTableWidgetItem(str(qiymat)))

                btn = QPushButton("Tanlanganni körsat")
                btn.clicked.connect(lambda: print(talabalar[self.t.currentRow()]))
                l = QVBoxLayout(self)
                l.addWidget(self.t); l.addWidget(btn)

        # Qt Designer da çizilgan oynani yuklaş:
        # from PyQt6 import uic
        # uic.loadUi("asosiy.ui", self)

        app = QApplication(sys.argv)
        j = Jadval(); j.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Qt Designer yaratgan ~.ui~ faylni dastur işlayotganda yuklaydigan funksiya?", ["~QFile.open()~", "~uic.loadUi()~", "~QDesigner.load()~", "~import oyna.ui~"], 1, "~PyQt6.uic.loadUi(\"fayl.ui\", self)~."]
    }
  ],
  quiz: [
    ["PyQt dasturida ~QApplication~ obyekti neçta bölişi kerak?", ["Har bir oyna uçun bitta", "Faqat bitta", "Kamida ikkita", "Umuman kerak emas"], 1, "Butun dastur uçun bitta ~QApplication~."],
    ["Tugma vidjeti PyQt da qanday ataladi?", ["~QButton~", "~QPushButton~", "~QClick~", "~Button~"], 1, "~QPushButton~."],
    ["Vidjetlarni vertikal joylaştiruvçi layout?", ["~QHBoxLayout~", "~QVBoxLayout~", "~QGridLayout~", "~QFormLayout~"], 1, "V — vertical."],
    ["~QLineEdit~ matni özgarganda çiqadigan signal?", ["~clicked~", "~textChanged~", "~valueChanged~", "~changed~"], 1, "~textChanged~ yangi matnni slotga uzatadi."],
    ["Signal va slot qaysi metod bilan boğlanadi?", ["~bind()~", "~connect()~", "~link()~", "~attach()~"], 1, "~signal.connect(slot)~."],
    ["~QMainWindow~ ning markaziy vidjetini belgilovçi metod?", ["~setMainWidget()~", "~setCentralWidget()~", "~addWidget()~", "~setCenter()~"], 1, "~setCentralWidget()~."],
    ["Parol maydonida belgilarni yaşiriş uçun nima qilinadi?", ["~setHidden(True)~", "~setEchoMode(QLineEdit.EchoMode.Password)~", "~setPassword()~", "~setVisible(False)~"], 1, "EchoMode Password belgilarni nuqtalarga almaştiradi."],
    ["QSS da tugma ustiga siçqonça kelgandagi uslub qanday yoziladi?", ["~QPushButton.hover~", "~QPushButton:hover~", "~QPushButton[hover]~", "~hover(QPushButton)~"], 1, "CSS dagi kabi, psevdo-holat ikki nuqta bilan."],
    ["~QTableWidget~ katagiga qiymat qöyiş usuli?", ["~t.set(i, j, \"x\")~", "~t.setItem(i, j, QTableWidgetItem(\"x\"))~", "~t[i][j] = \"x\"~", "~t.insert(i, j, \"x\")~"], 1, "Katakka ~QTableWidgetItem~ obyekti qöyiladi."],
    ["~pyuic6 oyna.ui -o oyna_ui.py~ buyruği nima qiladi?", ["Dasturni işga tuşiradi", "~.ui~ faylni Python kodiga aylantiradi", "PyQt6 ni örnatadi", "Faylni öçiradi"], 1, "pyuic6 — UI kompilyatori."]
  ]
});

;
addChapter({
  n: 11,
  title: "Köp oynali dasturlar",
  desc: "Bir neçta oyna bilan işlaş: Toplevel va QDialog, modal oynalar, oynalar orasida ma'lumot uzatiş, QStackedWidget, QTabWidget va MVC arxitekturasi.",
  lessons: [
    {
      t: "Nega köp oyna kerak?",
      s: "Asosiy oyna, dialoglar va sahifalar",
      b: r`
        Real dasturlar kamdan-kam bitta oynadan iborat böladi. Masalan, kutubxona tizimida: **kiriş oynasi** → **asosiy oyna** → «Kitob qöşiş» **dialogi** → «Sozlamalar» oynasi.

        Köp oynali interfeysning uç asosiy usuli:

        | Usul | Tavsif | Misol |
        |---|---|---|
        | **Alohida oynalar** | har biri mustaqil oyna | sozlamalar, yordam |
        | **Dialog (modal)** | asosiy oyna bloklanadi, javob kutiladi | «Saqlaşni xohlaysizmi?» |
        | **Sahifalar / tablar** | bitta oyna içida almaşadigan sahifalar | örnatiş ustasi, brauzer tablari |

        **Modal** oyna oçiq turganda foydalanuvçi asosiy oyna bilan işlay olmaydi. **Modal bölmagan** (modeless) oyna esa asosiy oyna bilan parallel işlaydi (masalan, «Qidiriş» oynasi).

        > Bu bobdagi misollar ham GUI — ularni kompyuteringizda işga tuşiring.
      `,
      code: r`
        # Köp oynali dastur tuzilmasi (sxema)
        #
        #   KirishOynasi  --(login töğri)-->  AsosiyOyna
        #                                      |-- KitobQoshishDialogi (modal)
        #                                      |-- SozlamalarOynasi   (modeless)
        #                                      '-- HisobotSahifasi    (tab)
        #
        # Har bir oyna — alohida sinf, alohida faylda:
        #   kirish.py, asosiy.py, dialoglar.py, sozlamalar.py, main.py
      `,
      norun: true,
      check: ["Modal oynaning asosiy xususiyati nima?", ["U har doim katta böladi", "U oçiq turganda asosiy oyna bilan işlab bölmaydi", "U avtomatik yopiladi", "Uni faqat bir marta oçiş mumkin"], 1, "Modal dialog javob berilmagunça asosiy oynani bloklaydi."]
    },
    {
      t: "Tkinter: Toplevel oynalar",
      s: "Ikkinçi oyna, grab_set va ma'lumot qaytariş",
      b: r`
        Tkinterda qöşimça oyna ~tk.Toplevel(oyna)~ bilan yaratiladi. **Ikkinçi ~tk.Tk()~ yaratmang** — dasturda faqat bitta ~Tk~ bölişi kerak.

        Toplevelni **modal** qiliş:
        - ~dialog.transient(oyna)~ — asosiy oyna ustida turadi;
        - ~dialog.grab_set()~ — barça hodisalarni özida uşlaydi;
        - ~oyna.wait_window(dialog)~ — dialog yopilgunça kutadi.

        Dialogdan natija qaytariş uçun köpinça dialog **sinf** sifatida yoziladi va natija atributda saqlanadi (~self.natija~).
      `,
      code: r`
        import tkinter as tk

        class IsmDialogi(tk.Toplevel):
            def __init__(self, ota):
                super().__init__(ota)
                self.title("Yangi talaba")
                self.natija = None
                tk.Label(self, text="Ism:").pack(padx=20, pady=(15, 0))
                self.e = tk.Entry(self, width=25)
                self.e.pack(padx=20, pady=5)
                self.e.focus()
                tk.Button(self, text="OK", command=self.ok).pack(pady=10)
                self.transient(ota)        # ota oyna ustida
                self.grab_set()            # modal

            def ok(self):
                self.natija = self.e.get()
                self.destroy()

        oyna = tk.Tk()
        oyna.title("Asosiy oyna")
        royxat = tk.Listbox(oyna, width=30)
        royxat.pack(padx=15, pady=10)

        def qoshish():
            d = IsmDialogi(oyna)
            oyna.wait_window(d)            # dialog yopilgunça kutiş
            if d.natija:
                royxat.insert(tk.END, d.natija)

        tk.Button(oyna, text="Talaba qöşiş...", command=qoshish).pack(pady=(0, 15))
        oyna.mainloop()
      `,
      norun: true,
      check: ["Tkinterda qöşimça (ikkinçi) oyna qanday yaratiladi?", ["Yana bir ~tk.Tk()~", "~tk.Toplevel(oyna)~", "~tk.Window()~", "~oyna.new()~"], 1, "Dasturda bitta ~Tk~, qolgan oynalar ~Toplevel~ böladi."]
    },
    {
      t: "PyQt: QDialog va oynalar orasida ma'lumot",
      s: "exec(), accept/reject va signallar orqali uzatiş",
      b: r`
        PyQt da dialog oynalar ~QDialog~ dan meros oladi.
        - ~dialog.exec()~ — **modal** oçadi va natija qaytaradi (~Accepted~ yoki ~Rejected~);
        - ~dialog.show()~ — modal bölmagan holda oçadi;
        - dialog içida ~self.accept()~ (OK) yoki ~self.reject()~ (Bekor) çaqiriladi.

        ~QDialogButtonBox~ — standart OK/Cancel tugmalari töplami.

        ### Ma'lumot uzatiş usullari
        1. **Konstruktor orqali:** ~TahrirDialogi(self, talaba)~ — dialogga boşlanğiç ma'lumot beriş;
        2. **Metod orqali:** dialog yopilgandan keyin ~dialog.malumot()~ ni çaqiriş;
        3. **Signal orqali:** dialog ~pyqtSignal~ çiqaradi, asosiy oyna uni tinglaydi — modal bölmagan oynalar uçun eng yaxşi usul.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QMainWindow, QDialog, QLineEdit, QSpinBox,
                                     QFormLayout, QDialogButtonBox, QListWidget, QPushButton,
                                     QVBoxLayout, QWidget)

        class TalabaDialogi(QDialog):
            def __init__(self, ota=None, ism="", ball=0):
                super().__init__(ota)
                self.setWindowTitle("Talaba ma'lumotlari")
                self.ism = QLineEdit(ism)
                self.ball = QSpinBox(); self.ball.setRange(0, 100); self.ball.setValue(ball)
                tugmalar = QDialogButtonBox(QDialogButtonBox.StandardButton.Ok |
                                            QDialogButtonBox.StandardButton.Cancel)
                tugmalar.accepted.connect(self.accept)
                tugmalar.rejected.connect(self.reject)
                f = QFormLayout(self)
                f.addRow("Ism:", self.ism); f.addRow("Ball:", self.ball); f.addRow(tugmalar)

            def malumot(self):
                return self.ism.text(), self.ball.value()

        class Asosiy(QMainWindow):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Guruh jurnali")
                self.royxat = QListWidget()
                btn = QPushButton("Qöşiş...")
                btn.clicked.connect(self.qosh)
                w = QWidget(); l = QVBoxLayout(w)
                l.addWidget(self.royxat); l.addWidget(btn)
                self.setCentralWidget(w)

            def qosh(self):
                d = TalabaDialogi(self)
                if d.exec() == QDialog.DialogCode.Accepted:     # modal
                    ism, ball = d.malumot()
                    self.royxat.addItem(f"{ism} — {ball}")

        app = QApplication(sys.argv)
        a = Asosiy(); a.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["~QDialog~ ni **modal** holda oçuvçi metod?", ["~show()~", "~exec()~", "~open_modal()~", "~raise_()~"], 1, "~exec()~ dialog yopilgunça kutadi va natija qaytaradi."]
    },
    {
      t: "QStackedWidget va QTabWidget",
      s: "Bitta oyna içida bir neçta sahifa",
      b: r`
        Ba'zan yangi oyna oçiş örniga, bitta oyna içida **sahifalarni almaştiriş** qulayroq.

        **QStackedWidget** — sahifalar ustma-ust taxlangan, bir vaqtda faqat bittasi körinadi. ~setCurrentIndex(i)~ bilan almaştiriladi. Kiriş → asosiy sahifa ötişi, örnatiş ustasi (wizard) uçun mos.

        **QTabWidget** — yuqorida tablar, har bir tab — alohida sahifa. ~addTab(vidjet, "Nomi")~. Sozlamalar oynasi, köp bölimli formalar uçun mos.

        **QSplitter** — ikki panelni orasidagi çiziqni surib, öçamini özgartiriş imkonini beradi.
      `,
      code: r`
        import sys
        from PyQt6.QtWidgets import (QApplication, QWidget, QStackedWidget, QTabWidget, QLabel,
                                     QLineEdit, QPushButton, QVBoxLayout)

        class Ilova(QStackedWidget):
            def __init__(self):
                super().__init__()
                self.setWindowTitle("Kiriş va asosiy sahifa")
                self.resize(420, 260)

                # 0-sahifa: kiriş
                kirish = QWidget(); k = QVBoxLayout(kirish)
                self.login = QLineEdit(placeholderText="Login")
                btn = QPushButton("Kiriş")
                btn.clicked.connect(self.kir)
                k.addWidget(QLabel("Tizimga kiring")); k.addWidget(self.login); k.addWidget(btn)

                # 1-sahifa: tablar
                tablar = QTabWidget()
                tablar.addTab(QLabel("Bugungi darslar röyxati"), "Boş sahifa")
                tablar.addTab(QLabel("Baholar jadvali"), "Baholar")
                tablar.addTab(QLabel("Profil sozlamalari"), "Sozlamalar")

                self.addWidget(kirish)      # indeks 0
                self.addWidget(tablar)      # indeks 1

            def kir(self):
                if self.login.text():
                    self.setWindowTitle("Xuş kelibsiz, " + self.login.text())
                    self.setCurrentIndex(1)

        app = QApplication(sys.argv)
        i = Ilova(); i.show()
        sys.exit(app.exec())
      `,
      norun: true,
      check: ["Bir vaqtda faqat bitta sahifa körinadigan, ustma-ust taxlangan konteyner?", ["~QTabWidget~", "~QStackedWidget~", "~QSplitter~", "~QGroupBox~"], 1, "~QStackedWidget~ sahifalarni ~setCurrentIndex()~ bilan almaştiradi."]
    },
    {
      t: "MVC arxitekturasi",
      s: "Ma'lumot, köriniş va boşqaruvni ajratiş",
      b: r`
        Dastur kattalaşgan sari GUI kodi, ma'lumotlar bilan işlaş va biznes mantiq aralaşib ketadi. **MVC** (Model–View–Controller) bularni ajratadi:

        | Qism | Vazifasi | Misol |
        |---|---|---|
        | **Model** | ma'lumotlar va ular ustidagi amallar | ~TalabaModel~: qöşiş, öçiriş, saqlaş |
        | **View** | foydalanuvçiga körsatiş (GUI) | oyna, jadval, tugmalar |
        | **Controller** | View dagi hodisani Model ga yetkazadi | «Qöşiş» bosildi → ~model.qosh()~ |

        Afzalliklari:
        - Model ni GUI siz test qiliş mumkin (15-bob);
        - Tkinter örniga PyQt ga ötganda faqat View özgaradi;
        - jamoada har kim öz qismida işlaydi.

        Quyidagi Model qismi GUI ga boğliq emas, şuning uçun uni **brauzerda işga tuşira olasiz**.
      `,
      code: r`
        # MODEL — GUI dan mustaqil
        class TalabaModel:
            def __init__(self):
                self._talabalar = []
                self._kuzatuvchilar = []        # model özgarsa xabar olinadiganlar

            def kuzat(self, funksiya):
                self._kuzatuvchilar.append(funksiya)

            def _xabar_ber(self):
                for f in self._kuzatuvchilar:
                    f(self._talabalar)

            def qosh(self, ism, ball):
                if not ism or not 0 <= ball <= 100:
                    raise ValueError("Ism böş yoki ball notöğri")
                self._talabalar.append({"ism": ism, "ball": ball})
                self._xabar_ber()

            def ortaça(self):
                if not self._talabalar:
                    return 0
                return sum(t["ball"] for t in self._talabalar) / len(self._talabalar)

        # VIEW örniga hozirça oddiy konsol "köriniş"
        def konsol_view(talabalar):
            print("Jadval yangilandi:", [t["ism"] for t in talabalar])

        # CONTROLLER
        model = TalabaModel()
        model.kuzat(konsol_view)
        for ism, ball in [("Ali", 85), ("Zebo", 94), ("Bek", 71)]:
            model.qosh(ism, ball)
        print("Örtaça:", round(model.ortaça(), 1))
        try:
            model.qosh("", 50)
        except ValueError as e:
            print("Controller xatoni uşladi:", e)
      `,
      check: ["MVC da ma'lumotlarni saqlaş va ular ustidagi amallar qaysi qismga tegişli?", ["View", "Controller", "Model", "Router"], 2, "Model — ma'lumotlar va biznes mantiq."]
    }
  ],
  quiz: [
    ["Modal bölmagan (modeless) oyna qanday işlaydi?", ["Asosiy oynani bloklaydi", "Asosiy oyna bilan parallel işlaş mumkin", "Faqat bir soniya körinadi", "Uni yopib bölmaydi"], 1, "Modeless oyna asosiy oynani bloklamaydi."],
    ["Tkinterda Toplevel oynani modal qiluvçi metod?", ["~modal()~", "~grab_set()~", "~lock()~", "~focus()~"], 1, "~grab_set()~ barça hodisalarni şu oynaga yönaltiradi."],
    ["Nega Tkinter dasturida ikkita ~tk.Tk()~ yaratmaslik kerak?", ["Bu ruxsat etilmagan sintaksis", "Ikki alohida Tcl interpretator yaratilib, özgaruvçilar va rasmlar notöğri işlaydi", "Ikkinçisi körinmaydi", "Dastur sekinlaşadi xolos"], 1, "Bitta ~Tk~ + kerakli miqdorda ~Toplevel~ — töğri yondaşuv."],
    ["~QDialog~ içida «OK» bosilganda qaysi metod çaqiriladi?", ["~self.close()~", "~self.accept()~", "~self.ok()~", "~self.done()~"], 1, "~accept()~ dialogni ~Accepted~ natija bilan yopadi."],
    ["~d.exec() == QDialog.DialogCode.Accepted~ tekşiruvi nimani bildiradi?", ["Dialog oçildimi", "Foydalanuvçi OK ni bosdimi", "Dialogda xato bormi", "Dialog modal emasmi"], 1, "~exec()~ foydalanuvçi tanlovini qaytaradi."],
    ["Tablar bilan sahifalarni almaştiruvçi vidjet?", ["~QStackedWidget~", "~QTabWidget~", "~QListWidget~", "~QFrame~"], 1, "~QTabWidget.addTab(sahifa, \"Nom\")~."],
    ["Modal bölmagan oynadan asosiy oynaga ma'lumot uzatişning eng mos usuli?", ["Global özgaruvçi", "Öz signali (~pyqtSignal~)", "Faylga yozib öqiş", "~print()~"], 1, "Signal–slot oynalarni bir-biriga qattiq boğlamasdan ma'lumot uzatadi."],
    ["MVC da «View» ning vazifasi?", ["Ma'lumotlarni saqlaş", "Ma'lumotlarni foydalanuvçiga körsatiş", "Bazaga ulaniş", "Testlaş"], 1, "View — interfeys qismi."],
    ["MVC ning asosiy afzalligi?", ["Kod qisqaradi", "Qismlar ajratiladi: test qiliş va özgartiriş osonlaşadi", "Dastur tezroq işlaydi", "GUI kerak bölmaydi"], 1, "Mas'uliyatlar ajratilgani uçun har bir qismni alohida özgartiriş va test qiliş mumkin."],
    ["Tkinterda dialog yopilgunça kodni töxtatib turuvçi metod?", ["~oyna.wait_window(d)~", "~d.exec()~", "~time.sleep()~", "~d.join()~"], 0, "~wait_window~ oyna yöq qilingunça kutadi."]
  ]
});

;
addChapter({
  n: 12,
  title: "Ma'lumotlar bazasi: SQLite",
  desc: "Relyatsion bazalar, SQL asoslari va sqlite3 moduli: jadval yaratiş, CRUD amallari, parametrli sörovlar, filtrlaş, saralaş va agregat funksiyalar.",
  lessons: [
    {
      t: "Ma'lumotlar bazasi va SQL",
      s: "Relyatsion model, jadval, kalitlar",
      b: r`
        Fayllar oddiy ma'lumot uçun yetarli, lekin minglab yozuvlarni tez qidiriş, bir vaqtda köp foydalanuvçi bilan işlaş va ma'lumotlar yaxlitligini saqlaş uçun **ma'lumotlar bazasi** (MB) kerak.

        **Relyatsion MB** ma'lumotlarni **jadvallarda** saqlaydi:
        - **qator** (yozuv) — bitta obyekt, masalan bitta talaba;
        - **ustun** (maydon) — xususiyat: ism, guruh, ball;
        - **birlamçi kalit** (PRIMARY KEY) — har bir qatorni yagona aniqlovçi ustun (~id~);
        - **taşqi kalit** (FOREIGN KEY) — boşqa jadvalga havola (13-bob).

        **SQL** (Structured Query Language) — MB bilan muloqot tili. Asosiy buyruqlar **CRUD** deb ataladi:

        | Amal | SQL |
        |---|---|
        | **C**reate — yaratiş | ~INSERT~ |
        | **R**ead — öqiş | ~SELECT~ |
        | **U**pdate — yangilaş | ~UPDATE~ |
        | **D**elete — öçiriş | ~DELETE~ |

        **SQLite** — server talab qilmaydigan, bitta faylda saqlanadigan yengil MB. Python bilan birga ~sqlite3~ moduli sifatida keladi. Brauzerdagi misollarimiz töliq işlaydi!
      `,
      code: r`
        import sqlite3

        print("SQLite versiyasi:", sqlite3.sqlite_version)

        conn = sqlite3.connect(":memory:")     # xotirada vaqtinçalik baza
        cur = conn.cursor()
        cur.execute("SELECT 2 + 3, upper('kiut'), date('now')")
        print(cur.fetchone())
        conn.close()
      `,
      check: ["CRUD dagi «R» ga mos SQL buyruği?", ["~READ~", "~SELECT~", "~RETURN~", "~GET~"], 1, "Ma'lumotni öqiş ~SELECT~ bilan bajariladi."]
    },
    {
      t: "Ulaniş va jadval yaratiş",
      s: "connect, cursor, CREATE TABLE, ma'lumot turlari",
      b: r`
        Bazada işlaş bosqiçlari:
        1. ~conn = sqlite3.connect("kiut.db")~ — baza fayliga ulaniş (fayl bölmasa yaratiladi);
        2. ~cur = conn.cursor()~ — sörovlarni bajaruvçi kursor;
        3. ~cur.execute("SQL...")~ — sörov bajariş;
        4. ~conn.commit()~ — özgarişlarni saqlaş;
        5. ~conn.close()~ — ulanişni yopiş.

        ### SQLite ma'lumot turlari
        | Tur | Ma'nosi |
        |---|---|
        | ~INTEGER~ | butun son |
        | ~REAL~ | haqiqiy son |
        | ~TEXT~ | matn |
        | ~BLOB~ | binar ma'lumot |
        | ~NULL~ | qiymat yöq |

        Çeklovlar: ~PRIMARY KEY AUTOINCREMENT~, ~NOT NULL~, ~UNIQUE~, ~DEFAULT~, ~CHECK(ball BETWEEN 0 AND 100)~.

        ~CREATE TABLE IF NOT EXISTS~ — jadval allaqaçon bölsa, xato bermaydi.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()

        cur.execute("""
            CREATE TABLE IF NOT EXISTS talabalar (
                id      INTEGER PRIMARY KEY AUTOINCREMENT,
                ism     TEXT NOT NULL,
                guruh   TEXT NOT NULL,
                ball    INTEGER CHECK(ball BETWEEN 0 AND 100),
                email   TEXT UNIQUE
            )
        """)
        conn.commit()

        # Jadval tuzilmasini köriş
        for ustun in cur.execute("PRAGMA table_info(talabalar)"):
            print(ustun[1], ustun[2], "NOT NULL" if ustun[3] else "")

        print(cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())
        conn.close()
      `,
      check: ["Özgarişlarni bazaga doimiy saqlaydigan metod?", ["~conn.save()~", "~conn.commit()~", "~cur.execute(\"SAVE\")~", "~conn.close()~"], 1, "~commit()~ tranzaksiyani tasdiqlaydi."]
    },
    {
      t: "INSERT va parametrli sörovlar",
      s: "Ma'lumot qöşiş va SQL injeksiyadan himoya",
      b: r`
        Ma'lumot ~INSERT INTO jadval (ustunlar) VALUES (...)~ bilan qöşiladi.

        Qiymatlarni sörovga **heç qaçon f-string yoki ~+~ bilan qöşmang!** Buning örniga **parametrli sörov** işlating: qiymat örniga ~?~ yoziladi, qiymatlar esa alohida kortej sifatida uzatiladi:

        ~cur.execute("INSERT INTO t (ism) VALUES (?)", (ism,))~

        !> **SQL injeksiya:** foydalanuvçi ism örniga ~'; DROP TABLE talabalar; --~ kabi matn kiritsa va u sörovga töğridan-töğri qöşilsa, baza buzib taşlanişi mumkin. Parametrli sörov bunga mutlaqo yöl qöymaydi.

        - ~executemany()~ — bir sörovni köp qiymatlar bilan bajaradi;
        - ~cur.lastrowid~ — oxirgi qöşilgan qatorning ~id~ si;
        - nomlangan parametrlar: ~:ism~ va luğat.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh TEXT, ball INTEGER)")

        cur.execute("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)",
                    ("Ali Valiyev", "ISEE-21", 85))
        print("Yangi id:", cur.lastrowid)

        royxat = [("Zebo Karimova", "ISEE-22", 94),
                  ("Bek Toirov", "ISEE-21", 71),
                  ("Lola Rahimova", "ISEE-22", 88),
                  ("Jasur Qodirov", "ISEE-21", 59)]
        cur.executemany("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)", royxat)

        cur.execute("INSERT INTO talabalar (ism, guruh, ball) VALUES (:ism, :g, :b)",
                    {"ism": "Malika Usmonova", "g": "ISEE-22", "b": 97})
        conn.commit()

        # Xavfli matn ham oddiy ism sifatida saqlanadi — injeksiya işlamaydi
        cur.execute("INSERT INTO talabalar (ism) VALUES (?)", ("'); DROP TABLE talabalar; --",))
        print("Jami qatorlar:", cur.execute("SELECT COUNT(*) FROM talabalar").fetchone()[0])
        conn.close()
      `,
      check: ["Foydalanuvçi kiritgan qiymatni SQL sörovga xavfsiz qöşiş usuli?", ["~f\"... VALUES ('{ism}')\"~", "~\"... VALUES ('\" + ism + \"')\"~", "~execute(\"... VALUES (?)\", (ism,))~", "~ism.replace(\"'\", \"\")~ qilib qöşiş"], 2, "Parametrli sörov (~?~) SQL injeksiyadan himoya qiladi."]
    },
    {
      t: "SELECT: öqiş, filtrlaş, saralaş",
      s: "WHERE, LIKE, ORDER BY, LIMIT, fetch metodlari",
      b: r`
        ~SELECT ustunlar FROM jadval WHERE şart ORDER BY ustun LIMIT n~

        | Qism | Vazifasi | Misol |
        |---|---|---|
        | ~WHERE~ | filtr | ~ball >= 80 AND guruh = 'ISEE-21'~ |
        | ~LIKE~ | matn naqşi (~%~ — istalgan belgilar) | ~ism LIKE 'A%'~ |
        | ~IN~, ~BETWEEN~ | röyxat / oraliq | ~ball BETWEEN 60 AND 80~ |
        | ~ORDER BY~ | saralaş (~ASC~ / ~DESC~) | ~ORDER BY ball DESC~ |
        | ~LIMIT~ | natijalar soni | ~LIMIT 3~ |

        Natijalarni oliş:
        - ~fetchone()~ — bitta qator (kortej) yoki ~None~;
        - ~fetchall()~ — barça qatorlar röyxati;
        - ~fetchmany(n)~ — ~n~ ta qator;
        - kursorning özi böylab ~for~ sikli.

        ~conn.row_factory = sqlite3.Row~ qilinsa, qatorlarga ustun nomi bilan murojaat qiliş mumkin: ~qator["ism"]~.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO talabalar (ism, guruh, ball) VALUES (?, ?, ?)", [
            ("Ali", "ISEE-21", 85), ("Zebo", "ISEE-22", 94), ("Bek", "ISEE-21", 71),
            ("Aziza", "ISEE-22", 88), ("Jasur", "ISEE-21", 59), ("Anvar", "ISEE-22", 77)])

        print("— 80 dan yuqori, kamayiş tartibida:")
        for q in cur.execute("SELECT ism, ball FROM talabalar WHERE ball > 80 ORDER BY ball DESC"):
            print(f"  {q['ism']:<6} {q['ball']}")

        print("— 'A' bilan boşlanadiganlar:",
              [q["ism"] for q in cur.execute("SELECT ism FROM talabalar WHERE ism LIKE 'A%'")])

        guruh = "ISEE-21"
        eng = cur.execute("SELECT ism, ball FROM talabalar WHERE guruh = ? ORDER BY ball DESC LIMIT 1",
                          (guruh,)).fetchone()
        print(f"— {guruh} birinçisi: {eng['ism']} ({eng['ball']})")

        print("— Top 3:", [tuple(q) for q in cur.execute(
            "SELECT ism, ball FROM talabalar ORDER BY ball DESC LIMIT 3")])
      `,
      check: ["~ism LIKE 'S%'~ şarti qaysi ismlarni topadi?", ["Faqat «S» ismini", "«S» bilan tugaydigan ismlarni", "«S» bilan boşlanadigan ismlarni", "«S» harfi yöq ismlarni"], 2, "~%~ — istalgan belgilar ketma-ketligi; ~'S%'~ — S bilan boşlanadi."]
    },
    {
      t: "UPDATE va DELETE",
      s: "Yangilaş, öçiriş va rowcount",
      b: r`
        - ~UPDATE jadval SET ustun = qiymat WHERE şart~ — yangilaş;
        - ~DELETE FROM jadval WHERE şart~ — öçiriş.

        !> **WHERE ni unutmang!** ~UPDATE talabalar SET ball = 0~ yoki ~DELETE FROM talabalar~ şartsiz yozilsa, **barça qatorlar** özgaradi yoki öçib ketadi.

        ~cur.rowcount~ — oxirgi sörov neçta qatorga ta'sir qilganini körsatadi. Bu orqali, masalan, «bunday id li talaba topilmadi» xabarini beriş mumkin.

        +> Muhim öçirişlarni bajarişdan oldin xuddi şu ~WHERE~ bilan ~SELECT~ qilib, qaysi qatorlar ta'sirlanişini tekşirib oling.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO talabalar (ism, ball) VALUES (?, ?)",
                        [("Ali", 85), ("Zebo", 94), ("Bek", 55), ("Jasur", 48)])

        def korsat(sarlavha):
            print(sarlavha, cur.execute("SELECT id, ism, ball FROM talabalar").fetchall())

        korsat("Boşida:  ")

        cur.execute("UPDATE talabalar SET ball = ball + 5 WHERE ball < 60")
        print("Bonus olganlar soni:", cur.rowcount)
        korsat("Bonusdan keyin:")

        cur.execute("DELETE FROM talabalar WHERE ball < 55")
        print("Öçirildi:", cur.rowcount)

        cur.execute("UPDATE talabalar SET ism = ? WHERE id = ?", ("Ali Valiyev", 1))
        cur.execute("DELETE FROM talabalar WHERE id = ?", (99,))
        if cur.rowcount == 0:
            print("id=99 li talaba topilmadi")
        conn.commit()
        korsat("Oxirida: ")
      `,
      check: ["~DELETE FROM talabalar~ (WHERE siz) nima qiladi?", ["Heç narsa", "Birinçi qatorni öçiradi", "Barça qatorlarni öçiradi", "Jadvalni xato bilan töxtatadi"], 2, "Şartsiz DELETE jadvaldagi barça qatorlarni öçiradi."]
    },
    {
      t: "Agregat funksiyalar va GROUP BY",
      s: "COUNT, SUM, AVG, MIN, MAX, HAVING",
      b: r`
        **Agregat funksiyalar** köp qatordan bitta natija hisoblaydi:

        | Funksiya | Natija |
        |---|---|
        | ~COUNT(*)~ | qatorlar soni |
        | ~SUM(ustun)~ | yiğindi |
        | ~AVG(ustun)~ | örtaça |
        | ~MIN~ / ~MAX~ | eng kiçik / eng katta |

        **GROUP BY** qatorlarni guruhlarga ajratib, agregatni har bir guruh uçun alohida hisoblaydi: «har bir guruhning örtaça bali».

        **HAVING** — guruhlangan natijalarni filtrlaydi. Farqi: ~WHERE~ guruhlaşdan **oldin** qatorlarni, ~HAVING~ guruhlaşdan **keyin** guruhlarni filtrlaydi.

        ~AS~ — ustunga taxallus beriş: ~AVG(ball) AS ortaça~.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        cur = conn.cursor()
        cur.execute("CREATE TABLE baholar (talaba TEXT, guruh TEXT, fan TEXT, ball INTEGER)")
        cur.executemany("INSERT INTO baholar VALUES (?, ?, ?, ?)", [
            ("Ali", "ISEE-21", "Python", 85), ("Ali", "ISEE-21", "Fizika", 70),
            ("Bek", "ISEE-21", "Python", 62), ("Bek", "ISEE-21", "Fizika", 58),
            ("Zebo", "ISEE-22", "Python", 96), ("Zebo", "ISEE-22", "Fizika", 91),
            ("Lola", "ISEE-22", "Python", 79), ("Lola", "ISEE-22", "Fizika", 84)])

        print(cur.execute("SELECT COUNT(*), AVG(ball), MIN(ball), MAX(ball) FROM baholar").fetchone())

        print("\nGuruhlar böyiça:")
        for g, n, avg in cur.execute("""
                SELECT guruh, COUNT(DISTINCT talaba), ROUND(AVG(ball), 1) AS ortaça
                FROM baholar GROUP BY guruh ORDER BY ortaça DESC"""):
            print(f"  {g}: {n} talaba, örtaça {avg}")

        print("\nÖrtaçasi 75 dan yuqori talabalar:")
        for t, avg in cur.execute("""
                SELECT talaba, AVG(ball) FROM baholar
                GROUP BY talaba HAVING AVG(ball) > 75"""):
            print(f"  {t}: {avg}")
      `,
      check: ["Guruhlaşdan **keyin** guruhlarni filtrlovçi kalit söz?", ["~WHERE~", "~HAVING~", "~FILTER~", "~ORDER BY~"], 1, "~WHERE~ — qatorlarni, ~HAVING~ — guruhlarni filtrlaydi."]
    },
    {
      t: "Xavfsiz işlaş va loyiha",
      s: "with, tranzaksiya, xatolar va kontaktlar kitobi",
      b: r`
        ~with sqlite3.connect(...) as conn:~ bloki **tranzaksiyani** boşqaradi: blok xatosiz tugasa ~commit~, xato bölsa ~rollback~ (barça özgarişlar bekor qilinadi) avtomatik bajariladi.

        !> ~with~ bloki ulanişni **yopmaydi** — faqat tranzaksiyani boşqaradi. Ulanişni ~conn.close()~ bilan yoki ~contextlib.closing()~ orqali yoping.

        Tez-tez uçraydigan xatolar:
        - ~sqlite3.IntegrityError~ — ~UNIQUE~, ~NOT NULL~ yoki ~CHECK~ çeklovi buzildi;
        - ~sqlite3.OperationalError~ — SQL sintaksis xatosi yoki jadval topilmadi.

        Quyida barçasini birlaştirgan kiçik **kontaktlar kitobi** — funksiyalarga ajratilgan CRUD.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.execute("""CREATE TABLE kontaktlar (
            id INTEGER PRIMARY KEY, ism TEXT NOT NULL, telefon TEXT UNIQUE NOT NULL)""")

        def qosh(ism, tel):
            try:
                with conn:                                   # commit / rollback
                    conn.execute("INSERT INTO kontaktlar (ism, telefon) VALUES (?, ?)", (ism, tel))
                print("✓ Qöşildi:", ism)
            except sqlite3.IntegrityError as e:
                print("✗ Qöşilmadi:", ism, "—", e)

        def qidir(soz):
            return conn.execute("SELECT ism, telefon FROM kontaktlar WHERE ism LIKE ?",
                                (f"%{soz}%",)).fetchall()

        def ochir(tel):
            with conn:
                n = conn.execute("DELETE FROM kontaktlar WHERE telefon = ?", (tel,)).rowcount
            print("Öçirildi" if n else "Topilmadi", tel)

        qosh("Ali Valiyev", "+998901112233")
        qosh("Aziza Karimova", "+998935554433")
        qosh("Ali Boşqa", "+998901112233")                  # telefon takror -> xato
        qosh(None, "+998971234567")                          # NOT NULL -> xato

        print("Qidiriş 'ali':", qidir("ali"))
        ochir("+998935554433")
        print("Hammasi:", conn.execute("SELECT * FROM kontaktlar").fetchall())
        conn.close()
      `,
      check: ["~UNIQUE~ çeklovi buzilganda qaysi xato çiqadi?", ["~sqlite3.OperationalError~", "~sqlite3.IntegrityError~", "~ValueError~", "~KeyError~"], 1, "Ma'lumotlar yaxlitligi çeklovlari buzilsa ~IntegrityError~."]
    }
  ],
  quiz: [
    ["SQLite ning asosiy xususiyati?", ["Alohida server kerak", "Butun baza bitta faylda, server kerak emas", "Faqat Linuxda işlaydi", "Faqat bulutda işlaydi"], 1, "SQLite — serversiz, faylga asoslangan MB."],
    ["Har bir qatorni yagona aniqlovçi ustun nima deyiladi?", ["Taşqi kalit", "Birlamçi kalit (PRIMARY KEY)", "Indeks", "Ustun nomi"], 1, "PRIMARY KEY — takrorlanmaydigan identifikator."],
    ["~cur.fetchone()~ natija topilmasa nima qaytaradi?", ["Böş röyxat", "~None~", "~0~", "Xatolik"], 1, "Qator bölmasa ~None~."],
    ["Natijalarni kamayiş tartibida saralaş?", ["~ORDER BY ball~", "~ORDER BY ball DESC~", "~SORT ball DOWN~", "~GROUP BY ball~"], 1, "~DESC~ — descending (kamayiş)."],
    ["~SELECT COUNT(*) FROM t~ nima qaytaradi?", ["Ustunlar soni", "Qatorlar soni", "Jadvallar soni", "Birinçi qator"], 1, "~COUNT(*)~ — qatorlar soni."],
    ["Parametrli sörovning asosiy foydasi?", ["Sörov qisqaradi", "SQL injeksiyadan himoya qiladi", "Bazani tezlaştiradi", "Jadvalni avtomatik yaratadi"], 1, "Qiymatlar SQL kodi sifatida talqin qilinmaydi."],
    ["Bir sörovni köp qiymatlar töplami bilan bajaradigan metod?", ["~execute()~", "~executemany()~", "~executeall()~", "~runmany()~"], 1, "~executemany(sql, royxat)~."],
    ["Kod nima çiqaradi?\ncur.execute(\"UPDATE t SET x = 1 WHERE id > 100\")\nprint(cur.rowcount)\n# jadvalda faqat 5 ta qator bor, id 1..5", ["5", "0", "1", "~None~"], 1, "Şartga mos qator yöq, şuning uçun 0 ta qator yangilandi."],
    ["~GROUP BY guruh~ nima qiladi?", ["Guruh ustunini öçiradi", "Bir xil guruhli qatorlarni birlaştirib, agregatni har biri uçun hisoblaydi", "Guruh böyiça saralaydi xolos", "Yangi jadval yaratadi"], 1, "GROUP BY agregat funksiyalar bilan işlatiladi."],
    ["~with conn:~ bloki içida xato yuz bersa nima böladi?", ["Özgarişlar saqlanadi", "Özgarişlar bekor qilinadi (rollback)", "Baza öçiriladi", "Ulaniş qayta oçiladi"], 1, "Tranzaksiya rollback qilinadi."]
  ]
});

;
addChapter({
  n: 13,
  title: "MB: boğlanişlar, GUI va ORM",
  desc: "Jadvallar orasidagi boğlanişlar, taşqi kalitlar, JOIN turlari, normallaştiriş, MB ni GUI bilan boğlaş va ORM (SQLAlchemy) bilan tanişuv.",
  lessons: [
    {
      t: "Jadvallar orasidagi boğlanişlar",
      s: "Birga-bir, birga-köp, köpga-köp va FOREIGN KEY",
      b: r`
        Barça ma'lumotni bitta jadvalga yoziş takrorlanişga olib keladi: har bir baho qatorida talabaning ismi, guruhi, telefoni qayta-qayta yoziladi. Yeçim — ma'lumotlarni **bir neçta boğlangan jadvalga** ajratiş.

        | Boğlaniş | Ma'nosi | Misol |
        |---|---|---|
        | **1 : 1** | bitta yozuvga bitta yozuv | talaba ↔ talaba guvohnomasi |
        | **1 : N** | bitta yozuvga köp yozuv | guruh → talabalar |
        | **N : M** | köp yozuvga köp yozuv | talabalar ↔ fanlar (oraliq jadval orqali) |

        **Taşqi kalit** (FOREIGN KEY) — boşqa jadvalning birlamçi kalitiga havola: ~guruh_id INTEGER REFERENCES guruhlar(id)~. U mavjud bölmagan guruhga talaba qöşişga yöl qöymaydi.

        !> SQLite da taşqi kalit tekşiruvi standart holatda **öçiq**. Har bir ulanişda ~PRAGMA foreign_keys = ON~ ni yoqing.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.execute("PRAGMA foreign_keys = ON")
        conn.executescript("""
            CREATE TABLE guruhlar (
                id   INTEGER PRIMARY KEY,
                nomi TEXT UNIQUE NOT NULL
            );
            CREATE TABLE talabalar (
                id       INTEGER PRIMARY KEY,
                ism      TEXT NOT NULL,
                guruh_id INTEGER REFERENCES guruhlar(id)
            );
            INSERT INTO guruhlar (nomi) VALUES ('ISEE-21'), ('ISEE-22');
            INSERT INTO talabalar (ism, guruh_id) VALUES ('Ali', 1), ('Zebo', 2), ('Bek', 1);
        """)
        print(conn.execute("SELECT * FROM talabalar").fetchall())

        try:
            conn.execute("INSERT INTO talabalar (ism, guruh_id) VALUES ('Sardor', 99)")
        except sqlite3.IntegrityError as e:
            print("Rad etildi:", e)
      `,
      check: ["«Guruh — talabalar» boğlanişi qaysi turga kiradi?", ["1 : 1", "1 : N", "N : M", "Boğlaniş yöq"], 1, "Bitta guruhda köp talaba, har bir talaba bitta guruhda."]
    },
    {
      t: "INNER JOIN",
      s: "Ikki jadvalni birlaştirib öqiş",
      b: r`
        Ma'lumotlar bir neçta jadvalga ajratilgandan keyin ularni birga körsatiş uçun **JOIN** işlatiladi:

        ~SELECT t.ism, g.nomi FROM talabalar t JOIN guruhlar g ON t.guruh_id = g.id~

        - ~t~ va ~g~ — jadvallar uçun qisqa taxallus;
        - ~ON~ — qaysi ustunlar orqali boğlanişi;
        - ~INNER JOIN~ (yoki şunçaki ~JOIN~) — faqat **ikkala** jadvalda ham mosi bor qatorlarni qaytaradi.

        Bir sörovda bir neçta JOIN zanjir qiliş mumkin: talaba → baho → fan.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE guruhlar (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT, guruh_id INTEGER);
            CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE baholar (talaba_id INTEGER, fan_id INTEGER, ball INTEGER);

            INSERT INTO guruhlar VALUES (1, 'ISEE-21'), (2, 'ISEE-22');
            INSERT INTO talabalar VALUES (1, 'Ali', 1), (2, 'Zebo', 2), (3, 'Bek', 1);
            INSERT INTO fanlar VALUES (1, 'Python'), (2, 'Fizika');
            INSERT INTO baholar VALUES (1, 1, 85), (1, 2, 70), (2, 1, 96), (3, 1, 62);
        """)

        print("Talaba va guruhi:")
        for r in conn.execute("""
                SELECT t.ism, g.nomi FROM talabalar t
                JOIN guruhlar g ON t.guruh_id = g.id"""):
            print(" ", r)

        print("Talaba, fan, ball (uç jadval):")
        for r in conn.execute("""
                SELECT t.ism, f.nomi, b.ball
                FROM baholar b
                JOIN talabalar t ON b.talaba_id = t.id
                JOIN fanlar f    ON b.fan_id = f.id
                ORDER BY b.ball DESC"""):
            print(f"  {r[0]:<5} {r[1]:<7} {r[2]}")
      `,
      check: ["~INNER JOIN~ qaysi qatorlarni qaytaradi?", ["Çap jadvaldagi hamma qatorlarni", "Ikkala jadvalda ham mosi bor qatorlarni", "Faqat mosi yöq qatorlarni", "Öng jadvaldagi hamma qatorlarni"], 1, "INNER JOIN — faqat moslik topilgan juftliklar."]
    },
    {
      t: "LEFT JOIN va JOIN bilan agregatlar",
      s: "Mosi yöq qatorlarni ham körsatiş",
      b: r`
        **LEFT JOIN** çap jadvalning **barça** qatorlarini qaytaradi; öng jadvalda mosi bölmasa, uning ustunlari ~NULL~ böladi. Masalan, «hali birorta baho olmagan talabalar»ni topiş uçun:

        ~... LEFT JOIN baholar b ON ... WHERE b.ball IS NULL~

        | JOIN turi | Natija |
        |---|---|
        | ~INNER JOIN~ | faqat ikkala tomonda mosi borlar |
        | ~LEFT JOIN~ | çap jadval töliq + öngdan moslari |
        | ~CROSS JOIN~ | barça mumkin bölgan juftliklar |

        JOIN ni ~GROUP BY~ bilan birlaştirib, «har bir guruhda neçta talaba», «har bir fan böyiça örtaça ball» kabi hisobotlar tuziladi. ~COALESCE(x, 0)~ — ~NULL~ ni 0 ga almaştiradi.

        > ~NULL~ ni tekşiriş uçun ~= NULL~ emas, ~IS NULL~ yoziladi.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT);
            CREATE TABLE baholar (talaba_id INTEGER, ball INTEGER);
            INSERT INTO talabalar VALUES (1, 'Ali'), (2, 'Zebo'), (3, 'Bek'), (4, 'Lola');
            INSERT INTO baholar VALUES (1, 85), (1, 70), (2, 96), (2, 91);
        """)

        print("INNER:", conn.execute("""
            SELECT DISTINCT t.ism FROM talabalar t
            JOIN baholar b ON b.talaba_id = t.id""").fetchall())

        print("LEFT — hamma talabalar va baholar soni:")
        for r in conn.execute("""
                SELECT t.ism, COUNT(b.ball), COALESCE(ROUND(AVG(b.ball), 1), 0)
                FROM talabalar t LEFT JOIN baholar b ON b.talaba_id = t.id
                GROUP BY t.id"""):
            print(" ", r)

        print("Baho olmaganlar:", conn.execute("""
            SELECT t.ism FROM talabalar t LEFT JOIN baholar b ON b.talaba_id = t.id
            WHERE b.ball IS NULL""").fetchall())
      `,
      check: ["Hali buyurtma bermagan mijozlarni topiş uçun qaysi JOIN kerak?", ["~INNER JOIN~", "~LEFT JOIN~ + ~IS NULL~", "~CROSS JOIN~", "JOIN siz ~SELECT~"], 1, "LEFT JOIN barça mijozlarni beradi, mosi yöqlari ~NULL~ — ularni ~IS NULL~ bilan ajratamiz."]
    },
    {
      t: "Köpga-köp va normallaştiriş",
      s: "Oraliq jadval, takrorlanişdan qutuliş",
      b: r`
        **Köpga-köp** (N:M) boğlaniş töğridan-töğri yozilmaydi — **oraliq jadval** yaratiladi. Masalan, talaba köp fanga yoziladi, fanda köp talaba öqiydi:

        ~yozilishlar(talaba_id, fan_id)~ — har bir qator bitta «talaba–fan» juftligi.

        ### Normallaştiriş
        **Normallaştiriş** — jadvallarni takrorlanişsiz va anomaliyasiz loyihalaş qoidalari:
        1. **1NF** — har bir katakda bitta qiymat (~"Python, Fizika"~ kabi röyxat emas);
        2. **2NF** — barça ustunlar butun birlamçi kalitga boğliq;
        3. **3NF** — ustunlar boşqa kalit bölmagan ustunga boğliq emas (masalan, guruh nomi talabalar jadvalida takrorlanmaydi — alohida jadvalda).

        Natijada ma'lumot bitta joyda saqlanadi: guruh nomini özgartiriş uçun faqat bitta qatorni yangilaş kifoya.
      `,
      code: r`
        import sqlite3

        conn = sqlite3.connect(":memory:")
        conn.executescript("""
            CREATE TABLE talabalar (id INTEGER PRIMARY KEY, ism TEXT);
            CREATE TABLE fanlar    (id INTEGER PRIMARY KEY, nomi TEXT);
            CREATE TABLE yozilishlar (
                talaba_id INTEGER REFERENCES talabalar(id),
                fan_id    INTEGER REFERENCES fanlar(id),
                PRIMARY KEY (talaba_id, fan_id)            -- takror yozilişga yöl yöq
            );
            INSERT INTO talabalar VALUES (1, 'Ali'), (2, 'Zebo'), (3, 'Bek');
            INSERT INTO fanlar VALUES (1, 'Python'), (2, 'Fizika'), (3, 'Ingliz tili');
            INSERT INTO yozilishlar VALUES (1,1), (1,2), (2,1), (2,3), (3,1), (3,2), (3,3);
        """)

        print("Har bir talabaning fanlari:")
        for ism, fanlar in conn.execute("""
                SELECT t.ism, GROUP_CONCAT(f.nomi, ', ')
                FROM talabalar t
                JOIN yozilishlar y ON y.talaba_id = t.id
                JOIN fanlar f ON f.id = y.fan_id
                GROUP BY t.id"""):
            print(f"  {ism}: {fanlar}")

        print("Fanlar böyiça talabalar soni:", conn.execute("""
            SELECT f.nomi, COUNT(*) FROM fanlar f JOIN yozilishlar y ON y.fan_id = f.id
            GROUP BY f.id ORDER BY 2 DESC""").fetchall())
      `,
      check: ["Köpga-köp boğlaniş qanday amalga oşiriladi?", ["Bitta ustunga röyxat yoziş orqali", "Oraliq (boğlovçi) jadval orqali", "Ikki jadvalni birlaştirib", "Bunday boğlaniş mumkin emas"], 1, "Oraliq jadval ikkala jadvalning taşqi kalitlarini saqlaydi."]
    },
    {
      t: "Ma'lumotlar bazasini GUI bilan boğlaş",
      s: "Tkinter Treeview + SQLite",
      b: r`
        Endi 9-bobdagi GUI va SQLite ni birlaştiramiz. Odatiy tuzilma (MVC ruhida):
        - **Model** — bazaga ulaniş va CRUD funksiyalari (alohida sinf);
        - **View** — forma maydonlari va jadval (~ttk.Treeview~ yoki PyQt ~QTableWidget~);
        - **Controller** — «Qöşiş», «Öçiriş» tugmalari Model ni çaqirib, keyin jadvalni yangilaydi.

        ~ttk.Treeview~ bilan jadval:
        - ~columns=(...)~ va ~heading()~ — ustunlar;
        - ~insert("", "end", values=qator)~ — qator qöşiş;
        - ~delete(*tree.get_children())~ — tozalaş;
        - ~selection()~ va ~item(id, "values")~ — tanlangan qator.
      `,
      code: r`
        import sqlite3
        import tkinter as tk
        from tkinter import ttk, messagebox

        class Baza:                                         # MODEL
            def __init__(self, fayl="kutubxona.db"):
                self.conn = sqlite3.connect(fayl)
                self.conn.execute("""CREATE TABLE IF NOT EXISTS kitoblar (
                    id INTEGER PRIMARY KEY, nomi TEXT NOT NULL, muallif TEXT, yil INTEGER)""")
            def hammasi(self):
                return self.conn.execute("SELECT * FROM kitoblar ORDER BY nomi").fetchall()
            def qosh(self, nomi, muallif, yil):
                with self.conn:
                    self.conn.execute("INSERT INTO kitoblar (nomi, muallif, yil) VALUES (?, ?, ?)",
                                      (nomi, muallif, yil))
            def ochir(self, id_):
                with self.conn:
                    self.conn.execute("DELETE FROM kitoblar WHERE id = ?", (id_,))

        baza = Baza()
        oyna = tk.Tk(); oyna.title("Kutubxona")

        forma = tk.Frame(oyna, padx=10, pady=10); forma.pack(fill="x")
        maydon = {}
        for i, nom in enumerate(["Nomi", "Muallif", "Yil"]):
            tk.Label(forma, text=nom).grid(row=0, column=2 * i)
            maydon[nom] = tk.Entry(forma, width=16); maydon[nom].grid(row=0, column=2 * i + 1, padx=4)

        jadval = ttk.Treeview(oyna, columns=("id", "nomi", "muallif", "yil"), show="headings")
        for c in ("id", "nomi", "muallif", "yil"):
            jadval.heading(c, text=c.capitalize())
        jadval.column("id", width=40)
        jadval.pack(fill="both", expand=True, padx=10)

        def yangila():                                      # VIEW ni yangilaş
            jadval.delete(*jadval.get_children())
            for q in baza.hammasi():
                jadval.insert("", "end", values=q)

        def qoshish():                                      # CONTROLLER
            if not maydon["Nomi"].get():
                return messagebox.showwarning("Diqqat", "Kitob nomini kiriting")
            baza.qosh(maydon["Nomi"].get(), maydon["Muallif"].get(), maydon["Yil"].get() or None)
            for e in maydon.values():
                e.delete(0, tk.END)
            yangila()

        def ochirish():
            for s in jadval.selection():
                baza.ochir(jadval.item(s, "values")[0])
            yangila()

        tugmalar = tk.Frame(oyna, pady=8); tugmalar.pack()
        tk.Button(tugmalar, text="Qöşiş", command=qoshish).pack(side="left", padx=5)
        tk.Button(tugmalar, text="Öçiriş", command=ochirish).pack(side="left", padx=5)
        yangila()
        oyna.mainloop()
      `,
      norun: true,
      check: ["~ttk.Treeview~ dagi barça qatorlarni tozalaş usuli?", ["~tree.clear()~", "~tree.delete(*tree.get_children())~", "~tree.remove_all()~", "~tree.items = []~"], 1, "~get_children()~ barça qator id larini beradi, ~delete~ ularni öçiradi."]
    },
    {
      t: "ORM: SQLAlchemy bilan tanişuv",
      s: "SQL örniga Python sinflari",
      b: r`
        **ORM** (Object-Relational Mapping) — jadvallarni Python **sinflariga**, qatorlarni esa **obyektlarga** moslaydi. SQL yozmasdan, OOP usulida işlaymiz:

        | SQL | ORM (SQLAlchemy) |
        |---|---|
        | ~CREATE TABLE talabalar~ | ~class Talaba(Base): ...~ |
        | ~INSERT INTO ...~ | ~session.add(Talaba(ism="Ali"))~ |
        | ~SELECT ... WHERE ball > 80~ | ~select(Talaba).where(Talaba.ball > 80)~ |
        | JOIN | ~talaba.guruh.nomi~ (relationship) |

        **Afzalliklari:** kod qisqa va öqişli; SQL injeksiyadan avtomatik himoya; bazani almaştiriş oson (SQLite → PostgreSQL). **Kamçiligi:** murakkab sörovlarda sekinroq bölişi va «sehrli» tuyulişi mumkin.

        Örnatiş: ~pip install sqlalchemy~. Django ORM ham xuddi şu ğoyaga asoslangan (7-bob).
      `,
      code: r`
        from sqlalchemy import create_engine, ForeignKey, select
        from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session

        class Base(DeclarativeBase):
            pass

        class Guruh(Base):
            __tablename__ = "guruhlar"
            id: Mapped[int] = mapped_column(primary_key=True)
            nomi: Mapped[str]
            talabalar: Mapped[list["Talaba"]] = relationship(back_populates="guruh")

        class Talaba(Base):
            __tablename__ = "talabalar"
            id: Mapped[int] = mapped_column(primary_key=True)
            ism: Mapped[str]
            ball: Mapped[int]
            guruh_id: Mapped[int] = mapped_column(ForeignKey("guruhlar.id"))
            guruh: Mapped[Guruh] = relationship(back_populates="talabalar")

        engine = create_engine("sqlite:///kiut.db", echo=False)
        Base.metadata.create_all(engine)

        with Session(engine) as s:
            g = Guruh(nomi="ISEE-21")
            s.add_all([Talaba(ism="Ali", ball=85, guruh=g), Talaba(ism="Bek", ball=71, guruh=g)])
            s.commit()

            for t in s.scalars(select(Talaba).where(Talaba.ball > 80)):
                print(t.ism, t.ball, t.guruh.nomi)      # JOIN avtomatik
      `,
      norun: true,
      check: ["ORM ning asosiy ğoyasi nima?", ["SQL ni tezlaştiriş", "Jadvallarni sinflarga, qatorlarni obyektlarga moslaş", "Bazani şifrlaş", "GUI yaratiş"], 1, "ORM — obyektlar va relyatsion jadvallar orasidagi «köprik»."]
    }
  ],
  quiz: [
    ["Taşqi kalit (FOREIGN KEY) nima?", ["Jadvalning birinçi ustuni", "Boşqa jadvalning birlamçi kalitiga havola", "Parol saqlanadigan ustun", "Indeks turi"], 1, "FOREIGN KEY jadvallarni boğlaydi."],
    ["SQLite da taşqi kalit tekşiruvini yoquvçi buyruq?", ["~ENABLE FOREIGN KEYS~", "~PRAGMA foreign_keys = ON~", "~SET fk = 1~", "Kerak emas, doim yoqiq"], 1, "Standart holatda öçiq, har bir ulanişda yoqiladi."],
    ["~LEFT JOIN~ da öng jadvalda mosi bölmagan qatorlar uçun ustunlar qiymati?", ["0", "Böş satr", "~NULL~", "Qator umuman çiqmaydi"], 2, "Mosi yöq ustunlar ~NULL~ bilan töldiriladi."],
    ["~NULL~ qiymatni töğri tekşiriş?", ["~x = NULL~", "~x == NULL~", "~x IS NULL~", "~x EQUALS NULL~"], 2, "SQL da ~NULL~ faqat ~IS NULL~ / ~IS NOT NULL~ bilan tekşiriladi."],
    ["Talabalar va fanlar (N:M) uçun neçta jadval kerak?", ["1", "2", "3 (oraliq jadval bilan)", "4"], 2, "talabalar, fanlar va yozilishlar."],
    ["1NF qoidasi nimani talab qiladi?", ["Har bir jadvalda 1 ta ustun", "Har bir katakda bitta (atomar) qiymat", "Faqat bitta jadval", "Birlamçi kalit bölmasligi"], 1, "Katakka röyxat yozilmaydi."],
    ["Bitta ~execute~ da bir neçta SQL buyruğini bajaruvçi metod?", ["~executemany()~", "~executescript()~", "~executeall()~", "~run()~"], 1, "~executescript()~ nuqta-vergul bilan ajratilgan buyruqlarni bajaradi."],
    ["~GROUP_CONCAT(nomi, ', ')~ nima qiladi?", ["Satrlarni sanaydi", "Guruhdagi qiymatlarni bitta satrga birlaştiradi", "Satrni böladi", "Ustunni öçiradi"], 1, "Masalan: \"Python, Fizika\"."],
    ["ORM ning afzalligi **emas**:", ["SQL injeksiyadan himoya", "Bazani almaştiriş osonligi", "Har doim qöl bilan yozilgan SQL dan tezroq işlaşi", "OOP uslubida kod"], 2, "ORM ba'zan qöl bilan optimallaştirilgan SQL dan sekinroq böladi."],
    ["SQLAlchemy da yangi obyektni bazaga qöşiş?", ["~session.insert(obj)~", "~session.add(obj)~ va ~commit()~", "~obj.save()~", "~Base.add(obj)~"], 1, "~add()~ dan keyin ~commit()~ özgarişni saqlaydi."]
  ]
});

;
addChapter({
  n: 14,
  title: "Xatolar va istisnolar",
  desc: "Xato turlari, traceback öqiş, try/except/else/finally, raise, öz istisnolarimiz, EAFP va LBYL, assert, logging va pdb bilan xatolarni tuzatiş.",
  lessons: [
    {
      t: "Xato turlari va traceback",
      s: "Sintaktik, işlaş vaqtidagi va mantiqiy xatolar",
      b: r`
        Dasturdagi xatolar uç turga bölinadi:

        | Tur | Qaçon aniqlanadi | Misol |
        |---|---|---|
        | **Sintaktik** (~SyntaxError~) | dastur işga tuşmasdan oldin | qavs yopilmagan, ~:~ unutilgan |
        | **Işlaş vaqtidagi** (istisno) | dastur işlayotganda | nolga böliş, fayl topilmadi |
        | **Mantiqiy** | heç qaçon avtomatik emas | örtaça örniga yiğindi hisoblangan |

        ### Traceback öqiş
        Istisno uşlanmasa, Python **traceback** çiqaradi. Uni **pastdan yuqoriga** öqing:
        - oxirgi qator — xato turi va xabari (eng muhim qism);
        - uning tepasida — xato yuz bergan fayl, **qator raqami** va kod;
        - yuqoriroqda — funksiyalar çaqiriş zanjiri.

        Quyidagi kodni işga tuşirib, tracebackni öqib köring, keyin xatoni tuzating.
      `,
      code: r`
        def ortaça(sonlar):
            return sum(sonlar) / len(sonlar)

        def hisobot(guruh):
            print("Guruh:", guruh["nomi"])
            print("Örtaça:", ortaça(guruh["ballar"]))

        hisobot({"nomi": "ISEE-21", "ballar": [80, 90]})
        hisobot({"nomi": "ISEE-22", "ballar": []})       # bu yerda xato!
      `,
      check: ["Tracebackning qaysi qismi xato turini körsatadi?", ["Birinçi qator", "Oxirgi qator", "Örtadagi qator", "Traceback xato turini körsatmaydi"], 1, "Oxirgi qatorda, masalan, ~ZeroDivisionError: division by zero~."]
    },
    {
      t: "Keng tarqalgan istisnolar",
      s: "ValueError, TypeError, KeyError, IndexError va boşqalar",
      b: r`
        | Istisno | Sababi | Misol |
        |---|---|---|
        | ~ZeroDivisionError~ | nolga böliş | ~5 / 0~ |
        | ~ValueError~ | tur töğri, qiymat notöğri | ~int("abc")~ |
        | ~TypeError~ | mos kelmaydigan tur | ~"5" + 3~ |
        | ~NameError~ | e'lon qilinmagan nom | ~print(x)~ |
        | ~IndexError~ | indeks çegaradan taşqari | ~[1, 2][5]~ |
        | ~KeyError~ | luğatda kalit yöq | ~{}["a"]~ |
        | ~AttributeError~ | obyektda bunday atribut yöq | ~"abc".push()~ |
        | ~FileNotFoundError~ | fayl topilmadi | ~open("yoq.txt")~ |
        | ~ImportError~ | modul topilmadi | ~import yoq~ |

        Barça istisnolar ~BaseException~ → ~Exception~ ierarxiyasiga kiradi. Masalan, ~ZeroDivisionError~ ~ArithmeticError~ dan, u esa ~Exception~ dan meros oladi.
      `,
      code: r`
        sinovlar = [
            lambda: 5 / 0,
            lambda: int("abc"),
            lambda: "5" + 3,
            lambda: [1, 2][5],
            lambda: {"a": 1}["b"],
            lambda: "abc".push(),
            lambda: noma_lum_ozgaruvchi,
        ]
        for f in sinovlar:
            try:
                f()
            except Exception as e:
                print(f"{type(e).__name__:<18} {e}")

        print(ZeroDivisionError.__mro__)
      `,
      check: ["~int(\"12a\")~ qaysi istisnoni beradi?", ["~TypeError~", "~ValueError~", "~SyntaxError~", "~NameError~"], 1, "Argument turi (satr) töğri, lekin qiymatni songa aylantirib bölmaydi."]
    },
    {
      t: "try, except, else, finally",
      s: "Istisnolarni uşlaş",
      b: r`
        ~~~
        try:
            # xato berişi mumkin bölgan kod
        except TurXato as e:
            # şu tur xato yuz berganda
        else:
            # xato BÖLMAGANDA
        finally:
            # HAR DOIM (xato bölsa ham, bölmasa ham)
        ~~~

        - Bir neçta ~except~ bloki bölişi mumkin — mos birinçisi işlaydi;
        - bir blokda bir neçta tur: ~except (ValueError, TypeError):~;
        - ~as e~ — istisno obyektini oliş (xabarni körsatiş uçun);
        - ~finally~ — resurslarni böşatiş uçun (faylni yopiş, ulanişni uziş).

        !> Böş ~except:~ yoki ~except Exception: pass~ yozmang — u barça xatolarni, hatto dasturdagi haqiqiy kamçiliklarni ham «yutib yuboradi». Faqat kutilgan, aniq xatolarni uşlang.
      `,
      code: r`
        def bol(a, b):
            try:
                natija = int(a) / int(b)
            except ZeroDivisionError:
                print(f"  {a}/{b}: nolga bölib bölmaydi")
            except ValueError as e:
                print(f"  {a}/{b}: son emas — {e}")
            else:
                print(f"  {a}/{b} = {natija}")
                return natija
            finally:
                print("  (tekşiruv tugadi)")

        bol("10", "4")
        bol("10", "0")
        bol("10", "ikki")
      `,
      check: ["~else~ bloki qaçon bajariladi?", ["Har doim", "Xato yuz berganda", "~try~ blokida xato bölmaganda", "~finally~ dan keyin"], 2, "~else~ faqat istisno yuz bermaganda işlaydi."]
    },
    {
      t: "Foydalanuvçi kiritişini tekşiriş",
      s: "while True + try — mustahkam kiritiş",
      b: r`
        Foydalanuvçi har doim notöğri ma'lumot kiritişi mumkin. ~while True~ va ~try~ ni birlaştirib, töğri qiymat kiritilgunça qayta söraydigan funksiya yasaymiz.

        Bu yondaşuv ikki bosqiçli tekşiruv beradi:
        1. **tur** tekşiruvi — ~int()~ ~ValueError~ bersa, qayta söraş;
        2. **qiymat** tekşiruvi — son kerakli oraliqda bölmasa, qayta söraş.

        Pastdagi kiriş maydoniga har qatorga bitta qiymat yozilgan — avval xato qiymatlar, keyin töğrisi. Özingiz özgartirib köring!
      `,
      code: r`
        def son_sora(xabar, kiçik, katta):
            while True:
                matn = input(xabar)
                try:
                    son = int(matn)
                except ValueError:
                    print(f"  '{matn}' — son emas, qayta kiriting")
                    continue
                if not kiçik <= son <= katta:
                    print(f"  {son} — {kiçik}..{katta} oraliğida bölişi kerak")
                    continue
                return son

        yoş = son_sora("Yoşingiz: ", 16, 100)
        kurs = son_sora("Kursingiz: ", 1, 4)
        print(f"Qabul qilindi: {yoş} yoş, {kurs}-kurs")
      `,
      stdin: "ön sakkiz\n12\n19\n7\n2",
      check: ["Kodda ~continue~ nima uçun işlatilgan?", ["Dasturni töxtatiş uçun", "Siklning keyingi aylanişiga ötib, qayta söraş uçun", "Xatoni uşlaş uçun", "Funksiyadan çiqiş uçun"], 1, "~continue~ qolgan kodni ötkazib, sikl boşiga qaytadi."]
    },
    {
      t: "raise va öz istisnolarimiz",
      s: "Xatoni ataylab çiqariş va custom exception",
      b: r`
        ~raise~ — istisnoni **ataylab** çiqariş. Funksiya notöğri ma'lumot olganda, uni jimgina qabul qilmasdan, xato bilan bildiriş kerak:

        ~raise ValueError("Ball 0 dan 100 gaça bölişi kerak")~

        - ~except~ içida yolğiz ~raise~ — uşlangan istisnoni qayta yuqoriga uzatadi;
        - ~raise YangiXato(...) from e~ — asl sababni saqlab, boşqa istisnoga aylantiradi.

        ### Öz istisnolarimiz
        ~Exception~ dan meros olib, dastur sohasiga mos istisno sinflari yaratiş mumkin. Bu xatolarni aniqroq ajratiş imkonini beradi: ~except MablagYetarliEmas:~.
      `,
      code: r`
        class BankXatosi(Exception):
            """Bank amallaridagi barça xatolar uçun asosiy sinf"""

        class MablagYetarliEmas(BankXatosi):
            def __init__(self, balans, summa):
                self.balans, self.summa = balans, summa
                super().__init__(f"Balans {balans:,} söm, lekin {summa:,} söm söraldi")

        class Hisob:
            def __init__(self, balans):
                self.balans = balans
            def yech(self, summa):
                if summa <= 0:
                    raise ValueError("Summa musbat bölişi kerak")
                if summa > self.balans:
                    raise MablagYetarliEmas(self.balans, summa)
                self.balans -= summa

        h = Hisob(100_000)
        for s in [30_000, -5, 500_000]:
            try:
                h.yech(s)
                print("✓", s, "yeçildi, qoldiq:", h.balans)
            except MablagYetarliEmas as e:
                print("✗", e, "| yetişmaydi:", e.summa - e.balans)
            except ValueError as e:
                print("✗", e)
      `,
      check: ["Öz istisno sinfimiz qaysi sinfdan meros olişi kerak?", ["~object~", "~Exception~", "~Error~", "~BaseError~"], 1, "Foydalanuvçi istisnolari odatda ~Exception~ dan meros oladi."]
    },
    {
      t: "EAFP va LBYL, assert",
      s: "Ikki xil yondaşuv va içki tekşiruvlar",
      b: r`
        Xatoga qarşi ikki xil uslub bor:

        | Uslub | Ma'nosi | Kod |
        |---|---|---|
        | **LBYL** — «sakraşdan oldin qara» | avval tekşir, keyin bajar | ~if k in d: x = d[k]~ |
        | **EAFP** — «ruxsat söragandan, keçirim söraş oson» | bajar, xato bölsa uşla | ~try: x = d[k] except KeyError: ...~ |

        Pythonda **EAFP** uslubi keng tarqalgan: kod qisqaroq va «tekşirdim — lekin oraliqda özgarib qoldi» kabi muammolar yöq.

        ### assert
        ~assert şart, "xabar"~ — şart ~False~ bölsa ~AssertionError~ çiqaradi. U **dasturçi uçun** içki tekşiruv: «bu yerda heç qaçon böş röyxat bölmasligi kerak».

        !> Foydalanuvçi ma'lumotini ~assert~ bilan tekşirmang — Python ~-O~ rejimida işga tuşirilsa, barça ~assert~ lar öçirib yuboriladi. Buning uçun ~if~ + ~raise~ işlating.
      `,
      code: r`
        narxlar = {"non": 4000, "sut": 12000}

        # LBYL
        mahsulot = "çoy"
        if mahsulot in narxlar:
            print(narxlar[mahsulot])
        else:
            print("LBYL:", mahsulot, "topilmadi")

        # EAFP
        try:
            print(narxlar[mahsulot])
        except KeyError:
            print("EAFP:", mahsulot, "topilmadi")

        def chegirma(narx, foiz):
            assert 0 <= foiz <= 100, f"foiz notöğri: {foiz}"
            return narx * (100 - foiz) / 100

        print(chegirma(50000, 20))
        try:
            chegirma(50000, 150)
        except AssertionError as e:
            print("AssertionError:", e)
      `,
      check: ["Pythonda keng tarqalgan «avval bajar, xato bölsa uşla» uslubi?", ["LBYL", "EAFP", "DRY", "KISS"], 1, "EAFP — Easier to Ask Forgiveness than Permission."]
    },
    {
      t: "logging va traceback moduli",
      s: "print örniga jurnal yuritiş",
      b: r`
        Xatolarni ~print()~ bilan çiqariş kiçik dasturlar uçun yetarli. Real dasturlarda **logging** moduli işlatiladi:
        - xabarlarning **darajasi** bor: ~DEBUG~ < ~INFO~ < ~WARNING~ < ~ERROR~ < ~CRITICAL~;
        - qaysi darajadan boşlab körsatişni sozlaş mumkin (~level=~);
        - vaqt, modul nomi qöşiladi, faylga yoziladi;
        - ~logging.exception()~ — xabar bilan birga töliq tracebackni yozadi.

        **traceback** moduli — istisno ma'lumotini satr sifatida oliş: ~traceback.format_exc()~.
      `,
      code: r`
        import logging, traceback

        logging.basicConfig(
            level=logging.DEBUG,
            format="%(asctime)s | %(levelname)-8s | %(message)s",
            datefmt="%H:%M:%S",
            force=True,
        )
        log = logging.getLogger("kiut")

        log.debug("Dastur boşlandi")
        log.info("Foydalanuvçi tizimga kirdi: ali")
        log.warning("Disk joyi kam qoldi: 8%")

        def yukla(fayl):
            try:
                return open(fayl).read()
            except FileNotFoundError:
                log.exception("Faylni yuklab bölmadi: %s", fayl)
                return None

        yukla("hisobot_2026.csv")

        try:
            1 / 0
        except ZeroDivisionError:
            print("--- traceback satr sifatida ---")
            print(traceback.format_exc().strip().splitlines()[-1])
      `,
      check: ["logging darajalarini kiçikdan kattaga töğri tartib?", ["INFO, DEBUG, ERROR, WARNING", "DEBUG, INFO, WARNING, ERROR, CRITICAL", "ERROR, WARNING, INFO, DEBUG", "CRITICAL, DEBUG, INFO"], 1, "DEBUG eng past, CRITICAL eng yuqori daraja."]
    },
    {
      t: "Debugging: pdb va IDE",
      s: "Xatolarni bosqiçma-bosqiç topiş",
      b: r`
        **Debugging** — xatoning sababini topiş va tuzatiş jarayoni. Samarali tartib:
        1. **Xatoni takrorlang** — qaysi ma'lumotda yuz berişini aniqlang;
        2. **Tracebackni öqing** — qator raqami va xato turi;
        3. **Farazni tekşiring** — özgaruvçilar qiymatini köriş;
        4. **Tuzating va qayta sinang** — keyin test yozing (15-bob).

        ### pdb — Python debuggeri
        Kodga ~breakpoint()~ yozilsa, dastur şu joyda töxtaydi va interaktiv debugger oçiladi:

        | Buyruq | Vazifasi |
        |---|---|
        | ~n~ (next) | keyingi qator |
        | ~s~ (step) | funksiya içiga kiriş |
        | ~c~ (continue) | keyingi breakpointgaça davom |
        | ~p x~ | özgaruvçi qiymatini körsatiş |
        | ~l~ (list) | atrofdagi kod |
        | ~q~ (quit) | çiqiş |

        **VS Code / PyCharm** da xuddi şu işni siçqonça bilan qilasiz: qator raqami yonini bosib **breakpoint** qöyasiz va F5 (Debug) bilan işga tuşirasiz.

        > Brauzerdagi muharrirda interaktiv debugger yöq — bu misolni kompyuteringizda işga tuşiring.
      `,
      code: r`
        def eng_kop_harf(matn):
            sanoq = {}
            for h in matn.lower():
                if h.isalpha():
                    sanoq[h] = sanoq.get(h, 0) + 1
            breakpoint()            # dastur şu yerda töxtaydi -> (Pdb) p sanoq
            return max(sanoq, key=sanoq.get)

        print(eng_kop_harf("Assalomu alaykum"))
        # (Pdb) p sanoq       -> luğatni körsatadi
        # (Pdb) n             -> keyingi qator
        # (Pdb) c             -> davom ettiriş
      `,
      norun: true,
      check: ["Kodda dasturni töxtatib, debuggerni oçuvçi funksiya?", ["~debug()~", "~breakpoint()~", "~stop()~", "~pause()~"], 1, "~breakpoint()~ (Python 3.7+) pdb ni işga tuşiradi."]
    }
  ],
  quiz: [
    ["~print(\"salom\"~ (qavs yopilmagan) qaysi xato?", ["~NameError~", "~SyntaxError~", "~TypeError~", "~ValueError~"], 1, "Sintaksis buzilgan — dastur umuman işga tuşmaydi."],
    ["~[1, 2, 3][3]~ qaysi istisno?", ["~KeyError~", "~IndexError~", "~ValueError~", "~TypeError~"], 1, "Indekslar 0..2, 3-indeks yöq."],
    ["~\"5\" + 5~ qaysi istisno?", ["~ValueError~", "~TypeError~", "~SyntaxError~", "~ArithmeticError~"], 1, "Satr va sonni qöşib bölmaydi — turlar mos emas."],
    ["~finally~ bloki qaçon işlaydi?", ["Faqat xato bölganda", "Faqat xato bölmaganda", "Har doim", "Heç qaçon"], 2, "~finally~ har qanday holatda bajariladi."],
    ["Kod nima çiqaradi?\ntry:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print(\"A\", end=\"\")\nelse:\n    print(\"B\", end=\"\")\nfinally:\n    print(\"C\", end=\"\")", ["AB", "AC", "BC", "ABC"], 1, "Xato bor: except (A) va finally (C) işlaydi, else işlamaydi."],
    ["Istisnoni ataylab çiqariş kalit sözi?", ["~throw~", "~raise~", "~except~", "~error~"], 1, "Pythonda ~raise~."],
    ["Nega böş ~except:~ yomon amaliyot?", ["U sekin işlaydi", "U barça xatolarni, hatto kutilmagan xatolarni ham yaşiradi", "U sintaksis xatosi", "U faqat Python 2 da işlaydi"], 1, "Haqiqiy xatolar sezilmay qoladi."],
    ["~python -O dastur.py~ bilan işga tuşirilganda nima öçadi?", ["~print~ lar", "~assert~ lar", "~try~ bloklari", "~logging~"], 1, "Optimallaştiriş rejimida ~assert~ lar bajarilmaydi."],
    ["logging da standart holatda (sozlanmagan) qaysi darajadan boşlab xabarlar körinadi?", ["DEBUG", "INFO", "WARNING", "ERROR"], 2, "Standart daraja — WARNING."],
    ["pdb da özgaruvçi qiymatini körsatuvçi buyruq?", ["~show x~", "~p x~", "~print_var x~", "~v x~"], 1, "~p~ — print."]
  ]
});

;
addChapter({
  n: 15,
  title: "Dasturni testlaş",
  desc: "Nega test kerak, unittest moduli, assert metodlari, setUp va tearDown, istisnolarni testlaş, pytest, doctest, mock va TDD yondaşuvi.",
  lessons: [
    {
      t: "Nega testlaş kerak?",
      s: "Test turlari va avtomatik testlar",
      b: r`
        Kodni qöl bilan tekşiriş — har safar dasturni işga tuşirib, qiymatlar kiritib köriş — sekin va işonçsiz. **Avtomatik test** — kodni tekşiradigan boşqa kod. U bir soniyada yuzlab holatlarni tekşiradi va har bir özgarişdan keyin qayta işga tuşiriladi.

        | Test turi | Nimani tekşiradi |
        |---|---|
        | **Unit (birlik) test** | alohida funksiya yoki sinf |
        | **Integratsion test** | bir neçta qismning birga işlaşi (masalan, kod + baza) |
        | **Tizim (E2E) test** | butun dastur foydalanuvçi nuqtai nazaridan |

        Testlarning foydasi:
        - xatolar erta, arzon bosqiçda topiladi;
        - kodni özgartirganda (refaktoring) eski imkoniyatlar buzilmaganiga işonç;
        - testlar — kod qanday işlatilişining jonli hujjati.

        Eng oddiy test — ~assert~ bilan yozilgan funksiya.
      `,
      code: r`
        def kvadrat_tenglama(a, b, c):
            d = b * b - 4 * a * c
            if d < 0:
                return ()
            x1 = (-b + d ** 0.5) / (2 * a)
            x2 = (-b - d ** 0.5) / (2 * a)
            return tuple(sorted({x1, x2}))

        def test_kvadrat_tenglama():
            assert kvadrat_tenglama(1, -3, 2) == (1.0, 2.0)     # ikki ildiz
            assert kvadrat_tenglama(1, 2, 1) == (-1.0,)         # bitta ildiz
            assert kvadrat_tenglama(1, 0, 1) == ()              # ildiz yöq
            print("Barça testlar ötdi ✓")

        test_kvadrat_tenglama()
      `,
      check: ["Alohida funksiya yoki sinfni tekşiruvçi test turi?", ["Tizim testi", "Unit (birlik) test", "Integratsion test", "Yuklama testi"], 1, "Unit test eng kiçik qismni alohida tekşiradi."]
    },
    {
      t: "unittest asoslari",
      s: "TestCase, test_ metodlari va işga tuşiriş",
      b: r`
        **unittest** — Python bilan birga keladigan test freymvorki.

        1. ~unittest.TestCase~ dan meros olgan sinf yaratiladi;
        2. har bir test — nomi ~test_~ bilan boşlanadigan metod;
        3. tekşiruv ~self.assertEqual()~ kabi metodlar bilan qilinadi;
        4. ~unittest.main()~ barça testlarni topib işga tuşiradi.

        Natijada har bir test uçun belgi çiqadi: ~.~ — ötdi, ~F~ — muvaffaqiyatsiz (failure), ~E~ — kutilmagan xato (error).

        Odatda testlar alohida faylda yoziladi: ~kalkulyator.py~ uçun ~test_kalkulyator.py~ va terminalda ~python -m unittest~ bilan işga tuşiriladi.

        > Brauzerda işlaşi uçun ~unittest.main(argv=[""], exit=False)~ yozamiz — kompyuterda şunçaki ~unittest.main()~ yetarli.
      `,
      code: r`
        import unittest

        def chegirma_narx(narx, foiz):
            if not 0 <= foiz <= 100:
                raise ValueError("Foiz 0..100 oraliğida bölişi kerak")
            return round(narx * (100 - foiz) / 100, 2)

        class ChegirmaTest(unittest.TestCase):
            def test_oddiy(self):
                self.assertEqual(chegirma_narx(100_000, 20), 80_000)

            def test_nol_foiz(self):
                self.assertEqual(chegirma_narx(5000, 0), 5000)

            def test_toliq(self):
                self.assertEqual(chegirma_narx(5000, 100), 0)

            def test_xato_foiz(self):
                with self.assertRaises(ValueError):
                    chegirma_narx(5000, 150)

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["unittest test metodining nomi qanday boşlanişi kerak?", ["~check_~", "~test_~", "~unit_~", "Ixtiyoriy nom"], 1, "unittest faqat ~test_~ bilan boşlangan metodlarni test deb taniydi."]
    },
    {
      t: "assert metodlari",
      s: "assertEqual, assertTrue, assertIn, assertAlmostEqual ...",
      b: r`
        | Metod | Tekşiradi |
        |---|---|
        | ~assertEqual(a, b)~ | ~a == b~ |
        | ~assertNotEqual(a, b)~ | ~a != b~ |
        | ~assertTrue(x)~ / ~assertFalse(x)~ | ~bool(x)~ ~True~ / ~False~ |
        | ~assertIs(a, b)~ | ~a is b~ |
        | ~assertIsNone(x)~ | ~x is None~ |
        | ~assertIn(a, b)~ | ~a in b~ |
        | ~assertIsInstance(a, T)~ | ~isinstance(a, T)~ |
        | ~assertAlmostEqual(a, b)~ | haqiqiy sonlar taxminan teng |
        | ~assertRaises(Xato)~ | xato çiqarilişi |

        !> Haqiqiy sonlarni ~assertEqual~ bilan soliştirmang: ~0.1 + 0.2 == 0.3~ — ~False~! Buning uçun ~assertAlmostEqual~ işlating.

        Muvaffaqiyatsiz testda unittest **nima kutilgani va nima olinganini** körsatadi — quyidagi misolda ataylab bitta xato test bor.
      `,
      code: r`
        import unittest

        def toq_sonlar(n):
            return [x for x in range(n) if x % 2 == 1]

        class MetodlarTest(unittest.TestCase):
            def test_royxat(self):
                natija = toq_sonlar(10)
                self.assertIsInstance(natija, list)
                self.assertIn(7, natija)
                self.assertNotIn(4, natija)
                self.assertEqual(len(natija), 5)

            def test_haqiqiy_son(self):
                self.assertAlmostEqual(0.1 + 0.2, 0.3)

            def test_ataylab_xato(self):
                self.assertEqual(toq_sonlar(5), [1, 3, 5])     # 5 kirmaydi!

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["~0.1 + 0.2~ ni ~0.3~ bilan soliştiriş uçun töğri metod?", ["~assertEqual~", "~assertAlmostEqual~", "~assertIs~", "~assertTrue(0.1 + 0.2 == 0.3)~"], 1, "Haqiqiy sonlarda yaxlitlaş xatosi bor, şuning uçun taxminiy tenglik tekşiriladi."]
    },
    {
      t: "setUp, tearDown va sinflarni testlaş",
      s: "Har bir test uçun toza muhit",
      b: r`
        Köp testlar bir xil boşlanğiç holatni talab qiladi (masalan, yangi bank hisobi yoki böş baza). Uni har bir testda qayta yozmaslik uçun:

        - ~setUp()~ — **har bir** test oldidan çaqiriladi;
        - ~tearDown()~ — **har bir** test oxirida çaqiriladi (fayl öçiriş, ulanişni yopiş);
        - ~setUpClass()~ / ~tearDownClass()~ — butun sinf uçun bir marta (~@classmethod~).

        Har bir test **mustaqil** bölişi kerak: bir testning natijasi boşqasiga ta'sir qilmasligi va testlar istalgan tartibda işlay olişi lozim. ~setUp~ aynan şuni ta'minlaydi.
      `,
      code: r`
        import unittest, sqlite3

        class Hisob:
            def __init__(self, balans=0):
                self.balans = balans
            def kirit(self, s):
                if s <= 0:
                    raise ValueError("musbat summa kerak")
                self.balans += s
            def yech(self, s):
                if s > self.balans:
                    raise ValueError("mablağ yetarli emas")
                self.balans -= s

        class HisobTest(unittest.TestCase):
            def setUp(self):
                self.h = Hisob(1000)              # har bir test uçun YANGI hisob

            def test_kirit(self):
                self.h.kirit(500)
                self.assertEqual(self.h.balans, 1500)

            def test_yech(self):
                self.h.yech(300)
                self.assertEqual(self.h.balans, 700)   # 1000 dan boşlanadi

            def test_kop_yech(self):
                with self.assertRaises(ValueError):
                    self.h.yech(5000)

        class BazaTest(unittest.TestCase):
            def setUp(self):
                self.conn = sqlite3.connect(":memory:")
                self.conn.execute("CREATE TABLE t (x INTEGER)")
            def tearDown(self):
                self.conn.close()
            def test_insert(self):
                self.conn.execute("INSERT INTO t VALUES (42)")
                self.assertEqual(self.conn.execute("SELECT x FROM t").fetchone(), (42,))

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["~setUp()~ metodi qaçon çaqiriladi?", ["Butun test fayli oldidan bir marta", "Har bir test metodi oldidan", "Faqat birinçi test oldidan", "Testlar tugagandan keyin"], 1, "Har bir test toza holatdan boşlanişi uçun ~setUp~ har safar işlaydi."]
    },
    {
      t: "pytest va doctest",
      s: "Qisqa testlar va hujjatdagi misollar",
      b: r`
        ### pytest
        **pytest** — eng maşhur taşqi test freymvorki (~pip install pytest~). Afzalliklari:
        - sinf şart emas, oddiy funksiyalar: ~def test_qosh(): assert qosh(2, 3) == 5~;
        - oddiy ~assert~ — xato bölsa, pytest ikki tomonni batafsil körsatadi;
        - **fixture** lar — ~setUp~ ning qulayroq muqobili;
        - ~@pytest.mark.parametrize~ — bitta testni köp qiymatlar bilan;
        - terminalda: ~pytest~ (barça ~test_*.py~ fayllarni özi topadi).

        ### doctest
        **doctest** — funksiya hujjatidagi (docstring) interaktiv misollarni test sifatida tekşiradi. Hujjat va test bir joyda — misollar heç qaçon eskirmaydi.
      `,
      code: [r`
        # test_matematika.py  ->  terminalda: pytest -v
        import pytest
        from matematika import faktorial

        def test_faktorial_oddiy():
            assert faktorial(5) == 120

        @pytest.mark.parametrize("n, kutilgan", [(0, 1), (1, 1), (3, 6), (6, 720)])
        def test_faktorial_kop(n, kutilgan):
            assert faktorial(n) == kutilgan

        def test_manfiy():
            with pytest.raises(ValueError):
                faktorial(-1)

        @pytest.fixture
        def bosh_royxat():
            return []

        def test_fixture(bosh_royxat):
            bosh_royxat.append(1)
            assert bosh_royxat == [1]
      `],
      norun: true,
      after: r`
        pytest ni kompyuteringizda sinab köring. doctest esa brauzerda ham işlaydi — uni keyingi darsda bevosita işga tuşiramiz.
      `,
      check: ["pytest da bitta testni bir neçta qiymatlar töplami bilan işlatiş usuli?", ["~@pytest.repeat~", "~@pytest.mark.parametrize~", "~@pytest.fixture~", "~for~ sikli majburiy"], 1, "~parametrize~ har bir qiymat töplami uçun alohida test yaratadi."]
    },
    {
      t: "doctest amalda",
      s: "Docstring içidagi misollarni tekşiriş",
      b: r`
        doctest qoidalari:
        - docstring içida ~>>>~ bilan boşlanadigan qator — bajariladigan kod;
        - keyingi qator(lar) — kutilgan natija (aynan şu şaklda çiqişi kerak);
        - ~doctest.testmod()~ moduldagi barça docstringlarni tekşiradi.

        Natija mos kelmasa, doctest «Expected» (kutilgan) va «Got» (olingan) qiymatlarni körsatadi.
      `,
      code: r`
        def faktorial(n):
            """n! ni hisoblaydi.

            >>> faktorial(5)
            120
            >>> faktorial(0)
            1
            >>> [faktorial(i) for i in range(5)]
            [1, 1, 2, 6, 24]
            >>> faktorial(-1)
            Traceback (most recent call last):
                ...
            ValueError: n manfiy böla olmaydi
            """
            if n < 0:
                raise ValueError("n manfiy böla olmaydi")
            natija = 1
            for i in range(2, n + 1):
                natija *= i
            return natija

        import doctest
        print(doctest.testmod(verbose=False))
      `,
      check: ["doctest misollari qayerga yoziladi?", ["Alohida ~.txt~ faylga (faqat)", "Funksiya docstringi içiga, ~>>>~ bilan", "Izohlarga ~#~ bilan", "~print()~ içiga"], 1, "doctest docstringdagi ~>>>~ qatorlarini bajarib, natijani soliştiradi."]
    },
    {
      t: "Mock: taşqi boğliqliklarni almaştiriş",
      s: "unittest.mock, patch",
      b: r`
        Ba'zi funksiyalar taşqi narsalarga boğliq: internet API, joriy vaqt, tasodifiy son, fayl tizimi. Ularni testda haqiqiy holda işlatiş sekin va natija har safar har xil.

        **Mock** — haqiqiy obyekt örniga qöyiladigan «soxta» obyekt. U kerakli qiymatni qaytaradi va qanday çaqirilganini eslab qoladi.

        - ~Mock()~ / ~MagicMock()~ — soxta obyekt; ~return_value~ — qaytaradigan qiymati;
        - ~patch("modul.nom")~ — test davomida nomni vaqtinça mock bilan almaştiradi;
        - ~mock.assert_called_once_with(...)~ — çaqiriş argumentlarini tekşiriş.
      `,
      code: r`
        import unittest, random
        from unittest.mock import patch, Mock

        def zar_otish():
            return random.randint(1, 6)

        def oyin_natijasi():
            z = zar_otish()
            return "Yutdingiz!" if z == 6 else f"Yana urining ({z})"

        def ob_havo_xabari(api):
            t = api.harorat("Toşkent")
            return "Issiq" if t > 30 else "Salqin"

        class MockTest(unittest.TestCase):
            @patch("random.randint", return_value=6)
            def test_yutish(self, soxta_randint):
                self.assertEqual(oyin_natijasi(), "Yutdingiz!")
                soxta_randint.assert_called_once_with(1, 6)

            @patch("random.randint", return_value=2)
            def test_yutqazish(self, _):
                self.assertIn("2", oyin_natijasi())

            def test_api(self):
                api = Mock()
                api.harorat.return_value = 38          # internetsiz "API"
                self.assertEqual(ob_havo_xabari(api), "Issiq")
                api.harorat.assert_called_once_with("Toşkent")

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["Testda internet API örniga soxta obyekt qöyişning asosiy sababi?", ["Kod çiroyli köriniş uçun", "Test tez, internetsiz va har doim bir xil natija bilan işlaşi uçun", "API ni buziş uçun", "Mock majburiy talab"], 1, "Mock testni taşqi omillardan mustaqil qiladi."]
    },
    {
      t: "TDD — testga asoslangan işlab çiqiş",
      s: "Qizil → Yaşil → Refaktoring",
      b: r`
        **TDD** (Test-Driven Development) — avval **test**, keyin **kod** yoziladigan yondaşuv. Sikl uç bosqiçdan iborat:

        1. **Qizil** — hali yöq imkoniyat uçun test yoziladi. U muvaffaqiyatsiz böladi;
        2. **Yaşil** — testdan ötadigan **eng oddiy** kod yoziladi;
        3. **Refaktoring** — kod tozalanadi va yaxşilanadi, testlar yaşil bölib qolaveradi.

        TDD ning foydasi:
        - kod boşidan test qilinadigan qilib loyihalanadi;
        - nima qiliş kerakligi aniq — test talabni ifodalaydi;
        - testlar töplami ösib boradi va keyingi özgarişlarni himoya qiladi.

        **Test qamrovi** (coverage) — kodning neçta foizi testlar bilan tekşirilganini körsatadi: ~pip install coverage~ → ~coverage run -m pytest~ → ~coverage report~.

        Quyida TDD bilan yozilgan parol tekşiruvçi — testlar talablarni bildiradi, funksiya esa ularni bajaradi.
      `,
      code: r`
        import unittest

        # 2-3 bosqiç: testlardan ötadigan va tozalangan kod
        def parol_kuchli(p):
            return (len(p) >= 8
                    and any(c.isdigit() for c in p)
                    and any(c.isupper() for c in p)
                    and any(not c.isalnum() for c in p))

        # 1-bosqiç: avval talablar testlar körinişida yozilgan
        class ParolTest(unittest.TestCase):
            def test_qisqa(self):
                self.assertFalse(parol_kuchli("Ab1!"))
            def test_raqamsiz(self):
                self.assertFalse(parol_kuchli("Abcdefg!"))
            def test_katta_harfsiz(self):
                self.assertFalse(parol_kuchli("abcdef1!"))
            def test_belgisiz(self):
                self.assertFalse(parol_kuchli("Abcdefg1"))
            def test_kuchli(self):
                self.assertTrue(parol_kuchli("Kiut2026!"))

        unittest.main(argv=[""], exit=False, verbosity=2)
      `,
      check: ["TDD siklining töğri tartibi?", ["Kod → Test → Hujjat", "Qizil (test) → Yaşil (kod) → Refaktoring", "Refaktoring → Test → Kod", "Yaşil → Qizil → Kod"], 1, "Avval muvaffaqiyatsiz test, keyin uni ötkazuvçi kod, keyin tozalaş."]
    }
  ],
  quiz: [
    ["unittest da test sinfi qaysi sinfdan meros oladi?", ["~unittest.Test~", "~unittest.TestCase~", "~unittest.Case~", "~object~"], 1, "~unittest.TestCase~."],
    ["Test natijasida ~F~ harfi nimani bildiradi?", ["Test ötdi", "Tekşiruv muvaffaqiyatsiz (failure)", "Kutilmagan xato (error)", "Test ötkazib yuborildi"], 1, "F — failure, E — error, . — ötdi."],
    ["Funksiya xato çiqarişini tekşiruvçi usul?", ["~assertError~", "~with self.assertRaises(Xato):~", "~assertFalse~", "~try/except~ majburiy"], 1, "~assertRaises~ kontekst menejeri sifatida işlatiladi."],
    ["~tearDown()~ qaçon işlaydi?", ["Har bir testdan oldin", "Har bir testdan keyin", "Faqat xato bölganda", "Heç qaçon"], 1, "Resurslarni tozalaş uçun har bir test oxirida."],
    ["pytest da test qanday yoziladi?", ["Faqat sinf içida", "Oddiy ~test_~ funksiya va ~assert~ bilan", "~@test~ dekoratori bilan", "XML faylda"], 1, "pytest oddiy funksiyalar va ~assert~ bilan işlaydi."],
    ["doctest nimani tekşiradi?", ["Kod uslubini (PEP 8)", "Docstringdagi ~>>>~ misollarini", "Fayl hajmini", "Import qilinganlarni"], 1, "Docstring misollari bajarilib, natija soliştiriladi."],
    ["~@patch(\"random.randint\", return_value=3)~ nima qiladi?", ["~randint~ ni öçiradi", "Test davomida ~randint~ har doim 3 qaytaradi", "3 ta tasodifiy son yaratadi", "Testni 3 marta işlatadi"], 1, "patch funksiyani vaqtinça mock bilan almaştiradi."],
    ["TDD da birinçi qadam nima?", ["Kod yoziş", "Muvaffaqiyatsiz böladigan test yoziş", "Refaktoring", "Hujjat yoziş"], 1, "Qizil bosqiç — avval test."],
    ["Testlar mustaqil bölişi kerak degani nima?", ["Ular alohida kompyuterda işlaydi", "Bir test natijasi boşqasiga ta'sir qilmaydi va tartib muhim emas", "Har bir test alohida faylda", "Testlar kodsiz yoziladi"], 1, "Har bir test toza holatdan boşlanadi."],
    ["Kodning qança qismi testlar bilan tekşirilganini körsatadigan ölçov?", ["Test tezligi", "Test qamrovi (coverage)", "Murakkablik", "Kod uzunligi"], 1, "~coverage~ vositasi bu foizni hisoblaydi."]
  ]
});

;
/* GUI misollarining haqiqiy oyna rasmlari (Windows 11 da olingan). Kalit: bob-dars-misol */
var GUI_SHOTS = {
 "10-1-0": [
  {
   "src": "img/gui/10-1-0-0.png",
   "w": 422,
   "h": 251
  }
 ],
 "10-2-0": [
  {
   "src": "img/gui/10-2-0-0.png",
   "w": 202,
   "h": 230
  }
 ],
 "10-3-0": [
  {
   "src": "img/gui/10-3-0-0.png",
   "w": 202,
   "h": 131
  }
 ],
 "10-4-0": [
  {
   "src": "img/gui/10-4-0-0.png",
   "w": 202,
   "h": 142
  }
 ],
 "10-5-0": [
  {
   "src": "img/gui/10-5-0-0.png",
   "w": 642,
   "h": 451
  }
 ],
 "10-6-0": [
  {
   "src": "img/gui/10-6-0-0.png",
   "w": 522,
   "h": 331
  }
 ],
 "11-2-0": [
  {
   "src": "img/gui/11-2-0-0.png",
   "w": 276,
   "h": 323
  }
 ],
 "11-3-0": [
  {
   "src": "img/gui/11-3-0-0.png",
   "w": 276,
   "h": 271
  }
 ],
 "11-4-0": [
  {
   "src": "img/gui/11-4-0-0.png",
   "w": 422,
   "h": 291
  }
 ],
 "13-5-0": [
  {
   "src": "img/gui/13-5-0-0.png",
   "w": 664,
   "h": 362
  }
 ],
 "9-1-0": [
  {
   "src": "img/gui/9-1-0-0.png",
   "w": 402,
   "h": 289
  }
 ],
 "9-2-0": [
  {
   "src": "img/gui/9-2-0-0.png",
   "w": 322,
   "h": 239
  }
 ],
 "9-3-0": [
  {
   "src": "img/gui/9-3-0-0.png",
   "w": 342,
   "h": 262
  }
 ],
 "9-4-0": [
  {
   "src": "img/gui/9-4-0-0.png",
   "w": 362,
   "h": 299
  }
 ],
 "9-5-0": [
  {
   "src": "img/gui/9-5-0-0.png",
   "w": 422,
   "h": 304
  }
 ],
 "9-6-0": [
  {
   "src": "img/gui/9-6-0-0.png",
   "w": 378,
   "h": 479
  }
 ]
};
