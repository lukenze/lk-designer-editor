const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const SUB=+process.argv[2]||1,DUR=2,FPS=30;const b=await chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/poc_v3.html');await p.waitForFunction(()=>window.ready&&window.renderAt);
const out=`poc_sub${SUB}.mp4`;const vf=SUB>1?['-vf',`tmix=frames=${SUB}:weights=${Array(SUB).fill(1).join(' ')},select='not(mod(n\\,${SUB}))',setpts=N/${FPS}/TB`]:[];
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS*SUB),'-c:v','mjpeg','-i','-',...vf,'-r',String(FPS),'-c:v','libx264','-crf','16','-pix_fmt','yuv420p',out]);
const t0=Date.now();const N=DUR*FPS*SUB;for(let i=0;i<N;i++){await p.evaluate(t=>renderAt(t),i/(FPS*SUB));ff.stdin.write(await p.screenshot({type:'jpeg',quality:95}))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await p.evaluate(t=>renderAt(t),1.4);await p.screenshot({path:'poc_still.png'});
console.log(`sub=${SUB} ${N} capturas em ${((Date.now()-t0)/1000).toFixed(1)} s = ${((Date.now()-t0)/(DUR*FPS)).toFixed(0)} ms por quadro final`);await b.close()})();
