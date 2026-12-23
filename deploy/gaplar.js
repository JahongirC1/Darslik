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
    // 552-mashq (o'zbekchadan arabchaga: arabchasi dastur tarjimasi, t: 1)
    { n: '552-1', t: 1, ar: 'هل قرأتم المقالة المكتوبة في جريدة «صوت أوزبكستان» عن هذا المستشفى الجديد في مدينتنا؟', uz: 'Shahrimizdagi bu yangi shifoxona haqida «O‘zbekiston ovozi» gazetasida yozilgan maqolani o‘qidingizmi (mz.)?' },
    { n: '552-2', t: 1, ar: 'الخدمة في سبيل استقلال جمهوريتنا والاستشهاد في هذا السبيل إذا لزم الأمر شرف لكل مواطن.', uz: 'Respublikamiz istiqloli yo‘lida xizmat qilish, kerak bo‘lsa bu yo‘lda qurbon bo‘lish har bir fuqaro uchun sharafdir.' },
    { n: '552-3', t: 1, ar: 'من المستحسن أن نذهب إلى مستشفى المدينة ونزور صديقنا الطالب الذي يعالج هناك.', uz: 'Yaxshisi, shahar shifoxonasiga borib, u yerda davolanayotgan talaba do‘stimizni ziyorat qilamiz.' },
    { n: '552-4', t: 1, ar: 'الاستيقاظ في الصباح الباكر وممارسة الرياضة كل يوم مفيدان جدا للصحة.', uz: 'Erta tongda uyg‘onish va badantarbiya bilan har kuni shug‘ullanish salomatlik uchun juda foydalidir.' },
    { n: '552-5', t: 1, ar: 'متحف دراسة الإقليم في مدينتنا خال دائما باستثناء بعض الموظفين والموظفات.', uz: 'Ayrim xodim va xodimalarni hisobga olmaganda, shahrimizdagi o‘lkani o‘rganish muzeyi har doim bo‘m-bo‘sh bo‘ladi.' },
    { n: '552-6', t: 1, ar: 'أوزبكستان دولة ذات مستقبل عظيم.', uz: 'O‘zbekiston kelajagi buyuk davlatdir.' },
    { n: '552-7', t: 1, ar: 'دراسة اللغة الأجنبية تتطلب ممارسة مستمرة.', uz: 'Xorijiy tilni o‘rganish uzluksiz shug‘ullanishni talab qiladi.' },
    { n: '552-8', t: 1, ar: 'أعد ابني جميع الكتب المدرسية اللازمة استعدادا للعام الدراسي الجديد.', uz: 'O‘g‘lim yangi o‘quv yiliga tayyorgarlik ko‘rish ma’nosida zarur darsliklarning barchasini hozirlab qo‘ydi.' },
    { n: '552-9', t: 1, ar: 'نشر الكتاب المدرسي الجديد للغة العربية نجاح كبير للاستعراب الأوزبكي.', uz: 'Arab tili yangi darsligining nashr etilishi o‘zbek arabshunosligining ulkan yutug‘idir.' },
    { n: '552-10', t: 1, ar: 'يتردد الطلاب على مكتبة جامعتنا في العطلة الصيفية أيضا ويستعيرون مختلف الكتب العلمية والأدبية للمطالعة في الصيف.', uz: 'Universitetimiz kutubxonasiga yozgi ta’til paytida ham talabalar kelib turishadi va yozda o‘qish uchun turli ilmiy va badiiy kitoblarni olishadi.' },
    { n: '552-11', t: 1, ar: 'وضعت ملابسي المستعملة وأدواتي الشخصية في الحقيبة وتوجهت نحو المطار.', uz: 'Men kiyilib kir bo‘lgan kiyimlarim va shaxsiy buyumlarimni jomadonga soldim va tayyoragoh tomon yo‘l oldim.' },
    { n: '552-12', t: 1, ar: 'سافرت جماعة من طلاب قسم الاستشراق إلى جامعة القاهرة لاستكمال دراستهم.', uz: 'Sharqshunoslik bo‘limining bir guruh talabalari o‘qishni takomiliga yetkazish maqsadida Qohira universitetiga jo‘nab ketishdi.' },
    { n: '552-13', t: 1, ar: 'هذا الخبر الهام عن تعزيز العلاقات بين الدولتين مستمد من وكالات الأنباء الرسمية.', uz: 'Ikki davlat o‘rtasidagi aloqalarni mustahkamlash borasidagi bu muhim xabar rasmiy axborot agentliklaridan olingan.' },
    { n: '552-14', t: 1, ar: 'رفع الضيف يديه استحسانا لاقتراحنا هذا.', uz: 'Bizning bu taklifimizni ma’qullash ma’nosida mehmon qo‘llarini yuqori ko‘tardi.' },
    { n: '552-15', t: 1, ar: 'عندما سمعنا هذا الخبر من التلفزيون تبادلنا نظرات الاستغراب.', uz: 'Biz televizordan bu yangilikni eshitganimizda, hayron bo‘lib bir-birimizga qaradik.' },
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
  ],
  21: [
    // 564-mashq (to'rt undoshli fe'llar)
    { n: '564-1', ar: 'يمكنك أن تترجم هذه الجملة إلى الأوزبكية إذا عرفت معنى هاتين الكلمتين.', uz: 'Agar shu ikki so‘zning ma’nosini bilsang, bu gapni o‘zbekchaga tarjima qila olasan.' },
    { n: '564-2', ar: 'استطاع دفاعنا أن يسيطر على الكرة ويمررها بين ذينك اللاعبين.', uz: 'Himoyamiz to‘pni egallab, uni o‘sha ikki o‘yinchi o‘rtasida uzata oldi.' },
    { n: '564-3', ar: 'لعلع صوت المؤذن داعيا الناس إلى صلاة الفجر.', uz: 'Muazzinning odamlarni bomdod namoziga chorlayotgan ovozi jaranglab eshitildi.' },
    { n: '564-4', ar: 'انفجرت أم أمير ببكاء ساخن وراحت تولول بين دموعها.', uz: 'Amirning onasi achchiq yig‘lab yubordi va ko‘z yoshlari orasida faryod cheka boshladi.' },
    { n: '564-5', ar: 'انطلق الجميع في ضحكة واحدة أشبه ببكاء جماعي وتراجع علي عن غضبته وتمتم في طريقه إلى المطبخ.', uz: 'Hamma birdaniga jamoaviy yig‘iga o‘xshash kulgi bilan kulib yubordi, Ali esa jahlidan qaytdi va oshxonaga ketayotib g‘o‘ldiradi.' },
    { n: '564-6', ar: 'على كل حال فقد كان هناك دائما من يفرقع بالضحك.', uz: 'Har holda u yerda doim kulib yuboradigan kimdir bo‘lardi.' },
    { n: '564-7', ar: 'بدأ الوالد يبربر من الداخل بفنجان قهوة في يده.', uz: 'Otasi qo‘lida bir piyola qahva bilan ichkaridan shovqin sola boshladi.' },
    { n: '564-8', ar: 'كانت هذه الصنعة جديدة عليه لذلك لم يسيطر جيدا على توازنه فوق السقالة المعلقة على جدار الطابق الفوقي.', uz: 'Bu hunar unga yangi edi, shuning uchun yuqori qavat devoriga osilgan havoza ustida muvozanatini yaxshi saqlay olmadi.' },
    { n: '564-9', ar: 'اهدأ يا مجنون، لا تثرثر في السياسة، أنت لن تغير شيئا.', uz: 'Tinchlan, telba, siyosat haqida vaysama, sen hech narsani o‘zgartira olmaysan.' },
    { n: '564-10', ar: 'ابتسم أمير وحاول أن يكبت ضحكة منطلقة ثم لم يتمالك نفسه فكركر ضاحكا.', uz: 'Amir jilmaydi va otilib chiqayotgan kulgini bosishga urindi, keyin o‘zini tutolmay xoxolab kulib yubordi.' },
    { n: '564-11', ar: 'فكتب الملك يقول: «لقد حان الوقت أيها العزيز فسارع وطمئن خاطري».', uz: 'Podshoh shunday deb yozdi: «Azizim, vaqt keldi, shoshil va ko‘nglimni xotirjam qil».' },
    { n: '564-12', ar: 'كانت الأنوار الضئيلة تشعشع في نوافذ البيوت والأكواخ الحقيرة.', uz: 'Uylar va bechora kulbalarning derazalarida xira chiroqlar yiltirab turardi.' },
    { n: '564-13', ar: 'قهقه الشيخ عباس ضاحكا مثلما يريد أن يغرق بضحكه القبيح روح الشاب ويوقفها عن المسير إلى أرواح السامعين البسطاء.', uz: 'Shayx Abbos go‘yo o‘zining xunuk kulgisi bilan yigitning ruhini g‘arq qilib, uni oddiy tinglovchilarning qalbiga yetib borishdan to‘xtatmoqchidek qahqaha otib kuldi.' },
    { n: '564-14', ar: 'في أحد الأيام وسوس الشيطان في قلب الناسك الكهل فجاء إلى رفيقه الشاب وقال له.', uz: 'Kunlardan bir kun shayton keksa zohidning qalbiga vasvasa soldi, u yosh hamrohining oldiga kelib, unga dedi.' },
    { n: '564-15', ar: 'ترفرف التذكارات الموجعة حول رأسي كالأجنحة غير المنظورة مثيرة تنهيدات الأسى في أعماق صدري.', uz: 'Og‘riqli xotiralar ko‘rinmas qanotlardek boshim atrofida hilpirab, ko‘kragim tubida g‘amli xo‘rsinishlarni qo‘zg‘atadi.' },
    { n: '564-16', ar: 'يمنطق الصورة الصغيرة القديمة إطار من الذهب.', uz: 'Kichkina eski suratni oltin ramka o‘rab turibdi.' },
    { n: '564-17', ar: 'هل ترمي بكنزنا إلى حظائر الخنازير لتبعثره بأنوفها وتذريه بأرجلها؟', uz: 'Xazinamizni cho‘chqalar burunlari bilan sochib, oyoqlari bilan titib tashlashi uchun cho‘chqaxonalarga tashlaysanmi?' },
    // 567-mashq (suhbat: Iskandariya)
    { n: 'd567-1', k: 'To‘lqin', ar: 'احك لي من فضلك يا صبري عن مدينة الإسكندرية.', uz: 'Sabri, iltimos, menga Iskandariya shahri haqida gapirib ber.' },
    { n: 'd567-2', k: 'Sabri', ar: 'مدينة الإسكندرية هي ثاني مدينة في جمهورية مصر العربية مساحة بعد القاهرة.', uz: 'Iskandariya shahri maydoni jihatidan Misr Arab Respublikasida Qohiradan keyingi ikkinchi shahardir.' },
    { n: 'd567-3', k: 'To‘lqin', ar: 'هل هي على شاطئ البحر الأحمر؟', uz: 'U Qizil dengiz sohilidami?' },
    { n: 'd567-4', k: 'Sabri', ar: 'لا، بل هي على شاطئ البحر الأبيض المتوسط وتعتبر من أعظم ثغور هذا البحر.', uz: 'Yo‘q, u O‘rta yer dengizi sohilida va bu dengizning eng katta portlaridan biri hisoblanadi.' },
    { n: 'd567-5', k: 'To‘lqin', ar: 'من أسس هذه المدينة؟', uz: 'Bu shaharga kim asos solgan?' },
    { n: 'd567-6', k: 'Sabri', ar: 'أسسها الإسكندر الكبير قبل الميلاد.', uz: 'Unga miloddan avval Iskandar Zulqarnayn (Buyuk Iskandar) asos solgan.' },
    { n: 'd567-7', k: 'To‘lqin', ar: 'بم تشتهر هذه المدينة؟', uz: 'Bu shahar nimasi bilan mashhur?' },
    { n: 'd567-8', k: 'Sabri', ar: 'تشتهر بمنارتها وعلوها عن سطح البحر.', uz: 'U o‘zining mayog‘i va uning dengiz sathidan balandligi bilan mashhur.' },
    { n: 'd567-9', k: 'To‘lqin', ar: 'هل فتحها أحد من الأوربيين؟', uz: 'Uni yevropaliklardan birortasi zabt etganmi?' },
    { n: 'd567-10', k: 'Sabri', ar: 'نعم، فتحها أوكتافيوس فضمها إلى الإمبراطورية الرومانية قبل الميلاد.', uz: 'Ha, miloddan avval uni Oktavius zabt etib, Rim imperiyasiga qo‘shib olgan.' },
    { n: 'd567-11', k: 'To‘lqin', ar: 'عندئذ أصبحت الإسكندرية مركزا مسيحيا في الشرق، أليس كذلك؟', uz: 'O‘shanda Iskandariya Sharqda xristianlik markaziga aylangan, shunday emasmi?' },
    { n: 'd567-12', k: 'Sabri', ar: 'نعم، هي أصبحت مركزا مسيحيا خطير الشأن ثم اشتهرت بمدرستها الفلسفية في أوائل الميلاد.', uz: 'Ha, u muhim xristianlik markaziga aylandi, keyin milodning boshlarida o‘zining falsafa maktabi bilan mashhur bo‘ldi.' },
    { n: 'd567-13', k: 'To‘lqin', ar: 'هل تعرف أحدا من أساتذة هذه المدرسة؟', uz: 'Bu maktabning ustozlaridan birortasini bilasanmi?' },
    { n: 'd567-14', k: 'Sabri', ar: 'نعم، أفلاطون هو أحد من أساتذتها.', uz: 'Ha, Aflotun uning ustozlaridan biridir.' },
    { n: 'd567-15', k: 'To‘lqin', ar: 'متى فتح العرب الإسكندرية؟', uz: 'Arablar Iskandariyani qachon zabt etishgan?' },
    { n: 'd567-16', k: 'Sabri', ar: 'فتحها العرب في فجر الإسلام واتخذوها مرفأ.', uz: 'Arablar uni Islomning ilk davrida zabt etib, port qilib olishgan.' },
    { n: 'd567-17', k: 'To‘lqin', ar: 'من بنى سور هذا المرفأ؟', uz: 'Bu portning devorini kim qurgan?' },
    { n: 'd567-18', k: 'Sabri', ar: 'بناه الخليفة المتوكل وعلى أيام الخلفاء الفاطميين نقل الأقباط كرسيهم البطريركي من الإسكندرية إلى القاهرة.', uz: 'Uni xalifa al-Mutavakkil qurgan; fotimiy xalifalar davrida qibtiylar o‘z patriarx qarorgohini Iskandariyadan Qohiraga ko‘chirishgan.' },
    { n: 'd567-19', k: 'To‘lqin', ar: 'هل استولى الأتراك على الإسكندرية؟', uz: 'Turklar Iskandariyani istilo qilganmi?' },
    { n: 'd567-20', k: 'Sabri', ar: 'نعم، هم استولوا عليها بعد وفاة سلطانهم بايزيد يلدرم.', uz: 'Ha, ular sultonlari Boyazid Yildirim vafotidan keyin uni istilo qilishgan.' },
    { n: 'd567-21', k: 'To‘lqin', ar: 'هل ازدهرت هذه المدينة في تاريخها؟', uz: 'Bu shahar o‘z tarixida gullab-yashnaganmi?' },
    { n: 'd567-22', k: 'Sabri', ar: 'في القرن الماضي في عهد محمد علي ازدهرت الإسكندرية ازدهارا كبيرا.', uz: 'O‘tgan asrda Muhammad Ali davrida Iskandariya juda gullab-yashnagan.' },
    { n: 'd567-23', k: 'To‘lqin', ar: 'شكرا جزيلا لمعلوماتك القيمة هذه عن مدينة الإسكندرية يا أخي صبري.', uz: 'Sabri birodar, Iskandariya shahri haqidagi bu qimmatli ma’lumotlaring uchun katta rahmat.' },
    // 569-mashq (to'rt undoshli fe'llarning funksional shakllari)
    { n: '569-1', ar: 'رأى أحمد تيارات من الناس ما بين معمم ومقبع ومطربش.', uz: 'Ahmad salla o‘ragan, shlyapa kiygan va tarbush kiygan odamlar oqimini ko‘rdi.' },
    { n: '569-2', ar: 'شكر محمد البواب وانطلق إلى الممر مغمغما: «ثاني عطفة إلى اليمين».', uz: 'Muhammad eshikbonga rahmat aytdi va «O‘ngga ikkinchi burilish» deb g‘o‘ldiragancha yo‘lak tomon yo‘l oldi.' },
    { n: '569-3', ar: 'تم بناء متحف الإرميتاج من قبل المهندس المعماري المشهور راسترلي.', uz: 'Ermitaj muzeyini mashhur me’mor Rastrelli qurgan.' },
    { n: '569-4', ar: 'أما التراث القديم فتستطيع أن تقوم على ترجمته هيئات ثقافية أخرى.', uz: 'Qadimiy merosni tarjima qilishni esa boshqa madaniy tashkilotlar amalga oshirishi mumkin.' },
    { n: '569-5', ar: 'كثيرا ما كنت أوصد شمار بنطلوني خارج غرفتي مهرولا حتى لا يفوتني الباص.', uz: 'Ko‘pincha avtobusdan qolib ketmaslik uchun shimim podtyajkasini xonamdan tashqarida yugurib ketayotib taqardim.' },
    { n: '569-6', ar: 'هرع محمود إلى غرفته.', uz: 'Mahmud xonasiga shoshildi.' },
    { n: '569-6b', ar: 'سحب شهادة الماجستير في العلوم السياسية من جيب معطفه وعاد مزوبعا نحو الضابط الساخط.', uz: 'U paltosi cho‘ntagidan siyosiy fanlar bo‘yicha magistrlik diplomini chiqardi va g‘azablangancha norozi zobit tomon qaytdi.' },
    { n: '569-7', ar: 'نسيناهم جميعا وها هم يعودون من جديد يلتحمون ويندغمون في وجه واحد.', uz: 'Biz ularning hammasini unutgan edik, mana ular yana qaytib, birlashib, bitta yuzga qo‘shilib ketmoqda.' },
    { n: '569-8', ar: 'هم تحملوا أنفسهم أعباء النضال اليومي المبرمج.', uz: 'Ular rejalashtirilgan kundalik kurashning og‘ir yukini o‘z zimmalariga olishdi.' },
    { n: '569-9', ar: 'يحلق الطائر في السماء وظله يجري على الأرض مرفرفا كالطائر.', uz: 'Qush osmonda parvoz qiladi, uning soyasi esa yerda qushdek hilpirab yuguradi.' },
    { n: '569-10', ar: 'تصفر العواصف وتتسارع ملعلعة من أعالي الجبال نحو المنخفضات.', uz: 'Bo‘ronlar hushtak chalib, tog‘ cho‘qqilaridan pastliklar tomon gumburlagancha tezlashadi.' },
    { n: '569-11', ar: 'تمايلت حول قلبي عاطفة جديدة بهدوء وهذا الهدوء يشابه رفرفة الروح على وجه المريض.', uz: 'Qalbim atrofida asta yangi bir tuyg‘u tebrandi, bu osoyishtalik bemorning yuzida jonning hilpirashiga o‘xshaydi.' },
    { n: '569-12', ar: 'بعد هنيهة ظهر رجل بأثواب مزركشة وشارب معقوف الطرفين فسلم منحنيا.', uz: 'Bir ozdan keyin naqshinkor kiyimli, qayrilma mo‘ylovli bir kishi paydo bo‘ldi va egilib salom berdi.' },
    { n: '569-13', ar: 'مدت سلمى يدها ولمست يد والدها فوجدتها باردة كالثلج فرفعت رأسها ونظرت إليه فرأت وجهه مبرقعا بنقاب الموت.', uz: 'Salmo qo‘lini uzatib, otasining qo‘liga tegdi va uni qordek sovuq holda topdi; boshini ko‘tarib unga qaradi va yuzini o‘lim pardasi bilan qoplangan holda ko‘rdi.' },
    { n: '569-14', ar: 'مضت شهور الانتظار وترقبت الأم خلالها الخلاص مثلما يترقب المسافر طلوع كوكب الصباح ونظرت إلى المستقبل من وراء دموعها فرأته مشعشعا.', uz: 'Kutish oylari o‘tdi, bu orada ona yo‘lovchi tong yulduzining chiqishini kutgandek najotni kutdi; ko‘z yoshlari ortidan kelajakka qaradi va uni nurafshon ko‘rdi.' },
    // 571-mashq (suhbat)
    { n: 'd571-1', k: 'Nabila', ar: 'صباح الخير، أنا طالبة من دمشق.', uz: 'Xayrli tong, men Damashqdan kelgan talabaman.' },
    { n: 'd571-2', k: 'Farida', ar: 'صباح النور أهلا وسهلا بك.', uz: 'Xayrli tong, xush kelibsiz.' },
    { n: 'd571-3', k: 'Nabila', ar: 'هل أنت طالبة؟', uz: 'Siz talabamisiz?' },
    { n: 'd571-4', k: 'Farida', ar: 'نعم، أنا طالبة بالجامعة. اسمي فريدة، وأنت ما اسمك؟', uz: 'Ha, men universitet talabasiman. Ismim Farida, sizning ismingiz nima?' },
    { n: 'd571-5', k: 'Nabila', ar: 'اسمي نبيلة.', uz: 'Ismim Nabila.' },
    { n: 'd571-6', k: 'Farida', ar: 'هل شاهدت تمثال توت عنخ آمون في المتحف؟', uz: 'Muzeydagi Tutanxamon haykalini ko‘rdingizmi?' },
    { n: 'd571-7', k: 'Nabila', ar: 'نعم، شاهدته، هو جميل جدا.', uz: 'Ha, ko‘rdim, u juda chiroyli.' },
    { n: 'd571-8', k: 'Farida', ar: 'توت عنخ آمون ذهب إلى متاحف كثيرة في لندن وباريس ونيويورك وطوكيو.', uz: 'Tutanxamon London, Parij, Nyu-York va Tokiodagi ko‘plab muzeylarga borgan.' },
    { n: 'd571-9', k: 'Nabila', ar: 'ومتى يذهب إلى دمشق؟', uz: 'Damashqqa qachon boradi?' },
    { n: 'd571-10', k: 'Farida', ar: 'لا نعرف.', uz: 'Bilmaymiz.' },
    { n: 'd571-11', k: 'Nabila', ar: 'توت عنخ آمون يحب السفر ولكن إلى الأماكن البعيدة.', uz: 'Tutanxamon sayohatni yaxshi ko‘radi, lekin uzoq joylarga.' },
    { n: 'd571-12', k: 'Farida', ar: 'وماذا نفعل اليوم يا نبيلة؟', uz: 'Nabila, bugun nima qilamiz?' },
    { n: 'd571-13', k: 'Nabila', ar: 'عندي فكرة. نذهب إلى شاطئ النيل.', uz: 'Bir fikrim bor. Nil sohiliga boramiz.' },
    { n: 'd571-14', k: 'Farida', ar: 'ماذا نشاهد هناك؟', uz: 'U yerda nimani tomosha qilamiz?' },
    { n: 'd571-15', k: 'Nabila', ar: 'نشاهد النيل وفيه قوارب جميلة.', uz: 'Nilni tomosha qilamiz, unda chiroyli qayiqlar bor.' },
    { n: 'd571-16', k: 'Farida', ar: 'معي آلة التصوير وفيها فيلم ملون.', uz: 'Menda fotoapparat bor, unda rangli plyonka bor.' },
    { n: 'd571-17', k: 'Nabila', ar: 'نأخذ بعض الصور هناك وبعد ذلك نذهب إلى الأهرام.', uz: 'U yerda bir nechta suratga tushamiz, keyin ehromlarga boramiz.' },
    { n: 'd571-18', k: 'Farida', ar: 'هل تحبين أن تركبي الجمل؟', uz: 'Tuyaga minishni xohlaysizmi?' },
    { n: 'd571-20', k: 'Farida', ar: 'أصورك وأنت فوق الجمل.', uz: 'Tuya ustidaligingizda sizni suratga olaman.' },
    { n: 'd571-21', k: 'Nabila', ar: 'عال، عال.', uz: 'Zo‘r, zo‘r!' },
    // 576-mashq
    { n: '576-1', ar: 'في الشتاء أسافر بالقطار إلى ضاحية من ضواحي المدينة وأتزحلق هناك على الجليد.', uz: 'Qishda poyezdda shahar chekkalaridan biriga boraman va u yerda muz ustida sirg‘anaman.' },
    { n: '576-2', ar: 'لم تفهم أم محمود ما يقول، ظنته يهذي، تلعثمت قليلا وسألته في ريبة.', uz: 'Mahmudning onasi uning nima deyayotganini tushunmadi, uni alahsirayapti deb o‘yladi, biroz duduqlanib, shubha bilan undan so‘radi.' },
    { n: '576-3', ar: 'يتنحنح بعض الخبثاء ليلفتوا انتباه الآخرين.', uz: 'Ba’zi yaramaslar boshqalarning diqqatini tortish uchun tomoq qirib yo‘taladi.' },
    { n: '576-4', ar: 'افرنقعت السارقة من بين الباحثين عنها فغابت عن الأنظار.', uz: 'O‘g‘ri ayol uni qidirayotganlar orasidan qochib qoldi va ko‘zdan g‘oyib bo‘ldi.' },
    { n: '576-5', ar: 'تصببت قطرات العرق الصافية من جبينها وتدحرجت على الخدين والشفتين.', uz: 'Peshonasidan tiniq ter tomchilari oqib, yonoqlari va lablari ustiga dumalab tushdi.' },
    { n: '576-6', ar: 'كلما تتوثق علاقتها بهذا الشاب العربي تتضعضع ثقتها بالمسلمات العديدة.', uz: 'Uning bu arab yigit bilan munosabati qanchalik mustahkamlansa, ko‘plab aksiomalarga ishonchi shunchalik susayadi.' },
    { n: '576-7', ar: 'وضعت البنت ملعقتها في الصحن وسألت باهتمام: ماذا حدث لك مع موظفي الضريبة؟', uz: 'Qiz qoshig‘ini likopchaga qo‘ydi va qiziqib so‘radi: soliq xodimlari bilan senga nima bo‘ldi?' },
    { n: '576-7b', ar: 'تململ عبد الرحيم قليلا ثم قال.', uz: 'Abdurahim biroz o‘ng‘aysizlanib qimirladi, keyin dedi.' },
    { n: '576-8', ar: 'أما اليوم فنفس علي وذهنه لا يتصرفان بهذا المنطق، تتضعضع خطاه، تغيم رؤيته وفي حالة شلل تام يمسح البيت بنظرات مبللة بالدمع.', uz: 'Bugun esa Alining joni ham, aqli ham bu mantiq bilan ish ko‘rmaydi: qadamlari bo‘shashadi, ko‘zi xiralashadi va butkul karaxt holda uyni yoshga to‘la nigohlar bilan kuzatadi.' },
    { n: '576-9', ar: 'فاهنئي يا بنتي واطمئني وقري عينا، أنا صانع بك ما تصنعه الأمطار بالمروج.', uz: 'Qizim, xursand bo‘l, xotirjam bo‘l va ko‘zing quvonsin; men senga yomg‘irlar o‘tloqlarga qiladigan ishni qilaman.' },
    { n: '576-10', ar: 'انتصف الليل وتعاظمت غبطة الجماعة حتى صارت ثورة واختمرت أدمغتهم حتى تلجلجت ألسنتهم.', uz: 'Yarim tun bo‘ldi, davraning xursandchiligi shu qadar kuchaydiki, to‘polonga aylandi, boshlari shu qadar qizidiki, tillari tutila boshladi.' },
    { n: '576-11', ar: 'ارتعشت العروس لهذه الكلمات وتململت كزهرة ذابلة أمام الريح.', uz: 'Kelin bu so‘zlardan titrab ketdi va shamol oldidagi so‘ligan guldek bujmayib qoldi.' },
    { n: '576-12', ar: 'سمع الرجال هذا الكلام فجمدت عيونهم واقشعرت أبدانهم وبهتوا بالشاب هنيهة.', uz: 'Erkaklar bu gapni eshitib, ko‘zlari qotib qoldi, badanlari jimirlab ketdi va bir lahza yigitga hayron bo‘lib qarab qolishdi.' },
    { n: '576-13', ar: 'هنا دفنت آمال ذلك الفتى وهنا توارت أمانيه وانزوت أفراحه وغارت دموعه واضمحلت ابتسامته وبين هذه المدافن الخرساء تنمو كآبته مع أشجار السرو والصفصاف.', uz: 'Shu yerda o‘sha yigitning umidlari dafn etildi, shu yerda orzulari yashirindi, quvonchlari chekindi, ko‘z yoshlari qurib, tabassumi so‘ndi; bu soqov qabrlar orasida uning g‘ami sarv va majnuntollar bilan birga o‘sadi.' },
    { n: '576-14', ar: 'وضعت يدها على رأسي وغرست أصابعها بشعري وقد تهلل وجهها وترقرقت الدموع في عينيها مثلما تلمع قطرات الندى على أطراف أوراق النرجس.', uz: 'U qo‘lini boshimga qo‘yib, barmoqlarini sochlarimga botirdi; yuzi quvonchdan yashnab ketdi, ko‘zlarida yosh nargis barglarining uchida shudring tomchilari yaltiragandek yiltirab turardi.' },
    { n: '576-15', ar: 'تلك الأيام مضت كالأشباح واضمحلت كالضباب ولم يبق لي منها سوى الذكرى الأليمة.', uz: 'O‘sha kunlar sharpalardek o‘tib, tumandek yo‘q bo‘lib ketdi, ulardan menga faqat og‘riqli xotira qoldi.' },
    { n: '576-16', ar: 'كانت تلك البشرة بالأمس مثل ثنايا الزنبقة البيضاء الفرحة بقبلات الشمس أما اليوم فاصفرت وذبلت وتبرقعت بنقاب القنوط.', uz: 'O‘sha teri kecha quyosh bo‘salaridan quvongan oq nilufar gulining ichidek edi, bugun esa sarg‘ayib, so‘lib, umidsizlik niqobiga o‘ranib oldi.' },
    { n: '576-17', ar: 'ملامحهم قد تقلصت واكفهرت وأصبحت كصحيفة رمادية متجعدة.', uz: 'Ularning yuzlari tirishib, tundlashib, ajin bosgan kulrang qog‘ozdek bo‘lib qoldi.' },
    { n: '576-18', ar: 'قد تكهربت جميع قرى جمهوريتنا في النصف الأول من قرننا الحالي.', uz: 'Asrimizning birinchi yarmida respublikamizning barcha qishloqlari elektrlashtirildi.' },
    // 578-mashq (masdar va sifatdoshlar)
    { n: '578-1', ar: 'نهض الزبون السكران متأرجحا، قذف ورقة نقدية في وجه صاحب المطعم وتطوح إلى الخارج.', uz: 'Mast mijoz gandiraklab o‘rnidan turdi, restoran egasining yuziga bir qog‘oz pul otdi va tebrangancha tashqariga chiqdi.' },
    { n: '578-2', ar: 'قبل سنتين وفي السنة الماضية كانت جدتنا في حالة تقهقر مستمر أما الآن فتبدو سالمة.', uz: 'Ikki yil oldin va o‘tgan yili buvimiz doimiy tushkun holatda edi, hozir esa sog‘-salomat ko‘rinadi.' },
    { n: '578-3', ar: 'أخذ المدير يد عبد الرحيم برفق ومحبة وقال بصوت متلجلج: لا ينكر أحد دورك في هذه القضية يا أخي.', uz: 'Direktor Abdurahimning qo‘lini muloyimlik va mehr bilan oldi va tutilgan ovozda dedi: birodar, bu ishdagi rolingni hech kim inkor qilmaydi.' },
    { n: '578-4', ar: 'فوجئ أمير بزيارة عبد الرحيم بفتح ذراعيه على وسعهما وهتف بفرح ظاهر: أهلا أهلا بالرفيق عبد الرحيم!', uz: 'Amir Abdurahimning tashrifidan kutilmaganda quchog‘ini keng ochdi va ochiq quvonch bilan xitob qildi: Xush kelibsan, o‘rtoq Abdurahim!' },
    { n: '578-4b', ar: 'فبوغت برد الفعل الفاتر، أرعبه تلعثم عبد الرحيم وشحوبه وابتسامته الميتة.', uz: 'Ammo sovuq javobdan dovdirab qoldi: Abdurahimning duduqlanishi, rangi o‘chganligi va jonsiz tabassumi uni qo‘rqitib yubordi.' },
    { n: '578-5', ar: 'كل يوم تسوء حال المريض، صحته في تدهور مستمر، والأطباء يجهدون لتغذيته بالحقن والأنابيب.', uz: 'Bemorning ahvoli kundan-kunga yomonlashmoqda, sog‘lig‘i doimiy inqirozda, shifokorlar uni ukol va naychalar orqali oziqlantirishga harakat qilmoqda.' },
    { n: '578-6', ar: 'قال الشاب محاولا الخلاص من ذراعي المرأة متكلفا إظهار المقت والاشمئزاز: ابتعدي عني أيتها المرأة.', uz: 'Yigit ayolning quchog‘idan qutulishga urinib, o‘zini nafratlangan va jirkangan qilib ko‘rsatib dedi: ey ayol, mendan uzoqlash.' },
    { n: '578-7', ar: 'كان كثير من الأمم والملل في تاريخها الطويل بين النهوض والاضمحلال.', uz: 'Ko‘plab xalqlar va millatlar o‘zlarining uzoq tarixida yuksalish va inqiroz o‘rtasida bo‘lgan.' },
    { n: '578-8', ar: 'انظروا هذا الفتى الجميل المتسربل بحلة العرس، هو حبيبي.', uz: 'Nikoh kiyimini kiygan mana bu chiroyli yigitga qaranglar — u mening sevgilim.' },
    { n: '578-9', ar: 'ارتعشت شفتاه قليلا ولم يقل شيئا أما أنا فتركته وسرت نحو الباب بأفكار متضعضعة.', uz: 'Uning lablari biroz titradi va hech narsa demadi; men esa uni qoldirib, xayolim parishon holda eshik tomon yurdim.' },
    { n: '578-10', ar: 'رفعت البنت رأسها ونظرت نحو الأفق البعيد ثم قالت: لقد كنت لي بالأمس مثل أخ واقتربت منك مطمئنة وجلست بجانبك في ظلال والدي.', uz: 'Qiz boshini ko‘tarib, uzoq ufqqa qaradi, keyin dedi: kecha sen menga akadek eding, men senga xotirjam yaqinlashdim va otamning soyasida yoningda o‘tirdim.' },
    { n: '578-11', ar: 'هل ترى يا أخي خيالي قادما مع خيالات الظلام مضمحلا مع ضباب الصباح؟', uz: 'Birodar, mening sharpam zulmat sharpalari bilan kelib, tong tumani bilan yo‘qolib ketayotganini ko‘ryapsanmi?' },
    { n: '578-12', ar: 'انتقل المريض من حالة تقهقره المستمر إلى مرحلة الأمن والاطمئنان.', uz: 'Bemor doimiy tushkun holatidan xotirjamlik va osoyishtalik bosqichiga o‘tdi.' },
    // Yigirma birinchi matn: أوزبكستان المستقلة
    { n: 'm21-1', ar: 'إن تر الشمس الذهبية والسماء الزرقاء الصافية والحقول والبساتين الخضراء فأنت إذن في جمهوريتنا المستقلة أوزبكستان.', uz: 'Agar oltin quyosh, tiniq moviy osmon, yam-yashil dalalar va bog‘larni ko‘rsang, demak, sen mustaqil respublikamiz O‘zbekistondasan.' },
    { n: 'm21-2', ar: 'طبيعة أوزبكستان غنية ومتنوعة الأشكال فيمكن أن ترى فيها جبالا عالية وأنهارا تجري فيها المياه العذبة كما ترى فيها صحارى وواحات خضراء وسهولا جافة شاسعة.', uz: 'O‘zbekiston tabiati boy va rang-barang: unda baland tog‘larni, chuchuk suvlar oqadigan daryolarni ko‘rish mumkin, shuningdek cho‘llar, yashil vohalar va keng quruq tekisliklarni ham ko‘rasan.' },
    { n: 'm21-3', ar: 'تقع أوزبكستان في منطقة صحراوية لذا تتميز بمناخها الحار وتشرق الشمس فيها ساطعة خلال مئتين وخمسين يوما في العام.', uz: 'O‘zbekiston cho‘l mintaqasida joylashgan, shuning uchun issiq iqlimi bilan ajralib turadi, unda yiliga ikki yuz ellik kun davomida quyosh charaqlab turadi.' },
    { n: 'm21-4', ar: 'وتوفر الحرارة والشمس يسمح لها بزراعة محصول القطن وهو أثمن وأغلى المحصولات الزراعية في العالم.', uz: 'Issiqlik va quyoshning mo‘lligi unga paxta yetishtirish imkonini beradi, paxta esa dunyodagi eng qimmatli va eng qimmat qishloq xo‘jaligi mahsulotidir.' },
    { n: 'm21-5', ar: 'ولكن تحتاج زراعة القطن والنباتات الأخرى إلى المياه الوفيرة ومنذ القديم يستخدم الزراع مياه الأنهار الموجودة في الجمهورية لري حقولهم.', uz: 'Lekin paxta va boshqa o‘simliklarni yetishtirish mo‘l suvga muhtoj, qadimdan dehqonlar dalalarini sug‘orish uchun respublikadagi daryolarning suvidan foydalanib keladi.' },
    { n: 'm21-6', ar: 'لأوزبكستان ثروات طبيعية مختلفة مثل الغاز الطبيعي والفحم والبترول والذهب.', uz: 'O‘zbekistonning tabiiy gaz, ko‘mir, neft va oltin kabi turli tabiiy boyliklari bor.' },
    { n: 'm21-7', ar: 'ولكن بين هذه الثروات أهمها وأغلاها هي شعب أوزبكستان الأصيل الوفي.', uz: 'Lekin bu boyliklar orasida eng muhimi va eng qimmatlisi O‘zbekistonning asl va vafodor xalqidir.' },
    { n: 'm21-8', ar: 'وهذا الشعب يبني ويزرع ويشيد المصانع الحديثة ويستخرج الفحم والذهب والبترول ويخيط الملابس ويخبز الخبز بأيديه.', uz: 'Bu xalq o‘z qo‘llari bilan quradi, ekadi, zamonaviy zavodlar barpo etadi, ko‘mir, oltin va neft qazib chiqaradi, kiyim tikadi va non yopadi.' },
    { n: 'm21-9', ar: 'تحتل أوزبكستان موقعا جغرافيا هاما فلقد مر بأرضها الطريق الحريري العظيم وكان هذا الطريق يربط بين جميع دول قارة آسيا وأوربا.', uz: 'O‘zbekiston muhim geografik o‘rinni egallaydi: uning zaminidan Buyuk Ipak yo‘li o‘tgan, bu yo‘l Osiyo qit’asi va Yevropaning barcha davlatlarini bog‘lab turgan.' },
    { n: 'm21-10', ar: 'أوزبكستان ذات حضارة عريقة وقديمة ومن أهم مدنها الحضارية سمرقند وبخارا وخيوة وهذه المدن تشتهر بآثارها المعمارية التاريخية.', uz: 'O‘zbekiston ko‘hna va qadimiy sivilizatsiyaga ega; uning eng muhim madaniy shaharlari Samarqand, Buxoro va Xiva bo‘lib, bu shaharlar tarixiy me’moriy obidalari bilan mashhur.' },
    { n: 'm21-11', ar: 'في الحادي والثلاثين من أغسطس عام ألف وتسعمئة وواحد وتسعين أعلن الحدث التاريخي الهام في حياة الشعب الأوزبكي وهو استقلال أوزبكستان عن الاتحاد السوفييتي.', uz: 'Bir ming to‘qqiz yuz to‘qson birinchi yil o‘ttiz birinchi avgustda o‘zbek xalqi hayotidagi muhim tarixiy voqea — O‘zbekistonning Sovet Ittifoqidan mustaqilligi e’lon qilindi.' },
    { n: 'm21-12', ar: 'وأصبحت أوزبكستان جمهورية مستقلة أمام كل العالم.', uz: 'O‘zbekiston butun dunyo oldida mustaqil respublikaga aylandi.' },
    { n: 'm21-13', ar: 'وبعد ذلك اليوم بدأت تدوي في أفواهنا كلمة عزيزة على قلوبنا هي «مستقلليك» الاستقلال.', uz: 'O‘sha kundan keyin og‘zimizda qalbimizga aziz bir so‘z — «Mustaqillik» jarangay boshladi.' },
    { n: 'm21-14', ar: 'وابتداء من ذلك اليوم أصبح الشعب صاحبا حقيقيا لثروات أرضه الضخمة.', uz: 'O‘sha kundan boshlab xalq o‘z yerining ulkan boyliklarining haqiqiy egasiga aylandi.' },
    { n: 'm21-15', ar: 'ومنذ ذلك التاريخ بدأت أوزبكستان بالتعاون بنشاط مع الكثير من بلدان العالم.', uz: 'O‘sha sanadan boshlab O‘zbekiston dunyoning ko‘plab mamlakatlari bilan faol hamkorlik qila boshladi.' },
    { n: 'm21-16', ar: 'هي الآن دولة ذات صناعة متطورة وزراعة متعددة الأصناف وثقافة معاصرة.', uz: 'U hozir rivojlangan sanoat, ko‘p tarmoqli qishloq xo‘jaligi va zamonaviy madaniyatga ega davlatdir.' },
    { n: 'm21-17', ar: 'وفي الأول من سبتمبر من كل عام يحتفل شعبنا المستقل بعيد استقلاله.', uz: 'Har yili birinchi sentyabrda mustaqil xalqimiz Mustaqillik bayramini nishonlaydi.' },
    { n: 'm21-18', ar: 'في كل مكان في الدولة وفي الشوارع والميادين نرى بأعيننا مدى سعادة وفرحة الشعب بالاستقلال ونسمع الضحكات والموسيقى والأغاني.', uz: 'Davlatning hamma joyida, ko‘cha va maydonlarda xalqning mustaqillikdan naqadar baxtiyor va xursandligini o‘z ko‘zimiz bilan ko‘ramiz, kulgilar, musiqa va qo‘shiqlarni eshitamiz.' },
    { n: 'm21-19', ar: 'ويقدم أشهر المطربين والراقصين والممثلين أجمل الفقرات الفنية للشعب الأوزبكي مساهمة منهم في الاحتفال بهذه المناسبة.', uz: 'Eng mashhur xonandalar, raqqoslar va aktyorlar bu munosabat bilan bayramga o‘z hissalarini qo‘shib, o‘zbek xalqiga eng go‘zal san’at chiqishlarini taqdim etadilar.' },
    // 581-mashq (matn bo'yicha savollar)
    { n: '581-1', ar: 'بم تتميز جمهوريتنا الأوزبكية؟', uz: 'O‘zbekiston respublikamiz nimasi bilan ajralib turadi?' },
    { n: '581-2', ar: 'أين تقع جمهورية أوزبكستان؟', uz: 'O‘zbekiston Respublikasi qayerda joylashgan?' },
    { n: '581-3', ar: 'بم يتميز مناخها؟', uz: 'Uning iqlimi nimasi bilan ajralib turadi?' },
    { n: '581-4', ar: 'كم يوما في السنة تشرق الشمس فيها؟', uz: 'Unda yiliga necha kun quyosh charaqlab turadi?' },
    { n: '581-5', ar: 'ماذا يزرع في حقول أوزبكستان؟', uz: 'O‘zbekiston dalalarida nima ekiladi?' },
    { n: '581-6', ar: 'ما هي أثمن وأغلى محصولات زراعية في الجمهورية؟', uz: 'Respublikadagi eng qimmatli va eng qimmat qishloq xo‘jaligi mahsulotlari qaysi?' },
    { n: '581-7', ar: 'مم تتكون ثرواتها الطبيعية؟', uz: 'Uning tabiiy boyliklari nimalardan iborat?' },
    { n: '581-8', ar: 'ما هي أهم ثرواتها؟', uz: 'Uning eng muhim boyligi nima?' },
    { n: '581-9', ar: 'ما هي أهم مدنها الحضارية؟', uz: 'Uning eng muhim madaniy shaharlari qaysilar?' },
    { n: '581-10', ar: 'بم تشتهر معظم مدنها؟', uz: 'Uning ko‘pchilik shaharlari nimasi bilan mashhur?' },
    { n: '581-11', ar: 'ماذا حدث في الحادي والثلاثين من أغسطس؟', uz: 'O‘ttiz birinchi avgustda nima voqea yuz berdi?' },
    { n: '581-12', ar: 'ماذا أعلن في ذلك اليوم؟', uz: 'O‘sha kuni nima e’lon qilindi?' },
    { n: '581-13', ar: 'أية كلمة بدأت تدوي في الأفواه؟', uz: 'Og‘izlarda qaysi so‘z jarangay boshladi?' },
    { n: '581-14', ar: 'ماذا يفعل الشعب الأوزبكي في الأول من سبتمبر في كل سنة؟', uz: 'O‘zbek xalqi har yili birinchi sentyabrda nima qiladi?' },
    { n: '581-15', ar: 'ماذا نرى ونسمع في الشوارع والميادين في هذا اليوم؟', uz: 'Bu kuni ko‘cha va maydonlarda nimalarni ko‘ramiz va eshitamiz?' }
  ],
  22: [
    // 587-mashq (egaga ta'sir qiluvchi yuklamalar)
    { n: '587-1', ar: 'إن أوزبكستان جمهورية مستقلة في آسيا الوسطى.', uz: 'O‘zbekiston Markaziy Osiyodagi mustaqil respublikadir.' },
    { n: '587-2', ar: 'كتبت الجرائد أن الطقس سيكون اليوم حسنا ولكنه نزلت الأمطار وأصبح الطقس رديئا.', uz: 'Gazetalar bugun havo yaxshi bo‘ladi deb yozgan edi, lekin yomg‘ir yog‘ib, havo yomonlashdi.' },
    { n: '587-3', ar: 'إن لبنان من أصغر البلدان العربية مساحة ومن أقلها سكانا ولكن أهميتها كبيرة في هذه المنطقة.', uz: 'Livan maydoni eng kichik va aholisi eng kam arab mamlakatlaridan biri, lekin uning bu mintaqadagi ahamiyati katta.' },
    { n: '587-4', ar: 'ألا تعلم أن في المطالعة حياة للعلم؟', uz: 'Mutolaada ilm uchun hayot borligini bilmaysanmi?' },
    { n: '587-5', ar: 'يعتقد الجميع أن محمودا شاب مهذب.', uz: 'Hamma Mahmudni odobli yigit deb hisoblaydi.' },
    { n: '587-6', ar: 'فكر فيما ينبغي أن يفعله: هل يدق باب النافذة دقا خفيفا لعلها تستيقظ فتفتح له؟', uz: 'U nima qilishi kerakligini o‘yladi: derazani sekin taqillatsinmi, balki u (qiz) uyg‘onib, unga ochar?' },
    { n: '587-6b', ar: 'ولكنها لم تكن معه على موعد.', uz: 'Lekin u (qiz) u bilan uchrashishga va’dalashmagan edi.' },
    { n: '587-7', ar: 'تحدثوا، اضحكوا، إن الحديث يخفف الجو ويزيل الحواجز المصطنعة.', uz: 'Gaplashinglar, kulinglar, suhbat muhitni yengillashtiradi va sun’iy to‘siqlarni yo‘q qiladi.' },
    { n: '587-8', ar: 'أنت لا تعرف أرضنا يا بني، ولا تعرف الفلاحة.', uz: 'O‘g‘lim, sen yerimizni ham, dehqonchilikni ham bilmaysan.' },
    { n: '587-8b', ar: 'إن أرضنا ليست ككل الأراضي.', uz: 'Bizning yerimiz boshqa yerlarning hammasiga o‘xshamaydi.' },
    { n: '587-9', ar: 'طبعا كانت الفكرة جميلة ومسرة ولكن تحقيقها ليس هينا.', uz: 'Albatta, fikr chiroyli va quvonarli edi, lekin uni amalga oshirish oson emas.' },
    { n: '587-10', ar: 'لعلك يا بنتي حلمت أحلاما فأعجزتك.', uz: 'Qizim, balki tush ko‘rgandirsan-u, ular seni holdan toydirgandir.' },
    { n: '587-10b', ar: 'أنا كذلك أصبح حزينة في بعض الأحيان عندما أحلم أحلاما سيئة.', uz: 'Men ham ba’zan yomon tush ko‘rsam, xafa bo‘lib qolaman.' },
    { n: '587-11', ar: 'ملأت صاحبة البيت فنجانا فناولته للعجوز وثانيا لنفيسة ولكن هذه امتنعت قائلة: «شكرا، لا أستطيع، إنني لا أحب القهوة كثيرا».', uz: 'Uy bekasi bir piyolani to‘ldirib kampirga uzatdi, ikkinchisini Nafisaga, lekin u: «Rahmat, ichmayman, men qahvani unchalik yaxshi ko‘rmayman», deb rad etdi.' },
    { n: '587-12', ar: 'كأن المرأة مخلوق شاذ يجب ألا يعامل معاملة الأسوياء.', uz: 'Go‘yo ayol g‘ayritabiiy mavjudot-u, unga oddiy odamlardek muomala qilinmasligi kerak.' },
    { n: '587-13', ar: 'وقفت متهيبا بجانب الحديقة متأملا خفايا الإنسان مستفسرا رموز الحياة.', uz: 'Bog‘ yonida insonning sirlari haqida o‘ylab, hayot ramzlarini so‘rab, hayajon ichida to‘xtab qoldim.' },
    { n: '587-13b', ar: 'رأيت وليتني لم أر.', uz: 'Ko‘rdim, koshki ko‘rmasam edi.' },
    { n: '587-14', ar: 'قلت وليتني أذكر غرابة ما قلت: من أنت وكيف سرت وأين صرت؟', uz: 'Dedim — koshki aytganlarimning g‘alatiligini eslay olsam: sen kimsan, qanday yo‘l bosding va qayerga yetding?' },
    { n: '587-15', ar: 'ليت لي ما يشابه حزنك وتنصرف عني مخاوفي يا حبيبي.', uz: 'Koshki menda ham sening qayg‘ungga o‘xshash narsa bo‘lsa-yu, qo‘rquvlarim mendan ketsa, azizim.' },
    { n: '587-16', ar: 'قفي بي هنيهة لأرى وجهك، انظري إلي دقيقة لعلي أرى في عينيك أسرار صدرك وأفهم من ملامحك مخبآت نفسك.', uz: 'Bir lahza to‘xta, yuzingni ko‘ray; bir daqiqa menga qara, balki ko‘zlaringda ko‘nglingdagi sirlarni ko‘rib, yuz ifodangdan qalbingdagi yashirin narsalarni tushunarman.' },
    { n: '587-17', ar: 'أما الآن فقد انتصف الليل وملت أجفاننا السهر فاسمحوا لنا أن ننام لعل عروس الأحلام تحمل أرواحنا إلى عالم أنظف من هذا العالم.', uz: 'Endi esa yarim tun bo‘ldi, qovoqlarimiz bedorlikdan charchadi; uxlashimizga ruxsat beringlar, balki tushlar kelinchagi ruhlarimizni bu dunyodan pokizaroq dunyoga olib ketar.' },
    { n: '587-18', ar: 'ليت شعري، ماذا ينفع ندب الشاعر ونواحه؟', uz: 'Qaniydi bilsam, shoirning motami va nolasidan nima foyda?' },
    { n: '587-19', ar: 'أما نفيسة فاستيقظت منذ فترة من الوقت ولكنها لم تفارق فراشها.', uz: 'Nafisa esa bir muddat oldin uyg‘ongan edi, lekin to‘shagidan turmadi.' },
    { n: '587-20', ar: 'جاء الصباح فقامت تلك الصبية واستسلمت للكرى لعلها تجد فيه أحلاما ألطف من أحلام اليقظة.', uz: 'Tong otdi, o‘sha qiz turib, uyquga berildi — balki unda o‘ngidagi orzulardan yoqimliroq tushlar topar.' },
    { n: '587-21', ar: 'إن هذا الطالب لم يدرس اللغة العربية ولا يعرف القراءة والكتابة بها ولكنه يقرأ كثيرا من الكتب الإنجليزية والفرنسية عن البلدان العربية ويعرف حياة العرب فيها جيدا جدا.', uz: 'Bu talaba arab tilini o‘rganmagan, unda o‘qish-yozishni bilmaydi, lekin arab mamlakatlari haqidagi ko‘plab ingliz va fransuz kitoblarini o‘qiydi va u yerdagi arablar hayotini juda yaxshi biladi.' },
    // 590-mashq (mutlaq inkor)
    { n: '590-1', ar: 'لا شك أنه سعيد مع أولاده.', uz: 'Shubhasiz, u bolalari bilan baxtli.' },
    { n: '590-2', ar: 'هل البكم والعمي لا حق لهم في الحياة؟', uz: 'Soqovlar va ko‘rlarning hayotda hech qanday haqqi yo‘qmi?' },
    { n: '590-3', ar: 'لماذا كل هذا العناء؟ فإذا أردت أن تخطبها فليس هناك ما يمنعك.', uz: 'Bu qadar mashaqqat nimaga? Agar unga sovchi qo‘ymoqchi bo‘lsang, seni hech narsa to‘xtatmaydi.' },
    { n: '590-3b', ar: 'هناك ما يمنعني: صداقتنا.', uz: 'Meni to‘xtatadigan narsa bor: do‘stligimiz.' },
    { n: '590-3c', ar: 'لا دخل لصداقتنا في زواجك أو زواجي.', uz: 'Do‘stligimizning sening yoki mening uylanishimga hech aloqasi yo‘q.' },
    { n: '590-4', ar: 'كأن الكتاب أستاذ. لابد لنا من مطالعة الكتب.', uz: 'Kitob go‘yo ustozdir. Biz albatta kitob mutolaa qilishimiz kerak.' },
    { n: '590-5', ar: 'لا شك أنك مسرور بزيارة بلدنا.', uz: 'Shubhasiz, yurtimizga kelganingdan xursandsan.' },
    { n: '590-6', ar: 'تفكرت في حياتي كثيرا بأنه لا نجاح بلا كفاح.', uz: 'Hayotimda kurashsiz muvaffaqiyat yo‘qligi haqida ko‘p o‘yladim.' },
    { n: '590-7', ar: 'لا بأس يا أمي، لا تغضبي علي. سنعيش هذا اليوم بلا خبز.', uz: 'Hechqisi yo‘q, onajon, mendan xafa bo‘lmang. Bugun nonsiz kun ko‘ramiz.' },
    { n: '590-8', ar: 'إن هذه السدم لا آفاق لها ولا حدود.', uz: 'Bu tumanliklarning na ufqi bor, na chegarasi.' },
    { n: '590-9', ar: 'كانت تود نفيسة أن تمسك عن إثارة موضوع مع هذه العجوز، موضوع لا قيمة له ولا داعي للحديث فيه.', uz: 'Nafisa bu kampir bilan bir mavzuni qo‘zg‘ashdan tiyilishni istardi — hech qanday qimmati yo‘q va gapirishga hojat yo‘q mavzuni.' },
    { n: '590-10', ar: 'إن هذه الدنيا كانت لوالده جحيما لا مثيل له.', uz: 'Bu dunyo uning otasi uchun misli ko‘rilmagan do‘zax edi.' },
    // 592-mashq (suhbat: O'zbekiston avtomobillari)
    { n: 'd592-1', k: 'Usoma', ar: 'إنني أرى في شوارع طشقند كثيرا من سيارات «نكسيا» و«داماس» و«ماليبو». هل يمكنك أن تقول لي يا أتابك من أين هذه السيارات؟', uz: 'Toshkent ko‘chalarida «Neksiya», «Damas» va «Malibu» mashinalarini ko‘p ko‘ryapman. Otabek, bu mashinalar qayerdan ekanini ayta olasanmi?' },
    { n: 'd592-2', k: 'Otabek', ar: 'هذه السيارات يا صديقي العزيز تصنع في جمهوريتنا أوزبكستان.', uz: 'Aziz do‘stim, bu mashinalar respublikamiz O‘zbekistonda ishlab chiqariladi.' },
    { n: 'd592-3', k: 'Usoma', ar: 'يا سلام، هل يستطيعون في أوزبكستان أن يصنعوا مثل هذه السيارات الحديثة؟', uz: 'Qanday ajoyib! O‘zbekistonda shunday zamonaviy mashinalarni yasay olishadimi?' },
    { n: 'd592-4', k: 'Otabek', ar: 'نعم، يا عزيزي، إن حكومتنا منذ استقلال أوزبكستان مباشرة بدأت تبذل كل عنايتها واهتمامها لتشكيل مصنع تصنع فيه السيارات الحديثة وابتدأ العمل فورا في بناء المصنع.', uz: 'Ha, azizim, hukumatimiz O‘zbekiston mustaqillikka erishgan zahoti zamonaviy mashinalar ishlab chiqariladigan zavod tashkil etishga butun e’tiborini qaratdi va zavod qurilishi darhol boshlandi.' },
    { n: 'd592-5', k: 'Usoma', ar: 'أين بني هذا المصنع؟', uz: 'Bu zavod qayerda qurilgan?' },
    { n: 'd592-6', k: 'Otabek', ar: 'إنه بني في بلدة أسكة بمحافظة أندجان.', uz: 'U Andijon viloyatining Asaka shahrida qurilgan.' },
    { n: 'd592-7', k: 'Usoma', ar: 'هل حكومة أوزبكستان بنت هذا المصنع بمفردها أم اشتركت في هذا العمل أي دولة خارجية أخرى؟', uz: 'O‘zbekiston hukumati bu zavodni yolg‘iz o‘zi qurganmi yoki bu ishda biror boshqa xorijiy davlat ham qatnashganmi?' },
    { n: 'd592-8', k: 'Otabek', ar: 'نعم، اشتركت في بناء هذا المصنع شركة «دايو» لصناعة السيارات بجمهورية كوريا الجنوبية.', uz: 'Ha, bu zavod qurilishida Janubiy Koreya Respublikasining «Deu» avtomobilsozlik kompaniyasi qatnashgan.' },
    { n: 'd592-9', k: 'Usoma', ar: 'آه، هذه الشركة تعتبر واحدة من أفخم وأشهر الشركات للسيارات في كوريا. ومتى تم بناء هذا المصنع؟', uz: 'Oh, bu kompaniya Koreyadagi eng nufuzli va eng mashhur avtomobil kompaniyalaridan biri hisoblanadi. Bu zavod qachon qurib bitkazilgan?' },
    { n: 'd592-10', k: 'Otabek', ar: 'منذ بضعة أعوام تم بناؤه وكما ترى يا عزيزي يمكننا أن نرى في كل لحظة في جميع أنحاء جمهوريتنا من سيارات هذه الشركة.', uz: 'U bir necha yil oldin qurib bitkazilgan; ko‘rib turganingdek, azizim, respublikamizning hamma joyida har lahzada bu kompaniyaning mashinalarini ko‘rishimiz mumkin.' },
    { n: 'd592-11', k: 'Usoma', ar: 'هل تصدر حكومة أوزبكستان هذه السيارات؟', uz: 'O‘zbekiston hukumati bu mashinalarni eksport qiladimi?' },
    { n: 'd592-12', k: 'Otabek', ar: 'نعم، إن البلدان الخارجية المجاورة تشتري هذه السيارات وكما تعلن مصادر الأعلام توجد طلبات جديدة أخرى من البلدان الكثيرة البعيدة أيضا.', uz: 'Ha, qo‘shni xorijiy davlatlar bu mashinalarni sotib olmoqda, ommaviy axborot vositalari xabar berishicha, ko‘plab uzoq mamlakatlardan ham yangi buyurtmalar bor.' },
    { n: 'd592-13', k: 'Usoma', ar: 'أشكرك يا عزيزي لهذه المعلومات القيمة المفيدة.', uz: 'Azizim, bu qimmatli va foydali ma’lumotlar uchun senga rahmat.' },
    // 595-mashq (كان yordamchi fe'l sifatida)
    { n: '595-1', ar: 'كانت ريح الجنوب قد سكنت منذ أن طلع أول شعاع للفجر.', uz: 'Janub shamoli tongning ilk nuri chiqqanidanoq tingan edi.' },
    { n: '595-2', ar: 'كانت العجوز تمشي الهوينا في كل حين.', uz: 'Kampir doim sekin-asta yurardi.' },
    { n: '595-3', ar: 'آه، يا خالتي... كانت زليخة كالوردة، ذهبت حياتها في مقتبلها، ذهبت ضحية بريئة.', uz: 'Oh, xolajon... Zulayho atirguldek edi, umri navqiron chog‘ida xazon bo‘ldi, begunoh qurbon bo‘lib ketdi.' },
    { n: '595-4', ar: 'كان مالك عندئذ في شبابه الأول ولكن الناس كانوا يخشونه.', uz: 'Molik o‘shanda endigina yigitlik chog‘ida edi, lekin odamlar undan qo‘rqishardi.' },
    { n: '595-5', ar: 'لم تكن ظروف الثورة في ذلك الحين تسمح لوالدي بإمضاء العقد.', uz: 'O‘sha paytdagi inqilob sharoiti otamga shartnomani imzolashga imkon bermasdi.' },
    { n: '595-6', ar: 'لم يكن وحده يفكر هذا التفكير، كان هناك عدد من زملائه في التعليم يشاركونه هذا التفكير.', uz: 'Bunday o‘ylagan yolg‘iz u emas edi, o‘qishdagi bir qancha hamkasblari ham bu fikrga sherik edi.' },
    { n: '595-7', ar: 'في هذا الجو الكئيب وفي تلك الطريق الوحيدة كان المعلم وحده ماشيا في ملل إلى المقهى.', uz: 'Bu g‘amgin muhitda, o‘sha yolg‘iz yo‘lda muallim zerikkancha yolg‘iz o‘zi qahvaxonaga ketayotgan edi.' },
    { n: '595-8', ar: 'كانت الخالة أعدت للعجوز مرقا بالدجاج فحاولت أن تطعمها قليلا ولكن هذه لم تستطع.', uz: 'Xola kampirga tovuq sho‘rva tayyorlagan edi, uni ozgina ovqatlantirmoqchi bo‘ldi, lekin u yeya olmadi.' },
    { n: '595-8b', ar: 'كانت الحمى تزداد شدة.', uz: 'Isitma tobora kuchayib borardi.' },
    { n: '595-9', ar: 'إن ضعفت في هذه المرة وتراجعت عن قراري بذريعة ما قد يصيبني أو يصيب أمي من أذى فإني سأكون بذلك وضعت مصيري بين يدي غيري إلى الأبد.', uz: 'Agar bu safar bo‘shashib, menga yoki onamga yetishi mumkin bo‘lgan ziyonni bahona qilib qarorimdan qaytsam, shu bilan taqdirimni abadiy boshqaning qo‘liga topshirgan bo‘laman.' },
    { n: '595-10', ar: 'لقد كنت أحبكم يا بني أمي وقد أضر بي الحب ولم ينفعكم.', uz: 'Ey onamning bolalari, men sizlarni sevardim; bu sevgi menga zarar keltirdi-yu, sizlarga foyda bermadi.' },
    { n: '595-11', ar: 'الريح قد حملتني أيضا إلى بابك يا سيدي وأنا للآن لا أدري ما إذا كانت قد كسرت جناحي أو هشمت رأسي.', uz: 'Janobim, shamol meni ham eshigingga olib keldi, men hali ham u qanotimni sindirdimi yoki boshimni yordimi — bilmayman.' },
    { n: '595-12', ar: 'كانت عيناه تبرقان بريق الذعر والألم والشرود.', uz: 'Uning ko‘zlari qo‘rquv, og‘riq va parishonlikdan yaltirardi.' },
    { n: '595-13', ar: 'كانت شوارع هذه المدينة ضيقة ملتوية.', uz: 'Bu shaharning ko‘chalari tor va egri-bugri edi.' },
    { n: '595-14', ar: 'كانت أمينة تنصت إليه باهتمام شديد.', uz: 'Amina unga katta qiziqish bilan quloq solardi.' },
    { n: '595-15', ar: 'كنا نسمع أن الأقدمين كانوا يطيرون على بساط الريح وظننا ذلك خرافة حتى بدأت تطير الطائرات أمامنا.', uz: 'Qadimgilar uchar gilamda uchgan, deb eshitardik va buni afsona deb o‘ylardik, toki ko‘z oldimizda samolyotlar ucha boshlaguncha.' },
    { n: '595-16', ar: 'ستمر الأعوام ويكون أولادنا قد كبروا واستطاعوا أن يتكلموا ويسيروا.', uz: 'Yillar o‘tadi va bolalarimiz ulg‘ayib, gapirish va yurishni o‘rganib olgan bo‘ladi.' },
    { n: '595-17', ar: 'إن لغتنا العربية جميلة جدا ونحن نملكها كما كان القدماء يملكونها.', uz: 'Arab tilimiz juda go‘zal, biz uni qadimgilar egallaganidek egallaymiz.' },
    { n: '595-18', ar: 'وكان الرئيس قد وصل إلى الإسكندرية صباح أمس على متن طائرته الخاصة.', uz: 'Prezident kecha ertalab o‘zining maxsus samolyotida Iskandariyaga yetib kelgan edi.' },
    { n: '595-19', ar: 'عندما تقربت باخرتنا من الميناء رأينا أنه كان جمهور كثير قد احتشد على الرصيف في انتظار وصولنا.', uz: 'Kemamiz portga yaqinlashganda, bizni kutib sohilda ko‘p odam to‘planib turganini ko‘rdik.' },
    // 598-mashq (yordamchi fe'llar)
    { n: '598-1', ar: 'الصمت، الصمت، الصمت! أكاد أجن من هذا الصمت.', uz: 'Sukunat, sukunat, sukunat! Bu sukunatdan jinni bo‘lay deyapman.' },
    { n: '598-1b', ar: 'أكاد أختنق من هذا السكون وهذا الصمت!', uz: 'Bu jimlik va sukunatdan bo‘g‘ilib qolay deyapman!' },
    { n: '598-2', ar: 'الألواح، الألواح... كم عددت هذه الألواح! عددتها وأعدها بالرغم مني ما دمت حيا هنا.', uz: 'Taxtalar, taxtalar... Bu taxtalarni necha marta sanadim! Sanadim va bu yerda tirik ekanman, beixtiyor sanayveraman.' },
    { n: '598-3', ar: 'ارتمت نفيسة على أمها وانهالت بالبكاء ولم تجد الأم ما تروح به عن ابنتها وبقيتا تبكيان متعانقتين برهة من الوقت.', uz: 'Nafisa onasining bag‘riga otildi va yig‘lab yubordi; ona qizini yupatishga so‘z topa olmadi, ikkovi bir muddat quchoqlashgancha yig‘lab qolishdi.' },
    { n: '598-4', ar: 'انتصف النهار وهي ما تزال منبطحة في الفراش.', uz: 'Kun yarmi bo‘ldi, u esa hamon to‘shakda cho‘zilib yotibdi.' },
    { n: '598-4b', ar: 'من يرضى بالزواج من امرأة نؤوم؟!', uz: 'Uyquchi ayolga uylanishga kim ham rozi bo‘ladi?!' },
    { n: '598-5', ar: 'راحت البنت تقلب أوراق القصة عابثة ونظرت إلى السطور التالية.', uz: 'Qiz hikoya varaqlarini beparvo varaqlay boshladi va quyidagi satrlarga ko‘z tashladi.' },
    { n: '598-6', ar: 'سوف تمر القرون والإنسانية لا تنفك تعلق على لسان علمائها وحكمائها بأن لا جريمة هناك ولا خطيئة وإنما هناك بشر جياع.', uz: 'Asrlar o‘tadi, insoniyat esa olimlari va donishmandlari tilidan: jinoyat ham, gunoh ham yo‘q, faqat och odamlar bor, deb aytishdan to‘xtamaydi.' },
    { n: '598-7', ar: 'وضعت زينب الكتاب على صدرها بصورة عفوية وراحت تصغي إلى الأنغام وتبحث في أعماقها عما تعبر عنه.', uz: 'Zaynab beixtiyor kitobni ko‘ksiga qo‘ydi va kuylarga quloq sola boshladi, ular nimani ifodalashini qalbi tubidan izladi.' },
    { n: '598-8', ar: 'إنك تزعمين الكبر وأنت لا تزالين صغيرة.', uz: 'Sen o‘zingni katta deb da’vo qilasan, holbuki hali ham kichkinasan.' },
    { n: '598-8b', ar: 'لم تتغيري أبدا منذ عرفتك.', uz: 'Seni taniganimdan beri hech o‘zgarmading.' },
    { n: '598-9', ar: 'كانت الريح عنيفة فخشيت أن يتغير الجو وينزل المطر وأبقى بلا عمل.', uz: 'Shamol qattiq edi, havo aynib, yomg‘ir yog‘ib, ishsiz qolishdan qo‘rqdim.' },
    { n: '598-10', ar: 'ثقلت يدي وصارت ترتعش عندما آخذ في صقل الآنية.', uz: 'Qo‘lim og‘irlashib qoldi, idishlarni sayqallashga kirishsam, titray boshlaydi.' },
    { n: '598-11', ar: 'إنك لا تأتين وإذا أتيت فلا تفتئين تتذرعين بمختلف الذرائع للعودة إلى دارك.', uz: 'Sen kelmaysan, kelsang ham uyingga qaytish uchun turli bahonalar topishdan to‘xtamaysan.' },
    { n: '598-12', ar: 'هناك ميزة أخرى لهذه القرية وهي أن معظم شبابها يعملون في فرنسا.', uz: 'Bu qishloqning yana bir xususiyati bor: yoshlarining ko‘pchiligi Fransiyada ishlaydi.' },
    { n: '598-12b', ar: 'أما مثقفوها فلا يكادون يعدون أصابع اليد.', uz: 'Ziyolilari esa qo‘l barmoqlaridan zo‘rg‘a oshadi.' },
    { n: '598-13', ar: 'كل واحد هنا صار ينتظر أن يمنح شهرية مقابل ما عمله أو ما لم يعمله أثناء العمل.', uz: 'Bu yerda har kim ish paytida qilgan yoki qilmagan ishi evaziga oylik berilishini kuta boshladi.' },
    { n: '598-14', ar: 'إن عقول هؤلاء كعقول الضفادع فبدل أن ينصرفوا إلى شؤونهم ويدعوا غيرهم يستريح أخذت نقنقتهم الركيكة تملأ الجو ضجة.', uz: 'Bularning aqli qurbaqalarning aqliga o‘xshaydi: o‘z ishlari bilan shug‘ullanib, boshqalarni tinch qo‘yish o‘rniga, ularning bema’ni vaqillashi atrofni shovqinga to‘ldira boshladi.' },
    { n: '598-15', ar: 'كان الكثير من الفلاحين ما زال هناك في انتظاره.', uz: 'Ko‘plab dehqonlar hali ham u yerda uni kutib turishardi.' },
    { n: '598-16', ar: 'عسانا أن نقرأ لك في الغد قصيدة.', uz: 'Ehtimol, ertaga senga bir qasida o‘qib berarmiz.' },
    { n: '598-17', ar: 'كانت ريح الجنوب فعلا قد أخذت تستعد للوثوب على القرية النائمة.', uz: 'Janub shamoli haqiqatan ham uxlab yotgan qishloqqa hamla qilishga hozirlana boshlagan edi.' },
    { n: '598-18', ar: 'كانت إحدى قصص نجيب محفوظ فوق منضدة النوم مع قصص أخرى فأخذها أحمد ومضى يقلب أوراقها.', uz: 'Karavot yonidagi stolchada boshqa hikoyalar bilan birga Najib Mahfuzning bir hikoyasi turardi; Ahmad uni olib, varaqlay boshladi.' },
    { n: '598-19', ar: 'قدم له الحاج إبراهيم قهوة ولكن ما كاد الفنجان يصل إلى شفتيه حتى سقطت فيه ثلاث ذبابات.', uz: 'Hoji Ibrohim unga qahva tutdi, lekin piyola lablariga yetar-yetmas unga uchta pashsha tushdi.' },
    { n: '598-20', ar: 'ماذا عساها أن تفعل وحدها لمواجهة كل ذلك؟', uz: 'Bularning hammasiga qarshi yolg‘iz o‘zi nima ham qila olardi?' },
    { n: '598-21', ar: 'أخذت البنت قلما وورقا وشرعت تكتب «خالتي العزيزة»...', uz: 'Qiz qalam va qog‘oz olib, «Aziz xolajon»... deb yoza boshladi.' },
    { n: '598-22', ar: 'اقتربي! اقتربي مني يا حبيبة نفسي، فقد خمدت النار وكاد الرماد يخفيها.', uz: 'Yaqinroq kel! Yonimga kel, jonim, olov so‘ndi, kul uni ko‘mib qo‘yay dedi.' },
    { n: '598-23', ar: 'أصبحت تانك العينان تبعثان نورا ويملأ هذا النور القلب انعطافا.', uz: 'O‘sha ikki ko‘z nur socha boshladi, bu nur esa qalbni mehrga to‘ldiradi.' },
    { n: '598-24', ar: 'كل شيء كان وسيبقى سائرا نحو الحقيقة ولكننا قد تشبثنا بأقوالك وتدبرناها وما برحنا نظنها حكمة باهرة.', uz: 'Hamma narsa haqiqat sari borgan va boraveradi, lekin biz sening so‘zlaringga yopishib olib, ularni mulohaza qildik va hamon ularni ajoyib hikmat deb bilamiz.' },
    { n: '598-25', ar: 'عندما تتقرح الأجفان من حرارة دموعها وتكاد الضلوع تتمزق من نمو مخبآت الصدور لا يجد المرء غير الكلام والشكوى.', uz: 'Qovoqlar ko‘z yoshlarining issig‘idan yara bo‘lib, ko‘krakdagi yashirin dardlar o‘sishidan qovurg‘alar yorilay deganda, inson so‘z va shikoyatdan boshqa narsa topmaydi.' },
    { n: '598-26', ar: 'ماذا تطلبون مني يا بني أمي، بل ماذا تطلبون من الحياة والحياة لم تعد تحسبكم من أبنائها؟!', uz: 'Ey onamning bolalari, mendan nima istaysizlar, yo‘q, hayotdan nima istaysizlar, axir hayot sizlarni endi o‘z farzandlari qatorida sanamay qo‘ydi-ku?!' },
    // 600-mashq (izohlovchi)
    { n: '600-1', ar: 'الجداول تسير إلى حبيبها البحر والأزهار تبتسم لعشيقها النور والغيوم تهبط نحو مريدها الوادي.', uz: 'Ariqlar sevgilisi — dengiz sari oqadi, gullar oshig‘i — nurga jilmayadi, bulutlar muridi — vodiy tomon tushadi.' },
    { n: '600-2', ar: 'أعفني من مآتي السياسة وأخبار السلطة لأن الأرض كلها وطني وجميع البشر مواطني.', uz: 'Meni siyosat ishlaridan va hokimiyat xabarlaridan xalos qil, chunki butun yer — mening vatanim, barcha insonlar — vatandoshlarim.' },
    { n: '600-3', ar: 'كانت الأمم كلها تشعر بمجاعة نفسية إلى تعاليم مترفعة.', uz: 'Barcha xalqlar yuksak ta’limotlarga ruhiy ochlik sezardi.' },
    { n: '600-4', ar: 'أنا أرى ذاتي غريبا في بلد واحد وخارجا عن أمة واحدة فالأرض كلها وطني والعائلة البشرية عشيرتي.', uz: 'Men o‘zimni bir yurtda begona, bir millatdan tashqarida ko‘raman: butun yer — mening vatanim, insoniyat oilasi — mening qavmim.' },
    { n: '600-5', ar: 'قلت: «جئت أطلب الوحدة منك» فقال: «أنا الوحدة نفسها».', uz: 'Dedim: «Sendan yolg‘izlikni so‘rab keldim». U dedi: «Men yolg‘izlikning o‘ziman».' },
    { n: '600-6', ar: 'قد ذهب عني الوجل فقلت: «كيف أميز بين الحي والميت وكلاهما يرتعشان أمام العاصفة؟»', uz: 'Qo‘rquvim ketdi va dedim: «Tirik bilan o‘likni qanday ajrataman, axir ikkalasi ham bo‘ron oldida titraydi-ku?»' },
    { n: '600-7', ar: 'أنا مثلك وكلانا متهم بما ليس فيه.', uz: 'Men ham senga o‘xshayman, ikkalamiz ham o‘zimizda yo‘q narsada ayblanganmiz.' },
    { n: '600-8', ar: 'صدى صوت المرأة لم يضمحل بعد من زوايا منزلي ولكن المرأة نفسها قد رحلت إلى مكان قصي.', uz: 'Ayol ovozining aks-sadosi uyimning burchaklaridan hali so‘nmadi, lekin ayolning o‘zi uzoq bir joyga ketib qoldi.' },
    { n: '600-9', ar: 'إن بيت العائلة عبارة عن الحجرة ويجتمع فيها كل أفراد العائلة.', uz: 'Oilaning uyi bitta xonadan iborat, unda oilaning barcha a’zolari yig‘iladi.' },
    { n: '600-9b', ar: 'وهذه الحجرة في نفس الوقت تعد بمثابة حجرة الاستقبال وحجرة الأكل وأحيانا المطبخ ولا سيما في الشتاء.', uz: 'Bu xona bir vaqtning o‘zida mehmonxona, ovqatlanish xonasi va ba’zan, ayniqsa qishda, oshxona vazifasini ham o‘taydi.' },
    { n: '600-10', ar: 'جلست العجوز رحمة ونفيسة وأما خيرة فذهبت تسخن القهوة للعجوز رحمة.', uz: 'Kampir Rahma bilan Nafisa o‘tirishdi, Xayra esa kampir Rahmaga qahva isitgani ketdi.' },
    { n: '600-11', ar: 'سألت السيدة زينب عن الطفل أخيها.', uz: 'Zaynab xonim ukasi — kichkintoy haqida so‘radi.' },
    { n: '600-12', ar: 'لما جاءت الطائرات في ذلك الصباح كان مالك وحماته والطفل الحسين في دار صديقه.', uz: 'O‘sha tongda samolyotlar kelganida Molik, qaynonasi va kichkina Husayn do‘stining uyida edi.' },
    { n: '600-13', ar: 'هل أن التعليم هو الطريق إلى الحرية أم لا بل كيف السبيل إلى التعليم نفسه؟ ثم أي تعليم؟', uz: 'Ta’lim ozodlikka yo‘lmi yoki yo‘qmi? Yo‘q, ta’limning o‘ziga qanday yo‘l bor? Qolaversa, qanday ta’lim?' },
    { n: '600-14', ar: 'إما أن قهوته ليست جيدة وإما أن الشخص لا يدرك جيد القهوة من رديئها.', uz: 'Yo uning qahvasi yaxshi emas, yo u odam qahvaning yaxshisini yomonidan ajrata olmaydi.' },
    { n: '600-14b', ar: 'وفي كلتي الحالتين يلحق العيب مهنته.', uz: 'Ikkala holatda ham ayb uning kasbiga tegadi.' },
    { n: '600-15', ar: 'أظن أن الناس كلهم مثلك.', uz: 'Menimcha, odamlarning hammasi senga o‘xshaydi.' },
    { n: '600-16', ar: 'دق الباب وإذا بالطفل عبد القادر يدخل.', uz: 'Eshik taqilladi va birdan kichkina Abdulqodir kirib keldi.' },
    { n: '600-17', ar: 'إن ثقافتهما قربت بينهما ومكنت كليهما من وجود محادث نبيه في صاحبه.', uz: 'Ularning madaniyati ularni bir-biriga yaqinlashtirdi va har ikkalasiga sherigida aqlli suhbatdosh topish imkonini berdi.' },
    { n: '600-18', ar: 'لهذه العوامل كلها كان أحمد يكن لأخيه الأكبر تقديرا واحتراما.', uz: 'Shu omillarning hammasi tufayli Ahmad akasiga hurmat-ehtirom saqlardi.' },
    { n: '600-19', ar: 'إن الناس كلهم يتحدثون عن زواج ابنك بابنتي.', uz: 'Odamlarning hammasi o‘g‘lingning qizimga uylanishi haqida gapirmoqda.' },
    { n: '600-20', ar: 'قدمت كلتا المرأتين الإسعافات الأولية إلى الرجلين المصابين.', uz: 'Ikkala ayol ham yarador ikki erkakka birinchi yordam ko‘rsatdi.' },
    { n: '600-21', ar: 'هم يعلمون أن هذا الأمر يصدر من العميد نفسه.', uz: 'Ular bu buyruq dekanning o‘zidan chiqayotganini bilishadi.' },
    { n: '600-22', ar: 'كان المهندس أحمد منذ سنتين عاملا في ذلك المصنع.', uz: 'Muhandis Ahmad ikki yil oldin o‘sha zavodda ishchi edi.' },
    { n: '600-23', ar: 'ذهبت الطبيبة ليلى إلى المستشفى.', uz: 'Shifokor Laylo kasalxonaga ketdi.' },
    { n: '600-24', ar: 'شقة المطربة فاطمة مؤلفة من غرفتين واسعتين.', uz: 'Xonanda Fotimaning kvartirasi ikkita keng xonadan iborat.' },
    { n: '600-25', ar: 'مدينة القاهرة واقعة على نهر النيل.', uz: 'Qohira shahri Nil daryosi bo‘yida joylashgan.' },
    { n: '600-26', ar: 'إن السيدة أم كلثوم فخر البلدان العربية دائما وأبدا.', uz: 'Ummu Kulsum xonim har doim va abadiy arab mamlakatlarining faxridir.' },
    // 602-mashq (maktub: رسالة من العراق)
    { n: '602-1', ar: 'أصدقائي الأعزاء، أكتب لكم من بغداد بلد هارون الرشيد وقصص ألف ليلة وليلة.', uz: 'Aziz do‘stlarim, sizlarga Horun ar-Rashid va «Ming bir kecha» ertaklari yurti — Bag‘doddan yozyapman.' },
    { n: '602-2', ar: 'حضرت أنا وأختي مريم في الأسبوع الماضي وقد زرنا بعض الأماكن التاريخية والمساجد والمتاحف المشهورة.', uz: 'Men va singlim Maryam o‘tgan hafta keldik va ba’zi tarixiy joylar, mashhur masjid va muzeylarni ziyorat qildik.' },
    { n: '602-3', ar: 'وشاهدنا فيها آثار البابليين والآشوريين بالإضافة إلى آثار العباسيين العربية.', uz: 'Ularda abbosiylarning arab obidalari bilan birga bobilliklar va ossuriylarning obidalarini ham ko‘rdik.' },
    { n: '602-4', ar: 'وزرنا أيضا مصانع تكرير النفط وسرنا مرارا على شاطئ نهر دجلة.', uz: 'Neftni qayta ishlash zavodlarini ham ko‘rdik va bir necha bor Dajla daryosi sohilida sayr qildik.' },
    { n: '602-5', ar: 'وفي مدينة البصرة بجنوب العراق رأينا أشجار النخيل العالية وأكلنا كثيرا من التمر العراقي اللذيذ.', uz: 'Iroq janubidagi Basra shahrida baland xurmo daraxtlarini ko‘rdik va mazali iroq xurmosidan ko‘p yedik.' },
    { n: '602-6', ar: 'وبعد عودتنا إلى بغداد زرنا الجامعة وتكلمنا مع الطلبة.', uz: 'Bag‘dodga qaytgach, universitetga borib, talabalar bilan suhbatlashdik.' },
    { n: '602-7', ar: 'استقبلنا الطلاب استقبالا حارا وتحدثت أنا وأختي عن وطننا الحبيب وعن مدنه وقراه وجباله وحقوله واستمع الطلاب إلينا باهتمام بالغ.', uz: 'Talabalar bizni iliq kutib olishdi; men va singlim sevimli vatanimiz, uning shaharlari, qishloqlari, tog‘lari va dalalari haqida gapirib berdik, talabalar bizni katta qiziqish bilan tinglashdi.' },
    { n: '602-8', ar: 'سنعود إليكم في الأيام القريبة المقبلة.', uz: 'Yaqin kunlarda oldingizga qaytamiz.' },
    { n: '602-9', ar: 'سلاما لكم ولأسرتكم جميعا وإلى اللقاء.', uz: 'Sizlarga va butun oilangizga salom, ko‘rishguncha.' },
    { n: '602-10', ar: 'صديقتكم المخلصة سميرة.', uz: 'Sodiq dugonangiz Samira.' },
    // 605-mashq (bir martalik harakat nomi va cheklov)
    { n: '605-1', ar: 'الإنسان الحقيقي أكثر الناس حبا لوطنه وأطيبهم قلبا.', uz: 'Haqiqiy inson — odamlar ichida vatanini eng ko‘p sevadigani va qalbi eng pokizasidir.' },
    { n: '605-2', ar: 'يجب على كل ساكن في الريف أن يبذل من عرقه حتى تكون أرضه أكثر خضرة وأغنى إنتاجا.', uz: 'Qishloqda yashovchi har bir kishi yeri yam-yashilroq va hosildorroq bo‘lishi uchun ter to‘kishi kerak.' },
    { n: '605-3', ar: 'إن أذكياء الناس أحسنهم أخلاقا.', uz: 'Odamlarning aqllisi axloqi eng go‘zalidir.' },
    { n: '605-4', ar: 'أيام الشباب أعظم نضارة من أيام الشيخوخة.', uz: 'Yoshlik kunlari keksalik kunlaridan ancha yashnoqroqdir.' },
    { n: '605-5', ar: 'كيف كانت تبدو هذه القرية القفراء لزائريها إذا لم يكن فيها هذا الراعي الطيب فإنه يملأ سماءها أنغاما.', uz: 'Agar bu yaxshi cho‘pon bo‘lmaganida, bu huvillagan qishloq mehmonlariga qanday ko‘rinardi — axir u qishloq osmonini kuylarga to‘ldiradi.' },
    { n: '605-6', ar: 'أصبحت دور بلدنا تمتلئ نشاطا واحتفالا بمناسبة عيد استقلالنا.', uz: 'Mustaqillik bayramimiz munosabati bilan yurtimizning uylari g‘ayrat va shodiyonaga to‘ldi.' },
    { n: '605-7', ar: 'طمأنتني أختي بإيماءة خفيفة وخرجت من حجرتي بسرعة.', uz: 'Singlim yengil ishora bilan meni tinchlantirdi va xonamdan tez chiqib ketdi.' },
    { n: '605-8', ar: 'ازدادت الدنيا ضيقا في عيني زينب وخصوصا عندما دخل أبوها حجرتها.', uz: 'Zaynabning ko‘ziga dunyo yanada tor ko‘rindi, ayniqsa otasi xonasiga kirganida.' },
    { n: '605-9', ar: 'إن أشد الأيام سرورا يصير أعظمها أسى وأسفا.', uz: 'Eng quvonchli kunlar eng qayg‘uli va alamli kunlarga aylanadi.' },
    { n: '605-10', ar: 'لما عاد الحسين وجد أخته على أحسن حال فسر لذلك وقال مخاطبا إياها: أرأيت، إن أمي أحسن علاجا للمرضى مني.', uz: 'Husayn qaytganida singlisini juda yaxshi ahvolda ko‘rdi, bundan xursand bo‘lib, unga qarab dedi: ko‘rdingmi, onam bemorlarni mendan yaxshiroq davolaydi.' },
    { n: '605-11', ar: 'أتمنى أن تبقى حياتي دمعة وابتسامة فالدمعة تطهر قلبي وتفهمني أسرار الحياة وغوامضها والابتسامة تدنيني من أبناء بجدتي وتكون رمزا لسعادتي.', uz: 'Hayotim ko‘z yoshi va tabassumdan iborat bo‘lib qolishini istayman: ko‘z yoshi qalbimni poklaydi va menga hayotning sir-asrorini tushuntiradi, tabassum esa meni o‘z jinsdoshlarimga yaqinlashtiradi va baxtimning ramzi bo‘ladi.' },
    { n: '605-12', ar: 'أريد أن أموت شوقا ولا أريد أن أحيا مللا.', uz: 'Sog‘inchdan o‘lishni istayman, zerikib yashashni istamayman.' },
    { n: '605-13', ar: 'النظر إلى المدينة الجالسة كالثكلى تحت أطباق الثلوج يدمي قلبي.', uz: 'Qor qatlamlari ostida farzand dog‘idagi onadek o‘tirgan shaharga qarash yuragimni qonatadi.' },
    { n: '605-13b', ar: 'اسقي السراج زيتا يا رفيقة عمري.', uz: 'Umr yo‘ldoshim, chiroqqa moy quy.' },
    { n: '605-14', ar: 'الموسيقى في الحفلة تملأ الجو ألحانا مفرحة.', uz: 'Bazmdagi musiqa havoni quvnoq kuylarga to‘ldiradi.' },
    { n: '605-15', ar: 'الأثير يحمل كل ابتسامة وكل تنهدة وهما تصعدان من أعماق قلوبنا.', uz: 'Efir qalblarimiz tubidan ko‘tariladigan har bir tabassum va har bir xo‘rsinishni olib ketadi.' },
    { n: '605-16', ar: 'أهذا هو الإنسان؟ فأجابت بسكينة جارحة: هذه طريق النفس المفروشة شوكا وقطربا.', uz: '«Inson shumi?» U yaralovchi xotirjamlik bilan javob berdi: «Bu — tikan va tikanaklar to‘shalgan ruh yo‘li».' },
    { n: '605-17', ar: 'اقترب الغني من المستعطي وقبله قبلة المحبة والمساواة وملأ يده ذهبا.', uz: 'Boy tilanchiga yaqinlashdi, uni muhabbat va tenglik bo‘sasi bilan o‘pdi va qo‘lini oltinga to‘ldirdi.' },
    { n: '605-18', ar: 'اتركني أرشف الدمع شرابا وأتنشق الحزن نسيما وأذهب إلى الغرب.', uz: 'Meni qo‘y, ko‘z yoshini sharob o‘rnida ho‘playin, qayg‘uni shabada o‘rnida simiray va g‘arbga ketayin.' },
    { n: '605-19', ar: 'التفت نحو الأزهار فرأيتها تذرف من عيونها قطرات الندى دمعا.', uz: 'Gullar tomonga o‘girildim va ularning ko‘zlaridan shudring tomchilarini yosh qilib to‘kayotganini ko‘rdim.' },
    { n: '605-20', ar: 'من وراء جدران الحاضر على مسرح الأجيال الآتية رأيت الجمال عريسا والنفس عروسا والحياة كلها ليلة القدر.', uz: 'Hozirgi zamon devorlari ortidan, kelajak avlodlar sahnasida go‘zallikni kuyov, ruhni kelin, butun hayotni esa qadr kechasi holida ko‘rdim.' },
    { n: '605-21', ar: 'عشت في هذه الدنيا فرأيت العامل عبدا للتاجر والتاجر عبدا للجندي والجندي عبدا للحاكم والحاكم عبدا للملك.', uz: 'Bu dunyoda yashadim va ishchini savdogarga, savdogarni askarga, askarni hokimga, hokimni esa podshohga qul holida ko‘rdim.' },
    { n: '605-22', ar: 'كانت الأيام أخف وطأة على صدري والليالي أقل سوادا أمام عيني.', uz: 'Kunlar ko‘ksimga yengilroq botar, tunlar ko‘z oldimda kamroq qora edi.' },
    // 608-mashq (qurol otlari)
    { n: '608-1', ar: 'قطعت هذه الصحيفة بالمقراض الكبير.', uz: 'Bu gazetani katta qaychi bilan kesdim.' },
    { n: '608-2', ar: 'هذا المسمار من الحديد.', uz: 'Bu mix temirdan.' },
    { n: '608-3', ar: 'يحصد الفلاحون الحنطة والشعير بالمنجل.', uz: 'Dehqonlar bug‘doy va arpani o‘roq bilan o‘radilar.' },
    { n: '608-4', ar: 'تصنع المرآة من زجاجة وفضة.', uz: 'Ko‘zgu shisha va kumushdan yasaladi.' },
    { n: '608-5', ar: 'مصنع الثلاجات واقع في مدينة سمرقند.', uz: 'Muzlatgich zavodi Samarqand shahrida joylashgan.' },
    { n: '608-6', ar: 'يلبس معظم الشبان في الصيف النظارة السوداء.', uz: 'Yozda yigitlarning ko‘pchiligi qora ko‘zoynak taqadi.' },
    { n: '608-7', ar: 'يحصد الفلاح القمح بالمنجل.', uz: 'Dehqon bug‘doyni o‘roq bilan o‘radi.' },
    { n: '608-8', ar: 'أبو هذا الطالب كان مهندسا في مصنع الجرارات الكبير.', uz: 'Bu talabaning otasi katta traktor zavodida muhandis edi.' },
    { n: '608-9', ar: 'تسهل المكنسة الكهربائية أشغال ربات البيت المنزلية.', uz: 'Changyutgich uy bekalarining uy ishlarini yengillashtiradi.' },
    { n: '608-10', ar: 'تتم تنقية مياه الشرب في المدن الكبيرة بواسطة المصفاة الكهربائية.', uz: 'Katta shaharlarda ichimlik suvi elektr filtr yordamida tozalanadi.' },
    { n: '608-11', ar: 'الأقلام والدفاتر والمساطر من أهم أدوات التلاميذ الدراسية.', uz: 'Qalamlar, daftarlar va chizg‘ichlar o‘quvchilarning eng muhim o‘quv qurollaridandir.' },
    // Yigirma ikkinchi matn: عليشير نوائي
    { n: 'm22-1', ar: 'عليشير نوائي هو الشاعر والعالم الفذ للشعب الأوزبكي وهو أحد الشخصيات البارزة على مستوى الأدب العالمي.', uz: 'Alisher Navoiy — o‘zbek xalqining buyuk shoiri va olimi, jahon adabiyoti miqyosidagi ko‘zga ko‘ringan shaxslardan biri.' },
    { n: 'm22-2', ar: 'ولد الشاعر نوائي في التاسع من شهر فبراير عام ألف وأربعمئة وواحد وأربعين الميلادي في مدينة هرات.', uz: 'Shoir Navoiy milodiy bir ming to‘rt yuz qirq birinchi yil to‘qqizinchi fevralda Hirot shahrida tug‘ilgan.' },
    { n: 'm22-3', ar: 'وتحتفل جمهوريتنا سنويا بيوم ميلاد هذا المفكر العظيم على أوسع نطاق كعيد ثقافي لشعب أوزبكستان.', uz: 'Respublikamiz har yili bu buyuk mutafakkirning tug‘ilgan kunini O‘zbekiston xalqining madaniy bayrami sifatida keng nishonlaydi.' },
    { n: 'm22-4', ar: 'كان أبوه غياث الدين رجلا ذكيا مثقفا ولذا اهتم اهتماما كبيرا بتعليم ابنه وتهذيبه.', uz: 'Uning otasi G‘iyosiddin aqlli va ma’rifatli kishi edi, shuning uchun o‘g‘lining ta’lim-tarbiyasiga katta e’tibor berdi.' },
    { n: 'm22-5', ar: 'فتعلم نوائي القراءة والكتابة وهو في الرابعة من عمره فأحب الأدب كما تعلم أساليب كتابة الخطوط وبرع فيها.', uz: 'Navoiy to‘rt yoshidayoq o‘qish va yozishni o‘rgandi, adabiyotni sevib qoldi, shuningdek xattotlik uslublarini o‘rganib, unda mohir bo‘ldi.' },
    { n: 'm22-6', ar: 'قرأ عليشير كثيرا من مؤلفات الشعراء الفرس وتذوقها وبعد مدة قصيرة شرع في كتابة الأشعار.', uz: 'Alisher fors shoirlarining ko‘plab asarlarini o‘qib, ulardan zavqlandi va qisqa vaqtdan keyin she’r yoza boshladi.' },
    { n: 'm22-7', ar: 'بعد أن استولى حسين بايقرا زميل عليشير في الدراسة على الحكم وأصبح ملكا عين عليشير وزيرا ومستشارا له.', uz: 'Alisherning tahsildoshi Husayn Boyqaro hokimiyatni qo‘lga olib, podshoh bo‘lgach, Alisherni o‘ziga vazir va maslahatchi qilib tayinladi.' },
    { n: 'm22-8', ar: 'ودافع نوائي دائما عن مصالح الشعب ودعا الناس في مؤلفاته إلى العدالة والفضيلة والأخلاق الحميدة وندد الظلم والجهل.', uz: 'Navoiy doim xalq manfaatlarini himoya qildi, asarlarida odamlarni adolat, fazilat va go‘zal axloqqa chaqirdi, zulm va jaholatni qoraladi.' },
    { n: 'm22-9', ar: 'وبذلك فقد اكتسب سمعة عظيمة بين عامة الشعب.', uz: 'Shu tufayli u keng xalq orasida katta obro‘ qozondi.' },
    { n: 'm22-10', ar: 'في ذلك الوقت الذي عاش فيه نوائي لم تكن اللغة التركية منتشرة كلغة الأدب.', uz: 'Navoiy yashagan o‘sha davrda turkiy til adabiyot tili sifatida keng tarqalmagan edi.' },
    { n: 'm22-11', ar: 'ولكن جهود نوائي ومحبة الناس له سمحتا له بإبراز إمكانيات اللغة التركية الواسعة وأثبت أن اللغة التركية غنية وقوية مثل باقي اللغات.', uz: 'Lekin Navoiyning sa’y-harakatlari va xalqning unga muhabbati unga turkiy tilning keng imkoniyatlarini namoyon etishga imkon berdi va u turkiy til boshqa tillar kabi boy va qudratli ekanini isbotladi.' },
    { n: 'm22-12', ar: 'ولقد كتب نوائي أشعارا جيدة باللغة الفارسية أيضا وهذه الأشعار وضعت في ديوانه المسمى ب«ديوان الفاني».', uz: 'Navoiy fors tilida ham yaxshi she’rlar yozgan, bu she’rlar uning «Devoni Foniy» deb nomlangan devoniga kiritilgan.' },
    { n: 'm22-13', ar: 'في السنوات الأخيرة من عمره كتب نوائي عدة مجموعات شعرية وعلمية من بينها مؤلفته بعنوان «خمسة» هي تضم خمس روايات شعرية وديوانه المسمى ب«خزائن المعاني».', uz: 'Umrining so‘nggi yillarida Navoiy bir qancha she’riy va ilmiy to‘plamlar yozdi, ular orasida beshta she’riy dostonni o‘z ichiga olgan «Xamsa» asari va «Xazoyin ul-maoniy» deb nomlangan devoni bor.' },
    { n: 'm22-14', ar: 'وبذلك أضاف مساهمة كبرى في كنز الأدب العالمي.', uz: 'Shu bilan u jahon adabiyoti xazinasiga katta hissa qo‘shdi.' },
    { n: 'm22-15', ar: 'وكذلك كتب في هذه الفترة مؤلفته العلمية المكرسة لمقارنة اللغتين التركية والفارسية وتسمى رسالته هذه ب«محاكمة اللغتين».', uz: 'Shuningdek, bu davrda turkiy va fors tillarini qiyoslashga bag‘ishlangan ilmiy asarini yozdi, bu risolasi «Muhokamat ul-lug‘atayn» deb ataladi.' },
    { n: 'm22-16', ar: 'وهذه الرسالة لها أهمية بالغة في دراسة تأريخ اللغة الأوزبكية.', uz: 'Bu risola o‘zbek tili tarixini o‘rganishda katta ahamiyatga ega.' },
    { n: 'm22-17', ar: 'وتوفي الشاعر نوائي في مدينة هرات في الثالث من يناير عام ألف وخمس مائة وواحد بعد أن ترك لنا حوالي أربعين مؤلفة أدبية وعلمية وأخلاقية.', uz: 'Shoir Navoiy bizga qirqqa yaqin adabiy, ilmiy va axloqiy asar qoldirib, bir ming besh yuz birinchi yil uchinchi yanvarda Hirot shahrida vafot etdi.' }
  ],
  23: [
    // 617-mashq (1–10 gacha sonlar)
    { n: '617-1', ar: 'عائلتنا عبارة عن ثمانية أشخاص.', uz: 'Oilamiz sakkiz kishidan iborat.' },
    { n: '617-2', ar: 'في مجموعتنا سبعة طلاب وتسع طالبات.', uz: 'Guruhimizda yettita talaba yigit va to‘qqizta talaba qiz bor.' },
    { n: '617-3', ar: 'قرأت هذا النص خمس مرات وحفظته عن ظهر قلبي.', uz: 'Bu matnni besh marta o‘qib, yod oldim.' },
    { n: '617-4', ar: 'جاء إلى بيتنا اليوم ثلاث جرائد وأربع مجلات.', uz: 'Bugun uyimizga uchta gazeta va to‘rtta jurnal keldi.' },
    { n: '617-5', ar: 'اشتريت من دكان الصحف مجلة واحدة وجريدتين اثنتين.', uz: 'Gazeta do‘konidan bitta jurnal va ikkita gazeta sotib oldim.' },
    { n: '617-6', ar: 'أختي أصغر مني بخمس سنوات.', uz: 'Singlim mendan besh yosh kichik.' },
    { n: '617-7', ar: 'يعمل أبونا في مصنع الطائرات منذ عشر سنوات.', uz: 'Otamiz o‘n yildan beri samolyot zavodida ishlaydi.' },
    { n: '617-8', ar: 'تدرس أختي الكبيرة اللغتين العربية والفارسية في معهد الاستشراق بطشقند أما أختي الصغيرة فتكون بعد ثلاث سنوات طالبة بجامعة أوزبكستان الأهلية.', uz: 'Opam Toshkentdagi Sharqshunoslik institutida arab va fors tillarini o‘qiydi, singlim esa uch yildan keyin O‘zbekiston Milliy universiteti talabasi bo‘ladi.' },
    { n: '617-9', ar: 'جرح مالك جرحا بليغا وبقي تحت العلاج ستة أشهر كاملة، منها ثلاثة في بيت العجوز صائغة الفخار.', uz: 'Molik og‘ir yaralandi va roppa-rosa olti oy davolanishda qoldi, shundan uch oyi kulol kampirning uyida o‘tdi.' },
    { n: '617-10', ar: 'أنواع القهوة ثلاثة: قهوة «موز» بها قليل جدا من السكر وقهوة «قدقد» يتساوى فيها مثقالا السكر واللبن وقهوة حلوة.', uz: 'Qahvaning turi uchta: shakari juda oz «muz» qahvasi, shakar bilan sut teng miqdorda bo‘ladigan «qadqad» qahvasi va shirin qahva.' },
    { n: '617-11', ar: 'القرية غافية بين أحضان الجبال وسكانها نيام ولكن جدتي لم تستطع نوما وتقلبت عشرات المرات في فراشها.', uz: 'Qishloq tog‘lar qo‘ynida mudrab yotibdi, aholisi uxlagan, lekin buvim uxlay olmadi va to‘shagida o‘nlab marta u yoqdan bu yoqqa ag‘darildi.' },
    { n: '617-12', ar: 'كان الموقد حفرة صغيرة في الأرض بزاوية البيت وإلى جانبه أثافي ثلاث لا تزال نظيفة.', uz: 'O‘choq uyning burchagidagi yerda kichik chuqur edi, uning yonida hali ham toza turgan uchta o‘choqtosh bor edi.' },
    // 619-mashq (o‘zbekchadan arabchaga — arabchasini dastur yozgan)
    { n: '619-1', t: 1, ar: 'ترجم الطلاب أمس أربع مقالات من هذه المجلة.', uz: 'Talabalar kecha bu jurnaldan to‘rtta maqolani tarjima qildilar.' },
    { n: '619-2', t: 1, ar: 'قمنا بستة تمارين لهذا الدرس الصعب.', uz: 'Biz bu qiyin darsning oltita mashqini bajardik.' },
    { n: '619-3', t: 1, ar: 'شربت في الصباح فنجانين من الحليب المغلي.', uz: 'Men ertalab ikki piyola qaynatilgan sut ichdim.' },
    { n: '619-4', t: 1, ar: 'قرأ صديقي الجمل التسع في هذا التمرين في ثلاث دقائق.', uz: 'Do‘stim bu mashqdagi to‘qqizta gapni uch minutda o‘qib bo‘ldi.' },
    { n: '619-5', t: 1, ar: 'أقام أخي في مدينة الإسكندرية خمسة أيام.', uz: 'Akam Iskandariya shahrida besh kun turdi.' },
    { n: '619-6', t: 1, ar: 'على هذه الطاولة سبع جرائد عربية وثلاث جرائد إنجليزية.', uz: 'Bu stol ustida yettita arabcha va uchta inglizcha gazeta turibdi.' },
    { n: '619-7', t: 1, ar: 'يدرس كل طالب في الجامعة أربع سنوات ابتداء من هذا العام.', uz: 'Har bir talaba universitetda bu yildan boshlab to‘rt yil o‘qiydi.' },
    { n: '619-8', t: 1, ar: 'في مجموعتنا الآن خمسة طلاب وثماني طالبات.', uz: 'Guruhimizda hozir besh nafar talaba va sakkiz nafar talaba qiz bor.' },
    { n: '619-9', t: 1, ar: 'لا أحد في شقة صديقي الآن، فقد ذهبوا جميعا إلى العمل والدراسة.', uz: 'Do‘stimning kvartirasida hozir hech kim yo‘q. Hammalari ishga va o‘qishga ketishgan.' },
    { n: '619-10', t: 1, ar: 'هل قابلت أحدا في الطريق؟ - لا، لم أقابل أحدا في الطريق.', uz: '– Yo‘lda biror kishini uchratdingizmi? – Yo‘q, yo‘lda men hech kimni uchratmadim.' },
    { n: '619-11', t: 1, ar: 'سأخبركم بذلك بعد ساعتين.', uz: 'Bu haqida men sizlarga ikki soatdan keyin aytib beraman.' },
    { n: '619-12', t: 1, ar: 'سيدق الجرس للدروس بعد خمس دقائق.', uz: 'Besh minutdan keyin darslarga qo‘ng‘iroq chalinadi.' },
    // 623-mashq (11–99 gacha sonlar)
    { n: '623-1', ar: 'في هذا الكتاب المدرسي ثماني عشرة حكاية صغيرة.', uz: 'Bu darslikda o‘n sakkizta kichik hikoya bor.' },
    { n: '623-2', ar: 'في تلك المدينة ثلاث مكتبات وأربع وستون مدرسة ثانوية ومسرحان وعدة دور سينما.', uz: 'U shaharda uchta kutubxona, oltmish to‘rtta o‘rta maktab, ikkita teatr va bir nechta kinoteatr bor.' },
    { n: '623-3', ar: 'في السنة الماضية قرأنا من هذا الكتاب المدرسي سبعة وأربعين درسا.', uz: 'O‘tgan yili bu darslikdan qirq yettita darsni o‘qidik.' },
    { n: '623-4', ar: 'سأل صديقي المعلم عن أربع وعشرين سؤالا.', uz: 'Do‘stim o‘qituvchidan yigirma to‘rtta savol so‘radi.' },
    { n: '623-5', ar: 'سمعت من أخي الكبير أن أستاذنا كتب في هذه السنة اثنتي عشرة مقالة مهمة في المجلات العلمية المختلفة.', uz: 'Akamdan ustozimiz bu yil turli ilmiy jurnallarda o‘n ikkita muhim maqola yozganini eshitdim.' },
    { n: '623-6', ar: 'عمر والدي الآن اثنتان وخمسون سنة.', uz: 'Otamning yoshi hozir ellik ikkida.' },
    { n: '623-7', ar: 'كل يوم في كليتنا أربعة دروس.', uz: 'Fakultetimizda har kuni to‘rtta dars bo‘ladi.' },
    { n: '623-8', ar: 'في كل درس ثمانون دقيقة.', uz: 'Har bir dars sakson daqiqa.' },
    { n: '623-9', ar: 'توجد في هذا الدرس سبع وأربعون كلمة وخمس عشرة عبارة عربية وأحد عشر تمرينا نحويا وصرفيا.', uz: 'Bu darsda qirq yettita so‘z, o‘n beshta arabcha ibora va o‘n bitta sintaksis va morfologiya mashqi bor.' },
    { n: '623-10', ar: 'حصل خمسة وثلاثون تلميذا على رخص القيادة.', uz: 'O‘ttiz beshta o‘quvchi haydovchilik guvohnomasini oldi.' },
    { n: '623-11', ar: 'أقصر شهور السنة هو شباط (فبراير) وفيه ثمانية وعشرون أو تسعة وعشرون يوما.', uz: 'Yilning eng qisqa oyi fevral bo‘lib, unda yigirma sakkiz yoki yigirma to‘qqiz kun bor.' },
    { n: '623-12', ar: 'في هذا الشارع الكبير تسعة وتسعون بيتا ضخما.', uz: 'Bu katta ko‘chada to‘qson to‘qqizta katta uy bor.' },
    { n: '623-13', ar: 'درسنا اليوم في الدرس ثماني عشرة كلمة عربية جديدة.', uz: 'Bugun darsda o‘n sakkizta yangi arabcha so‘zni o‘rgandik.' },
    { n: '623-14', ar: 'قرأنا في هذا الكتاب المدرسي خمسة عشر درسا.', uz: 'Bu darslikda o‘n beshta darsni o‘qidik.' },
    { n: '623-15', ar: 'كان المكان المعين يبعد عن المدينة حوالي خمسة عشر كيلومترا.', uz: 'Belgilangan joy shahardan o‘n besh kilometrcha uzoqda edi.' },
    { n: '623-16', ar: 'لم تكن سن صديقي تتجاوز ثمانيا وعشرين سنة.', uz: 'Do‘stimning yoshi yigirma sakkizdan oshmagan edi.' },
    { n: '623-17', ar: 'ابن عشرين رأى بالأمس على الينبوع صبية جالسة بين الصبايا فأحبها.', uz: 'Yigirma yoshli yigit kecha buloq boshida qizlar orasida o‘tirgan bir qizni ko‘rib, uni sevib qoldi.' },
    { n: '623-18', ar: 'قد سرت خمسا وعشرين مرة حول الشمس ولا أدري كم مرة سار القمر حولي.', uz: 'Men quyosh atrofida yigirma besh marta aylandim, oy mening atrofimda necha marta aylanganini bilmayman.' },
    // 625-mashq (o‘zbekchadan arabchaga — arabchasini dastur yozgan)
    { n: '625-1', t: 1, ar: 'ارتفعت درجة الحرارة اليوم في مدينتنا إلى تسع وثلاثين درجة.', uz: 'Bugun shahrimizda havo harorati o‘ttiz to‘qqiz darajaga ko‘tarildi.' },
    { n: '625-2', t: 1, ar: 'في هذا المبنى ثلاث وأربعون شقة.', uz: 'Bu binoda qirq uchta kvartira bor.' },
    { n: '625-3', t: 1, ar: 'اشترينا أمس من المتجر اثني عشر كرسيا وأريكة ومرآة للغرفة الكبيرة.', uz: 'Katta xonadagi o‘n ikkita stulni, divanni va oynani magazindan kecha sotib oldik.' },
    { n: '625-4', t: 1, ar: 'حفظت صديقتي اليوم اثنتين وثلاثين كلمة جديدة.', uz: 'Dugonam bugun o‘ttiz ikkita yangi so‘z yod oldi.' },
    { n: '625-5', t: 1, ar: 'يتكون اليوم الواحد من أربع وعشرين ساعة.', uz: 'Bir kun yigirma to‘rt soatdan iborat.' },
    { n: '625-6', t: 1, ar: 'في بعض الشهور ثلاثون يوما وفي بعضها واحد وثلاثون يوما.', uz: 'Ayrim oylarda o‘ttiz kun, ayrimlarida esa o‘ttiz bir kun bor.' },
    { n: '625-7', t: 1, ar: 'ربى جارنا اثني عشر ولدا.', uz: 'Bizning yon qo‘shnimiz o‘n ikki farzandni tarbiyalagan.' },
    { n: '625-8', t: 1, ar: 'أحضر أخي أمس لأولاده من السوق أربعة وستين دفترا.', uz: 'Akam kecha farzandlariga bozordan oltmish to‘rtta daftar olib keldi.' },
    { n: '625-9', t: 1, ar: 'في هذا النص من الكتاب المدرسي ست وثلاثون كلمة مجهولة.', uz: 'Darslikdagi bu matnda o‘ttiz oltita noma’lum so‘z bor.' },
    { n: '625-10', t: 1, ar: 'يسكن في هذا المبنى المتعدد الطوابق تسعة وستون شخصا.', uz: 'Ko‘p qavatli bu binoda oltmish to‘qqizta odam yashaydi.' },
    { n: '625-11', t: 1, ar: 'صفق المشاهدون لهذه الأغنية من المطربة حوالي خمس عشرة دقيقة.', uz: 'Tomoshabinlar xonanda ayolning bu ashulasiga taxminan o‘n besh minut qarsak chaldilar.' },
    { n: '625-12', t: 1, ar: 'قبل في مصنع تكرير النفط خمسة وأربعون عاملا جديدا آخر.', uz: 'Neftni qayta ishlash zavodiga yana qirq beshta yangi ishchi qabul qilindi.' },
    { n: '625-13', t: 1, ar: 'تدرس في سنتنا الآن ثمان وستون طالبة وكان عددهن في بداية السنة أربعا وسبعين.', uz: 'Bizning kursimizda hozir oltmish sakkizta talaba qiz o‘qiydi, yil boshida ularning soni yetmish to‘rtta edi.' },
    { n: '625-14', t: 1, ar: 'سيبدأ المؤتمر العلمي النظري المكرس لذكرى الأمير تيمور في جامعتنا بعد ثلاثة عشر يوما.', uz: 'Amir Temur xotirasiga bag‘ishlangan ilmiy-nazariy konferensiya universitetimizda o‘n uch kundan keyin boshlanadi.' },
    { n: '625-15', t: 1, ar: 'يمكنك أن تستمع إلى إذاعات البلدان العربية كل يوم على الموجات القصيرة بطول واحد وثلاثين وخمسة وعشرين مترا.', uz: 'Arab mamlakatlari radioeshittirishlarini o‘ttiz bir va yigirma besh metrli to‘lqinlarda har kuni eshitishingiz mumkin.' },
    { n: '625-16', t: 1, ar: 'قرأت ثلاثا وثمانين صفحة من القصة الجديدة لهذا الكاتب المشهور في أربع عشرة دقيقة.', uz: 'Bu mashhur yozuvchining yangi qissasidan sakson uch betni o‘n to‘rt minut ichida o‘qib bo‘ldim.' },
    // 627-mashq (suhbat: Ahmad Shavqiy)
    { n: 'd627-1', k: 'Ulug‘bek', ar: 'إنني أود أن أمتحنك يا نجيب كطالب مجتهد مصري، من هو أحمد شوقي؟', uz: 'Najib, seni tirishqoq misrlik talaba sifatida sinab ko‘rmoqchiman: Ahmad Shavqiy kim?' },
    { n: 'd627-2', k: 'Najib', ar: 'أحمد شوقي هو شاعر مصري مشهور جدا.', uz: 'Ahmad Shavqiy juda mashhur misrlik shoir.' },
    { n: 'd627-3', k: 'Ulug‘bek', ar: 'هل له لقب أدبي؟', uz: 'Uning adabiy taxallusi bormi?' },
    { n: 'd627-4', k: 'Najib', ar: 'نعم، له لقب أدبي وهو أمير الشعراء.', uz: 'Ha, uning adabiy taxallusi bor, u «Shoirlar amiri».' },
    { n: 'd627-5', k: 'Ulug‘bek', ar: 'لماذا هو يسمى بهذا اللقب؟', uz: 'Nega u bu taxallus bilan ataladi?' },
    { n: 'd627-6', k: 'Najib', ar: 'لأنه أشهر وأفذ شاعر مصري.', uz: 'Chunki u eng mashhur va eng buyuk misrlik shoir.' },
    { n: 'd627-7', k: 'Ulug‘bek', ar: 'أين ومتى ولد أحمد شوقي؟', uz: 'Ahmad Shavqiy qayerda va qachon tug‘ilgan?' },
    { n: 'd627-8', k: 'Najib', ar: 'إنه ولد عام ١٨٦٨ م في القاهرة.', uz: 'U milodiy 1868-yilda Qohirada tug‘ilgan.' },
    { n: 'd627-9', k: 'Ulug‘bek', ar: 'وأين تعلم؟', uz: 'Qayerda o‘qigan?' },
    { n: 'd627-10', k: 'Najib', ar: 'تعلم أولا في القاهرة ثم سافر إلى فرنسا وواصل دراسته.', uz: 'Avval Qohirada o‘qigan, keyin Fransiyaga borib, o‘qishini davom ettirgan.' },
    { n: 'd627-11', k: 'Ulug‘bek', ar: 'هل هو زار البلدان الأخرى أيضا؟', uz: 'U boshqa mamlakatlarga ham borganmi?' },
    { n: 'd627-12', k: 'Najib', ar: 'زار أحمد شوقي إنكلترا والجزائر وإسبانيا.', uz: 'Ahmad Shavqiy Angliya, Jazoir va Ispaniyaga borgan.' },
    { n: 'd627-13', k: 'Ulug‘bek', ar: 'ما اسم ديوانه الشعري؟', uz: 'Uning she’rlar devonining nomi nima?' },
    { n: 'd627-14', k: 'Najib', ar: 'يسمى ديوانه ب«الشوقيات» ويضم ديوانه هذا معظم أشعاره الشهيرة.', uz: 'Uning devoni «Ash-Shavqiyyot» deb ataladi, bu devonda uning mashhur she’rlarining aksariyati jamlangan.' },
    { n: 'd627-15', k: 'Ulug‘bek', ar: 'هل له مسرحيات أيضا؟', uz: 'Uning pyesalari ham bormi?' },
    { n: 'd627-16', k: 'Najib', ar: 'نعم، له عدة مسرحيات.', uz: 'Ha, uning bir nechta pyesasi bor.' },
    { n: 'd627-17', k: 'Ulug‘bek', ar: 'وما اسم قصيدته عن سيدنا محمد صلى الله عليه وسلم؟', uz: 'Sayyidimiz Muhammad (sollallohu alayhi va sallam) haqidagi qasidasining nomi nima?' },
    { n: 'd627-18', k: 'Najib', ar: 'إنها تسمى «نهج البردة» وهذه القصيدة لا تزال في أفواه المصريين والعرب جميعا لأن سيدة الغناء العربي كوكب الشرق أم كلثوم غنتها في حينها في تلحين الموسيقار العظيم رياض السنباطي.', uz: 'U «Nahj ul-Burda» deb ataladi; bu qasida hanuzgacha misrliklar va barcha arablarning tilida, chunki arab qo‘shiqchiligining malikasi, «Sharq yulduzi» Umm Kulsum o‘z vaqtida uni buyuk bastakor Riyoz as-Sunbotiy bastalagan kuyda kuylagan.' },
    { n: 'd627-19', k: 'Ulug‘bek', ar: 'أنت يا نجيب طالب مجتهد ونشيط فعلا، شكرا جزيلا لإجابتك.', uz: 'Najib, sen haqiqatan ham tirishqoq va g‘ayratli talabasan, javobing uchun katta rahmat.' },
    // 631-mashq (100 va undan ortiq sonlar)
    { n: '631-1', ar: 'في تلك البلدة ٣٥٧٢ بيتا.', uz: 'U shaharchada 3572 ta uy bor.' },
    { n: '631-2', ar: 'في هذه القرية الصغيرة ٦٥٣ نسمة.', uz: 'Bu kichik qishloqda 653 kishi yashaydi.' },
    { n: '631-3', ar: 'دخل جامعة نمنغان في هذه السنة ٧٧٥ طالبا.', uz: 'Bu yil Namangan universitetiga 775 ta talaba o‘qishga kirdi.' },
    { n: '631-4', ar: 'بلغ عدد العمال في معمل الغزل والنسيج ٢٠٠٠ عامل و٢٠٠ عاملة.', uz: 'Yigiruv-to‘quv fabrikasidagi ishchilar soni 2000 nafar erkak va 200 nafar ayol ishchiga yetdi.' },
    { n: '631-5', ar: 'في السنة ٣٦٥ يوما.', uz: 'Yilda 365 kun bor.' },
    { n: '631-6', ar: 'ذهب الطلاب إلى القرية ليساعدوا الفلاحين في جني القطن وفي هذه الأيام يجني كل من الطلاب أكثر من ٢٠٠ كيلوغرام من القطن في اليوم.', uz: 'Talabalar dehqonlarga paxta terishda yordam berish uchun qishloqqa ketishdi va shu kunlarda har bir talaba kuniga 200 kilogrammdan ortiq paxta teradi.' },
    { n: '631-7', ar: 'يسكن في جمهورية أوزبكستان حوالي ٢٤٠٠٠٠٠٠ من السكان.', uz: 'O‘zbekiston Respublikasida 24 000 000 ga yaqin aholi yashaydi.' },
    { n: '631-8', ar: 'القاموس العربي الروسي للبروفيسور بارانوف يحتوي على أكثر من ٤٢٠٠٠ كلمة أما قاموس المنجد فهو عبارة عن حوالي ٩٠٠٠٠ كلمة.', uz: 'Professor Baranovning arabcha-ruscha lug‘ati 42 000 dan ortiq so‘zni o‘z ichiga oladi, «Al-Munjid» lug‘ati esa 90 000 ga yaqin so‘zdan iborat.' },
    { n: '631-9', ar: 'علماء جامعة نمنغان قد ألفوا قاموسا عربيا أوزبكيا وتوجد في هذا القاموس الجديد حوالي ٥٠٠٠٠ كلمة عربية.', uz: 'Namangan universiteti olimlari arabcha-o‘zbekcha lug‘at tuzdilar, bu yangi lug‘atda 50 000 ga yaqin arabcha so‘z bor.' },
    { n: '631-10', ar: 'عاصمة أوزبكستان طشقند كبيرة وواسعة جدا ويدخلها جوا وبرا كل يوم عشرات آلاف من الضيوف والزوار.', uz: 'O‘zbekiston poytaxti Toshkent juda katta va keng, unga har kuni havo va quruqlik yo‘li bilan o‘n minglab mehmon va ziyoratchilar keladi.' },
    { n: '631-11', ar: 'تستلم مكتبة جامعتنا العلمية ٨٤٥٨ كتابا سنويا.', uz: 'Universitetimiz ilmiy kutubxonasi har yili 8458 ta kitob qabul qiladi.' },
    { n: '631-12', ar: 'تحمل سيارة النقل هذه ٥٥٠٠ طنا من البضائع.', uz: 'Bu yuk mashinasi 5500 tonna yuk tashiydi.' },
    { n: '631-13', ar: 'يساوي طول السفينة ١٠٣ أمتار أما عرضها فهو ١٤ مترا.', uz: 'Kemaning uzunligi 103 metr, eni esa 14 metr.' },
    { n: '631-14', ar: '٣٦١٠٠٠٠٠٠ كيلومتر مربع من سطح الأرض عبارة عن الماء وهذا الجزء من الكرة الأرضية يحتوي على ١٣٠٠٠٠٠٠٠٠ كيلومتر مكعب من الماء.', uz: 'Yer yuzasining 361 000 000 kvadrat kilometri suvdan iborat va yer sharining bu qismida 1 300 000 000 kub kilometr suv bor.' },
    { n: '631-15', ar: 'هذه الباخرة الضخمة مزودة بمحركين وقوة كل منهما ١٤٠٠ حصان.', uz: 'Bu ulkan paroxod ikkita dvigatel bilan jihozlangan, har birining quvvati 1400 ot kuchi.' },
    { n: '631-16', ar: 'إن مصطفى الثالث السلطان العثماني كان له ٥٨٢ ابنا ولم ينجب بنتا واحدة.', uz: 'Usmonli sulton Mustafo III ning 582 ta o‘g‘li bo‘lgan, birorta ham qiz ko‘rmagan.' },
    { n: '631-18', ar: 'مساحة المصنع كانت ٤٠٥٥ مترا مربعا في البداية وبعد مرور ٣ سنوات أصبحت ٩٢٤٠٠ متر مربع.', uz: 'Zavodning maydoni boshida 4055 kvadrat metr edi, 3 yil o‘tgach 92 400 kvadrat metrga yetdi.' },
    // 632-mashq (o‘zbekchadan arabchaga — arabchasini dastur yozgan)
    { n: '632-1', t: 1, ar: 'مهد عمال الطرق في سنة واحدة ثلاثة آلاف وأربعمائة كيلومتر من الطرق المعبدة.', uz: 'Yo‘lsozlar bir yilda uch ming to‘rt yuz kilometr asfalt yo‘l yotqizdilar.' },
    { n: '632-2', t: 1, ar: 'يبلغ متوسط وزن الطائرة أربعة آلاف وخمسمائة طن.', uz: 'Samolyotning o‘rtacha vazni to‘rt ming besh yuz tonna keladi.' },
    { n: '632-5', t: 1, ar: 'في الساعة الواحدة ثلاثة آلاف وستمائة ثانية.', uz: 'Bir soatda uch ming olti yuz sekund bor.' },
    { n: '632-6', t: 1, ar: 'تعرفون الآن كثيرا من القواعد النحوية للغة العربية وحوالي ستمائة وخمسين كلمة عربية.', uz: 'Sizlar hozir arab tilining ko‘pgina grammatik qoidalarini va taxminan olti yuz ellikta arabcha so‘z bilasizlar.' },
    { n: '632-7', t: 1, ar: 'مضى على بناء منارة كلان في بخارى أكثر من ألف سنة.', uz: 'Buxorodagi Minorayi kalonning qurilganiga ming yildan oshdi.' },
    { n: '632-8', t: 1, ar: 'يبلغ عدد سكان الأرض في هذه السنة ستة مليارات.', uz: 'Bu yil yer yuzidagi aholi soni olti milliardga yetadi.' },
    { n: '632-9', t: 1, ar: 'مساحة قارة إفريقيا ثلاثون مليونا وثلاثمائة ألف كيلومتر مربع.', uz: 'Afrika qit’asining maydoni o‘ttiz million uch yuz ming kvadrat kilometrdir.' },
    { n: '632-10', t: 1, ar: 'عاش جدي مائة وإحدى عشرة سنة وتوفي قبل سنتين.', uz: 'Bobom bir yuz o‘n bir yil yashadilar va bundan ikki yil oldin vafot etdilar.' },
    { n: '632-11', t: 1, ar: 'ولد الشاعر والمفكر الأوزبكي العظيم عليشير نوائي في مدينة هرات قبل خمسمائة وثمان وخمسين سنة.', uz: 'Buyuk o‘zbek shoiri va mutafakkiri Alisher Navoiy bundan besh yuz ellik sakkiz yil ilgari Hirot shahrida tug‘ilgan.' },
    { n: '632-12', t: 1, ar: 'تطير الطائرات الحديثة للطيران المدني الآن على ارتفاع تسعة آلاف أو عشرة آلاف متر.', uz: 'Fuqaro aviatsiyasiga qarashli zamonaviy samolyotlar hozir to‘qqiz ming, o‘n ming metr balandlikda uchadi.' },
    { n: '632-13', t: 1, ar: 'المسافة بين طشقند ونمنغان حوالي ثلاثمائة كيلومتر.', uz: 'Toshkent va Namangan o‘rtasidagi masofa taxminan uch yuz kilometrdir.' },
    { n: '632-16', t: 1, ar: 'انتقل عمال مصنع تكرير القطن خلال السنوات الثلاث الأخيرة إلى مائتين واثنتي عشرة شقة جديدة.', uz: 'So‘nggi uch yil ichida paxtani qayta ishlash zavodining xizmatchilari ikki yuz o‘n ikkita yangi kvartiraga ko‘chib o‘tdilar.' },
    // 635-mashq (kasr sonlar, foiz)
    { n: '635-1', ar: 'تبلغ مساحة العراق ٤٣٨ ألف كيلومتر مربع.', uz: 'Iroqning maydoni 438 ming kvadrat kilometrga teng.' },
    { n: '635-2', ar: 'يتكون الشعب العراقي من قوميات مختلفة: عربية وكردية وفارسية وتركية.', uz: 'Iroq xalqi turli millatlardan iborat: arab, kurd, fors va turk.' },
    { n: '635-2b', ar: 'فيؤلف العرب ٧٨ ٪ والكرد ١٧ ٪ والفرس ٣,٧٥ ٪ والترك ٢,٢٥ ٪.', uz: 'Arablar 78 %, kurdlar 17 %, forslar 3,75 % va turklar 2,25 % ni tashkil etadi.' },
    { n: '635-3', ar: 'يبلغ طول نهر الفرات ٢٣٥٠ كيلومترا أما طول نهر دجلة فيبلغ ١٨٠٠ كيلومتر.', uz: 'Furot daryosining uzunligi 2350 kilometr, Dajla daryosining uzunligi esa 1800 kilometr.' },
    { n: '635-4', ar: 'خرجت السفن من الخليج واحدة واحدة وأبحرت في اتجاه الشمال.', uz: 'Kemalar ko‘rfazdan birin-ketin chiqib, shimol tomonga suzib ketdi.' },
    { n: '635-5', ar: 'رقصت الطالبة هذا الرقص ثلاث مرات.', uz: 'Talaba qiz bu raqsni uch marta ijro etdi.' },
    { n: '635-6', ar: 'يشكل المثقفون ٢/٣ نواب المجلس العالي في أوزبكستان.', uz: 'O‘zbekistonda Oliy Majlis deputatlarining 2/3 qismini ziyolilar tashkil etadi.' },
    { n: '635-7', ar: 'أكثر من ٣٠ ٪ من النواب يعملون في الإنتاج الصناعي والزراعي في الجمهورية.', uz: 'Deputatlarning 30 % dan ortig‘i respublikadagi sanoat va qishloq xo‘jaligi ishlab chiqarishida ishlaydi.' },
    { n: '635-8', ar: '٣٤,٥١ ٪ من هيئة تدريس جامعتنا نساء.', uz: 'Universitetimiz professor-o‘qituvchilarining 34,51 % i ayollardir.' },
    { n: '635-9', ar: 'فقد تكاثر الإنتاج العام خلال السنتين الأخيرتين ١١,٦ ٪ مقابل ٩,٤ ٪ المحددة في الخطة.', uz: 'So‘nggi ikki yil ichida umumiy ishlab chiqarish rejada belgilangan 9,4 % o‘rniga 11,6 % ga o‘sdi.' },
    { n: '635-10', ar: 'أما الدخل الوطني فتكاثر ١٤,٥ ٪ مقابل ٧,٨ ٪ المقررة بالخطة.', uz: 'Milliy daromad esa rejada belgilangan 7,8 % o‘rniga 14,5 % ga o‘sdi.' },
    { n: '635-11', ar: 'جاء المندوبون خماس ومخمس وعادوا سداس ومسدس.', uz: 'Vakillar beshtadan-beshtadan kelishdi va oltitadan-oltitadan qaytishdi.' },
    { n: '635-12', ar: 'الاسم ثلاثي ورباعي وخماسي أما الفعل فهو ثلاثي ورباعي فقط.', uz: 'Ot uch, to‘rt va besh o‘zakli bo‘ladi, fe’l esa faqat uch va to‘rt o‘zakli bo‘ladi.' },
    { n: '635-13', ar: 'أيها المستمعون الكرام يمكنكم أن تستمعوا إلى برامجنا على ذبذبتين قدرهما ١٢,٨ ميغاهيرتز و ١٨,٥ ميغاهيرتز يوميا.', uz: 'Hurmatli tinglovchilar, eshittirishlarimizni har kuni 12,8 megagers va 18,5 megagerslik ikki chastotada tinglashingiz mumkin.' },
    { n: '635-14', ar: 'مساحة محافظة أندجان ٤,٣ آلاف كيلومتر مربع، وهي إحدى من المحافظات المتطورة في أوزبكستان.', uz: 'Andijon viloyatining maydoni 4,3 ming kvadrat kilometr, u O‘zbekistonning rivojlangan viloyatlaridan biri.' },
    { n: '635-15', ar: '٤٥٧,٣ ألف هيكتار من أرض أندجان صالحة للزراعة.', uz: 'Andijon yerining 457,3 ming gektari dehqonchilikka yaroqli.' },
    // 638-mashq (suhbat: Farg‘oniy va nilometr)
    { n: 'd638-1', k: 'Husniy', ar: 'يا أخي مصطفى، هل قرأت اليوم المقالة في جريدة الأهرام عن مقياس النيل؟', uz: 'Mustafo birodar, bugun «Al-Ahrom» gazetasida nilometr haqidagi maqolani o‘qidingmi?' },
    { n: 'd638-2', k: 'Ja’far', ar: 'لا، يا حسني، أنا لا أقرأ جريدة الأهرام كالعادة ولم أقرأ هذه المقالة. قل لي من فضلك في أي عدد نشرت هذه المقالة؟', uz: 'Yo‘q, Husniy, men odatda «Al-Ahrom» gazetasini o‘qimayman va bu maqolani o‘qimadim. Iltimos, ayt-chi, bu maqola qaysi sonda chop etilgan?' },
    { n: 'd638-3', k: 'Husniy', ar: 'نشرت هذه المقالة في عددها من ٢٥ سبتمبر (أيلول) سنة ١٩٩٨م.', uz: 'Bu maqola uning 1998-yil 25-sentabrdagi sonida chop etilgan.' },
    { n: 'd638-4', k: 'Ja’far', ar: 'ماذا قيل فيها عن مقياس النيل؟', uz: 'Unda nilometr haqida nima deyilgan?' },
    { n: 'd638-5', k: 'Husniy', ar: 'قيل إن مقياس النيل هذا بني منذ حوالي ألف سنة.', uz: 'Bu nilometr taxminan ming yil oldin qurilgani aytilgan.' },
    { n: 'd638-6', k: 'Ja’far', ar: 'ومن قام ببنائه؟', uz: 'Uni kim qurgan?' },
    { n: 'd638-7', k: 'Husniy', ar: 'قامت ببنائه مجموعة من العلماء المشهورين في حينه بقيادة العالم الفلكي أحمد الفرغاني.', uz: 'Uni o‘z davrining mashhur olimlaridan iborat bir guruh astronom olim Ahmad al-Farg‘oniy rahbarligida qurgan.' },
    { n: 'd638-8', k: 'Ja’far', ar: 'ومن هو أحمد الفرغاني؟', uz: 'Ahmad al-Farg‘oniy kim?' },
    { n: 'd638-9', k: 'Husniy', ar: 'أحمد الفرغاني هو عالم من علماء آسيا الوسطى، ولد الفرغاني كما تشير إلى هذا نسبته الفرغاني في وادي فرغانة ونشأ فيه ثم ذهب إلى بغداد وانضم إلى علمائها المشهورين.', uz: 'Ahmad al-Farg‘oniy Markaziy Osiyo olimlaridan biri; nisbasi «al-Farg‘oniy» ko‘rsatib turganidek, u Farg‘ona vodiysida tug‘ilib, o‘sha yerda voyaga yetgan, so‘ng Bag‘dodga borib, uning mashhur olimlariga qo‘shilgan.' },
    { n: 'd638-10', k: 'Ja’far', ar: 'يبدو من كلامك أن هذه المقالة ممتعة ولا بد من أن أقرأها. هل عندك نسخة من عددها هذا؟', uz: 'Gapingdan bu maqola qiziqarli ekani ko‘rinib turibdi, uni albatta o‘qishim kerak. Sende uning shu sonidan bir nusxa bormi?' },
    { n: 'd638-11', k: 'Husniy', ar: 'نعم، عندي نسخة وسأعطيك إياها في الوقت المناسب إن شاء الله.', uz: 'Ha, menda bir nusxa bor, inshoalloh, qulay vaqtda uni senga beraman.' },
    { n: 'd638-12', k: 'Ja’far', ar: 'شكرا يا عزيزي حسني. أيومية جريدة الأهرام أم أسبوعية؟', uz: 'Rahmat, azizim Husniy. «Al-Ahrom» gazetasi kundalikmi yoki haftalikmi?' },
    { n: 'd638-13', k: 'Husniy', ar: 'إنها جريدة يومية.', uz: 'U kundalik gazeta.' },
    { n: 'd638-14', k: 'Ja’far', ar: 'وأين يقع وادي فرغانة؟', uz: 'Farg‘ona vodiysi qayerda joylashgan?' },
    { n: 'd638-15', k: 'Husniy', ar: 'يقع وادي فرغانة في جمهورية أوزبكستان وهو مشهور جدا بأراضيه الخصبة ومناخه المعتدل وأهاليه الأسخياء.', uz: 'Farg‘ona vodiysi O‘zbekiston Respublikasida joylashgan, u unumdor yerlari, mo‘tadil iqlimi va saxiy aholisi bilan juda mashhur.' },
    { n: 'd638-16', k: 'Ja’far', ar: 'شكرا جزيلا لهذه المعلومات يا صديقي حسني.', uz: 'Bu ma’lumotlar uchun katta rahmat, do‘stim Husniy.' },
    // 641-mashq (tartib sonlar)
    { n: '641-1', ar: 'هذه الفكرة أنست نفيسة بالتالي مرضها وحزنها وأعادت إليها أمل الفتاة في الثامنة عشرة من العمر.', uz: 'Bu fikr natijada Nafisaga kasalligini va qayg‘usini unuttirdi hamda unga o‘n sakkiz yoshli qizning umidini qaytardi.' },
    { n: '641-2', ar: 'يعمل أبونا مدرسا في معهد الطب الثاني منذ عشر سنوات.', uz: 'Otamiz o‘n yildan beri Ikkinchi tibbiyot institutida o‘qituvchi bo‘lib ishlaydi.' },
    { n: '641-3', ar: 'تتعلم أختي الكبيرة في الصف الرابع من جامعة الدراسات الشرقية بطشقند.', uz: 'Opam Toshkent davlat sharqshunoslik universitetining to‘rtinchi kursida o‘qiydi.' },
    { n: '641-4', ar: 'الدرس الحادي عشر أكثر صعوبة في هذا الكتاب المدرسي.', uz: 'O‘n birinchi dars bu darslikdagi eng qiyin dars.' },
    { n: '641-5', ar: 'طلاب القسم العربي الآن في غرفة الدرس الثالثة والثلاثين.', uz: 'Arab bo‘limi talabalari hozir o‘ttiz uchinchi dars xonasida.' },
    { n: '641-6', ar: 'في الصفحة الحادية والعشرين يمكنكم أن تروا صورة جميلة من مناظر أوزبكستان.', uz: 'Yigirma birinchi betda O‘zbekiston manzaralaridan birining chiroyli suratini ko‘rishingiz mumkin.' },
    { n: '641-7', ar: 'يسكن أخي مع أسرته في البيت السادس والسبعين من هذا الشارع.', uz: 'Akam oilasi bilan shu ko‘chaning yetmish oltinchi uyida yashaydi.' },
    { n: '641-8', ar: 'في التمرين الثاني عشر أمثال كثيرة للجمل الفعلية والاسمية.', uz: 'O‘n ikkinchi mashqda fe’l va ot kesimli gaplarga ko‘plab misollar bor.' },
    { n: '641-9', ar: 'الجماعة المائة والسادسة والعشرون مستعدة للمشاركة في المباراة.', uz: 'Bir yuz yigirma oltinchi guruh musobaqada qatnashishga tayyor.' },
    { n: '641-10', ar: 'بعد الشهر يحتفل الشعب الأوزبكي الذكرى الثمانمئة لشاعره وبطله العظيم جلال الدين منكبرتي.', uz: 'Bir oydan keyin o‘zbek xalqi o‘zining buyuk shoiri va qahramoni Jaloliddin Manguberdining sakkiz yuz yillik yubileyini nishonlaydi.' },
    { n: '641-11', ar: 'افتحوا الصفحة المئة والحادية والخمسين واقرؤوا النص فيها.', uz: 'Bir yuz ellik birinchi betni ochinglar va undagi matnni o‘qinglar.' },
    { n: '641-12', ar: 'يجب علينا أن نقف في الكيلومتر الستمائة والعاشر لكي نستريح قليلا.', uz: 'Biroz dam olish uchun olti yuz o‘ninchi kilometrda to‘xtashimiz kerak.' },
    { n: '641-13', ar: 'الدرس الرابع والثلاثون سهل وأما الدرس الخامس والثلاثون فليس بسهل.', uz: 'O‘ttiz to‘rtinchi dars oson, o‘ttiz beshinchi dars esa oson emas.' },
    { n: '641-14', ar: 'يسكن هذا العامل النشيط في الطابق الثامن من هذه البناية.', uz: 'Bu g‘ayratli ishchi shu binoning sakkizinchi qavatida yashaydi.' },
    { n: '641-15', ar: 'تزوجت أختي الكبيرة في التاسعة عشرة من عمرها ولها الآن سبعة من الأولاد.', uz: 'Opam o‘n to‘qqiz yoshida turmushga chiqdi, hozir uning yettita farzandi bor.' },
    // 642-mashq (o‘zbekchadan arabchaga — arabchasini dastur yozgan)
    { n: '642-1', t: 1, ar: 'في نص الدرس الثاني والعشرين ست وثلاثون كلمة جديدة.', uz: 'Yigirma ikkinchi darsning matnida o‘ttiz oltita yangi so‘z mavjud.' },
    { n: '642-2', t: 1, ar: 'يجب عليكم أن تنقلوا نصوص الدرسين السادس عشر والسابع عشر من هذا الكتاب المدرسي إلى دفاتركم.', uz: 'Sizlar bu darslikning o‘n oltinchi va o‘n yettinchi darsi matnlarini daftaringizga ko‘chirib yozishingiz kerak.' },
    { n: '642-3', t: 1, ar: 'يسكن صديقي مع أسرته في الشقة الثامنة والثمانين في الطابق التاسع.', uz: 'O‘rtog‘im o‘z oilasi bilan to‘qqizinchi qavatda sakson sakkizinchi kvartirada yashaydi.' },
    { n: '642-4', t: 1, ar: 'بلغت الآن الثالثة والعشرين من عمري.', uz: 'Men hozir yigirma uch yoshga kirdim.' },
    { n: '642-5', t: 1, ar: 'في الطابق الثالث من هذا الفندق مطعم ضخم، وفي الطابق السابع شرفة واسعة.', uz: 'Bu mehmonxonaning uchinchi qavatida ulkan restoran bor, yettinchi qavatida esa keng balkon joylashgan.' },
    { n: '642-6', t: 1, ar: 'كانت غرفتي في الطابق السادس من الفندق.', uz: 'Mening xonam mehmonxonaning oltinchi qavatida edi.' },
    { n: '642-7', t: 1, ar: 'كان لي خمسة أولاد وأنت صرت سادسهم.', uz: 'Mening beshta farzandim bor edi, sen esa oltinchisi bo‘lding.' },
    { n: '642-8', t: 1, ar: 'بعد أن ساروا ثلاثة أو أربعة كيلومترات تناولوا الفطور في الكيلومتر المائة والسابع والثمانين.', uz: 'Ular uch-to‘rt kilometr yo‘l yurganlaridan keyin bir yuz sakson yettinchi kilometrda nonushta qilishdi.' },
    { n: '642-9', t: 1, ar: 'يجب علينا أن نقوم بالتمرين الرابع في الصفحة المائتين والخامسة والعشرين.', uz: 'Ikki yuz yigirma beshinchi betdagi to‘rtinchi mashqni bajarishimiz kerak.' },
    { n: '642-10', t: 1, ar: 'تدرس أختي الصغرى في الصف الرابع من المدرسة الابتدائية.', uz: 'Kenja singlim boshlang‘ich maktabning to‘rtinchi sinfida o‘qiydi.' },
    { n: '642-11', t: 1, ar: 'تعلمت في المدرسة الثانوية الأربعين في مدينة نمنغان.', uz: 'Men Namangan shahridagi qirqinchi o‘rta maktabda o‘qiganman.' },
    { n: '642-12', t: 1, ar: 'يسكن مدرس اللغة الإنجليزية في كلية اللغات العالمية مع أسرته في البيت المائة والأول في شارع عبد الله قادري.', uz: 'Jahon tillari fakultetining ingliz tili o‘qituvchisi Abdulla Qodiriy ko‘chasidagi bir yuz birinchi uyda oilasi bilan yashaydi.' },
    { n: '642-13', t: 1, ar: 'نشرت في العدد الحادي عشر من مجلة «نجم الشرق» مقالة ممتعة لمدرس الأدب الأوزبكي.', uz: '«Sharq yulduzi» jurnalining o‘n birinchi sonida o‘zbek adabiyoti o‘qituvchisining qiziqarli maqolasi bosilib chiqdi.' },
    { n: '642-14', t: 1, ar: 'سيصدر المجلد الثاني من الكتاب المدرسي «قواعد اللغة العربية» بعد سنة.', uz: '«Arab tili grammatikasi» darsligining ikkinchi jildi bir yildan keyin nashrdan chiqadi.' },
    { n: '642-15', t: 1, ar: 'روضة الأطفال الخامسة والعشرون أفضل روضة في المدينة.', uz: 'Yigirma beshinchi bolalar bog‘chasi shahardagi eng namunali bog‘chadir.' },
    // 647-mashq (vaqt, kun va yil)
    { n: '647-1', ar: 'في يوم الأربعاء رجعنا من الجامعة في الساعة الثالثة وسبع دقائق بعد الظهر.', uz: 'Chorshanba kuni universitetdan tushdan keyin soat uchdan yetti minut o‘tganda qaytdik.' },
    { n: '647-2', ar: 'ينهض هذا العامل من نومه في الساعة السابعة إلا ربعا ويتناول الفطور ثم يذهب إلى عمله حيث يشرع في العمل في الساعة الثامنة تماما.', uz: 'Bu ishchi soat yettiga chorak qolganda uyqudan turadi, nonushta qiladi, so‘ng ishiga boradi va u yerda soat roppa-rosa sakkizda ishga kirishadi.' },
    { n: '647-3', ar: 'قابلت هذا الضيف المحترم في العاشر من تموز وتكلمنا معه طويلا.', uz: 'Bu hurmatli mehmon bilan 10-iyulda uchrashdim va u bilan uzoq suhbatlashdik.' },
    { n: '647-4', ar: 'ولد والدي سنة ألف وتسعمائة وخمس وثلاثين في نمنغان.', uz: 'Otam bir ming to‘qqiz yuz o‘ttiz beshinchi yilda Namanganda tug‘ilgan.' },
    { n: '647-5', ar: 'في الساعة الثامنة والنصف مساء وصل إلي صديقي لدراسة الكلمات العربية.', uz: 'Kechqurun soat sakkiz yarimda do‘stim arabcha so‘zlarni o‘rganish uchun oldimga keldi.' },
    { n: '647-6', ar: 'ابتدأت الحرب العالمية الثانية في سنة ألف وتسعمائة وتسع وثلاثين.', uz: 'Ikkinchi jahon urushi bir ming to‘qqiz yuz o‘ttiz to‘qqizinchi yilda boshlangan.' },
    { n: '647-7', ar: 'أما الحرب العالمية الأولى فابتدأت عام ألف وتسعمائة وأربعة عشر.', uz: 'Birinchi jahon urushi esa bir ming to‘qqiz yuz o‘n to‘rtinchi yilda boshlangan.' },
    { n: '647-8', ar: 'نزل الثلج لأول مرة في هذه السنة في يوم الجمعة الماضية.', uz: 'Bu yil birinchi qor o‘tgan juma kuni yog‘di.' },
    { n: '647-9', ar: 'الدكاكين مفتوحة كل يوم من الساعة العاشرة والنصف صباحا إلى التاسعة مساء.', uz: 'Do‘konlar har kuni ertalab soat o‘n yarimdan kechqurun soat to‘qqizgacha ochiq.' },
    { n: '647-10', ar: 'الساعة الآن الثانية عشرة إلا اثنتي عشرة دقيقة.', uz: 'Hozir soat o‘n ikkiga o‘n ikki daqiqa qoldi.' },
    { n: '647-11', ar: 'أنشئت جامعة القاهرة عام ألف وتسعمائة وثمانية وأما جامعة الإسكندرية فتم إنشاؤها سنة ألف وتسعمائة واثنتين وأربعين.', uz: 'Qohira universiteti bir ming to‘qqiz yuz sakkizinchi yilda tashkil etilgan, Iskandariya universiteti esa bir ming to‘qqiz yuz qirq ikkinchi yilda tashkil topgan.' },
    { n: '647-12', ar: 'سافرت إلى مصر لأول مرة سنة ألف وتسعمائة وسبع وستين وخلال عام ألف وتسعمائة وسبعة وستين وألف وتسعمائة وثمانية وستين الدراسي درست في كلية دار العلوم بجامعة القاهرة.', uz: 'Misrga birinchi marta bir ming to‘qqiz yuz oltmish yettinchi yilda bordim va 1967–1968-o‘quv yili davomida Qohira universitetining Dor ul-ulum fakultetida o‘qidim.' },
    // 648-mashq (sanalar)
    { n: '648-1', ar: 'حصلت جمهورية أوزبكستان على استقلالها (١٩٩١/٩/١).', uz: 'O‘zbekiston Respublikasi o‘z mustaqilligiga (1991-yil 1-sentabrda) erishdi.' },
    { n: '648-2', ar: 'اتخذ المجلس العالي لأوزبكستان دستور الجمهورية في (١٩٩٢/١٢/٨).', uz: 'O‘zbekiston Oliy Majlisi respublika Konstitutsiyasini (1992-yil 8-dekabrda) qabul qildi.' },
    { n: '648-3', ar: 'في كل سنة يبتدئ العام الدراسي الجديد من (٩/١).', uz: 'Har yili yangi o‘quv yili (1-sentabrdan) boshlanadi.' },
    { n: '648-4', ar: 'تزلزلت أرض طشقند في (١٩٦٦/٤/٢٦) في الساعة ٥,٢٣ صباحا.', uz: 'Toshkentda (1966-yil 26-aprelda) ertalab soat 5 dan 23 daqiqa o‘tganda zilzila bo‘ldi.' },
    { n: '648-6', ar: 'أنا مولود سنة ١٩٤٥م.', uz: 'Men 1945-yilda tug‘ilganman.' },
    { n: '648-7', ar: 'من سنة ١٩٨٥ إلى سنة ١٩٨٧ اشتغلت مدرسا ومترجما في جامعة عدن بجمهورية اليمن الديموقراطية الشعبية.', uz: '1985-yildan 1987-yilgacha Yaman Xalq Demokratik Respublikasidagi Adan universitetida o‘qituvchi va tarjimon bo‘lib ishladim.' },
    { n: '648-8', ar: 'دخلت أنا الكلية الشرقية بجامعة طشقند في سنة ١٩٦٣ وبعد ٥ سنوات أي في سنة ١٩٦٨ تخرجت منها.', uz: 'Men Toshkent universitetining sharq fakultetiga 1963-yilda kirdim va 5 yildan keyin, ya’ni 1968-yilda uni bitirdim.' },
    { n: '648-9', ar: 'ولد ابني الكبير في ١٩٧٢/١٠/١٦م.', uz: 'Katta o‘g‘lim 1972-yil 16-oktabrda tug‘ilgan.' },
    { n: '648-10', ar: 'اتفقنا مع صديقي على الالتقاء يوم ١٩٩٩/١١/٢٠ في الساعة ٢,٤٨ ظهرا.', uz: 'Do‘stim bilan 1999-yil 20-noyabr kuni kunduzi soat 2 dan 48 daqiqa o‘tganda uchrashishga kelishdik.' },
    { n: '648-11', ar: 'القاهرة أكبر المدن الصحراوية ومساحتها ٤١٤ كيلومترا مربعا وعدد سكانها أكثر من ١١ مليون نسمة حسب التعداد الأخير.', uz: 'Qohira cho‘l shaharlarining eng kattasi, maydoni 414 kvadrat kilometr, oxirgi ro‘yxatga ko‘ra aholisi 11 million kishidan ortiq.' },
    { n: '648-12', ar: 'توفي مستعرب القرن العشرين العظيم كراتشكوفسكي في عام ١٩٥١.', uz: 'Yigirmanchi asrning buyuk arabshunosi Krachkovskiy 1951-yilda vafot etgan.' },
    { n: '648-13', ar: 'ابتدأت دراسة اللغة العربية في روسيا الاتحادية سنة ١٨١٨ في مدينة بطرسبرغ.', uz: 'Rossiya Federatsiyasida arab tilini o‘rganish 1818-yilda Peterburg shahrida boshlangan.' },
    { n: '648-14', ar: 'طبقا لقرار رئيس مجلس الوزراء (رقم ١٨٦ من تاريخ ١٩٩١/٨/١٥) تم تأسيس جامعة الدراسات الشرقية بطشقند.', uz: 'Vazirlar Mahkamasi raisining qaroriga (1991-yil 15-avgustdagi 186-son) asosan Toshkent davlat sharqshunoslik universiteti tashkil etildi.' },
    { n: '648-15', ar: 'بنى الخديوي إسماعيل دار الأوبرا في مصر سنة ١٨٦٩ لكي يحتفل فيها بافتتاح قناة السويس.', uz: 'Xidiv Ismoil Suvaysh kanalining ochilishini nishonlash uchun 1869-yilda Misrda opera teatrini qurdirdi.' },
    // Yigirma uchinchi matn: إفريقيا من الوجهة الطبيعية
    { n: 'm23-1', ar: 'إفريقيا مدمجة متضامة في الشكل، ليس لها بحار داخلية فيها ولا أشباه جزر.', uz: 'Afrika shakl jihatidan yaxlit va ixcham, unda ichki dengizlar ham, yarimorollar ham yo‘q.' },
    { n: 'm23-2', ar: 'توجد بعض الجزر القليلة حول الساحل ولكنها تمثل نسبة ٢ في المائة فقط من مساحة إفريقيا الكلية.', uz: 'Qirg‘oq atrofida bir nechta orollar bor, lekin ular Afrika umumiy maydonining atigi 2 foizini tashkil etadi.' },
    { n: 'm23-3', ar: 'يبلغ طول الخط الساحلي لإفريقيا حوالي ١٩٠٠٠ ميل، بينما يبلغ طول هذا الخط في أوربا ومساحتها تبلغ ثلث مساحة إفريقيا فقط ٢٤٠٠٠ ميل تقريبا.', uz: 'Afrika qirg‘oq chizig‘ining uzunligi taxminan 19 000 milya, holbuki maydoni Afrika maydonining atigi uchdan biriga teng Yevropada bu chiziqning uzunligi taxminan 24 000 milya.' }
  ]
};

