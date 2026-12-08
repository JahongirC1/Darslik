/* ============================================================
   KITOBDAGI GAPLAR — «Gaplar» mashqlari (qism ekranidagi «💬 Gaplar»)
   ------------------------------------------------------------
   Ma'lumot: GAPLAR[qism raqami] = [{ n, ar, uz }]
     n  — kitobdagi joyi: '529-1' = 529-mashq, 1-gap; 'd531-3' = 531-mashq
          suhbati, 3-gap; 'm20-2' = Yigirmanchi matn, 2-gap
     ar — arabcha gap, kitobdagidek (harakatsiz)
     k  — suhbatda kim gapiradi (suhbat gaplarida; raqami — kitobdagi replika)
     uz — o'zbekcha tarjimasi (20-qismniki dastlab dastur tomonidan qilingan,
          ustoz tekshirib tuzatadi; bo'sh bo'lsa, tarjima va to'g'ri/noto'g'ri
          mashqlariga bu gap kirmaydi)
   Mashqlar: tuzish (so'zlarni tartibga qo'yish), boshjoy (bo'sh joyga
   o'xshash variantlardan to'g'ri so'z), tarjima (o'zbekcha gap → bir-biriga
   juda o'xshash 4 ta arabcha variant), tf (tarjima to'g'rimi?).
   O'xshash variantlar avtomatik: so'z shakli (boshi, oxiri, uzunligi)
   bo'yicha eng yaqin so'zlar kitob gaplari va lug'atdan olinadi.
   index.html bu faylni gaplar.js?v=<versiya> qilib yuklaydi.
   ============================================================ */
