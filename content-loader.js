(function(){
  // MADINA AGRO must always be present in the Firestore companies merge,
  // even if the saved content/main document predates it (or has url:"").
  // companies is keyed by id, so assigning companies.agro can never duplicate it.
  var AGRO={
    en:'MADINA AGRO',
    bn:'মাদিনা এগ্রো',
    tagline:'AGRICULTURE & FARMING',
    short:'বীজ, সার, ফিশারি ও গরুর খামার',
    text:'বীজ, সার, ফিশারি ও গরুর খামার—কৃষকের জন্য পণ্য, পরামর্শ আর অর্ডারের সুবিধা এক জায়গায়।',
    svc:'বীজ ও সার, ফিশারি, গরুর খামার, কৃষি পরামর্শ',
    url:'https://madina-agro.github.io/'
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
    data.companies=cos;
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
