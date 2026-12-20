(function(){
  if(location.hash==='#admin'){ location.replace('admin.html'); return; }
  var a=document.createElement('a');
  a.href='admin.html'; a.textContent='MADIBA GROUP';
  a.style.cssText='position:fixed;right:14px;bottom:14px;z-index:99999;background:#f5b301;color:#10233f;padding:12px 20px;border-radius:999px;font-family:sans-serif;font-weight:800;font-size:15px;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.35)';
  document.body.appendChild(a);
  if(window.__MG&&window.__MG.texts){
    document.querySelectorAll('[data-edit]').forEach(function(el){
      var v=window.__MG.texts[el.getAttribute('data-edit')];
      if(v) el.textContent=v;
    });
  }
  try{
    var firebaseConfig = {"apiKey": "AIzaSyCC22HjxJJ2dXqQ0YckfWag43NzdQYR9xM", "authDomain": "madina-group-bd.firebaseapp.com", "projectId": "madina-group-bd", "storageBucket": "madina-group-bd.firebasestorage.app", "messagingSenderId": "950262233586", "appId": "1:950262233586:web:77685c8619fcaf4cd0936b"};
    if(!window.firebase) return;
    if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    var db=firebase.firestore();
    var form=document.getElementById('cform');
    if(form){
      form.addEventListener('submit',function(){
        var v=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
        if(!v('cname')||!v('cmsg')) return;
        db.collection('submissions').add({
          type:v('cco')||'যোগাযোগ', name:v('cname'), phone:v('cphone'),
          message:v('cmsg'),
          createdAt:firebase.firestore.FieldValue.serverTimestamp()
        }).catch(function(){});
      });
    }
  }catch(e){}
})();