(function () {
'use strict';

const GAPLAR = window.GAPLAR = {
  20: [
    // 529-mashq (IX bob fe'llari)
    { n: '529-1', ar: 'اضطرب نبض الأسيرة وأخذ وجهها يحمر ويصفر.', uz: 'Asira ayolning tomir urishi tezlashdi, yuzi goh qizarib, goh sarg‘aya boshladi.' },
    { n: '529-2', ar: 'اسود من الخجل وجه ذلك الرجل.', uz: 'Uyatdan o‘sha kishining yuzi qorayib ketdi.' },
    { n: '529-3', ar: 'رفعت رأسها نحو ازرقاق السماء.', uz: 'U (ayol) boshini osmonning ko‘kligi tomon ko‘tardi.' },
    { n: '529-4', ar: 'احتقن وجهه واحمرت عيناه المربدتان.', uz: 'Uning yuziga qon yugurdi, kulrang tusga kirgan ko‘zlari qizarib ketdi.' },
    { n: '529-5', ar: 'كان طريق النهر يشبه بشيء لتلك الوعورة وذلك الاعوجاج.', uz: 'Daryo yo‘li o‘sha past-balandlik va o‘sha egri-bugrilikka biroz o‘xshar edi.' },
    { n: '529-6', ar: 'ألوان قوس قزح: الأحمر والبرتقالي والأزرق والنيلي والأصفر والبنفسجي.', uz: 'Kamalakning ranglari: qizil, to‘q sariq, ko‘k, niliy, sariq va binafsharang.' },
    { n: '529-7', ar: 'كانت عينا سوزان محمرتين كالجمر.', uz: 'Suzanning ko‘zlari cho‘g‘dek qizargan edi.' },
    { n: '529-8', ar: 'البذور عندما تختفي تحت الأرض تصبح سرا في اخضرار صفحة البستان.', uz: 'Urug‘lar yer ostiga yashiringanda bog‘ sahnining yashillanishida bir sirga aylanadi.' },
    { n: '529-9', ar: 'أصاب الاضطراب قانونهم وأحكامهم بما جاءتهم به تلك الصحف المعوجة البيان.', uz: 'O‘sha sharhi buzuq sahifalar ularga olib kelgan narsalar sababli qonunlari va hukmlarida chalkashlik paydo bo‘ldi.' },
    { n: '529-10', ar: 'أنتم عبيد الغباوة والغباوة هي أشد اسودادا من بشرة الزنوج.', uz: 'Sizlar ahmoqlikning qullarisiz, ahmoqlik esa zinjilarning terisidan ham qoraroqdir.' },
    { n: '529-11', ar: 'أفلا ترى لون وجهي مصفرا كالذهب؟', uz: 'Yuzimning rangi oltindek sarg‘ayganini ko‘rmayapsanmi?' },
    { n: '529-12', ar: 'الوجه المحمر يضمر صوت الشكر وأما الوجه المصفر فيضمر صوت الصبر والنكران.', uz: 'Qizargan yuz shukr ovozini yashiradi, sarg‘aygan yuz esa sabr va inkor ovozini yashiradi.' },
    { n: '529-13', ar: 'لقد لوى فمه وذكر اسم ذلك الرجل المحترم ساخرا فبقي فمه معوجا.', uz: 'U og‘zini burib, o‘sha hurmatli kishining ismini masxara qilib tilga oldi va og‘zi qiyshiqligicha qolib ketdi.' },
    // 531-mashq (suhbat)
    { n: 'd531-1', k: 'Salim', ar: 'أريد أن أعرف رأيك يا كريم.', uz: 'Karim, fikringni bilmoqchiman.' },
    { n: 'd531-2', k: 'Karim', ar: 'في أي موضوع؟', uz: 'Qaysi masalada?' },
    { n: 'd531-3', k: 'Salim', ar: 'سيزورني غدا طالب مصري يمر بطشقند في طريقه إلى الصين وسيبقى ليلة واحدة هنا في طشقند.', uz: 'Ertaga meni Xitoyga ketayotib Toshkentdan o‘tadigan misrlik bir talaba ziyorat qiladi va u shu yerda, Toshkentda bir kecha qoladi.' },
    { n: 'd531-3b', k: 'Salim', ar: 'إلى أين تقترح أن نذهب معه؟', uz: 'U bilan qayerga borishimizni taklif qilasan?' },
    { n: 'd531-4', k: 'Karim', ar: 'إلى أحد المتاحف مثل متحف الفنون أو حديقة الشاعر نوائي.', uz: 'San’at muzeyi kabi muzeylardan biriga yoki shoir Navoiy bog‘iga.' },
    { n: 'd531-5', k: 'Salim', ar: 'ولكن سيأتي في المساء لا في الصباح ويسافر في فجر اليوم التالي.', uz: 'Lekin u ertalab emas, kechqurun keladi va ertasi kuni tongda jo‘nab ketadi.' },
    { n: 'd531-6', k: 'Karim', ar: 'إذن خذه إلى أحد القصور مثل قصر الفنون باسم عليشير نوائي أو قصر تركستان أو قصر صداقة الشعوب.', uz: 'Unday bo‘lsa, uni Alisher Navoiy nomidagi San’at saroyi, «Turkiston» saroyi yoki Xalqlar do‘stligi saroyi kabi saroylardan biriga olib bor.' },
    { n: 'd531-7', k: 'Salim', ar: 'هذه فكرة هائلة! فهو سيسمع الأغاني الأوزبكية والموسيقى الأوزبكية الحديثة والقديمة.', uz: 'Bu ajoyib fikr! U o‘zbek qo‘shiqlarini, zamonaviy va qadimiy o‘zbek musiqasini tinglaydi.' },
    { n: 'd531-8', k: 'Karim', ar: 'وسيرى الرقص الشعبي الأوزبكي في تنفيذ أشهر الراقصات وسيعجبه الرقص الأوزبكي الأصيل.', uz: 'Eng mashhur raqqosalar ijrosida o‘zbek xalq raqsini ko‘radi va asl o‘zbek raqsi unga yoqadi.' },
    { n: 'd531-9', k: 'Salim', ar: 'هذا اقتراح جميل ولهذا أدعوك إلى مقابلة صديقي والذهاب معنا إلى أحد هذه القصور.', uz: 'Bu yaxshi taklif, shuning uchun seni do‘stim bilan uchrashishga va biz bilan shu saroylardan biriga borishga taklif qilaman.' },
    { n: 'd531-10', k: 'Karim', ar: 'سأذهب معك ولكن بشرط أن تدفع أنت الحساب.', uz: 'Sen bilan boraman, lekin hisobni sen to‘lashing sharti bilan.' },
    // 537-mashq (X bob fe'llari)
    { n: '537-1', ar: 'استيقظت اليوم من نومي صباحا باكرا ثم قمت بالتمرينات الرياضية.', uz: 'Bugun ertalab barvaqt uyqudan uyg‘ondim, keyin badantarbiya mashqlarini bajardim.' },
    { n: '537-2', ar: 'ذهبت إلى الحديقة في يوم من أيام الربيع.', uz: 'Bahor kunlarining birida bog‘ga bordim.' },
    { n: '537-2b', ar: 'أعجبني جمال أزهارها ونضرة أوراقها وطيب أريجها وما استطعت ألا أقطف منها الورد والنرجس.', uz: 'Uning gullarining go‘zalligi, barglarining ko‘rkamligi va xushbo‘y hidi menga yoqdi, undan atirgul va nargis uzmasdan turolmadim.' },
    { n: '537-3', ar: 'كان رأسها يكاد ينفجر من شدة الألم فاستلقت على فراشها بثياب النهار.', uz: 'Og‘riqning zo‘ridan boshi yorilib ketay der edi, shunda u kunduzgi kiyimida to‘shagiga cho‘zildi.' },
    { n: '537-4', ar: 'أهم ما تستورده الهند: الآلات والسيارات والمواد الكيماوية.', uz: 'Hindiston chetdan olib keladigan eng muhim narsalar: mashina-uskunalar, avtomobillar va kimyoviy moddalar.' },
    { n: '537-5', ar: 'ألا يستحق زوجك منك مثل هذه الهدايا يا بنتي؟', uz: 'Qizim, eringiz sizdan shunday sovg‘alarga arzimaydimi?' },
    { n: '537-6', ar: 'هنا بلغ الصديقان فناء المحطة فأمسكا سيارة فاستغلاها.', uz: 'Shu payt ikki do‘st bekat maydoniga yetib kelishdi, bir mashinani to‘xtatib, undan foydalanishdi.' },
    { n: '537-7', ar: 'بعد حين من الزمان اكتشف الإنسان الذهب والفضة وبدأ يستعملهما في التجارة.', uz: 'Oradan bir muncha vaqt o‘tib inson oltin va kumushni kashf qildi va ularni savdoda ishlata boshladi.' },
    { n: '537-8', ar: 'لا يوجد ضمن عفشي المذكور أصناف ممنوعة أو ما يستحق رسوما جمركية.', uz: 'Ko‘rsatilgan yukim orasida taqiqlangan narsalar yoki bojxona to‘loviga loyiq narsa yo‘q.' },
    { n: '537-9', ar: 'أول من رتب البريد في الإسلام معاوية بن أبي سفيان واستمر بعده في دولة بني أمية وبني العباس.', uz: 'Islomda pochtani birinchi bo‘lib yo‘lga qo‘ygan kishi Muoviya ibn Abu Sufyondir, undan keyin u Umaviylar va Abbosiylar davlatida davom etdi.' },
    { n: '537-10', ar: 'كان يقف الضيف مع الحاضرين وأخذ الضيفة من يدها ليقدمها إليهم وسط حشد من المحترمين وبدأت الضيفة تستجوبه.', uz: 'Mehmon hozir bo‘lganlar bilan turgan edi; u mehmon ayolni hurmatli kishilar orasida ularga tanishtirish uchun qo‘lidan oldi, mehmon ayol esa uni so‘roqqa tuta boshladi.' },
    { n: '537-11', ar: 'عندما تتعطل سيارتي سأستعين بك يا صديقي.', uz: 'Do‘stim, mashinam buzilib qolsa, sendan yordam so‘rayman.' },
    { n: '537-12', ar: 'بدأت الدبابات تتحول خارجة من حقل الألغام وبدأ البعض الآخر يستدير متراجعا.', uz: 'Tanklar mina maydonidan chiqib burila boshladi, boshqalari esa orqaga chekinib aylana boshladi.' },
    { n: '537-13', ar: 'استدارت البنت على جنبها الأيمن لتواجه أمها النائمة.', uz: 'Qiz uxlayotgan onasiga yuzma-yuz bo‘lish uchun o‘ng yoniga o‘girildi.' },
    { n: '537-14', ar: 'استفزه تصرف السائق هذا فراح يصرخ بقبضته من وراء السيارة.', uz: 'Haydovchining bu qilig‘i uning jahlini chiqardi va u mashina orqasidan mushtini ko‘tarib baqira boshladi.' },
    { n: '537-15', ar: 'هو يستحق شيئا من الاستلطاف وهي بدورها تستحق التشجيع.', uz: 'U (yigit) biroz erkalashga arziydi, u (qiz) esa o‘z navbatida rag‘batlantirishga arziydi.' },
    { n: '537-16', ar: 'تصببت قطرات العرق الصافية من جبينها ثم همد جسمها فجأة واستلقت على سريرها الصغير مغمضة العينين تائهة.', uz: 'Peshonasidan tiniq ter tomchilari oqib tushdi, keyin badani birdan holsizlandi va u ko‘zlarini yumib, o‘zini yo‘qotgan holda kichkina karavotiga cho‘zildi.' },
    { n: '537-17', ar: 'غص ذهن أمير بتساؤلات شتى: كيف ستستقبلها أمه وكيف سيكون موقف أخته؟', uz: 'Amirning xayoli turli savollarga to‘lib ketdi: onasi uni qanday kutib oladi, singlisining munosabati qanday bo‘ladi?' },
    { n: '537-18', ar: 'في سكون هائل غادروا مكان الحادث واستعاد عبد الرحيم شيئا من توازنه وبدأ يروي كيف جاء رجال الشرطة العسكرية والمدنية.', uz: 'Ular qo‘rqinchli jimlik ichida hodisa joyini tark etishdi; Abdurahim biroz o‘ziga keldi va harbiy hamda fuqarolik politsiyasi xodimlari qanday kelganini hikoya qila boshladi.' },
    { n: '537-19', ar: 'لقد استفسر الحكيم بهذا الطريق من تلك الجارية عن أحبائها.', uz: 'Hakim shu yo‘l bilan o‘sha cho‘ridan uning yaqinlari haqida batafsil so‘rab bildi.' },
    { n: '537-20', ar: 'إذا وقع في فم الإنسان الحي قذى لا يستريح حتى يلفظه.', uz: 'Agar tirik insonning og‘ziga gard tushsa, uni tuflab tashlamaguncha tinchimaydi.' },
    { n: '537-21', ar: 'تستحسن جميع شعوب أوزبكستان سياسة حكومتها.', uz: 'O‘zbekistonning barcha xalqlari o‘z hukumatining siyosatini ma’qullaydi.' },
    { n: '537-22', ar: 'سوف نستخدم كل الوسائل والطرق لتعزيز قدرة جمهوريتنا الاقتصادية والاجتماعية.', uz: 'Respublikamizning iqtisodiy va ijtimoiy qudratini mustahkamlash uchun barcha vosita va yo‘llardan foydalanamiz.' },
    { n: '537-23', ar: 'مضت النفوس في الصحراء واستراحت أرواحهم وأبدانهم.', uz: 'Jonlar sahroda o‘tib ketdi, ularning ruhlari va tanalari orom oldi.' },
    { n: '537-24', ar: 'كيف تقول يا أخي «لا تخف!» لمن لا يستشعر الخوف وأي درس تعلمه وهو ليس محتاجا للدرس؟', uz: 'Birodar, qo‘rquvni sezmaydigan odamga qanday qilib «Qo‘rqma!» deysan, darsga muhtoj bo‘lmagan odamga qanday dars o‘rgatasan?' },
    // 542-mashq (X bob fe'llari)
    { n: '542-1', ar: 'أستحلفك يا رفيقي بكل ما هو عزيز لديك في هذه الدنيا.', uz: 'Do‘stim, bu dunyoda senga aziz bo‘lgan hamma narsa haqqi sendan qasam ichishingni so‘rayman.' },
    { n: '542-2', ar: 'استيقظوا أيها النيام وانتبهوا أيها السكارى وأسرعوا لنريكم أسرار الحب والموت والحياة.', uz: 'Ey uxlayotganlar, uyg‘oninglar, ey mastlar, hushingizga kelinglar va shoshilinglar, sizlarga muhabbat, o‘lim va hayot sirlarini ko‘rsataylik.' },
    { n: '542-3', ar: 'لم تشأ أن أموت قبل أن أتعلم ما بقي من أسرار الحياة فبعثتكما إلي لكي تسترجعاني من أعماق الهاوية والعدم.', uz: 'Hayot sirlaridan qolganini o‘rganmasimdan oldin o‘lishimni xohlamading, shuning uchun meni tubsizlik va yo‘qlik qa’ridan qaytarib olishlaring uchun ikkovingizni menga yubording.' },
    { n: '542-4', ar: 'لم يستطع حارس المرمى صد الكرة.', uz: 'Darvozabon to‘pni qaytara olmadi.' },
    { n: '542-5', ar: 'لقد اخترت لك يا عزيزي مكانا جيدا وحاولت أن تكون بجوار النافذة كي تستطيع أن تستمتع بمناظر الريف المصري الجميلة.', uz: 'Azizim, senga yaxshi joy tanladim va Misr qishlog‘ining go‘zal manzaralaridan huzur qila olishing uchun deraza yonida bo‘lishiga harakat qildim.' },
    { n: '542-6', ar: 'كان من الضروري لي أن أستبدل بعض السومات الأوزبكية لعملة أجنبية كي أشتري ما يلزمني في الطريق إلى الولايات المتحدة الأمريكية.', uz: 'Amerika Qo‘shma Shtatlariga ketayotib yo‘lda kerakli narsalarni sotib olishim uchun bir qancha o‘zbek so‘mini chet el valyutasiga almashtirishim zarur edi.' },
    { n: '542-7', ar: 'لقد فرح أخي عادل وأختي سلوى فرحا شديدا عندما وافق أبي وأمي على قضاء صيف هذا العام معي في بيروت لنستنشق الهواء المنعش هناك.', uz: 'Otam va onam bu yilgi yozni men bilan Bayrutda o‘tkazishga rozi bo‘lganida, u yerning tetiklantiruvchi havosidan to‘yib-to‘yib nafas olishimiz uchun akam Odil va opam Salvo juda xursand bo‘lishdi.' },
    { n: '542-8', ar: 'أنا وصلت إلى القاهرة منذ شهرين ولم أشاهد متاحف المدينة بعد وأريد أن أستطلع رأيك يا كريم في زيارة أحد المتاحف.', uz: 'Men Qohiraga ikki oy oldin keldim va hali shahar muzeylarini ko‘rmadim; Karim, muzeylardan biriga borish haqida fikringni bilmoqchiman.' },
    { n: '542-9', ar: 'لقد بدأ كثير من المستشرقين الأوروبيين في دراسة اللغة الروسية حتى يستطيعوا قراءة مجلة الدراسات الشرقية لجمعية الآثار الروسية.', uz: 'Ko‘plab yevropalik sharqshunoslar Rus arxeologik jamiyatining «Sharqshunoslik» jurnalini o‘qiy olishlari uchun rus tilini o‘rgana boshladilar.' },
    { n: '542-10', ar: 'وهكذا قبل أن يستقر الصحن على المائدة اندلقت منه قطرات على كتف الضابط.', uz: 'Shunday qilib, likopcha dasturxonga o‘rnashmasidan oldin undan zobitning yelkasiga tomchilar to‘kildi.' },
    { n: '542-11', ar: 'لا تتيح مهنتي الحرة هذه لهؤلاء الخنازير أن يستعبدوني.', uz: 'Mening bu erkin kasbim bu cho‘chqalarga meni qul qilishga imkon bermaydi.' },
    { n: '542-12', ar: 'هب أمير واقفا ليستقبل عبد الرحيم بالأحضان.', uz: 'Amir Abdurahimni quchoq ochib kutib olish uchun sapchib o‘rnidan turdi.' },
    { n: '542-13', ar: 'هذه المرة لم يستعمل أمير نداء «يا رفيق» بل استعمل نداء «يا أخي».', uz: 'Bu safar Amir «O‘rtoq» murojaatini ishlatmadi, balki «Birodar» murojaatini ishlatdi.' },
    { n: '542-14', ar: 'لبست ثوب العيش لم أستشر وحرت فيه بين شتى الفكر.', uz: 'Hayot kiyimini kiydim, maslahat so‘ramadim, unda turli fikrlar orasida hayron qoldim.' },
    { n: '542-15', ar: 'إذا أصابك الغم فاستغفر الله.', uz: 'Agar seni g‘am bossa, Allohdan mag‘firat so‘ra.' },
    { n: '542-16', ar: 'ماذا تفعل النظرات القاسية في فؤاد تلك الصبية؟', uz: 'Shafqatsiz nigohlar o‘sha qizning qalbida nima qiladi?' },
    { n: '542-16b', ar: 'هي سمعت نداء الحب فاستيقظت.', uz: 'U muhabbat nidosini eshitdi va uyg‘ondi.' },
    { n: '542-17', ar: 'تصرخ نفوسكم متظلمة في كل يوم وقلوبكم تستغيث متوجعة في كل ليلة.', uz: 'Har kuni jonlaringiz shikoyat qilib faryod chekadi, har kecha qalblaringiz azoblanib yordam so‘raydi.' },
    { n: '542-18', ar: 'يجب علينا أن نستعطف عمدتنا ونرجوه أن يقيم هذا الشاب ممثلا له في هذه القرية.', uz: 'Qishloq oqsoqolimizdan yalinib, bu yigitni shu qishloqda o‘z vakili qilib tayinlashini iltimos qilishimiz kerak.' },
    { n: '542-19', ar: 'في المدارس والمكاتب تناجيك الشبيبة البائسة وفي الجامعات والمعاهد تستميلك الكتب المتروكة وفي المحاكم والمجالس تستغيث بك القوانين المهملة فأشفقي أيتها الحرية.', uz: 'Maktab va idoralarda baxtsiz yoshlar sendan munojot qilib so‘raydi, universitet va institutlarda tashlab qo‘yilgan kitoblar seni o‘ziga jalb qiladi, sud va majlislarda ishlatilmay yotgan qonunlar sendan yordam so‘raydi — ey ozodlik, rahm qil!' },
    { n: '542-20', ar: 'يجب على كل من فلاحينا أن يستغل أراضيه وممتلكاته الأرضية أكثر ما يمكن.', uz: 'Har bir dehqonimiz o‘z yerlari va yer mulklaridan imkon qadar ko‘proq foydalanishi kerak.' },
    // 545-mashq (suhbat: do'konda)
    { n: 'd545-1', k: 'Farid', ar: 'صباح الورد!', uz: 'Xayrli tong (so‘zma-so‘z: atirgulli tong)!' },
    { n: 'd545-2', k: 'Sotuvchi', ar: 'صباح القشدة! أهلا وسهلا بكما!', uz: 'Xayrli tong (so‘zma-so‘z: qaymoqli tong)! Xush kelibsizlar!' },
    { n: 'd545-3', k: 'Farid', ar: 'يا عزيزي، أعطني من فضلك حذاء أسمر لامعا مقاسه متوسط.', uz: 'Azizim, iltimos, menga o‘rtacha o‘lchamdagi yaltiroq jigarrang poyabzal bering.' },
    { n: 'd545-4', k: 'Sotuvchi', ar: 'توجد لدينا عدة أنواع من هذه الأحذية وأحسنها هو حذاء ذو شكل جميل جدا واستلمناه من المصنع أمس.', uz: 'Bizda bu poyabzallarning bir necha turi bor, eng yaxshisi juda chiroyli shakldagi poyabzal, uni kecha fabrikadan qabul qilib oldik.' },
    { n: 'd545-5', k: 'Farid', ar: 'أرنيه من فضلك.', uz: 'Iltimos, uni menga ko‘rsating.' },
    { n: 'd545-7', k: 'Farid', ar: 'هو جميل فعلا ولونه يعجبني. ما رأيك يا كامل؟', uz: 'U haqiqatan ham chiroyli, rangi menga yoqyapti. Kamil, fikring qanday?' },
    { n: 'd545-8', k: 'Kamil', ar: 'يا له من حذاء جميل! سأشتري أنا أيضا مثل هذا الحذاء.', uz: 'Qanday chiroyli poyabzal! Men ham shunday poyabzal sotib olaman.' },
    { n: 'd545-8b', k: 'Kamil', ar: 'أعطني من فضلك حذاء آخر مقاسه متوسط وأنا أريد أن أجربه.', uz: 'Iltimos, menga ham o‘rtacha o‘lchamdagi boshqa poyabzal bering, uni kiyib ko‘rmoqchiman.' },
    { n: 'd545-9', k: 'Sotuvchi', ar: 'تفضل، يمكنك أن تجرب أمام هذه المرآة.', uz: 'Marhamat, shu oyna oldida kiyib ko‘rishingiz mumkin.' },
    { n: 'd545-10', k: 'Kamil', ar: 'مع الأسف هذا الحذاء واسع قليلا، أعطني من فضلك الزوج الأصغر منه.', uz: 'Afsuski, bu poyabzal biroz keng, iltimos, menga undan kichikroq juftini bering.' },
    { n: 'd545-12', k: 'Kamil', ar: 'آه، هذا المقاس مناسب لي. أين ندفع الثمن؟', uz: 'Oh, bu o‘lcham menga to‘g‘ri keladi. Pulini qayerga to‘laymiz?' },
    { n: 'd545-13', k: 'Sotuvchi', ar: 'في الخزينة عند المدخل.', uz: 'Kirish eshigi yonidagi kassaga.' },
    { n: 'd545-14', k: 'Kamil', ar: 'شكرا، هيا يا فريد نذهب إلى الخزينة وندفع هناك النقود.', uz: 'Rahmat. Qani, Farid, kassaga borib, pulni o‘sha yerda to‘laymiz.' },
    { n: 'd545-15', k: 'Farid', ar: 'يا موظف الخزينة، خذ من فضلك منا النقود للحذاءين.', uz: 'Kassir, iltimos, ikki juft poyabzal uchun pulni bizdan oling.' },
    { n: 'd545-16', k: 'Kassir', ar: 'شكرا، ولكن يجب علي أن أعد النقود ثم أضرب على الآلة ثم تظهر الفاتورة.', uz: 'Rahmat, lekin men pulni sanashim, keyin apparatga urishim kerak, so‘ng chek chiqadi.' },
    { n: 'd545-16b', k: 'Kassir', ar: 'تفضل هذه هي الفاتورة.', uz: 'Marhamat, mana chek.' },
    { n: 'd545-17', k: 'Kamil', ar: 'يجب علينا أن نذهب بهذه الفاتورة إلى البائع.', uz: 'Bu chek bilan sotuvchiga borishimiz kerak.' },
    { n: 'd545-18', k: 'Farid', ar: 'نعم، لنسرع. تفضل يا بائع هذه هي الفاتورة.', uz: 'Ha, tezroq boraylik. Marhamat, sotuvchi, mana chek.' },
    { n: 'd545-19', k: 'Sotuvchi', ar: 'تفضلا الحذاءين وألف مبروك.', uz: 'Marhamat, poyabzallaringizni oling, muborak bo‘lsin!' },
    { n: 'd545-20', k: 'Farid va Kamil', ar: 'الله يبارك فيك وشكرا.', uz: 'Alloh senga baraka bersin, rahmat.' },
    // 551-mashq (X bob masdar va sifatdoshlari)
    { n: '551-1', ar: 'كليتا الآداب واللغات العالمية لجامعتنا مستعدتان للمباراة الرياضية.', uz: 'Universitetimizning adabiyot va jahon tillari fakultetlari sport musobaqasiga tayyor.' },
    { n: '551-2', ar: 'استقلال جمهوريتنا شرف وسعادة لكل مواطنيها.', uz: 'Respublikamizning mustaqilligi uning barcha fuqarolari uchun sharaf va baxtdir.' },
    { n: '551-3', ar: 'هل يمكن أن يكون هذا الجواب صحيحا؟ مستحيل.', uz: 'Bu javob to‘g‘ri bo‘lishi mumkinmi? Mumkin emas.' },
    { n: '551-4', ar: 'كتبت مقالة كبيرة في جريدة الأهرام عن هذا المستشفى.', uz: '«Al-Ahrom» gazetasida bu kasalxona haqida katta maqola yozildi.' },
    { n: '551-5', ar: 'في السنوات الأخيرة نشر علماء جامعتنا مجموعتين من استنتاجاتهم العلمية.', uz: 'So‘nggi yillarda universitetimiz olimlari ilmiy xulosalaridan iborat ikki to‘plamni nashr etdilar.' },
    { n: '551-6', ar: 'الاستقلال السياسي يجب أن يقرن بالاستقلال الاقتصادي.', uz: 'Siyosiy mustaqillik iqtisodiy mustaqillik bilan birga bo‘lishi kerak.' },
    { n: '551-7', ar: 'الترام يقف ثم يتحرك والمدينة مستعجلة، كأنما كل شخص فيها على موعد حاسم وبقيت عليه ثوان.', uz: 'Tramvay to‘xtaydi, keyin yuradi, shahar esa shoshilgan, go‘yo undagi har bir kishining hal qiluvchi uchrashuvi bor-u, unga bir necha soniya qolgandek.' },
    { n: '551-8', ar: 'انتبه الرشيد إلى نفسه وصمم كعادته على استدراج الرجل للحديث عن نفسه.', uz: 'Rashid o‘ziga keldi va odatiga ko‘ra u kishini o‘zi haqida gapirishga tortishga qaror qildi.' },
    { n: '551-9', ar: 'يفتخر بلدنا باستشهاد أبنائه الأبطال لأجل استقلاله.', uz: 'Mamlakatimiz mustaqilligi yo‘lida shahid bo‘lgan qahramon farzandlari bilan faxrlanadi.' },
    { n: '551-10', ar: 'تليفون في حجرة النوم وتليفون في حجرة الاستقبال وتليفون في حجرة المكتب.', uz: 'Yotoqxonada telefon, mehmonxonada telefon va ish xonasida telefon.' },
    { n: '551-11', ar: 'تبادل أفراد الأسرة نظرات الاستغراب ولكن لم يقولوا شيئا.', uz: 'Oila a’zolari bir-birlariga ajablanib qarashdi, lekin hech narsa deyishmadi.' },
    { n: '551-12', ar: 'من المستحسن أن نأكل الفواكه بعد الغداء.', uz: 'Mevalarni tushlikdan keyin yeganimiz ma’qul.' },
    { n: '551-13', ar: 'في هذه الحقيبة الملابس المستعملة والأدوات الشخصية ولا يوجد ضمنها أصناف ممنوعة.', uz: 'Bu sumkada ishlatilgan kiyimlar va shaxsiy buyumlar bor, uning ichida taqiqlangan narsalar yo‘q.' },
    { n: '551-14', ar: 'ما مدة استعارة الكتب في مكتبتكم؟', uz: 'Kutubxonangizda kitoblarni qarzga olish muddati qancha?' },
    { n: '551-14b', ar: 'شهر، إذا لم يرد القارئ الكتاب في هذه المدة يحرم من الاستعارة نصف سنة.', uz: 'Bir oy; agar o‘quvchi shu muddatda kitobni qaytarmasa, yarim yil kitob olishdan mahrum bo‘ladi.' },
    { n: '551-15', ar: 'ما زال المستشرقون يعملون في ميادين الاستعراب المختلفة.', uz: 'Sharqshunoslar haligacha arabshunoslikning turli sohalarida ishlamoqdalar.' },
    { n: '551-16', ar: 'فقد تعودت يا أمير على الاستيقاظ المفاجئ والاستعداد السريع للإلحاق بباص الجامعة.', uz: 'Amir, sen to‘satdan uyg‘onishga va universitet avtobusiga yetib olish uchun tez tayyorlanishga odatlanib qolgansan.' },
    { n: '551-17', ar: 'خافت الأم أن يترك هذا الاندلاع أثرا سيئا على ابنها فحاولت إصلاح الموقف مستدركة.', uz: 'Ona bu janjal o‘g‘liga yomon ta’sir qoldirishidan qo‘rqdi va gapini to‘g‘rilab, vaziyatni yaxshilashga harakat qildi.' },
    { n: '551-18', ar: 'جماعة من رواد المقهى يهزون رؤوسهم باستحسان وإعجاب.', uz: 'Choyxonaga keluvchilarning bir guruhi ma’qullab va zavqlanib bosh chayqashadi.' },
    { n: '551-19', ar: 'كان الشارع خاليا من المارة باستثناء ثلة من تلاميذ المدرسة الابتدائية.', uz: 'Boshlang‘ich maktabning bir guruh o‘quvchilaridan tashqari ko‘chada o‘tkinchilar yo‘q edi.' },
    { n: '551-20', ar: 'معظم الإحصائيات الباردة المقدمة إلى حضرتك مستمد من النشرات الرسمية.', uz: 'Janobingizga taqdim etilgan quruq statistik ma’lumotlarning aksariyati rasmiy nashrlardan olingan.' },
    { n: '551-21', ar: 'أية علاقة طبيعية يمكن أن تنمو في الظروف الراهنة؟', uz: 'Hozirgi sharoitda qanday tabiiy munosabat rivojlanishi mumkin?' },
    { n: '551-21b', ar: 'الشعب في حالة هجوم مستمر والشعب الآخر في حالة مقاومة مستمرة.', uz: 'Bir xalq doimiy hujumda, ikkinchi xalq esa doimiy qarshilik ko‘rsatish holatida.' },
    { n: '551-22', ar: 'هي دخلت غرفتها ووضعت على الباتيفون أسطوانة وراحت تخلع ثيابها استعدادا للنوم.', uz: 'U xonasiga kirdi, patefonga plastinka qo‘ydi va uxlashga tayyorlanib kiyimlarini yecha boshladi.' },
    { n: '551-23', ar: 'استمرت الطالبة تحدق في الصور واحدة تلو الأخرى.', uz: 'Talaba qiz rasmlarga birin-ketin tikilishda davom etdi.' },
    { n: '551-23b', ar: 'في كل وجه ترى وجه صديقها ولم تتمكن من مواصلة الاستعراض فصفقت الألبوم بعنف وعادت إلى سريرها.', uz: 'Har bir yuzda do‘stining yuzini ko‘rardi; tomoshani davom ettira olmadi, albomni qattiq yopdi va karavotiga qaytdi.' },
    { n: '551-24', ar: 'لقد قرر ابني بناء مستقبله في الجيش أما هذه الأسرة فيكفيها ضابط واحد.', uz: 'O‘g‘lim kelajagini armiyada qurishga qaror qildi, bu oilaga esa bitta zobit yetarli.' },
    { n: '551-25', ar: 'الجثة موجودة في مستشفى الطب الشرعي وعليكم التحقق من هوية القتيل قبل اتخاذ الإجراءات القانونية.', uz: 'Jasad sud meditsinasi kasalxonasida; sud amaliyotini boshlashdan oldin o‘ldirilgan kishining shaxsini aniqlashingiz kerak.' },
    { n: '551-26', ar: 'حتى أسوأ عملاء السلطة لم يجرؤوا على الإعراب عن استنكارهم.', uz: 'Hatto hokimiyatning eng yomon malaylari ham o‘z noroziligini bildirishga jur’at qilisholmadi.' },
    { n: '551-27', ar: 'في الزاوية البعيدة وداد منكبة على بعض المراجع لاستكمال دراستها عن «هملت».', uz: 'Uzoq burchakda Vidod «Hamlet» haqidagi tadqiqotini nihoyasiga yetkazish uchun ba’zi qo‘llanmalarga berilib o‘tiribdi.' },
    { n: '551-28', ar: 'حاولت الطالبة استعادة حالتها السابقة ولكن لم تتمكن.', uz: 'Talaba qiz avvalgi holatiga qaytishga harakat qildi, lekin uddalay olmadi.' },
    // 555-mashq
    { n: '555', ar: 'نظرت إليه سوسن بعينين مغرورقتين بالدموع وقالت بشجاعة.', uz: 'Sausan unga yoshga to‘lgan ko‘zlari bilan qaradi va jasorat bilan dedi.' },
    // Yigirmanchi matn: سمرقند
    { n: 'm20-1', ar: 'سمرقند واحدة من أكبر مدن جمهوريتنا الأوزبكية المشمسة.', uz: 'Samarqand quyoshli O‘zbekiston respublikamizning eng katta shaharlaridan biridir.' },
    { n: 'm20-2', ar: 'وفي قرننا الحالي أصبحت سمرقند مركزا ضخما للثقافة المعاصرة والعلوم المتطورة وذلك لوجود العديد من المؤسسات العلمية مثل جامعة سمرقند والمعاهد العلمية المختلفة والمؤسسات الثقافية العديدة.', uz: 'Hozirgi asrimizda Samarqand zamonaviy madaniyat va rivojlangan fanlarning ulkan markaziga aylandi; bunga Samarqand universiteti, turli ilmiy institutlar va ko‘plab madaniy muassasalar kabi ilmiy muassasalarning ko‘pligi sabab bo‘ldi.' },
    { n: 'm20-3', ar: 'سمرقند هي من أقدم مدن آسيا الوسطى وكثير من الأحداث التاريخية العظيمة مرتبطة باسم هذه المدينة العريقة.', uz: 'Samarqand O‘rta Osiyoning eng qadimiy shaharlaridan biri bo‘lib, ko‘plab buyuk tarixiy voqealar bu ko‘hna shahar nomi bilan bog‘liq.' },
    { n: 'm20-4', ar: 'وقد مر على أرض هذه المدينة فرسان الإسكندر المقدوني والفاتحون العرب.', uz: 'Bu shahar zaminidan Iskandar Maqduniyning otliqlari va arab fotihlari o‘tgan.' },
    { n: 'm20-5', ar: 'كما شهدت هذه المدينة الهجوم المغولي الوحشي بقيادة جنكيزخان وهو هدم المدينة تهديما تاما.', uz: 'Shuningdek, bu shahar Chingizxon boshchiligidagi vahshiy mo‘g‘ul hujumiga guvoh bo‘lgan, u shaharni butkul vayron qilgan.' },
    { n: 'm20-6', ar: 'ولكن في عهد الأمير تيمور تمت إعادة بناء سمرقند ثم أصبحت عاصمة للسلطنة التيمورية.', uz: 'Lekin Amir Temur davrida Samarqand qayta qurildi, so‘ng Temuriylar saltanatining poytaxtiga aylandi.' },
    { n: 'm20-7', ar: 'كما بنيت في ذلك العهد المساجد والمدارس والقاعات.', uz: 'Shuningdek, o‘sha davrda masjidlar, madrasalar va zallar qurildi.' },
    { n: 'm20-8', ar: 'زين هذه البنايات المهندسون المعماريون بأفخم وأجمل النقوش والزخارف.', uz: 'Me’mor muhandislar bu binolarni eng hashamatli va eng go‘zal naqsh va bezaklar bilan bezadilar.' },
    { n: 'm20-9', ar: 'كذلك تطورت الثقافات والعلوم وذلك بسبب تأسيس المراكز العلمية والثقافية المختلفة.', uz: 'Shuningdek, turli ilmiy va madaniy markazlar tashkil etilgani sababli madaniyat va fanlar rivojlandi.' },
    { n: 'm20-10', ar: 'ولقد اشتهرت سمرقند في العالم بآثارها المعمارية الرائعة.', uz: 'Samarqand dunyoda o‘zining ajoyib me’moriy obidalari bilan mashhur bo‘ldi.' },
    { n: 'm20-11', ar: 'وخير دليل على هذه الآثار هي مدرسة بيبي خانيم و«كور أمير» وهو ضريح الأمير تيمور ومرصد أولوغبيك وهو عالم فلكي مشهور وحفيد الأمير تيمور ومجموعة ريغيستان المعمارية إلى آخره.', uz: 'Bu obidalarning eng yaxshi dalili Bibixonim madrasasi, Amir Temurning maqbarasi bo‘lgan «Go‘ri Amir», mashhur astronom va Amir Temurning nevarasi Ulug‘bekning rasadxonasi, Registon me’moriy majmuasi va boshqalardir.' },
    { n: 'm20-12', ar: 'وما زالت تلفت هذه الآثار المعمارية انتباه السياح حتى الآن.', uz: 'Bu me’moriy obidalar hozirgacha sayyohlar e’tiborini tortib kelmoqda.' },
    { n: 'm20-13', ar: 'وفي عهد السلطنة التيمورية عاش الشاعر الأوزبكي العبقري عليشير نوائي في سمرقند وتعلم فيها وكتب كثيرا من مؤلفاته هناك.', uz: 'Temuriylar saltanati davrida buyuk o‘zbek shoiri, daho Alisher Navoiy Samarqandda yashagan, u yerda o‘qigan va ko‘plab asarlarini o‘sha yerda yozgan.' },
    { n: 'm20-14', ar: 'وحاليا تهتم الدولة اهتماما بالغا للمحافظة على الآثار التاريخية الموجودة في سمرقند.', uz: 'Hozirgi kunda davlat Samarqanddagi tarixiy obidalarni saqlashga katta e’tibor bermoqda.' },
    { n: 'm20-15', ar: 'ولا تزال حتى الآن إعادة ترميم معظم الآثار المعمارية على أيدي الخبراء والمهندسين المعماريين المهرة.', uz: 'Hozirgacha ko‘pgina me’moriy obidalar mohir mutaxassislar va me’mor muhandislar qo‘li bilan qayta ta’mirlanmoqda.' },
    { n: 'm20-16', ar: 'كما يواصل سكان مدينة سمرقند عملهم المستمر لتزويد المدينة بكل وسائل الراحة.', uz: 'Shuningdek, Samarqand shahri aholisi shaharni barcha qulayliklar bilan ta’minlash uchun doimiy ishini davom ettirmoqda.' },
    // 557-mashq (matn bo'yicha savollar)
    { n: '557-1', ar: 'أين تقع مدينة سمرقند؟', uz: 'Samarqand shahri qayerda joylashgan?' },
    { n: '557-2', ar: 'بأي سبب أصبحت سمرقند مركزا للثقافة المعاصرة والعلوم المتطورة؟', uz: 'Samarqand qaysi sababga ko‘ra zamonaviy madaniyat va rivojlangan fanlar markaziga aylandi?' },
    { n: '557-3', ar: 'أية أحداث تاريخية مرتبطة باسم هذه المدينة؟', uz: 'Bu shahar nomi bilan qanday tarixiy voqealar bog‘liq?' },
    { n: '557-4', ar: 'متى تمت إعادة بناء مدينة سمرقند ومن قام بإعادتها؟', uz: 'Samarqand shahri qachon qayta qurildi va uni kim qayta qurdi?' },
    { n: '557-5', ar: 'متى بنيت أشهر وأفخم آثار سمرقند المعمارية؟', uz: 'Samarqandning eng mashhur va hashamatli me’moriy obidalari qachon qurilgan?' },
    { n: '557-6', ar: 'ما هي أجمل وأضخم آثارها المعمارية؟', uz: 'Uning eng go‘zal va eng ulkan me’moriy obidalari qaysilar?' },
    { n: '557-7', ar: 'من قام بتطوير العلوم المختلفة والثقافة؟', uz: 'Turli fanlar va madaniyatni kim rivojlantirdi?' },
    { n: '557-8', ar: 'من هو أولوغبيك؟', uz: 'Ulug‘bek kim?' },
    { n: '557-9', ar: 'هل عاش شاعرنا العظيم عليشير نوائي في سمرقند؟', uz: 'Buyuk shoirimiz Alisher Navoiy Samarqandda yashaganmi?' },
    { n: '557-10', ar: 'من هو الأمير تيمور وما هو دوره في ازدهار العلوم والثقافة في سمرقند؟', uz: 'Amir Temur kim va uning Samarqandda fan va madaniyat gullab-yashnashidagi o‘rni qanday?' },
    { n: '557-11', ar: 'هل تهتم دولتنا الآن للمحافظة على الآثار التاريخية في سمرقند؟', uz: 'Davlatimiz hozir Samarqanddagi tarixiy obidalarni saqlashga e’tibor beryaptimi?' },
    { n: '557-12', ar: 'ماذا يفعلون لإعادة ترميم هذه الآثار؟', uz: 'Bu obidalarni qayta ta’mirlash uchun nima qilishyapti?' }
  ]
};

/* ---------------- yordamchilar ---------------- */
const HARAKAT = /[ً-ْٰـ]/g;
const TINISH = /[.,،:؛؟!«»"()…–—-]/g;
const norm = w => w.replace(HARAKAT, '').replace(TINISH, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const soz = w => w.replace(TINISH, '');                       // tinish belgilarisiz so'z
const sozlar = ar => ar.split(/\s+/).map(soz).filter(Boolean);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const aralash = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const STOP = new Set(['في', 'من', 'الي', 'علي', 'عن', 'ان', 'انا', 'هو', 'هي', 'هم', 'نحن', 'انت', 'انتم', 'ما', 'لا', 'لم', 'لن', 'قد', 'لقد', 'ثم', 'او', 'ام', 'كل', 'هذا', 'هذه', 'ذلك', 'تلك', 'التي', 'الذي', 'الذين', 'هولاء', 'كان', 'كانت', 'يا', 'مع', 'بعد', 'قبل', 'عند', 'حتي', 'اذا', 'كي', 'لكي', 'بل', 'لكن', 'ولكن', 'اي', 'ايه', 'منها', 'فيه', 'فيها', 'به', 'له', 'لها', 'لي', 'اذن', 'هنا', 'هناك', 'وهو', 'وهي', 'كما', 'مثل', 'الا', 'الان', 'ايضا', 'جدا', 'منه', 'بك', 'لك', 'علينا', 'عليه', 'هل', 'متي', 'اين', 'ماذا', 'كيف', 'وفي', 'وقد', 'ولقد', 'وما', 'انتما', 'انتن', 'هما', 'هن', 'اليه', 'اليهم', 'علي', 'بين', 'نحو', 'تحت', 'منذ', 'لدي', 'لدينا', 'لديك', 'الله']);
// atoqli otlar (kishi, shahar nomlari) — bo'sh joyga ham, variantga ham olinmaydi
const NOMLAR = new Set(['سمرقند', 'طشقند', 'بطشقند', 'عليشير', 'نوايي', 'امير', 'كريم', 'كامل', 'فريد', 'سوزان', 'سوسن', 'سلوي', 'عادل', 'وداد', 'الرشيد',
  'تيمور', 'اولوغبيك', 'جنكيزخان', 'معاويه', 'سفيان', 'بيروت', 'القاهره', 'الهند', 'الصين', 'اوزبكستان', 'تركستان', 'ريغيستان', 'خانيم', 'بيبي',
  'هملت', 'الاهرام', 'الرحيم', 'عبد', 'الاسكندر', 'المقدوني', 'العباس', 'اميه', 'بني', 'ابي', 'بن']);
function lev(a, b) {
  const m = a.length, n = b.length; let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const q = [i];
    for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = q;
  }
  return p[n];
}
// bir so'zning boshqa shakli: biri ikkinchisining ichida (الألبوم ↔ ألبوم, يستعمل ↔ يستعملهما)
const birXil = (a, b) => a.includes(b) || b.includes(a);
const umumBosh = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
const umumOxir = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i++; return i; };

/* So'z shakli bo'yicha o'xshashlik: boshi va oxiri bir xil, uzunligi yaqin —
   lekin bir harfgina farq qiladigan (shu so'zning boshqa shakli bo'lishi
   mumkin, ikkalasi ham to'g'ri chiqib qolmasin) so'zlar olinmaydi. */
function oxshash(a, b) {
  const na = norm(a), nb = norm(b);
  if (!nb || na === nb || nb.length < 3) return -1e9;
  const d = lev(na, nb);
  if (d < 2 || birXil(na, nb)) return -1e9;
  const al = s => /^(و|ف|ب|ك|ل)?ال/.test(s) || /^لل/.test(s);
  let s = Math.min(umumBosh(na, nb), 4) * 2 + Math.min(umumOxir(na, nb), 3) * 2
        - Math.abs(na.length - nb.length) * 1.5 - Math.max(0, d - 3);
  s += al(na) === al(nb) ? 2 : -4;
  return s;
}

let HOVUZ = null, HOVUZ_K = null;                                // o'xshash variantlar olinadigan so'zlar
function hovuz() {
  if (HOVUZ) return HOVUZ;
  const t = new Map();
  const qosh = w => { const k = norm(w); if (k.length >= 3 && !STOP.has(k) && !NOMLAR.has(k) && !t.has(k)) t.set(k, w); };
  Object.values(GAPLAR).forEach(r => r.forEach(g => sozlar(g.ar).forEach(qosh)));
  if (typeof VOCAB !== 'undefined') VOCAB.forEach(q => q.sozlar.forEach(s => {
    const w = s.ar.replace(HARAKAT, '').trim();
    if (w && !/\s|\./.test(w)) qosh(w);
  }));
  HOVUZ_K = new Set(t.keys());
  return (HOVUZ = [...t.values()]);
}
// so'zga o'xshash k ta variant (bir-biriga ham juda o'xshab ketmasin)
function variantlar(w, k, chetla) {
  const rr = hovuz().map(b => [b, oxshash(w, b)]).filter(x => x[1] > -1e8).sort((x, y) => y[1] - x[1]).slice(0, k * 3);
  const tanlov = [], band = [norm(w)].concat((chetla || []).map(norm));
  for (const [b] of aralash(rr.slice(0, k * 2)).concat(rr)) {
    const nb = norm(b);
    if (band.some(x => x === nb || lev(x, nb) < 2 || birXil(x, nb))) continue;
    tanlov.push(b); band.push(nb);
    if (tanlov.length === k) break;
  }
  return tanlov;
}
// gapdagi «bo'shatsa bo'ladigan» so'zlar: lug'atdagi so'zlar oldinroq
function nomzodlar(ar, qism) {
  const lug = new Set();
  if (typeof VOCAB !== 'undefined') VOCAB.filter(q => q.qism === qism).forEach(q => q.sozlar.forEach(s => lug.add(norm(s.ar))));
  const ildiz = w => norm(w).replace(/^(و|ف)/, '').replace(/^(ب|ل|ك|س)/, '').replace(/^ال/, '');
  return sozlar(ar).map((w, i) => ({ w, i, k: norm(w) }))
    .filter(x => x.k.length >= 3 && !STOP.has(x.k) && !NOMLAR.has(x.k) && !NOMLAR.has(x.k.replace(/^[وفب]/, '')))
    .map(x => ({ ...x, v: (lug.has(x.k) || lug.has(ildiz(x.w)) ? 3 : 0) + (/^(ا|و|ف)?(است|يست|تست|نست|مست)/.test(x.k) ? 2 : 0) + Math.min(x.k.length, 7) / 7 }));
}
// «و/ف» bog'lovchisini ajratadi: «وتليفون» → ['و', 'تليفون'] (qolgani alohida so'z bo'lsa)
function bogl(w) {
  const m = w.match(/^([وف])(.{3,})$/);
  if (m) { hovuz(); if (HOVUZ_K.has(norm(m[2]))) return [m[1], m[2]]; }
  return ['', w];
}
// gapdagi i-so'zni boshqasiga almashtiradi (tinish belgilari joyida qoladi)
function almashtir(ar, i, yangi) {
  let j = -1;
  return ar.split(/(\s+)/).map(t => {
    if (/^\s+$/.test(t) || !soz(t)) return t;
    j++;
    return j === i ? t.replace(soz(t), yangi) : t;
  }).join('');
}

/* ---------------- savollar ---------------- */
const TURLAR = [
  { k: 'tuzish', ik: '🧱', nom: 'Gap tuzish', iz: 'So‘zlarni to‘g‘ri tartibga qo‘ying', uz: 0 },
  { k: 'boshjoy', ik: '▢', nom: 'Bo‘sh joyni to‘ldirish', iz: 'O‘xshash so‘zlardan to‘g‘risini tanlang', uz: 0 },
  { k: 'tarjima', ik: '🔤', nom: 'Gap tarjimasi', iz: 'Bir-biriga juda o‘xshash 4 variant', uz: 1 },
  { k: 'tf', ik: '⚖️', nom: 'To‘g‘ri / Noto‘g‘ri', iz: 'Tarjima gapga mosmi?', uz: 1 }
];

// gap tuzish uchun bo'laklar: 3–10 so'zli gap yoki gap bo'lagi
function tuzishBolaklar(g) {
  const chiq = [], tekshir = s => { const n = sozlar(s).length; return n >= 3 && n <= 10; };
  if (tekshir(g.ar)) return [g.ar.trim()];
  g.ar.split(/(?<=[.؟!:؛])\s+/).forEach(b => {
    if (tekshir(b)) chiq.push(b.trim());
    else if (sozlar(b).length > 10) b.split(/(?<=،)\s+/).forEach(c => { if (tekshir(c)) chiq.push(c.trim()); });
  });
  return chiq;
}

function savollar(qism, tur, son) {
  const r = GAPLAR[qism] || [];
  let s = [];
  if (tur === 'tuzish') {
    r.forEach(g => tuzishBolaklar(g).forEach(b => s.push({ tur, g, ar: b, tok: sozlar(b) })));
  } else if (tur === 'boshjoy') {
    r.forEach(g => {
      const nz = nomzodlar(g.ar, qism).sort((a, b) => b.v - a.v).slice(0, 3);
      if (!nz.length) return;
      const x = nz[Math.floor(Math.random() * nz.length)], [bg, w] = bogl(x.w);
      const v = variantlar(w, 3);
      if (v.length === 3) s.push({ tur, g, i: x.i, bg, javob: w, var: aralash([w].concat(v)) });
    });
  } else if (tur === 'tarjima') {
    r.filter(g => g.uz && sozlar(g.ar).length <= 22).forEach(g => {
      const nz = aralash(nomzodlar(g.ar, qism).sort((a, b) => b.v - a.v).slice(0, 6)), chiq = [];
      for (const x of nz) {
        const [bg, w] = bogl(x.w), [b] = variantlar(w, 1);
        if (b) chiq.push(almashtir(g.ar, x.i, bg + b));
        if (chiq.length === 3) break;
      }
      if (chiq.length === 3) s.push({ tur, g, javob: g.ar, var: aralash([g.ar].concat(chiq)) });
    });
  } else if (tur === 'tf') {
    r.filter(g => g.uz).forEach(g => {
      if (Math.random() < .5) return s.push({ tur, g, ar: g.ar, togri: true });
      const nz = nomzodlar(g.ar, qism).sort((a, b) => b.v - a.v).slice(0, 4);
      const x = nz[Math.floor(Math.random() * nz.length)], [bg, w] = x ? bogl(x.w) : ['', ''], b = x && variantlar(w, 1)[0];
      if (b) s.push({ tur, g, ar: almashtir(g.ar, x.i, bg + b), togri: false, i: x.i, asl: x.w, yangi: bg + b });
      else s.push({ tur, g, ar: g.ar, togri: true });
    });
  }
  s = aralash(s);
  return son ? s.slice(0, son) : s;
}

/* ---------------- ekran ---------------- */
const KEY = 'au_gaplar_v1';
const yoz = (k, v) => { try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); d[k] = v; localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
const oqi = k => { try { return JSON.parse(localStorage.getItem(KEY) || '{}')[k]; } catch (e) { return undefined; } };
const $ = id => document.getElementById(id);
let QISM = 0, S = null;

function css() {
  if ($('gpCss')) return;
  const st = document.createElement('style'); st.id = 'gpCss';
  st.textContent = `
  .gp-ar{font-family:'Amiri',serif;direction:rtl;text-align:right;font-size:23px;line-height:1.9;color:var(--ink)}
  .gp-ar .bo{display:inline-block;min-width:70px;border-bottom:2.5px solid var(--t-matn);margin:0 4px;color:var(--t-matn);text-align:center}
  .gp-ar mark{background:var(--red-soft);color:var(--red);border-radius:6px;padding:0 4px}
  .gp-ar ins{background:var(--green-soft);color:var(--green);text-decoration:none;border-radius:6px;padding:0 4px}
  .gp-uz{font-size:17px;font-weight:700;line-height:1.45;color:var(--ink)}
  .gp-kart{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 18px;box-shadow:var(--shadow);margin-bottom:14px}
  .gp-joy{display:inline-block;font-size:12px;font-weight:800;color:var(--t-matn);background:var(--t-tile);border-radius:20px;padding:3px 10px;margin-bottom:10px}
  .gp-tr{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);font-size:15px;font-weight:600;line-height:1.45;color:var(--ink-soft)}
  .gp-tr small{display:block;font-size:11px;font-weight:700;margin-bottom:2px}
  .gp-kart .q-label{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);margin-bottom:10px}
  .gp-javob{min-height:74px;border:2px dashed var(--line);border-radius:16px;padding:8px;direction:rtl;margin-bottom:12px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px}
  .gp-javob.ok{border-color:var(--green);background:var(--green-soft)}.gp-javob.no{border-color:var(--red);background:var(--red-soft)}
  .gp-tanla{direction:rtl;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:50px}
  .gp-chip{font-family:'Amiri',serif;font-size:22px;line-height:1.5;padding:4px 13px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;box-shadow:var(--shadow)}
  .gp-chip.bosh{visibility:hidden}
  .gp-ch .choice{text-align:right}.gp-ch .choice .gp-ar{font-size:20px;line-height:1.7}
  .gp-turlar .mt-top{margin-bottom:10px}.gp-turlar .mt-top:disabled{opacity:.55;cursor:default}
  .gp-turlar .ball{font-size:12px;font-weight:800;color:var(--green);white-space:nowrap}
  .gp-xato{border-top:1px solid var(--line);padding:12px 0}.gp-xato:first-child{border-top:0}
  .gp-xato small{display:block;font-size:12px;color:var(--ink-soft);font-weight:700;margin-bottom:2px}`;
  document.head.appendChild(st);
}
function ekranQur() {
  if ($('gaplar')) return;
  css();
  const d = document.createElement('div');
  d.className = 'screen'; d.id = 'gaplar';
  d.innerHTML = '<div class="wrap" id="gpIchi"></div>';
  const joy = $('lugatim') || document.querySelector('.screen');
  joy.parentNode.insertBefore(d, joy.nextSibling);
}

// qism ekranidagi «💬 Gaplar» tugmasi
window.auGaplarKarta = function () {
  const b = $('qGapBtn'); if (!b || typeof VOCAB === 'undefined' || typeof curQism === 'undefined') return;
  const q = VOCAB[curQism], r = q && GAPLAR[q.qism];
  b.style.display = r && r.length ? 'flex' : 'none';
  if (r && r.length) $('qGapIz').textContent = `Kitobdagi ${r.length} ta gap: gap tuzish, bo‘sh joy, tarjima`;
};

window.auGaplarOch = function (qism) {
  ekranQur();
  if (qism === undefined) qism = VOCAB[curQism].qism;
  QISM = qism; S = null;
  const r = GAPLAR[qism] || [], uzli = r.filter(g => g.uz).length;
  let h = `<button class="back" onclick="openQism(curQism)">‹ ${qism}-qism</button>
    <div class="q-hero"><div class="raq">${qism}-qism</div><h2>💬 Gaplar</h2><p>Kitobdagi ${r.length} ta gap asosida mashqlar</p></div>
    <div class="sec-title">Mashq turi</div><div class="gp-turlar">`;
  TURLAR.forEach(t => {
    const yopiq = t.uz && !uzli, b = oqi(qism + ':' + t.k);
    h += `<button class="mt-top" ${yopiq ? 'disabled' : `onclick="auGaplarBosh('${t.k}')"`}>
      <div class="ik">${t.ik}</div><div style="flex:1"><b>${t.nom}</b><span class="iz">${yopiq ? 'O‘zbekcha tarjimalar qo‘shilgach ochiladi' : t.iz}</span></div>
      ${b !== undefined ? `<span class="ball">${b}%</span>` : ''}<span class="ozg">›</span></button>`;
  });
  h += `</div><div class="sec-title">Savollar soni</div><div class="opt-g" id="gpSon">` +
    [[10, '10'], [20, '20'], [0, 'Hammasi']].map(([v, l], i) =>
      `<button class="opt${i === 0 ? ' on' : ''}" data-v="${v}" onclick="document.querySelectorAll('#gpSon .opt').forEach(x=>x.classList.toggle('on',x===this))">${l}</button>`).join('') + '</div>';
  $('gpIchi').innerHTML = h;
  go('gaplar');
};

window.auGaplarBosh = function (tur, eski) {
  const on = document.querySelector('#gpSon .opt.on'), son = on ? +on.dataset.v : 10;
  const sv = eski || savollar(QISM, tur, son);
  if (!sv.length) { alert('Bu mashq uchun gap topilmadi'); return; }
  S = { tur, sv, i: 0, ok: 0, xato: [], son };
  savolChiz();
  window.scrollTo(0, 0);
};

function boshi() {
  const t = TURLAR.find(x => x.k === S.tur);
  return `<button class="back" onclick="auGaplarOch(${QISM})">‹ Gaplar</button>
    <div class="quiz-top"><span class="quiz-count">${t.nom} · ${S.i + 1} / ${S.sv.length}</span><span class="quiz-score">✓ ${S.ok}</span></div>
    <div class="fc-progress"><i style="width:${S.i / S.sv.length * 100}%"></i></div><div style="height:14px"></div>`;
}
// kitobdagi joyi: «529-mashq, 1-gap», «531-mashq (suhbat), 3-gap · Salim», «Yigirmanchi matn, 2-gap»
const MATN = { 20: 'Yigirmanchi matn' };
function joyi(g) {
  let m;
  if ((m = g.n.match(/^d(\d+)-(\d+)/))) return `${m[1]}-mashq (suhbat), ${m[2]}-gap${g.k ? ' · ' + g.k : ''}`;
  if ((m = g.n.match(/^m(\d+)-(\d+)/))) return `${MATN[m[1]] || m[1] + '-qism matni'}, ${m[2]}-gap`;
  if ((m = g.n.match(/^(\d+)-(\d+)/))) return `${m[1]}-mashq, ${m[2]}-gap`;
  return `${g.n}-mashq`;
}
const joyBelgi = g => `<div class="gp-joy">📖 ${esc(joyi(g))}</div>`;
const tarjimaKor = (g, bolak) => g.uz ? `<div class="gp-tr">${bolak ? '<small>Butun gapning tarjimasi:</small>' : ''}${esc(g.uz)}</div>` : '';

function savolChiz() {
  const q = S.sv[S.i]; let h = boshi();
  if (q.tur === 'tuzish') {
    q.tanlangan = []; q.qolgan = aralash(q.tok.map((w, i) => ({ w, i })));
    // tasodifan to'g'ri tartibda chiqib qolmasin
    if (q.qolgan.every((x, i) => x.i === i) && q.tok.length > 1) q.qolgan.reverse();
    h += `<div class="gp-kart">${joyBelgi(q.g)}<div class="q-label">So‘zlarni to‘g‘ri tartibda bosing</div>${tarjimaKor(q.g, q.ar !== q.g.ar.trim())}</div>
      <div class="gp-javob" id="gpJavob"></div><div class="gp-tanla" id="gpTanla"></div>
      <button class="submit-btn" id="gpTekshir" onclick="auGpTekshir()" disabled>Tekshirish</button>`;
  } else if (q.tur === 'boshjoy') {
    const bosh = almashtir(q.g.ar, q.i, q.bg + '\u0000');
    h += `<div class="gp-kart">${joyBelgi(q.g)}<div class="q-label">Bo‘sh joyga mos so‘zni tanlang</div>
      <div class="gp-ar">${esc(bosh).replace('\u0000', '<span class="bo">؟</span>')}</div>${tarjimaKor(q.g)}</div>
      <div class="choices">${q.var.map((v, k) => `<button class="choice" data-k="${k}" onclick="auGpTanla(${k})"><span class="ar">${esc(v)}</span></button>`).join('')}</div>`;
  } else if (q.tur === 'tarjima') {
    h += `<div class="gp-kart">${joyBelgi(q.g)}<div class="q-label">Shu gapning arabchasini toping</div><div class="gp-uz">${esc(q.g.uz)}</div></div>
      <div class="choices gp-ch">${q.var.map((v, k) => `<button class="choice" data-k="${k}" onclick="auGpTanla(${k})"><div class="gp-ar">${esc(v)}</div></button>`).join('')}</div>`;
  } else if (q.tur === 'tf') {
    h += `<div class="gp-kart">${joyBelgi(q.g)}<div class="q-label">Tarjima to‘g‘rimi?</div><div class="gp-ar" id="gpTfAr">${esc(q.ar)}</div>
      <div class="gp-uz" style="margin-top:10px">${esc(q.g.uz)}</div></div>
      <div class="choices" style="grid-template-columns:1fr 1fr">${['To‘g‘ri', 'Noto‘g‘ri'].map((v, k) => `<button class="choice" data-k="${k}" onclick="auGpTanla(${k})">${v}</button>`).join('')}</div>`;
  }
  h += `<div class="feedback" id="gpFb"></div><button class="next-q" id="gpKeyingi" onclick="auGpKeyingi()">Keyingi savol ›</button>`;
  $('gpIchi').innerHTML = h;
  if (q.tur === 'tuzish') chiplar();
}

function chiplar() {
  const q = S.sv[S.i];
  $('gpJavob').innerHTML = q.tanlangan.map((x, k) => `<button class="gp-chip" onclick="auGpQayt(${k})">${esc(x.w)}</button>`).join('');
  $('gpTanla').innerHTML = q.qolgan.map((x, k) => `<button class="gp-chip${x.ishl ? ' bosh' : ''}" onclick="auGpQoy(${k})">${esc(x.w)}</button>`).join('');
  $('gpTekshir').disabled = q.qolgan.some(x => !x.ishl);
}
window.auGpQoy = k => { const q = S.sv[S.i], x = q.qolgan[k]; if (q.tayyor || x.ishl) return; x.ishl = true; q.tanlangan.push(x); chiplar(); };
window.auGpQayt = k => { const q = S.sv[S.i]; if (q.tayyor) return; const [x] = q.tanlangan.splice(k, 1); x.ishl = false; chiplar(); };

function natija(ok, matn) {
  const q = S.sv[S.i]; q.tayyor = true;
  if (ok) S.ok++; else S.xato.push(q);
  const fb = $('gpFb'); fb.className = 'feedback show ' + (ok ? 'ok' : 'no'); fb.innerHTML = matn;
  $('gpKeyingi').classList.add('show');
  $('gpKeyingi').textContent = S.i + 1 < S.sv.length ? 'Keyingi savol ›' : 'Natijani ko‘rish ›';
}
window.auGpTekshir = function () {
  const q = S.sv[S.i]; if (q.tayyor) return;
  const ok = q.tanlangan.map(x => x.w).join(' ') === q.tok.join(' ');
  $('gpJavob').classList.add(ok ? 'ok' : 'no'); $('gpTekshir').style.display = 'none';
  natija(ok, ok ? '✓ To‘g‘ri!' : `To‘g‘ri tartib:<span class="gp-ar" style="display:block;text-align:center;margin-top:4px">${esc(q.ar)}</span>`);
};
window.auGpTanla = function (k) {
  const q = S.sv[S.i]; if (q.tayyor) return;
  const tug = [...document.querySelectorAll('#gpIchi .choice')];
  tug.forEach(b => b.disabled = true);
  if (q.tur === 'tf') {
    const ok = (k === 0) === q.togri;
    tug[q.togri ? 0 : 1].classList.add('correct'); if (!ok) tug[k].classList.add('wrong');
    if (!q.togri) $('gpTfAr').innerHTML = esc(almashtir(q.ar, q.i, '\u0000')).replace('\u0000', `<mark>${esc(q.yangi)}</mark>`);
    return natija(ok, ok ? '✓ To‘g‘ri!' : q.togri ? 'Tarjima to‘g‘ri edi' :
      `Gapda bitta so‘z almashtirilgan. Kitobda:<span class="gp-ar" style="display:block;text-align:center;margin-top:4px">${esc(almashtir(q.g.ar, q.i, '\u0000')).replace('\u0000', `<ins>${esc(q.asl)}</ins>`)}</span>`);
  }
  const t = q.var.indexOf(q.javob), ok = k === t;
  tug[t].classList.add('correct'); if (!ok) tug[k].classList.add('wrong');
  tug.forEach((b, i) => { if (i !== t && i !== k) b.classList.add('dim'); });
  natija(ok, ok ? '✓ To‘g‘ri!' : q.tur === 'boshjoy'
    ? `To‘g‘ri javob:<span class="ans">${esc(q.javob)}</span>`
    : 'To‘g‘ri variant yashil bilan belgilandi');
};
window.auGpKeyingi = function () {
  if (S.i + 1 < S.sv.length) { S.i++; savolChiz(); window.scrollTo(0, 0); return; }
  const p = Math.round(S.ok / S.sv.length * 100), t = TURLAR.find(x => x.k === S.tur), kalit = QISM + ':' + S.tur;
  if ((oqi(kalit) || 0) <= p) yoz(kalit, p);
  let h = `<button class="back" onclick="auGaplarOch(${QISM})">‹ Gaplar</button>
    <div class="res-card"><div class="res-pct" style="position:static;font-size:40px">${p}%</div>
    <h2>${p >= 90 ? 'Ajoyib!' : p >= 70 ? 'Yaxshi natija' : 'Yana mashq qiling'}</h2>
    <p>${t.nom}: ${S.sv.length} ta savoldan ${S.ok} tasi to‘g‘ri</p></div>
    <div class="res-actions" style="display:grid;gap:10px;margin-bottom:16px">
      <button class="res-btn primary" onclick="auGaplarBosh('${S.tur}')">🔄 Yangi savollar</button>
      <button class="res-btn ghost" onclick="auGaplarOch(${QISM})">Mashq turlariga qaytish</button></div>`;
  if (S.xato.length) h += `<div class="sec-title">Xato qilingan gaplar</div><div class="gp-kart">` + S.xato.map(q =>
    `<div class="gp-xato"><small>📖 ${esc(joyi(q.g))}</small><div class="gp-ar">${esc(q.tur === 'tuzish' ? q.ar : q.g.ar)}</div>${q.g.uz ? `<div class="gp-uz" style="font-size:14px">${esc(q.g.uz)}</div>` : ''}</div>`).join('') + '</div>';
  $('gpIchi').innerHTML = h; window.scrollTo(0, 0);
};

// sinov uchun
window.auGaplarIch = { joyi, savollar, variantlar, oxshash, tuzishBolaklar, sozlar, norm };

if (document.readyState !== 'loading') { ekranQur(); window.auGaplarKarta(); }
else document.addEventListener('DOMContentLoaded', () => { ekranQur(); window.auGaplarKarta(); });
})();
