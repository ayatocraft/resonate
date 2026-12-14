const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron');
const path = require('path');
let win, tray;
function createWindow(){
 win=new BrowserWindow({width:1280,height:820,minWidth:360,minHeight:560,show:false,
  webPreferences:{contextIsolation:true,nodeIntegration:false}});
 win.loadFile(path.join(__dirname,'index.html'));
 win.once('ready-to-show',()=>win.show());
 win.on('close',e=>{if(!app.isQuitting){e.preventDefault();win.hide();}});
}
app.whenReady().then(()=>{
 createWindow();
 const icon=nativeImage.createEmpty();
 tray=new Tray(icon);
 tray.setToolTip('Resonate');
 tray.setContextMenu(Menu.buildFromTemplate([
  {label:'Resonateを表示',click:()=>{win.show();win.focus();}},
  {label:'再生/一時停止',click:()=>win.webContents.executeJavaScript("document.getElementById('btnPlay').click()")},
  {label:'前の曲',click:()=>win.webContents.executeJavaScript("document.getElementById('btnPrev').click()")},
  {label:'次の曲',click:()=>win.webContents.executeJavaScript("document.getElementById('btnNext').click()")},
  {type:'separator'},{label:'終了',click:()=>{app.isQuitting=true;app.quit();}}
 ]));
 tray.on('double-click',()=>win.show());
});
app.on('before-quit',()=>app.isQuitting=true);
app.on('window-all-closed',e=>{});
