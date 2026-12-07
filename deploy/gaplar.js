/* ============================================================
   KITOBDAGI GAPLAR — «Gaplar» mashqlari (qism ekranidagi «💬 Gaplar»)
   ------------------------------------------------------------
   Ma'lumot: GAPLAR[qism raqami] = [{ n, ar, uz }]
     n  — kitobdagi joyi: '529-1' = 529-mashq, 1-gap; 'd531-3' = 531-mashq
          suhbati, 3-gap; 'm20-2' = Yigirmanchi matn, 2-gap
     ar — arabcha gap, kitobdagidek (harakatsiz)
     uz — o'zbekcha tarjimasi (egasi beradi; bo'sh bo'lsa, tarjima va
          to'g'ri/noto'g'ri mashqlariga bu gap kirmaydi)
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
    { n: '529-1', ar: 'اضطرب نبض الأسيرة وأخذ وجهها يحمر ويصفر.', uz: '' },
    { n: '529-2', ar: 'اسود من الخجل وجه ذلك الرجل.', uz: '' },
    { n: '529-3', ar: 'رفعت رأسها نحو ازرقاق السماء.', uz: '' },
    { n: '529-4', ar: 'احتقن وجهه واحمرت عيناه المربدتان.', uz: '' },
    { n: '529-5', ar: 'كان طريق النهر يشبه بشيء لتلك الوعورة وذلك الاعوجاج.', uz: '' },
    { n: '529-6', ar: 'ألوان قوس قزح: الأحمر والبرتقالي والأزرق والنيلي والأصفر والبنفسجي.', uz: '' },
    { n: '529-7', ar: 'كانت عينا سوزان محمرتين كالجمر.', uz: '' },
    { n: '529-8', ar: 'البذور عندما تختفي تحت الأرض تصبح سرا في اخضرار صفحة البستان.', uz: '' },
    { n: '529-9', ar: 'أصاب الاضطراب قانونهم وأحكامهم بما جاءتهم به تلك الصحف المعوجة البيان.', uz: '' },
    { n: '529-10', ar: 'أنتم عبيد الغباوة والغباوة هي أشد اسودادا من بشرة الزنوج.', uz: '' },
    { n: '529-11', ar: 'أفلا ترى لون وجهي مصفرا كالذهب؟', uz: '' },
    { n: '529-12', ar: 'الوجه المحمر يضمر صوت الشكر وأما الوجه المصفر فيضمر صوت الصبر والنكران.', uz: '' },
    { n: '529-13', ar: 'لقد لوى فمه وذكر اسم ذلك الرجل المحترم ساخرا فبقي فمه معوجا.', uz: '' },
    // 531-mashq (suhbat)
    { n: 'd531-1', ar: 'أريد أن أعرف رأيك يا كريم.', uz: '' },
    { n: 'd531-2', ar: 'في أي موضوع؟', uz: '' },
    { n: 'd531-3', ar: 'سيزورني غدا طالب مصري يمر بطشقند في طريقه إلى الصين وسيبقى ليلة واحدة هنا في طشقند.', uz: '' },
    { n: 'd531-4', ar: 'إلى أين تقترح أن نذهب معه؟', uz: '' },
    { n: 'd531-5', ar: 'إلى أحد المتاحف مثل متحف الفنون أو حديقة الشاعر نوائي.', uz: '' },
    { n: 'd531-6', ar: 'ولكن سيأتي في المساء لا في الصباح ويسافر في فجر اليوم التالي.', uz: '' },
    { n: 'd531-7', ar: 'إذن خذه إلى أحد القصور مثل قصر الفنون باسم عليشير نوائي أو قصر تركستان أو قصر صداقة الشعوب.', uz: '' },
    { n: 'd531-8', ar: 'هذه فكرة هائلة! فهو سيسمع الأغاني الأوزبكية والموسيقى الأوزبكية الحديثة والقديمة.', uz: '' },
    { n: 'd531-9', ar: 'وسيرى الرقص الشعبي الأوزبكي في تنفيذ أشهر الراقصات وسيعجبه الرقص الأوزبكي الأصيل.', uz: '' },
    { n: 'd531-10', ar: 'هذا اقتراح جميل ولهذا أدعوك إلى مقابلة صديقي والذهاب معنا إلى أحد هذه القصور.', uz: '' },
    { n: 'd531-11', ar: 'سأذهب معك ولكن بشرط أن تدفع أنت الحساب.', uz: '' },
    // 537-mashq (X bob fe'llari)
    { n: '537-1', ar: 'استيقظت اليوم من نومي صباحا باكرا ثم قمت بالتمرينات الرياضية.', uz: '' },
    { n: '537-2', ar: 'ذهبت إلى الحديقة في يوم من أيام الربيع.', uz: '' },
    { n: '537-2b', ar: 'أعجبني جمال أزهارها ونضرة أوراقها وطيب أريجها وما استطعت ألا أقطف منها الورد والنرجس.', uz: '' },
    { n: '537-3', ar: 'كان رأسها يكاد ينفجر من شدة الألم فاستلقت على فراشها بثياب النهار.', uz: '' },
    { n: '537-4', ar: 'أهم ما تستورده الهند: الآلات والسيارات والمواد الكيماوية.', uz: '' },
    { n: '537-5', ar: 'ألا يستحق زوجك منك مثل هذه الهدايا يا بنتي؟', uz: '' },
    { n: '537-6', ar: 'هنا بلغ الصديقان فناء المحطة فأمسكا سيارة فاستغلاها.', uz: '' },
    { n: '537-7', ar: 'بعد حين من الزمان اكتشف الإنسان الذهب والفضة وبدأ يستعملهما في التجارة.', uz: '' },
    { n: '537-8', ar: 'لا يوجد ضمن عفشي المذكور أصناف ممنوعة أو ما يستحق رسوما جمركية.', uz: '' },
    { n: '537-9', ar: 'أول من رتب البريد في الإسلام معاوية بن أبي سفيان واستمر بعده في دولة بني أمية وبني العباس.', uz: '' },
    { n: '537-10', ar: 'كان يقف الضيف مع الحاضرين وأخذ الضيفة من يدها ليقدمها إليهم وسط حشد من المحترمين وبدأت الضيفة تستجوبه.', uz: '' },
    { n: '537-11', ar: 'عندما تتعطل سيارتي سأستعين بك يا صديقي.', uz: '' },
    { n: '537-12', ar: 'بدأت الدبابات تتحول خارجة من حقل الألغام وبدأ البعض الآخر يستدير متراجعا.', uz: '' },
    { n: '537-13', ar: 'استدارت البنت على جنبها الأيمن لتواجه أمها النائمة.', uz: '' },
    { n: '537-14', ar: 'استفزه تصرف السائق هذا فراح يصرخ بقبضته من وراء السيارة.', uz: '' },
    { n: '537-15', ar: 'هو يستحق شيئا من الاستلطاف وهي بدورها تستحق التشجيع.', uz: '' },
    { n: '537-16', ar: 'تصببت قطرات العرق الصافية من جبينها ثم همد جسمها فجأة واستلقت على سريرها الصغير مغمضة العينين تائهة.', uz: '' },
    { n: '537-17', ar: 'غص ذهن أمير بتساؤلات شتى: كيف ستستقبلها أمه وكيف سيكون موقف أخته؟', uz: '' },
    { n: '537-18', ar: 'في سكون هائل غادروا مكان الحادث واستعاد عبد الرحيم شيئا من توازنه وبدأ يروي كيف جاء رجال الشرطة العسكرية والمدنية.', uz: '' },
    { n: '537-19', ar: 'لقد استفسر الحكيم بهذا الطريق من تلك الجارية عن أحبائها.', uz: '' },
    { n: '537-20', ar: 'إذا وقع في فم الإنسان الحي قذى لا يستريح حتى يلفظه.', uz: '' },
    { n: '537-21', ar: 'تستحسن جميع شعوب أوزبكستان سياسة حكومتها.', uz: '' },
    { n: '537-22', ar: 'سوف نستخدم كل الوسائل والطرق لتعزيز قدرة جمهوريتنا الاقتصادية والاجتماعية.', uz: '' },
    { n: '537-23', ar: 'مضت النفوس في الصحراء واستراحت أرواحهم وأبدانهم.', uz: '' },
    { n: '537-24', ar: 'كيف تقول يا أخي «لا تخف!» لمن لا يستشعر الخوف وأي درس تعلمه وهو ليس محتاجا للدرس؟', uz: '' },
    // 542-mashq (X bob fe'llari)
    { n: '542-1', ar: 'أستحلفك يا رفيقي بكل ما هو عزيز لديك في هذه الدنيا.', uz: '' },
    { n: '542-2', ar: 'استيقظوا أيها النيام وانتبهوا أيها السكارى وأسرعوا لنريكم أسرار الحب والموت والحياة.', uz: '' },
    { n: '542-3', ar: 'لم تشأ أن أموت قبل أن أتعلم ما بقي من أسرار الحياة فبعثتكما إلي لكي تسترجعاني من أعماق الهاوية والعدم.', uz: '' },
    { n: '542-4', ar: 'لم يستطع حارس المرمى صد الكرة.', uz: '' },
    { n: '542-5', ar: 'لقد اخترت لك يا عزيزي مكانا جيدا وحاولت أن تكون بجوار النافذة كي تستطيع أن تستمتع بمناظر الريف المصري الجميلة.', uz: '' },
    { n: '542-6', ar: 'كان من الضروري لي أن أستبدل بعض السومات الأوزبكية لعملة أجنبية كي أشتري ما يلزمني في الطريق إلى الولايات المتحدة الأمريكية.', uz: '' },
    { n: '542-7', ar: 'لقد فرح أخي عادل وأختي سلوى فرحا شديدا عندما وافق أبي وأمي على قضاء صيف هذا العام معي في بيروت لنستنشق الهواء المنعش هناك.', uz: '' },
    { n: '542-8', ar: 'أنا وصلت إلى القاهرة منذ شهرين ولم أشاهد متاحف المدينة بعد وأريد أن أستطلع رأيك يا كريم في زيارة أحد المتاحف.', uz: '' },
    { n: '542-9', ar: 'لقد بدأ كثير من المستشرقين الأوروبيين في دراسة اللغة الروسية حتى يستطيعوا قراءة مجلة الدراسات الشرقية لجمعية الآثار الروسية.', uz: '' },
    { n: '542-10', ar: 'وهكذا قبل أن يستقر الصحن على المائدة اندلقت منه قطرات على كتف الضابط.', uz: '' },
    { n: '542-11', ar: 'لا تتيح مهنتي الحرة هذه لهؤلاء الخنازير أن يستعبدوني.', uz: '' },
    { n: '542-12', ar: 'هب أمير واقفا ليستقبل عبد الرحيم بالأحضان.', uz: '' },
    { n: '542-13', ar: 'هذه المرة لم يستعمل أمير نداء «يا رفيق» بل استعمل نداء «يا أخي».', uz: '' },
    { n: '542-14', ar: 'لبست ثوب العيش لم أستشر وحرت فيه بين شتى الفكر.', uz: '' },
    { n: '542-15', ar: 'إذا أصابك الغم فاستغفر الله.', uz: '' },
    { n: '542-16', ar: 'ماذا تفعل النظرات القاسية في فؤاد تلك الصبية؟', uz: '' },
    { n: '542-16b', ar: 'هي سمعت نداء الحب فاستيقظت.', uz: '' },
    { n: '542-17', ar: 'تصرخ نفوسكم متظلمة في كل يوم وقلوبكم تستغيث متوجعة في كل ليلة.', uz: '' },
    { n: '542-18', ar: 'يجب علينا أن نستعطف عمدتنا ونرجوه أن يقيم هذا الشاب ممثلا له في هذه القرية.', uz: '' },
    { n: '542-19', ar: 'في المدارس والمكاتب تناجيك الشبيبة البائسة وفي الجامعات والمعاهد تستميلك الكتب المتروكة وفي المحاكم والمجالس تستغيث بك القوانين المهملة فأشفقي أيتها الحرية.', uz: '' },
    { n: '542-20', ar: 'يجب على كل من فلاحينا أن يستغل أراضيه وممتلكاته الأرضية أكثر ما يمكن.', uz: '' },
    // 545-mashq (suhbat: do'konda)
    { n: 'd545-1', ar: 'صباح القشدة! أهلا وسهلا بكما!', uz: '' },
    { n: 'd545-2', ar: 'يا عزيزي، أعطني من فضلك حذاء أسمر لامعا مقاسه متوسط.', uz: '' },
    { n: 'd545-3', ar: 'توجد لدينا عدة أنواع من هذه الأحذية وأحسنها هو حذاء ذو شكل جميل جدا واستلمناه من المصنع أمس.', uz: '' },
    { n: 'd545-4', ar: 'هو جميل فعلا ولونه يعجبني. ما رأيك يا كامل؟', uz: '' },
    { n: 'd545-5', ar: 'يا له من حذاء جميل! سأشتري أنا أيضا مثل هذا الحذاء.', uz: '' },
    { n: 'd545-6', ar: 'أعطني من فضلك حذاء آخر مقاسه متوسط وأنا أريد أن أجربه.', uz: '' },
    { n: 'd545-7', ar: 'تفضل، يمكنك أن تجرب أمام هذه المرآة.', uz: '' },
    { n: 'd545-8', ar: 'مع الأسف هذا الحذاء واسع قليلا، أعطني من فضلك الزوج الأصغر منه.', uz: '' },
    { n: 'd545-9', ar: 'آه، هذا المقاس مناسب لي. أين ندفع الثمن؟', uz: '' },
    { n: 'd545-10', ar: 'في الخزينة عند المدخل.', uz: '' },
    { n: 'd545-11', ar: 'شكرا، هيا يا فريد نذهب إلى الخزينة وندفع هناك النقود.', uz: '' },
    { n: 'd545-12', ar: 'يا موظف الخزينة، خذ من فضلك منا النقود للحذاءين.', uz: '' },
    { n: 'd545-13', ar: 'شكرا، ولكن يجب علي أن أعد النقود ثم أضرب على الآلة ثم تظهر الفاتورة.', uz: '' },
    { n: 'd545-14', ar: 'تفضل هذه هي الفاتورة.', uz: '' },
    { n: 'd545-15', ar: 'يجب علينا أن نذهب بهذه الفاتورة إلى البائع.', uz: '' },
    { n: 'd545-16', ar: 'نعم، لنسرع. تفضل يا بائع هذه هي الفاتورة.', uz: '' },
    { n: 'd545-17', ar: 'تفضلا الحذاءين وألف مبروك.', uz: '' },
    { n: 'd545-18', ar: 'الله يبارك فيك وشكرا.', uz: '' },
    // 551-mashq (X bob masdar va sifatdoshlari)
    { n: '551-1', ar: 'كليتا الآداب واللغات العالمية لجامعتنا مستعدتان للمباراة الرياضية.', uz: '' },
    { n: '551-2', ar: 'استقلال جمهوريتنا شرف وسعادة لكل مواطنيها.', uz: '' },
    { n: '551-3', ar: 'هل يمكن أن يكون هذا الجواب صحيحا؟ مستحيل.', uz: '' },
    { n: '551-4', ar: 'كتبت مقالة كبيرة في جريدة الأهرام عن هذا المستشفى.', uz: '' },
    { n: '551-5', ar: 'في السنوات الأخيرة نشر علماء جامعتنا مجموعتين من استنتاجاتهم العلمية.', uz: '' },
    { n: '551-6', ar: 'الاستقلال السياسي يجب أن يقرن بالاستقلال الاقتصادي.', uz: '' },
    { n: '551-7', ar: 'الترام يقف ثم يتحرك والمدينة مستعجلة، كأنما كل شخص فيها على موعد حاسم وبقيت عليه ثوان.', uz: '' },
    { n: '551-8', ar: 'انتبه الرشيد إلى نفسه وصمم كعادته على استدراج الرجل للحديث عن نفسه.', uz: '' },
    { n: '551-9', ar: 'يفتخر بلدنا باستشهاد أبنائه الأبطال لأجل استقلاله.', uz: '' },
    { n: '551-10', ar: 'تليفون في حجرة النوم وتليفون في حجرة الاستقبال وتليفون في حجرة المكتب.', uz: '' },
    { n: '551-11', ar: 'تبادل أفراد الأسرة نظرات الاستغراب ولكن لم يقولوا شيئا.', uz: '' },
    { n: '551-12', ar: 'من المستحسن أن نأكل الفواكه بعد الغداء.', uz: '' },
    { n: '551-13', ar: 'في هذه الحقيبة الملابس المستعملة والأدوات الشخصية ولا يوجد ضمنها أصناف ممنوعة.', uz: '' },
    { n: '551-14', ar: 'ما مدة استعارة الكتب في مكتبتكم؟', uz: '' },
    { n: '551-14b', ar: 'شهر، إذا لم يرد القارئ الكتاب في هذه المدة يحرم من الاستعارة نصف سنة.', uz: '' },
    { n: '551-15', ar: 'ما زال المستشرقون يعملون في ميادين الاستعراب المختلفة.', uz: '' },
    { n: '551-16', ar: 'فقد تعودت يا أمير على الاستيقاظ المفاجئ والاستعداد السريع للإلحاق بباص الجامعة.', uz: '' },
    { n: '551-17', ar: 'خافت الأم أن يترك هذا الاندلاع أثرا سيئا على ابنها فحاولت إصلاح الموقف مستدركة.', uz: '' },
    { n: '551-18', ar: 'جماعة من رواد المقهى يهزون رؤوسهم باستحسان وإعجاب.', uz: '' },
    { n: '551-19', ar: 'كان الشارع خاليا من المارة باستثناء ثلة من تلاميذ المدرسة الابتدائية.', uz: '' },
    { n: '551-20', ar: 'معظم الإحصائيات الباردة المقدمة إلى حضرتك مستمد من النشرات الرسمية.', uz: '' },
    { n: '551-21', ar: 'أية علاقة طبيعية يمكن أن تنمو في الظروف الراهنة؟', uz: '' },
    { n: '551-21b', ar: 'الشعب في حالة هجوم مستمر والشعب الآخر في حالة مقاومة مستمرة.', uz: '' },
    { n: '551-22', ar: 'هي دخلت غرفتها ووضعت على الباتيفون أسطوانة وراحت تخلع ثيابها استعدادا للنوم.', uz: '' },
    { n: '551-23', ar: 'استمرت الطالبة تحدق في الصور واحدة تلو الأخرى.', uz: '' },
    { n: '551-23b', ar: 'في كل وجه ترى وجه صديقها ولم تتمكن من مواصلة الاستعراض فصفقت الألبوم بعنف وعادت إلى سريرها.', uz: '' },
    { n: '551-24', ar: 'لقد قرر ابني بناء مستقبله في الجيش أما هذه الأسرة فيكفيها ضابط واحد.', uz: '' },
    { n: '551-25', ar: 'الجثة موجودة في مستشفى الطب الشرعي وعليكم التحقق من هوية القتيل قبل اتخاذ الإجراءات القانونية.', uz: '' },
    { n: '551-26', ar: 'حتى أسوأ عملاء السلطة لم يجرؤوا على الإعراب عن استنكارهم.', uz: '' },
    { n: '551-27', ar: 'في الزاوية البعيدة وداد منكبة على بعض المراجع لاستكمال دراستها عن «هملت».', uz: '' },
    { n: '551-28', ar: 'حاولت الطالبة استعادة حالتها السابقة ولكن لم تتمكن.', uz: '' },
    // 555-mashq
    { n: '555', ar: 'نظرت إليه سوسن بعينين مغرورقتين بالدموع وقالت بشجاعة.', uz: '' },
    // Yigirmanchi matn: سمرقند
    { n: 'm20-1', ar: 'سمرقند واحدة من أكبر مدن جمهوريتنا الأوزبكية المشمسة.', uz: '' },
    { n: 'm20-2', ar: 'وفي قرننا الحالي أصبحت سمرقند مركزا ضخما للثقافة المعاصرة والعلوم المتطورة وذلك لوجود العديد من المؤسسات العلمية مثل جامعة سمرقند والمعاهد العلمية المختلفة والمؤسسات الثقافية العديدة.', uz: '' },
    { n: 'm20-3', ar: 'سمرقند هي من أقدم مدن آسيا الوسطى وكثير من الأحداث التاريخية العظيمة مرتبطة باسم هذه المدينة العريقة.', uz: '' },
    { n: 'm20-4', ar: 'وقد مر على أرض هذه المدينة فرسان الإسكندر المقدوني والفاتحون العرب.', uz: '' },
    { n: 'm20-5', ar: 'كما شهدت هذه المدينة الهجوم المغولي الوحشي بقيادة جنكيزخان وهو هدم المدينة تهديما تاما.', uz: '' },
    { n: 'm20-6', ar: 'ولكن في عهد الأمير تيمور تمت إعادة بناء سمرقند ثم أصبحت عاصمة للسلطنة التيمورية.', uz: '' },
    { n: 'm20-7', ar: 'كما بنيت في ذلك العهد المساجد والمدارس والقاعات.', uz: '' },
    { n: 'm20-8', ar: 'زين هذه البنايات المهندسون المعماريون بأفخم وأجمل النقوش والزخارف.', uz: '' },
    { n: 'm20-9', ar: 'كذلك تطورت الثقافات والعلوم وذلك بسبب تأسيس المراكز العلمية والثقافية المختلفة.', uz: '' },
    { n: 'm20-10', ar: 'ولقد اشتهرت سمرقند في العالم بآثارها المعمارية الرائعة.', uz: '' },
    { n: 'm20-11', ar: 'وخير دليل على هذه الآثار هي مدرسة بيبي خانيم و«كور أمير» وهو ضريح الأمير تيمور ومرصد أولوغبيك وهو عالم فلكي مشهور وحفيد الأمير تيمور ومجموعة ريغيستان المعمارية إلى آخره.', uz: '' },
    { n: 'm20-12', ar: 'وما زالت تلفت هذه الآثار المعمارية انتباه السياح حتى الآن.', uz: '' },
    { n: 'm20-13', ar: 'وفي عهد السلطنة التيمورية عاش الشاعر الأوزبكي العبقري عليشير نوائي في سمرقند وتعلم فيها وكتب كثيرا من مؤلفاته هناك.', uz: '' },
    { n: 'm20-14', ar: 'وحاليا تهتم الدولة اهتماما بالغا للمحافظة على الآثار التاريخية الموجودة في سمرقند.', uz: '' },
    { n: 'm20-15', ar: 'ولا تزال حتى الآن إعادة ترميم معظم الآثار المعمارية على أيدي الخبراء والمهندسين المعماريين المهرة.', uz: '' },
    { n: 'm20-16', ar: 'كما يواصل سكان مدينة سمرقند عملهم المستمر لتزويد المدينة بكل وسائل الراحة.', uz: '' },
    // 557-mashq (matn bo'yicha savollar)
    { n: '557-1', ar: 'أين تقع مدينة سمرقند؟', uz: '' },
    { n: '557-2', ar: 'بأي سبب أصبحت سمرقند مركزا للثقافة المعاصرة والعلوم المتطورة؟', uz: '' },
    { n: '557-3', ar: 'أية أحداث تاريخية مرتبطة باسم هذه المدينة؟', uz: '' },
    { n: '557-4', ar: 'متى تمت إعادة بناء مدينة سمرقند ومن قام بإعادتها؟', uz: '' },
    { n: '557-5', ar: 'متى بنيت أشهر وأفخم آثار سمرقند المعمارية؟', uz: '' },
    { n: '557-6', ar: 'ما هي أجمل وأضخم آثارها المعمارية؟', uz: '' },
    { n: '557-7', ar: 'من قام بتطوير العلوم المختلفة والثقافة؟', uz: '' },
    { n: '557-8', ar: 'من هو أولوغبيك؟', uz: '' },
    { n: '557-9', ar: 'هل عاش شاعرنا العظيم عليشير نوائي في سمرقند؟', uz: '' },
    { n: '557-10', ar: 'من هو الأمير تيمور وما هو دوره في ازدهار العلوم والثقافة في سمرقند؟', uz: '' },
    { n: '557-11', ar: 'هل تهتم دولتنا الآن للمحافظة على الآثار التاريخية في سمرقند؟', uz: '' },
    { n: '557-12', ar: 'ماذا يفعلون لإعادة ترميم هذه الآثار؟', uz: '' }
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
const izoh = g => `<div style="font-size:11.5px;color:var(--ink-soft);font-weight:700;margin-top:8px">${/^d/.test(g.n) ? g.n.slice(1).split('-')[0] + '-mashq, suhbat' : /^m/.test(g.n) ? 'Yigirmanchi matn' : g.n.split('-')[0] + '-mashq'}</div>`;

function savolChiz() {
  const q = S.sv[S.i]; let h = boshi();
  if (q.tur === 'tuzish') {
    q.tanlangan = []; q.qolgan = aralash(q.tok.map((w, i) => ({ w, i })));
    // tasodifan to'g'ri tartibda chiqib qolmasin
    if (q.qolgan.every((x, i) => x.i === i) && q.tok.length > 1) q.qolgan.reverse();
    h += `<div class="gp-kart"><div class="q-label">So‘zlarni to‘g‘ri tartibda bosing</div>${q.g.uz ? `<div class="gp-uz">${esc(q.g.uz)}</div>` : ''}</div>
      <div class="gp-javob" id="gpJavob"></div><div class="gp-tanla" id="gpTanla"></div>
      <button class="submit-btn" id="gpTekshir" onclick="auGpTekshir()" disabled>Tekshirish</button>`;
  } else if (q.tur === 'boshjoy') {
    const bosh = almashtir(q.g.ar, q.i, q.bg + '\u0000');
    h += `<div class="gp-kart"><div class="q-label">Bo‘sh joyga mos so‘zni tanlang</div>
      <div class="gp-ar">${esc(bosh).replace('\u0000', '<span class="bo">؟</span>')}</div>${q.g.uz ? `<div class="gp-uz" style="margin-top:8px">${esc(q.g.uz)}</div>` : ''}${izoh(q.g)}</div>
      <div class="choices">${q.var.map((v, k) => `<button class="choice" data-k="${k}" onclick="auGpTanla(${k})"><span class="ar">${esc(v)}</span></button>`).join('')}</div>`;
  } else if (q.tur === 'tarjima') {
    h += `<div class="gp-kart"><div class="q-label">Shu gapning arabchasini toping</div><div class="gp-uz">${esc(q.g.uz)}</div></div>
      <div class="choices gp-ch">${q.var.map((v, k) => `<button class="choice" data-k="${k}" onclick="auGpTanla(${k})"><div class="gp-ar">${esc(v)}</div></button>`).join('')}</div>`;
  } else if (q.tur === 'tf') {
    h += `<div class="gp-kart"><div class="q-label">Tarjima to‘g‘rimi?</div><div class="gp-ar" id="gpTfAr">${esc(q.ar)}</div>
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
    `<div class="gp-xato"><small>${q.g.n}</small><div class="gp-ar">${esc(q.tur === 'tuzish' ? q.ar : q.g.ar)}</div>${q.g.uz ? `<div class="gp-uz" style="font-size:14px">${esc(q.g.uz)}</div>` : ''}</div>`).join('') + '</div>';
  $('gpIchi').innerHTML = h; window.scrollTo(0, 0);
};

// sinov uchun
window.auGaplarIch = { savollar, variantlar, oxshash, tuzishBolaklar, sozlar, norm };

if (document.readyState !== 'loading') { ekranQur(); window.auGaplarKarta(); }
else document.addEventListener('DOMContentLoaded', () => { ekranQur(); window.auGaplarKarta(); });
})();