/* ---------------- yordamchilar ---------------- */
const HARAKAT = /[ً-ْٰـ]/g;
const TINISH = /[.,،:؛؟!«»"()…–—-]/g;
const norm = w => w.replace(HARAKAT, '').replace(TINISH, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const RAQAM = /[0-9٠-٩]/;                                     // raqamli so'zlar (١٩٦٦, ٣,٧٥) bo'sh joy/variant bo'lmaydi
const soz = w => w.replace(TINISH, '');                       // tinish belgilarisiz so'z
const sozlar = ar => ar.split(/\s+/).map(soz).filter(Boolean);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const aralash = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const STOP = new Set(['في', 'من', 'الي', 'علي', 'عن', 'ان', 'انا', 'هو', 'هي', 'هم', 'نحن', 'انت', 'انتم', 'ما', 'لا', 'لم', 'لن', 'قد', 'لقد', 'ثم', 'او', 'ام', 'كل', 'هذا', 'هذه', 'ذلك', 'تلك', 'التي', 'الذي', 'الذين', 'هولاء', 'كان', 'كانت', 'يا', 'مع', 'بعد', 'قبل', 'عند', 'حتي', 'اذا', 'كي', 'لكي', 'بل', 'لكن', 'ولكن', 'اي', 'ايه', 'منها', 'فيه', 'فيها', 'به', 'له', 'لها', 'لي', 'اذن', 'هنا', 'هناك', 'وهو', 'وهي', 'كما', 'مثل', 'الا', 'الان', 'ايضا', 'جدا', 'منه', 'بك', 'لك', 'علينا', 'عليه', 'هل', 'متي', 'اين', 'ماذا', 'كيف', 'وفي', 'وقد', 'ولقد', 'وما', 'انتما', 'انتن', 'هما', 'هن', 'اليه', 'اليهم', 'علي', 'بين', 'نحو', 'تحت', 'منذ', 'لدي', 'لدينا', 'لديك', 'الله']);
// atoqli otlar (kishi, shahar nomlari) — bo'sh joyga ham, variantga ham olinmaydi
const NOMLAR = new Set(['سمرقند', 'طشقند', 'بطشقند', 'عليشير', 'نوايي', 'امير', 'كريم', 'كامل', 'فريد', 'سوزان', 'سوسن', 'سلوي', 'عادل', 'وداد', 'الرشيد',
  'تيمور', 'اولوغبيك', 'جنكيزخان', 'معاويه', 'سفيان', 'بيروت', 'القاهره', 'الهند', 'الصين', 'اوزبكستان', 'تركستان', 'ريغيستان', 'خانيم', 'بيبي',
  'هملت', 'الاهرام', 'الرحيم', 'عبد', 'الاسكندر', 'المقدوني', 'العباس', 'اميه', 'بني', 'ابي', 'بن',
  'الاسكندريه', 'اوكتافيوس', 'افلاطون', 'المتوكل', 'بايزيد', 'يلدرم', 'محمد', 'علي', 'صبري', 'فريده', 'نبيله', 'دمشق', 'لندن', 'باريس',
  'نيويورك', 'طوكيو', 'توت', 'عنخ', 'امون', 'راسترلي', 'الارميتاج', 'احمد', 'محمود', 'سلمي', 'عباس', 'بخارا', 'خيوه', 'مستقلليك', 'سوزان',
  'نوائي', 'هرات', 'غياث', 'الدين', 'حسين', 'بايقرا', 'لبنان', 'نكسيا', 'داماس', 'ماليبو', 'اتابك', 'اسامه', 'اسكه', 'اندجان', 'دايو',
  'كوريا', 'زليخه', 'مالك', 'امينه', 'زينب', 'رحمه', 'نفيسه', 'لنفيسه', 'خيره', 'الحسين', 'القادر', 'فاطمه', 'ليلي', 'كلثوم', 'ابراهيم',
  'نجيب', 'محفوظ', 'بغداد', 'هارون', 'البابليين', 'والاشوريين', 'العباسيين', 'البصره', 'العراق', 'دجله', 'سميره', 'مريم', 'فرنسا',
  'شوقي', 'اولوغبك', 'مصطفي', 'حسني', 'جعفر', 'الفرغاني', 'فرغانه', 'نمنغان', 'انكلترا', 'الجزائر', 'واسبانيا', 'اسبانيا', 'رياض', 'السنباطي', 'جلال', 'منكبرتي', 'كراتشكوفسكي', 'بطرسبرغ', 'اسماعيل', 'الخديوي', 'عدن', 'اليمن', 'الفرات', 'بارانوف', 'المنجد', 'مصر', 'السويس', 'اوربا', 'افريقيا', 'لافريقيا', 'البرتغاليون', 'بخاري', 'قادري', 'الشوقيات', 'البرده', 'قدقد', 'موز', 'تموز', 'ايلول', 'سبتمبر', 'شباط', 'فبراير', 'ام', 'كلثوم', 'الاهرام', 'النيل', 'روسيا', 'الكرد', 'والكرد', 'والفرس', 'والترك', 'تيمور', 'الاسكندريه', 'نوائي', 'هرات']);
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
// o'zak: old qo'shimchalar (و ف ب ل ك ال) va birikma olmoshlar (ه ها هم نا ...) olib tashlanadi
const ozak = w => w.replace(/^(و|ف)?(ب|ل|ك)?(ال|ل)?/, '').replace(/(هما|هم|هن|كما|كم|كن|ها|نا|ني|ه|ك|ي)$/, '');
const birXil = (a, b) => a.includes(b) || b.includes(a) || (ozak(a).length >= 3 && ozak(a) === ozak(b));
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
  const qosh = w => { const k = norm(w); if (k.length >= 3 && !RAQAM.test(k) && !STOP.has(k) && !NOMLAR.has(k) && !t.has(k)) t.set(k, w); };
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
    .filter(x => x.k.length >= 3 && !RAQAM.test(x.k) && !STOP.has(x.k) && !NOMLAR.has(x.k) && !NOMLAR.has(x.k.replace(/^[وفب]/, '')))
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
const MATN = { 20: 'Yigirmanchi matn', 21: 'Yigirma birinchi matn', 22: 'Yigirma ikkinchi matn', 23: 'Yigirma uchinchi matn' };
function joyi(g) {
  let m;
  if ((m = g.n.match(/^d(\d+)-(\d+)/))) return `${m[1]}-mashq (suhbat), ${m[2]}-gap${g.k ? ' · ' + g.k : ''}`;
  if ((m = g.n.match(/^m(\d+)-(\d+)/))) return `${MATN[m[1]] || m[1] + '-qism matni'}, ${m[2]}-gap`;
  if ((m = g.n.match(/^(\d+)-(\d+)/))) return `${m[1]}-mashq, ${m[2]}-gap${g.t ? ' (o‘zbekchadan arabchaga)' : ''}`;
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
