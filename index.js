const products = [
    {
        id: 1,
        title: "سيروم النضارة الذهبي",
        category: "سيروم مستهدف",
        description: "سيروم فاخر غني بالفيتامينات والمعادن النادرة التي تعمل على تجديد خلايا البشرة بعمق، مما يمنحك إشراقة فورية ونعومة كالحرير.",
        function: "يعمل على توحيد لون البشرة، تقليل الخطوط الدقيقة، وتحفيز إنتاج الكولاجين الطبيعي للهالات السوداء وعلامات الإجهاد.",
        ingredients: ["فيتامين C", "حمض الهيالورونيك", "ذهب عيار 24", "نياسيناميد"],
        image: "assets/serum.png"
    },
    {
        id: 2,
        title: "كريم الترطيب الفائق",
        category: "مرطب يومي",
        description: "كريم مرطب غني بقوام مخملي يغذي البشرة الجافة ويحبس الرطوبة لمدة 24 ساعة، مثالي لجميع أنواع البشرة وخاصة الحساسة.",
        function: "يصلح حاجز البشرة الطبيعي، يمنع الجفاف، ويوفر حماية ضد العوامل البيئية الضارة مع ملمس غير دهني.",
        ingredients: ["سيراميد", "زبدة الشيا", "خلاصة الألوفيرا", "فيتامين E"],
        image: "assets/cream.png"
    },
    {
        id: 3,
        title: "منظف الرغوة النباتي",
        category: "منظف بشرة",
        description: "منظف لطيف للغاية يزيل الشوائب والمكياج دون تجريد البشرة من زيوتها الأساسية، غني بخلاصات نباتية مهدئة.",
        function: "تنظيف المسام بعمق، تقليل الاحمرار والتهيج، وتوازن إفراز الدهون في البشرة الدهنية والمختلطة.",
        ingredients: ["زيت شجرة الشاي", "خلاصة البابونج", "حمض الساليسيليك", "ماء الورد"],
        image: "assets/cleanser.png"
    },
    {
        id: 4,
        title: "واقي الشمس المتطور",
        category: "حماية من الشمس",
        description: "درع حماية متطور بمعامل SPF 50+ يحمي بشرتك من الأشعة فوق البنفسجية UVA/UVB دون ترك أي أثر أبيض أو لمعان غير مرغوب فيه.",
        function: "منع التصبغات الناتجة عن الشمس، حماية الحمض النووي للبشرة من التلف، ومقاومة الماء والتعرق.",
        ingredients: ["أكسيد الزنك", "مضادات أكسدة", "خلاصة الشاي الأخضر", "مرشحات كيميائية آمنة"],
        image: "assets/sunscreen.png"
    },
    {
        id: 5,
        title: "مقشر القهوة المركز",
        category: "مقشر للجسم",
        description: "مقشر طبيعي يجمع بين حبيبات القهوة العضوية والسكر البني لإزالة خلايا الجلد الميتة وتنشيط الدورة الدموية.",
        function: "ينعم البشرة الخشنة، يقلل من ظهور السيلوليت، ويترك الجسم برائحة القهوة المنعشة والملمس الناعم.",
        ingredients: ["بن عضوي", "سكر بني", "زيت جوز الهند", "خلاصة الفانيليا"],
        image: "assets/scrub.png"
    },
    {
        id: 6,
        title: "زيت الليل للإصلاح",
        category: "عناية ليلية",
        description: "مزيج غني من الزيوت النباتية المعصورة على البارد تعمل أثناء نومك على إصلاح البشرة وإعادة حيويتها.",
        function: "تغذية عميقة للبشرة المجهدة، تهدئة الالتهابات، ومنحك بشرة مشرقة ومشدودة عند الاستيقاظ.",
        ingredients: ["زيت اللافندر", "زيت الأرجان", "زيت الورد", "سكوالان"],
        image: "assets/night_oil.png"
    },
    {
        id: 7,
        title: "كريم العين بالكافيين",
        category: "عناية بالعين",
        description: "تركيبة خفيفة وسريعة الامتصاص مخصصة للمنطقة الرقيقة حول العينين، غنية بالكافيين لتقليل الانتفاخ.",
        function: "الهالات السوداء، تقليل الانتفاخات الصباحية، وتنعيم الخطوط الدقيقة حول العين.",
        ingredients: ["كافيين", "ببتيدات", "حمض الهيالورونيك", "خلاصة الخيار"],
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "قناع الفحم المنقي",
        category: "قناع بشرة",
        description: "قناع طيني قوي يسحب السموم والأتربة من أعماق المسام، مما يترك البشرة نظيفة تماماً ومنتعشة.",
        function: "تنظيف المسام المسدودة، تقليل الرؤوس السوداء، وامتصاص الدهون الزائدة دون جفاف.",
        ingredients: ["فحم نشط", "طين الكاولين", "زيت شجرة الشاي", "جلسرين"],
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        title: "مرطب الشفاه المخملي",
        category: "عناية بالشفاه",
        description: "بلسم شفاه غني بالزبدات الطبيعية يمنحك ترطيباً يدوم طويلاً مع لمسة لمعان طبيعية ورائحة فواكه خفيفة.",
        function: "علاج تشقق الشفاه، حمايتها من البرد والجفاف، ومنحها مظهراً ممتلئاً وصحياً.",
        ingredients: ["زبدة الكاكاو", "شمع النحل", "زيت اللوز الحلو", "نكهة التوت"],
        image: "https://images.unsplash.com/photo-1616161560417-66d4db5892ec?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        title: "لوشن الجسم بفيتامين E",
        category: "ترطيب الجسم",
        description: "لوشن يومي خفيف وسريع الامتصاص يغمر بشرتك بالترطيب العميق ويحميها من الجذور الحرة.",
        function: "ترطيب الجسم بالكامل، تحسين مرونة الجلد، وحمايته من علامات التمدد والجفاف المستمر.",
        ingredients: ["فيتامين E", "أوميجا 3", "زبدة المانجو", "جلسرين نباتي"],
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    }
];


const productGrid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');

// Render Cards
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="card" onclick="openProduct(${product.id})">
            <div class="card-img">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="card-content">
                <span class="card-tag">${product.category}</span>
                <h3 class="card-title">${product.title}</h3>
                <p class="card-desc">${product.description.substring(0, 80)}...</p>
                <button class="btn-details">عرض التفاصيل</button>
            </div>
        </div>
    `).join('');
}

// Open Modal
window.openProduct = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('mTitle').innerText = product.title;
    document.getElementById('mCategory').innerText = product.category;
    document.getElementById('mDesc').innerText = product.description;
    document.getElementById('mFunction').innerText = product.function;
    document.getElementById('mImage').src = product.image;
    
    const ingredientsContainer = document.getElementById('mIngredients');
    ingredientsContainer.innerHTML = product.ingredients.map(ing => `
        <span class="ingredient-item">${ing}</span>
    `).join('');

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
};

// Close Modal
closeModal.onclick = function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// Initialize
renderProducts();
