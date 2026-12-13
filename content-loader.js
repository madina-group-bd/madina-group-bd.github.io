(function(){
  try{
    var cached=localStorage.getItem('madina-group-content');
    if(cached) window.__MG=JSON.parse(cached);
  }catch(e){}
  fetch('https://firestore.googleapis.com/v1/projects/madina-group-bd/databases/(default)/documents/content/main?key=AIzaSyCC22HjxJJ2dXqQ0YckfWag43NzdQYR9xM')
    .then(function(r){return r.ok?r.json():null})
    .then(function(doc){
      if(!doc||!doc.fields||!doc.fields.json||!doc.fields.json.stringValue) return;
      var fresh=doc.fields.json.stringValue,old=null;
      try{old=localStorage.getItem('madina-group-content')}catch(e){}
      if(fresh!==old){
        try{localStorage.setItem('madina-group-content',fresh)}catch(e){}
        if(!sessionStorage.getItem('mg-reloaded')){sessionStorage.setItem('mg-reloaded','1');location.reload()}
      }
    }).catch(function(){});
})();
