const {TwaManifest,TwaGenerator,ConsoleLog}=require('/home/user/work/bw/node_modules/@bubblewrap/core');
(async()=>{
const m=new TwaManifest({packageId:'io.github.cognacdieter.levelcoach',host:'cognacdieter.github.io',name:'LevelCoach',launcherName:'LevelCoach',
 display:'standalone',themeColor:'#0a0b0d',navigationColor:'#0a0b0d',navigationColorDark:'#0a0b0d',navigationDividerColor:'#0a0b0d',navigationDividerColorDark:'#0a0b0d',backgroundColor:'#0a0b0d',
 enableNotifications:false,startUrl:'/eFcoach/',iconUrl:'http://127.0.0.1:8765/icon-512.png',maskableIconUrl:'http://127.0.0.1:8765/icon-512.png',
 splashScreenFadeOutDuration:300,signingKey:{path:'./levelcoach.keystore',alias:'levelcoach'},appVersionName:'1',appVersionCode:1,appVersion:'1',
 shortcuts:[],generatorApp:'bubblewrap-cli',fallbackType:'customtabs',features:{},
 enableSiteSettingsShortcut:true,orientation:'default',fingerprints:[],minSdkVersion:21});
console.log('validate:',m.validate());
await new TwaGenerator().createTwaProject('/home/user/work/twa',m,new ConsoleLog('gen'));
await m.saveToFile('/home/user/work/twa/twa-manifest.json');
})().catch(e=>{console.error(e);process.exit(1)});
