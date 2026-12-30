(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const paths = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    game:'<path d="M7 7h10c3 0 5 8 4 11-1 2-3 1-5-2H8c-2 3-4 4-5 2C2 15 4 7 7 7z"/><path d="M8 9v5m-2.5-2.5h5m5-1h.1m2 3h.1"/>',
    chat:'<path d="M20 11a8 8 0 0 1-8 8H6l-3 2 1-6a8 8 0 1 1 16-4z"/>',
    tools:'<path d="M14 5a6 6 0 0 0-7 8l-4 4 4 4 5-5a6 6 0 0 0 7-8l-4 4-3-3z"/>',
    file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 13h7m-7 4h7"/>',
    link:'<path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    share:'<path d="M12 15V3m-4 4 4-4 4 4M5 12v8h14v-8"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name] || paths.folder)+'</svg>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const colors = [
    ['#e9ddff','#6546a2'],['#ffe0d4','#a54d32'],['#d3eee4','#23745b'],
    ['#dce8ff','#405f9e'],['#fbe9b5','#866322'],['#f8ddeb','#9d4374']
  ];
  const initial = () => ({
    folders:[
      {id:'games',name:'Games',icon:'game',color:0},
      {id:'social',name:'Social',icon:'chat',color:1},
      {id:'tools',name:'Tools',icon:'tools',color:2}
    ],
    apps:[
      {id:'yt',name:'YouTube',url:'https://www.youtube.com',folder:'social'},
      {id:'maps',name:'Google Maps',url:'https://maps.google.com',folder:'tools'},
      {id:'chess',name:'Chess.com',url:'https://www.chess.com',folder:'games'}
    ]
  });
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
  let data;
  try { data = JSON.parse(localStorage.getItem('daniel-workspace')) || initial(); }
  catch { data = initial(); }
  let daniel = localStorage.getItem('daniel-profile') === 'Daniel';
  let view = 'apps', folderId = '', installPrompt, fileCache = [], toastTimer;
  const save = () => localStorage.setItem('daniel-workspace', JSON.stringify(data));
  const notify = msg => { $('toast').textContent=msg; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3000); };
  const closeMenu = () => { $('sidebar').classList.remove('open'); $('scrim').hidden=true; $('menuButton').setAttribute('aria-expanded','false'); };
  const go = (v,id='') => { view=v; folderId=id; closeMenu(); render(); window.scrollTo(0,0); };
  const tone = n => colors[n % colors.length] || colors[0];
  const folderTile = f => {
    const c=tone(f.color), count=data.apps.filter(a=>a.folder===f.id).length;
    return '<button class="folder-card" data-folder="'+esc(f.id)+'"><span class="folder-icon" style="background:'+c[0]+';color:'+c[1]+'">'+icon(f.icon)+'</span><span class="arrow">↗</span><strong>'+esc(f.name)+'</strong><small>'+count+' shortcut'+(count===1?'':'s')+'</small></button>';
  };
  const appTile = a => {
    const f=data.folders.find(x=>x.id===a.folder), c=tone(f?.color || 0);
    return '<button class="shortcut" data-app="'+esc(a.id)+'"><span class="tile" style="background:'+c[0]+';color:'+c[1]+'">'+esc(a.name.slice(0,1).toUpperCase())+'</span><span><strong>'+esc(a.name)+'</strong><small>'+esc(f?.name || 'Shortcut')+'</small></span></button>';
  };
  const art = '<svg class="hero-art" viewBox="0 0 330 250" aria-hidden="true"><defs><linearGradient id="artf" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ffac8c"/><stop offset="1" stop-color="#fa7057"/></linearGradient></defs><circle cx="180" cy="120" r="103" fill="none" stroke="#69718c" stroke-width="1"/><circle cx="180" cy="120" r="82" fill="none" stroke="#59637e" stroke-width="1" stroke-dasharray="4 6"/><g transform="rotate(-12 160 120)"><rect x="91" y="54" width="118" height="115" rx="15" fill="#8f9cce"/><rect x="105" y="67" width="90" height="9" rx="4" fill="#b9c5ef"/><rect x="105" y="84" width="61" height="7" rx="3" fill="#b9c5ef"/></g><g transform="rotate(8 180 140)"><path d="M88 105q0-12 12-12h49l15 15h65q12 0 12 12v61q0 13-13 13H101q-13 0-13-13z" fill="#d85845"/><path d="M88 120q0-12 12-12h129q12 0 12 12l-9 60q-2 12-15 12h-105q-13 0-16-12z" fill="url(#artf)"/><path d="M112 122h102" stroke="#ffc4ac" stroke-width="4" stroke-linecap="round"/></g><g fill="#ffb69c"><path d="M260 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="68" cy="91" r="4"/><circle cx="268" cy="167" r="3"/></g></svg>';
  function nav() {
    const entries=[['overview','grid','Overview'],['apps','link','All shortcuts'],['files','file','File library']];
    $('mainNav').innerHTML=entries.map(([v,i,n])=>'<button data-view="'+v+'" class="'+(view===v?'active':'')+'">'+icon(i)+n+'</button>').join('');
    $('folderNav').innerHTML=data.folders.map(f=>'<button data-folder="'+esc(f.id)+'" class="'+(view==='folder'&&folderId===f.id?'active':'')+'">'+icon(f.icon)+esc(f.name)+'</button>').join('') || '<p class="muted">No folders yet.</p>';
    $('profileName').textContent=$('headerName').textContent=daniel?'Daniel':'Guest';
    $('profileStatus').textContent=daniel?'Remembered on this browser':'Local profile';
  }
  const section = (title,sub,action,button) => '<div class="section-head"><div><h2>'+title+'</h2><p>'+sub+'</p></div>'+(action?'<button class="text-button" data-action="'+action+'">'+button+'</button>':'')+'</div>';
  const notice = '<div class="notice">Shortcuts open websites in your browser. Your phone controls installed apps and device storage. Daniel APPS cannot move or uninstall phone apps.</div>';
  function render() {
    nav();
    const f=data.folders.find(x=>x.id===folderId);
    $('crumb').textContent=view==='overview'?'Overview':view==='apps'?'All shortcuts':view==='files'?'File library':f?.name || 'Folder';
    let html='';
    if(view==='overview') {
      html='<section class="hero"><div class="hero-copy"><div class="eyebrow">Your personal workspace</div><h1>Daniel APPS</h1><p>Keep your favorite shortcuts and files together in one tidy space.</p><div class="actions"><button class="primary" data-action="folder">+ New folder</button><button class="secondary" data-action="import">Import files</button></div></div>'+art+'</section>';
      html+=section('Folders','Your collections at a glance','folder','+ Add folder')+'<div class="folder-grid">'+(data.folders.map(folderTile).join('') || '<div class="empty">Create your first folder.</div>')+'</div>';
      html+=section('Shortcuts','Open your saved web apps','apps','View all →')+'<div class="shortcut-grid">'+(data.apps.slice(0,6).map(appTile).join('') || '<div class="empty">No shortcuts yet.</div>')+'</div>';
      html+=notice;
    } else if(view==='apps'||view==='folder') {
      const list=view==='folder'?data.apps.filter(a=>a.folder===folderId):data.apps;
      html='<div class="page-head"><div><h1 class="page-title">'+esc(view==='folder'?f?.name || 'Folder':'All shortcuts')+'</h1><p class="subtext">Your saved web app links</p></div><button class="primary" data-action="app">+ Add shortcut</button></div>';
      if(view==='folder'&&f) html+='<button class="text-button" data-action="edit-folder">Edit folder</button>';
      html+='<input class="search" id="search" placeholder="Search shortcuts" aria-label="Search shortcuts"><div class="shortcut-grid" id="appGrid">'+(list.map(appTile).join('') || '<div class="empty">No shortcuts here yet.</div>')+'</div>'+notice;
    } else if(view==='files') {
      html='<div class="page-head"><div><h1 class="page-title">File library</h1><p class="subtext">Files saved in this browser on this device</p></div><button class="primary" data-action="import">+ Import files</button></div>';
      html+='<div class="file-list">'+(fileCache.map(fileRow).join('') || '<div class="empty">No files yet. Import PDFs, photos or other files to keep them here.</div>')+'</div><div class="notice">Share a file using your phone’s share menu, or download it to send manually. Sharing availability depends on your browser and device.</div>';
    }
    $('content').innerHTML=html;
    if($('search')) $('search').addEventListener('input', e=>{
      const q=e.target.value.toLowerCase();
      const list=data.apps.filter(a=>(view!=='folder'||a.folder===folderId)&&a.name.toLowerCase().includes(q));
      $('appGrid').innerHTML=list.map(appTile).join('')||'<div class="empty">No matching shortcuts.</div>';
    });
  }
  function fileRow(f) {
    return '<div class="file-row"><span class="folder-icon" style="background:#dce8ff;color:#405f9e;margin:0">'+icon('file')+'</span><div class="file-info"><strong>'+esc(f.name)+'</strong><small>'+formatSize(f.size)+'</small></div><button class="secondary" data-share="'+esc(f.id)+'">Share</button><button class="quiet" data-file="'+esc(f.id)+'" aria-label="File options">···</button></div>';
  }
  function formatSize(n) { return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB'; }
  function modal(title,body,actions,submit) {
    $('dialogTitle').textContent=title; $('dialogBody').innerHTML=body; $('dialogError').textContent='';
    $('dialogActions').innerHTML=actions;
    $('dialogForm').onsubmit=async e=>{e.preventDefault(); try { await submit(new FormData(e.target)); } catch(err) { $('dialogError').textContent=err.message || 'Could not complete this action.'; }};
    $('dialog').showModal();
  }
  const finish = () => { $('dialog').close(); render(); };
  const submitBtn = label => '<button class="primary" type="submit">'+label+'</button>';
  const field = (label,name,value='',extra='') => '<label class="field">'+label+'<input name="'+name+'" value="'+esc(value)+'" '+extra+'></label>';
  function needDaniel() { if(daniel) return true; profile(); notify('Choose Daniel to manage folders and shortcuts.'); return false; }
  function profile() {
    if(daniel) {
      modal('Daniel profile','<p class="muted">Daniel is remembered on this browser.</p>',submitBtn('Switch to guest'),()=>{daniel=false;localStorage.removeItem('daniel-profile');finish();notify('Switched to guest');});
    } else {
      modal('Are you Daniel?','<p class="muted">Choose a profile and enter its local code.</p><label class="field">Your profile<select name="choice"><option value="daniel">Yes, I am Daniel</option><option value="guest">No, I am a guest</option></select></label><div id="guestCode">'+field('Profile code','code','','type="password" required autocomplete="off"')+'</div>',submitBtn('Continue'),fd=>{
        if(fd.get('choice')==='guest') { if(fd.get('code')!=='1230') throw Error('Enter the guest code to continue.'); finish();notify('Guest profile selected');return; }
        if(fd.get('code')!=='dodo123') throw Error('Enter the Daniel code to continue.');
        daniel=true;localStorage.setItem('daniel-profile','Daniel');finish();notify('Daniel remembered on this browser');
      });
    }
  }
  function folderForm(edit=false) {
    if(!needDaniel()) return;
    const f=edit?data.folders.find(x=>x.id===folderId):null;
    let color=f?.color ?? 0;
    modal(f?'Edit folder':'New folder',field('Folder name','name',f?.name || '','required maxlength="40"')+
      '<label class="field">Folder type<select name="icon">'+[['folder','Folder'],['game','Games'],['chat','Social'],['tools','Tools'],['file','Documents']].map(([v,n])=>'<option value="'+v+'" '+(f?.icon===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
      '<div class="field">Color<div class="palette">'+colors.map((c,i)=>'<button type="button" class="swatch '+(i===color?'selected':'')+'" data-color="'+i+'" aria-label="Color '+(i+1)+'" style="background:'+c[0]+'"></button>').join('')+'</div></div>',
      (f?'<button class="danger" type="button" id="deleteFolder">Delete folder</button>':'')+submitBtn('Save'),fd=>{
        const name=String(fd.get('name')).trim(); if(!name) throw Error('Enter a folder name.');
        if(f) Object.assign(f,{name,icon:fd.get('icon'),color}); else data.folders.push({id:uid(),name,icon:fd.get('icon'),color});
        save();finish();notify('Folder saved');
      });
    $('dialogBody').querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{color=Number(b.dataset.color);$('dialogBody').querySelectorAll('[data-color]').forEach(x=>x.classList.toggle('selected',x===b));});
    if(f) $('deleteFolder').onclick=()=>{if(!confirm('Delete this folder and its shortcuts?'))return;data.folders=data.folders.filter(x=>x.id!==f.id);data.apps=data.apps.filter(x=>x.folder!==f.id);save();$('dialog').close();go('overview');};
  }
  function appForm(existing) {
    if(!needDaniel()) return;
    if(!data.folders.length) {folderForm();return;}
    const selected=existing?.folder || (view==='folder'?folderId:data.folders[0].id);
    modal(existing?'Edit shortcut':'Add shortcut',field('Name','name',existing?.name || '','required maxlength="40"')+field('Website URL','url',existing?.url || '','required type="url" placeholder="https://example.com"')+
      '<label class="field">Folder<select name="folder">'+data.folders.map(f=>'<option value="'+esc(f.id)+'" '+(f.id===selected?'selected':'')+'>'+esc(f.name)+'</option>').join('')+'</select></label>',
      (existing?'<button type="button" class="danger" id="deleteApp">Remove</button>':'')+submitBtn('Save'),fd=>{
        const name=String(fd.get('name')).trim(); let url;
        try {url=new URL(String(fd.get('url')));} catch {throw Error('Enter a valid website URL.');}
        if(!name || url.protocol!=='https:') throw Error('Enter a name and an HTTPS website URL.');
        const item={id:existing?.id || uid(),name,url:url.href,folder:fd.get('folder')};
        if(existing) Object.assign(existing,item); else data.apps.push(item);
        save();finish();notify('Shortcut saved');
      });
    if(existing) $('deleteApp').onclick=()=>{data.apps=data.apps.filter(x=>x.id!==existing.id);save();finish();};
  }
  function openApp(id) {
    const a=data.apps.find(x=>x.id===id); if(!a)return;
    modal(a.name,'<p class="muted">'+esc(a.url)+'</p>',(daniel?'<button type="button" class="secondary" id="editApp">Edit</button>':'')+'<a class="primary" href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Open website ↗</a>',()=>{});
    if(daniel) $('editApp').onclick=()=>{$('dialog').close();appForm(a);};
  }
  let dbPromise;
  function db() {
    if(!dbPromise) dbPromise=new Promise((resolve,reject)=>{
      const r=indexedDB.open('daniel-files',1);
      r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'});
      r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
    });
    return dbPromise;
  }
  async function storeOp(mode,fn) {
    const d=await db();
    return new Promise((resolve,reject)=>{
      const tx=d.transaction('files',mode), r=fn(tx.objectStore('files'));
      tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
    });
  }
  async function refreshFiles() {
    try {fileCache=await storeOp('readonly',s=>s.getAll());if(view==='files')render();}
    catch {notify('Browser file storage is unavailable.');}
  }
  async function getFile(id) {return storeOp('readonly',s=>s.get(id));}
  async function shareFile(id) {
    const f=await getFile(id);if(!f)return;
    const file=new File([f.blob],f.name,{type:f.type || 'application/octet-stream'});
    if(navigator.canShare && navigator.canShare({files:[file]})) {
      try {await navigator.share({files:[file],title:f.name});return;} catch(e) {if(e.name==='AbortError')return;}
    }
    downloadFile(f);notify('Downloaded. You can share the downloaded file.');
  }
  function downloadFile(f) {
    const url=URL.createObjectURL(f.blob), a=document.createElement('a');
    a.href=url;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  async function fileOptions(id) {
    const f=await getFile(id);if(!f)return;
    modal(f.name,'<p class="muted">'+formatSize(f.size)+'</p>','<button type="button" class="danger" id="deleteFile">Delete</button><button type="button" class="primary" id="downloadFile">Download</button>',()=>{});
    $('downloadFile').onclick=()=>downloadFile(f);
    $('deleteFile').onclick=async()=>{if(!confirm('Delete this saved file?'))return;await storeOp('readwrite',s=>s.delete(id));$('dialog').close();await refreshFiles();notify('File deleted');};
  }
  $('fileInput').addEventListener('change',async e=>{
    try {
      for(const f of e.target.files) await storeOp('readwrite',s=>s.put({id:uid(),name:f.name,type:f.type,size:f.size,blob:f}));
      await refreshFiles();go('files');notify('Files imported');
    } catch {notify('Could not save files. Check available browser storage.');}
    e.target.value='';
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.view)go(b.dataset.view);
    if(b.dataset.folder)go('folder',b.dataset.folder);
    if(b.dataset.app)openApp(b.dataset.app);
    if(b.dataset.share)shareFile(b.dataset.share).catch(()=>notify('Unable to share file.'));
    if(b.dataset.file)fileOptions(b.dataset.file).catch(()=>notify('Unable to open file.'));
    switch(b.dataset.action) {
      case 'folder':folderForm();break;
      case 'edit-folder':folderForm(true);break;
      case 'app':appForm();break;
      case 'apps':go('apps');break;
      case 'import':$('fileInput').click();break;
    }
  });
  $('menuButton').onclick=()=>{const open=!$('sidebar').classList.contains('open');$('sidebar').classList.toggle('open',open);$('scrim').hidden=!open;$('menuButton').setAttribute('aria-expanded',String(open));};
  $('scrim').onclick=closeMenu;
  $('sideAdd').onclick=()=>{closeMenu();folderForm();};
  $('profileButton').onclick=$('headerProfile').onclick=profile;
  $('closeDialog').onclick=()=>$('dialog').close();
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installButton').hidden=false;});
  $('installButton').onclick=async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;$('installButton').hidden=true;};
  window.addEventListener('appinstalled',()=>{$('installButton').hidden=true;notify('Daniel APPS installed');});
  if('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./sw.js').catch(()=>notify('Offline setup unavailable.'));
  render();refreshFiles();
  if(!daniel) profile();
})();
