(function(){
  // MADIBA AGRO must always be present in the Firestore companies merge,
  // even if the saved content/main document predates it (or has url:"").
  // companies is keyed by id, so assigning companies.agro can never duplicate it.
  var AGRO={
    en:'MADIBA AGRO',
    bn:'মাদিবা এগ্রো',
    tagline:'AGRICULTURE & FARMING',
    short:'বীজ, সার, ফিশারি ও গরুর খামার',
    text:'বীজ, সার, ফিশারি ও গরুর খামার—কৃষকের জন্য পণ্য, পরামর্শ আর অর্ডারের সুবিধা এক জায়গায়।',
    svc:'বীজ ও সার, ফিশারি, গরুর খামার, কৃষি পরামর্শ',
    url:'https://madina-agro.github.io/'
  };
  var SHOP={
    en:'MADIBA STORE', bn:'মাদিবা স্টোর', tagline:'E-COMMERCE',
    short:'অনলাইন শপিং — www.madiba.store',
    text:'মানসম্মত পণ্য অনলাইনে অর্ডার করে ঘরে বসে পাওয়ার সুবিধা—ক্যাশ অন ডেলিভারি ও bKash পেমেন্টসহ মাদিবা স্টোর।',
    svc:'ফ্যাশন ও পোশাক, স্কিন কেয়ার, মা ও শিশু, ক্যাশ অন ডেলিভারি',
    fact:'<b>www.madiba.store</b> অনলাইন শপ',
    url:'https://madiba.store'
  };
  function withAgro(data){
    if(!data||typeof data!=='object'||Array.isArray(data)) data={};
    var cos=data.companies;
    if(Array.isArray(cos)){
      // Defensive: collapse an array form into the id-keyed object the
      // renderer expects, dropping duplicate ids (first entry wins).
      var byId={};
      cos.forEach(function(c){
        if(c&&typeof c==='object'&&c.id&&!byId[c.id]) byId[c.id]=c;
      });
      cos=byId;
    }
    if(!cos||typeof cos!=='object') cos={};
    var agro=(cos.agro&&typeof cos.agro==='object'&&!Array.isArray(cos.agro))?cos.agro:{};
    // Keep any non-empty admin-edited fields; fill blanks from defaults.
    Object.keys(AGRO).forEach(function(k){
      if(!agro[k]||(typeof agro[k]==='string'&&!agro[k].trim())) agro[k]=AGRO[k];
    });
    agro.url=AGRO.url; // canonical live link, never blank/"Coming soon"
    cos.agro=agro;
    // Madiba Store rebrand is canonical: old Firestore shop fields
    // (Khuchra Bazar name/url/images) must never override it.
    var shop=(cos.shop&&typeof cos.shop==='object'&&!Array.isArray(cos.shop))?cos.shop:{};
    Object.keys(SHOP).forEach(function(k){ shop[k]=SHOP[k]; });
    delete shop.logo; delete shop.banner; delete shop.logo2;
    cos.shop=shop;
    // Madina News animated logo is canonical in index.html (2026-12-20):
    // old Firestore/cache MN logo must never override it.
    var news=(cos.news&&typeof cos.news==='object'&&!Array.isArray(cos.news))?cos.news:{};
    delete news.logo; delete news.banner; delete news.logo2;
    cos.news=news;
    data.companies=cos;
    // Madiba rename is canonical (2026-12-20): old Firestore/cache names
    // must never override it. MADINA NEWS / মাদিনা নিউজ keep their name.
    function rename(s){
      return s
        .replace(/MADINA(?! NEWS)/g,'MADIBA')
        .replace(/Madina(?! News)/g,'Madiba')
        .replace(/মাদিনা অ্যাগ্রো/g,'মাদিবা এগ্রো')
        .replace(/মাদিনা(?! নিউজ)/g,'মাদিবা');
    }
    Object.keys(cos).forEach(function(id){
      var c=cos[id];
      if(c&&typeof c==='object') Object.keys(c).forEach(function(k){
        if(typeof c[k]==='string'&&!/^https?:/.test(c[k])) c[k]=rename(c[k]);
      });
    });
    if(data.texts&&typeof data.texts==='object'){
      Object.keys(data.texts).forEach(function(k){
        if(typeof data.texts[k]==='string'){
          data.texts[k]=rename(data.texts[k]
            .replace(/khuchrabazaronline@gmail\.com/gi,'info@madiba.store')
            .replace(/KHUCHRA BAZAR( ONLINE)?/gi,'MADIBA STORE')
            .replace(/খুচরা বাজার অনলাইন/g,'মাদিবা স্টোর')
            .replace(/খুচরা বাজার/g,'মাদিবা স্টোর'));
        }
      });
    }
    return data;
  }
  try{
    var cached=localStorage.getItem('madina-group-content');
    window.__MG=withAgro(cached?JSON.parse(cached):null);
  }catch(e){
    window.__MG=withAgro(null);
  }
  fetch('https://firestore.googleapis.com/v1/projects/madina-group-bd/databases/(default)/documents/content/main?key=AIzaSyCC22HjxJJ2dXqQ0YckfWag43NzdQYR9xM')
    .then(function(r){return r.ok?r.json():null})
    .then(function(doc){
      if(!doc||!doc.fields||!doc.fields.json||!doc.fields.json.stringValue) return;
      var fresh;
      try{
        // Normalize before comparing/storing so the cached copy already
        // contains agro and the next fetch compares equal (no reload loop).
        fresh=JSON.stringify(withAgro(JSON.parse(doc.fields.json.stringValue)));
      }catch(e){ return; }
      var old=null;
      try{old=localStorage.getItem('madina-group-content')}catch(e){}
      if(fresh!==old){
        try{localStorage.setItem('madina-group-content',fresh)}catch(e){}
        if(!sessionStorage.getItem('mg-reloaded')){sessionStorage.setItem('mg-reloaded','1');location.reload()}
      }
    }).catch(function(){});
})();
