var Be=.5;function Qe(t,a=Be){return t==="dots"||t==="blocks"||t==="dither"||t==="lego"?1:t==="tiles"?.6896551724137931:t==="ramp"?a:Be}var Ie=["-","/","|","\\"],xe=[{id:"classic",label:"Classic",kind:"ramp",ramp:"@%#*+=-:. ",edgeGlyphs:!0},{id:"detailed",label:"Detailed",kind:"ramp",ramp:"$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. ",edgeGlyphs:!0},{id:"blocks",label:"Shade blocks",kind:"blocks",ramp:"\u2588\u2593\u2592\u2591 ",edgeGlyphs:!1},{id:"tiles",label:"Letter tiles",kind:"tiles",ramp:"@#8XS%t;:",edgeGlyphs:!1},{id:"minimal",label:"Sparse",kind:"ramp",ramp:"#+:. ",edgeGlyphs:!0},{id:"binary",label:"Binary",kind:"ramp",ramp:"10 ",edgeGlyphs:!1},{id:"braille",label:"Braille",kind:"braille",ramp:"",edgeGlyphs:!1},{id:"dots",label:"Round dots",kind:"dots",ramp:"",edgeGlyphs:!1},{id:"dither",label:"Dither",kind:"dither",ramp:"",edgeGlyphs:!1},{id:"lego",label:"Bricks",kind:"lego",ramp:"",edgeGlyphs:!1},{id:"particle",label:"Particle",kind:"particle",ramp:"",edgeGlyphs:!1},{id:"film",label:"Film",kind:"film",ramp:"",edgeGlyphs:!1},{id:"custom",label:"Custom",kind:"ramp",ramp:"",edgeGlyphs:!0}];function we(t,a){let e=xe.find(r=>r.id===t)??xe[0];if(e.id==="custom"){let r=Array.from(a).reverse();return r.length<2&&(r=Array.from(xe[0].ramp)),{id:e.id,kind:"ramp",ramp:r,edgeGlyphs:!0,key:`custom:${r.join("")}`}}return{id:e.id,kind:e.kind,ramp:e.kind==="ramp"||e.kind==="blocks"||e.kind==="tiles"?Array.from(e.ramp):[],edgeGlyphs:e.edgeGlyphs,key:e.id}}var De=["\u25CF","\u2022","\u2219","\xB7"," "],Ge=[{id:"devault",label:"Devault",stops:["#4A40AD","#8A81F2","#D0BCF7","#F4F1FD"]},{id:"phosphor",label:"Console",stops:["#0F7A35","#2BD95B","#9DFFB8","#E2FFEB"]},{id:"amber",label:"Amber",stops:["#8A4300","#FF9F1A","#FFD27A","#FFF1D2"]},{id:"ice",label:"Glacier",stops:["#1E4FD8","#38B6FF","#A8E6FF","#F0FBFF"]},{id:"sunset",label:"Dusk",stops:["#5B1A8F","#E0457B","#FFB347","#FFF3C4"]},{id:"cyber",label:"Electric",stops:["#7B2CFF","#FF2A6D","#05D9E8","#D1F7FF"]},{id:"mono",label:"Mono",stops:["#5A5A66","#9A9AA8","#D6D6DE","#FFFFFF"]}];function Me(t){let a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());if(!a)return[255,255,255];let e=a[1];e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]);let r=parseInt(e,16);return[r>>16&255,r>>8&255,r&255]}var Je=new Map;function Ze(t){let a=Je.get(t);if(a)return a;let e=(Ge.find(i=>i.id===t)??Ge[0]).stops.map(Me),r=new Uint8Array(768);for(let i=0;i<256;i++){let o=i/255*(e.length-1),n=Math.min(e.length-2,Math.floor(o)),c=o-n;for(let u=0;u<3;u++)r[i*3+u]=Math.round(e[n][u]+(e[n+1][u]-e[n][u])*c)}return Je.set(t,r),r}var et=[[224,137,44],[224,58,50],[180,74,224],[51,200,204],[60,181,74],[49,80,232],[217,193,74]],K=new Uint8Array("#F2F3F2.#A0A5A9.#6C6E68.#1B2A34.#C91A09.#720E0F.#FE8A18.#F2CD37.#E4CD9E.#958A73.#582A12.#AE7A59.#CC8E69.#F6D7B3.#BBE90B.#4B9F4A.#237841.#184632.#A0BCAC.#008F9B.#36AEBF.#9FC3E9.#5A93DB.#0055BF.#0A3463.#AC78BA.#CDA4DE.#81007B.#923978.#E4ADC8.#C870A0.#FF698F.#3F3691".split(".").flatMap(t=>Me(t))),Pe=null;function ft(t,a,e){if(!Pe){let r=new Uint8Array(32768),i=K.length/3;for(let o=0;o<r.length;o++){let n=(o>>10&31)*8+4,c=(o>>5&31)*8+4,u=(o&31)*8+4,h=0,l=1/0;for(let f=0;f<i;f++){let m=n-K[f*3],d=c-K[f*3+1],s=u-K[f*3+2],g=(n+K[f*3])/2,v=(2+g/256)*m*m+4*d*d+(2+(255-g)/256)*s*s;v<l&&(l=v,h=f)}r[o]=h}Pe=r}return Pe[t>>3<<10|a>>3<<5|e>>3]}var gt=65535;function Ue(t,a,e,r=Be){return Math.max(1,Math.round(a/t*e*r))}var pt=[[0,4],[6,2],[1,5],[7,3]],bt=[[1,8],[2,16],[4,32],[64,128]];function Le(t){if(t===1)return[[0]];let a=t/2,e=Le(a),r=[[0,2],[3,1]],i=[];for(let o=0;o<t;o++){let n=[];for(let c=0;c<t;c++)n.push(4*e[o%a][c%a]+r[+(o>=a)][+(c>=a)]);i.push(n)}return i}var vt=Le(4),_t=Le(8),j=t=>{let a=Math.sin(t*127.1+311.7)*43758.5453;return a-Math.floor(a)},yt=class{stages=[];finalCanvas=document.createElement("canvas");finalCtx=this.finalCanvas.getContext("2d",{willReadFrequently:!0});buf=new ArrayBuffer(0);glyphs=new Uint16Array;luma=new Float32Array;stage(t,a,e){let r=this.stages[t];r||=this.stages[t]=document.createElement("canvas"),(r.width!==a||r.height!==e)&&(r.width=a,r.height=e);let i=r.getContext("2d");return i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i}sample(t,a,e,r,i){let o=t,n=a,c=e,u=0;for(;n>r*2&&c>i*2;){let l=Math.max(r,Math.ceil(n/2)),f=Math.max(i,Math.ceil(c/2)),m=this.stage(u++,l,f);m.clearRect(0,0,l,f),m.drawImage(o,0,0,l,f),o=m.canvas,n=l,c=f}let h=this.finalCanvas;return(h.width!==r||h.height!==i)&&(h.width=r,h.height=i),this.finalCtx.imageSmoothingEnabled=!0,this.finalCtx.imageSmoothingQuality="high",this.finalCtx.clearRect(0,0,r,i),this.finalCtx.drawImage(o,0,0,r,i),this.finalCtx.getImageData(0,0,r,i)}edgeInput(t,a,e,r,i,o){let n=1/o,c=Math.max(1,Math.min(3,Math.floor(Math.sqrt(5e5/(r*i*n))))),u=r*c,h=i*Math.max(1,Math.round(c*n)),l=this.sample(t,a,e,u,h);return{pixels:new Uint8ClampedArray(l.data),w:u,h}}run(t,a,e,r){let{cols:i,style:o}=r,n=Ue(a,e,i,r.aspect),c=i*n,u=o.kind==="braille",h=o.kind==="lego",l=o.kind==="tiles",f=Math.max(0,o.ramp.indexOf(":")),m=Math.max(0,o.ramp.indexOf(";")),d=u?2:1,s=u?4:1,g=i*d,v=n*s,w=this.sample(t,a,e,g,v).data,D=c*12*(h||l?3:1);this.buf.byteLength<D&&(this.buf=new ArrayBuffer(D)),this.glyphs.length<c&&(this.glyphs=new Uint16Array(c)),this.luma.length<g*v&&(this.luma=new Float32Array(g*v));let R=new Uint16Array(this.buf),S=new Uint8Array(this.buf),te=this.glyphs,Re=this.luma;te.fill(gt,0,c);let Xe=new Uint32Array(256),Ae=g*v;for(let x=0;x<Ae;x++){let p=x*4,k=(.299*w[p]+.587*w[p+1]+.114*w[p+2])/255;Re[x]=k,Xe[Math.min(255,k*255|0)]++}let ae=0,oe=1;if(r.autoLevels){let x=p=>{let k=0,M=p*Ae;for(let G=0;G<256;G++)if(k+=Xe[G],k>=M)return G/255;return 1};if(ae=x(.01),oe=x(.99),oe-ae<.08){let p=(oe+ae)/2;ae=Math.max(0,p-.04),oe=Math.min(1,p+.04)}}let nt=1/Math.max(1e-4,oe-ae),U=2**(r.contrast/50),L=r.brightness/200,Ne=1/Math.max(.05,r.gamma),Ve=x=>{let p=(x-ae)*nt;return p=p<0?0:p>1?1:p,p=(p-.5)*U+.5+L,p=p<0?0:p>1?1:p,Ne===1?p:p**+Ne},$e=r.cutoff/100,st=r.edgeStrength/50,fe=r.edges,je=o.ramp,q=je.length,re=r.time,le=r.shimmer/100,A=1+r.boost/100,[Ye,ze,We]=r.mono,N=r.lut,ut=o.kind==="dots",ht=o.kind==="dither",V=r.overlay?r.glyphFade/100:0,ge=r.scatter/100,Ke=r.ditherPattern==="bayer8"?_t:vt,ct=o.edgeGlyphs&&q>0,H=0,Q=(x,p,k,M,G,Y,z)=>{let W=H*6,P=H*12;R[W]=x,R[W+1]=p,R[W+2]=k,R[W+3]=0,S[P+8]=M,S[P+9]=G,S[P+10]=Y,S[P+11]=z,H++},dt=l&&!r.overlay&&r.tileGap>0,ie=r.lightBg?[20,24,40,14]:[255,255,255,14];ie[3]=Math.round(ie[3]*Math.min(1,r.tileGap/30));for(let x=0;x<n;x++)for(let p=0;p<i;p++){let k=x*i+p;dt&&Q(p,x,1,ie[0],ie[1],ie[2],ie[3]);let M=0,G=0,Y=0,z=0,W=0,P=fe?Math.min(1,fe.strength[k]*st):0;if(u){let _=0;for(let b=0;b<4;b++)for(let E=0;E<2;E++){let F=(x*4+b)*g+(p*2+E),B=F*4;G+=w[B],Y+=w[B+1],z+=w[B+2];let y=Ve(Re[F]);r.invert&&(y=1-y),le>0&&(y+=le*.3*Math.sin(re*2.2+j(F)*6.283)),ge>0&&(y*=1+(j(F*1.7+3.1)-.5)*ge*1.8),P>.05&&(y=Math.max(y,P*.9)),_+=y;let C=(pt[b][E]+.5)/8;y>C&&y>=$e&&(W|=bt[b][E])}if(M=_/8,G/=8,Y/=8,z/=8,W===0)continue}else{let _=(x*g+p)*4;G=w[_],Y=w[_+1],z=w[_+2];let b=Ve(Re[x*g+p]);r.invert&&(b=1-b),le>0&&(b+=le*(.22*Math.sin(re*2.2+j(k)*6.283)+.14*Math.sin(re*1.3+p*.17+x*.11))),ge>0&&(b*=1+(j(k*1.7+3.1)-.5)*ge*1.8),M=b<0?0:b>1?1:b}if(h){let _,b,E;if(r.colorMode==="source"){let y=(G/255-.5)*U+.5+L,C=(Y/255-.5)*U+.5+L,J=(z/255-.5)*U+.5+L,O=.299*y+.587*C+.114*J;y=O+(y-O)*A,C=O+(C-O)*A,J=O+(J-O)*A;let he=ft(Math.max(0,Math.min(255,Math.round(y*255))),Math.max(0,Math.min(255,Math.round(C*255))),Math.max(0,Math.min(255,Math.round(J*255))));_=K[he*3],b=K[he*3+1],E=K[he*3+2]}else if(r.colorMode==="palette"){let y=Math.min(255,Math.round(M*255))*3;_=N[y],b=N[y+1],E=N[y+2]}else{let y=.25+.75*M;_=Ye*y,b=ze*y,E=We*y}let F=V>0?Math.round(255*(1-V+V*Math.min(1,M*1.1))):255,B=(.299*_+.587*b+.114*E)/255;Q(p,x,0,_,b,E,F),Q(p,x,1,0,0,0,Math.round(F*.34)),Q(p,x,2,255,255,255,Math.round(F*(.14+.36*B))),te[k]=0;continue}let pe=-1;if(P>.05&&!u&&(P>.3&&ct?(pe=fe?fe.dir[k]:-1,M=Math.max(M,.55+.45*P)):M=Math.max(M,P*.9)),!u&&pe<0&&M<$e)continue;if(l){let _=(j(k*.37+Math.floor(re*6)*5.1)-.5)*.06,b=Math.max(0,Math.min(1,(r.lightBg?1-M:M)+_)),E=Math.floor(j(k*1.337+.5)*3)-1,F=Math.max(0,Math.min(q-1,Math.floor((1-b)*q)+E)),B,y,C;if(r.colorMode==="source"){let I=(G/255-.5)*U+.5+L,Z=(Y/255-.5)*U+.5+L,ee=(z/255-.5)*U+.5+L,X=.299*I+.587*Z+.114*ee;I=X+(I-X)*A,Z=X+(Z-X)*A,ee=X+(ee-X)*A,B=Math.max(0,Math.min(255,I*255)),y=Math.max(0,Math.min(255,Z*255)),C=Math.max(0,Math.min(255,ee*255))}else if(r.colorMode==="palette"){let I=Math.min(255,Math.round(b*255))*3;B=N[I],y=N[I+1],C=N[I+2]}else{let I=r.lightBg?78+144*b:46+160*b;B=Math.min(255,I*.94),y=Math.min(255,I*.98),C=Math.min(255,I*1.04+4)}let J=(.299*B+.587*y+.114*C)/255,O=V>0?Math.round(255*(1-V+V*Math.min(1,M*1.1))):255,he=Math.floor(re*2.4+k%997/97),_e=j(k*.731+he*13.17),ye=et[k%et.length],qe=r.tileAccent/100,mt=r.tileFlip/100,He=r.tileSoft/100;if(M<.6*He){let I=M>=.4*He,Z=j(k*.917+3.1),ee=I?2+(Z<.5?f:m):2+q+Math.floor(Z*4),X=r.lightBg?.72:1,Se=_e<.07*qe?ye:[B*X,y*X,C*X];Q(p,x,ee,Math.round(Se[0]),Math.round(Se[1]),Math.round(Se[2]),O),te[k]=ee;continue}let ce=r.tileInk==="light"||r.tileInk==="auto"&&J<=.42,Fe=ce?238:14,Te=ce?236:15,Ce=ce?230:19;_e<.09*qe?(Fe=ye[0],Te=ye[1],Ce=ye[2]):_e>=.09&&_e<.09+.04*mt&&(r.tileInk!=="auto"||Math.abs((ce?14:255)/255-J)>.3)&&(Fe=Te=Ce=ce?14:255),Q(p,x,0,Math.round(B),Math.round(y),Math.round(C),O),Q(p,x,2+F,Fe,Te,Ce,O),te[k]=2+F;continue}let $=0;if(u)$=W;else if(pe>=0)$=q+pe;else if(ht){let _=Ke.length,b=r.ditherPattern==="noise"?j(p+x*4099+(le>0?Math.floor(re*8)*17:0)):(Ke[x%_][p%_]+.5)/(_*_);if(M<=b)continue;$=0}else if(ut){if($=Math.min(15,Math.floor((1-M)*16)),$>=15)continue}else if($=Math.min(q-1,Math.floor((1-M)*q)),je[$]===" ")continue;let ne,se,ue;if(r.colorMode==="mono")ne=Ye,se=ze,ue=We;else if(r.colorMode==="palette"){let _=Math.min(255,Math.round((r.lightBg?.05+.35*M:M)*255))*3;ne=N[_],se=N[_+1],ue=N[_+2]}else{let _=G/255,b=Y/255,E=z/255;_=(_-.5)*U+.5+L,b=(b-.5)*U+.5+L,E=(E-.5)*U+.5+L;let F=.299*_+.587*b+.114*E;_=F+(_-F)*A,b=F+(b-F)*A,E=F+(E-F)*A,_=_<0?0:_,b=b<0?0:b,E=E<0?0:E;let B=Math.max(_,b,E),y=r.lightBg?.72:.72+.28*M,C=B>.02?y/B:0;ne=Math.min(255,_*C*255),se=Math.min(255,b*C*255),ue=Math.min(255,E*C*255),B<=.02&&(ne=se=ue=y*255)}let be=H*6,ve=H*12;R[be]=p,R[be+1]=x,R[be+2]=$,R[be+3]=0,S[ve+8]=ne,S[ve+9]=se,S[ve+10]=ue,S[ve+11]=V>0?Math.round(255*(1-V+V*Math.min(1,M*1.1))):255,te[k]=$,H++}return{cols:i,rows:n,count:H,buf:this.buf,glyphs:te,style:o}}};function xt(t){let{cols:a,rows:e,glyphs:r,style:i}=t,o=[],n=Qe(i.kind)===1?2:1;for(let c=0;c<e;c+=n){let u="";for(let h=0;h<a;h++){let l=r[c*a+h];l===65535?u+=i.kind==="braille"?"\u2800":" ":i.kind==="braille"?u+=String.fromCharCode(10240+l):i.kind==="lego"?u+="\u25A3":i.kind==="tiles"?u+=l>=2?[...i.ramp,...".',`"][l-2]??" ":" ":i.kind==="dither"?u+="\u2588":i.kind==="dots"?u+=De[Math.min(De.length-1,Math.floor(l/16*De.length))]:l>=i.ramp.length?u+=Ie[l-i.ramp.length]??" ":u+=i.ramp[l]}o.push(i.kind==="braille"?u:u.replace(/\s+$/,""))}return o.join(`
`)}var Ee=new Map,wt={geist:'"Geist Mono Variable", ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace',system:'ui-monospace, "Courier New", Courier, monospace'};function Oe(t,a,e,r,i=0){let o=t.kind==="ramp"?a:"geist",n=t.kind==="tiles"?i:0,c=`${t.key}|${o}|${e}x${r}${n?`|g${n}`:""}`,u=Ee.get(c);if(u)return u;Ee.size>10&&Ee.clear();let h=Mt(c,t,wt[o],e,r,n);return Ee.set(c,h),h}function Mt(t,a,e,r,i,o){let n=a.kind==="braille"?256:a.kind==="dots"?16:a.kind==="dither"?1:a.kind==="lego"?3:a.kind==="tiles"?2+a.ramp.length+4:a.ramp.length+(a.edgeGlyphs?Ie.length:0),c=Math.max(1,Math.ceil(Math.sqrt(n*i/r))),u=Math.ceil(n/c),h=document.createElement("canvas");h.width=c*r,h.height=u*i;let l=h.getContext("2d");l.fillStyle="#fff";let f=m=>[m%c*r,Math.floor(m/c)*i];if(a.kind==="braille"){let m=Math.min(r/4,i/8)*.78;for(let d=0;d<256;d++){let[s,g]=f(d);for(let v=0;v<4;v++)for(let w=0;w<2;w++){let D=[[1,8],[2,16],[4,32],[64,128]][v][w];d&D&&(l.beginPath(),l.arc(s+r*(.25+.5*w),g+i*(.125+.25*v),m,0,Math.PI*2),l.fill())}}}else if(a.kind==="dither")l.fillRect(0,0,r,i);else if(a.kind==="dots"){let m=Math.min(r,i)/2*.95;for(let d=0;d<16;d++){let s=(15-d)/15,g=m*Math.sqrt(s);if(g<.4)continue;let[v,w]=f(d);l.beginPath(),l.arc(v+r/2,w+i/2,g,0,Math.PI*2),l.fill()}}else if(a.kind==="lego")Et(l,f,r,i);else if(a.kind==="tiles"){let m=r*.24*(o/100);{let[d,s]=f(0);l.fillRect(d+m,s+m,r-m,i-m)}{let[d,s]=f(1),g=Math.max(1,Math.round(r/14));l.fillRect(d,s,r,g),l.fillRect(d,s,g,i)}l.font=`600 ${Math.round(i*.74)}px ${e}`,l.textAlign="center",l.textBaseline="middle",[...a.ramp,...".',`"].forEach((d,s)=>{let[g,v]=f(2+s);l.fillText(d,g+r/2+m/2,v+i/2+m/2+1)})}else if(a.kind==="blocks"){let m=Math.max(1,Math.round(r/6)),d=[1,.75,.5,.25,0];a.ramp.forEach((s,g)=>{let v=d[Math.min(g,d.length-1)];if(v===0)return;let[w,D]=f(g);if(v===1)l.fillRect(w,D,r,i);else for(let R=0;R*m<i;R++)for(let S=0;S*m<r;S++)(v===.5?(S+R)%2==0:v===.75?S%2!=1||R%2!=1:S%2==0&&R%2==0)&&l.fillRect(w+S*m,D+R*m,Math.min(m,r-S*m),Math.min(m,i-R*m))})}else{let m=Math.round(i*.84);l.font=`${m}px ${e}`,l.textAlign="center",l.textBaseline="alphabetic",(a.edgeGlyphs?[...a.ramp,...Ie]:a.ramp).forEach((d,s)=>{if(d===" ")return;let[g,v]=f(s);l.fillText(d,g+r/2,v+i*.5+m*.35)})}return{key:t,canvas:h,cols:c,cellW:r,cellH:i,count:n}}function Et(t,a,e,r){let i=Math.min(e,r),o=i>=6?Math.max(1,Math.round(i*.05)):0,n=Math.max(1,Math.round(i*.07)),c=i*.09,u=e/2,h=r/2,l=i*.29,f=(d,s)=>{t.beginPath();let g=d+o,v=s+o,w=e-2*o,D=r-2*o;typeof t.roundRect=="function"?t.roundRect(g,v,w,D,c):t.rect(g,v,w,D)},m=(d,s,g=0,v=0)=>{t.beginPath(),t.arc(d+u+g,s+h+v,l,0,Math.PI*2)};{let[d,s]=a(0);t.fillStyle="#fff",f(d,s),t.fill()}{let[d,s]=a(1);t.save(),f(d,s),t.clip(),t.fillStyle="rgba(255,255,255,0.95)",t.fillRect(d+o,s+r-o-n,e-2*o,n),t.fillRect(d+e-o-n,s+o,n,r-2*o),t.fillStyle="rgba(255,255,255,0.8)",m(d,s,i*.045,i*.06),t.fill(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",m(d,s),t.fill(),t.globalCompositeOperation="source-over",t.save(),m(d,s),t.clip();let g=t.createRadialGradient(d+u-i*.1,s+h-i*.12,l*.25,d+u,s+h,l*1.08);g.addColorStop(0,"rgba(255,255,255,0)"),g.addColorStop(1,"rgba(255,255,255,0.7)"),t.fillStyle=g,t.fillRect(d,s,e,r),t.restore(),t.restore()}{let[d,s]=a(2);t.save(),f(d,s),t.clip(),t.fillStyle="rgba(255,255,255,0.95)",t.fillRect(d+o,s+o,e-2*o,n),t.fillRect(d+o,s+o,n,r-2*o),t.save(),m(d,s),t.clip();let g=t.createRadialGradient(d+u-i*.09,s+h-i*.11,0,d+u-i*.09,s+h-i*.11,l*.9);g.addColorStop(0,"rgba(255,255,255,0.95)"),g.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=g,t.fillRect(d,s,e,r),t.restore(),t.restore()}}var kt=class{worker=null;pending=new Map;nextId=1;get busy(){return this.pending.size>0}ensure(){return this.worker||(this.worker=new Worker(new URL("./edge.worker.js",""+import.meta.url),{type:"module"}),this.worker.onmessage=t=>{let a=this.pending.get(t.data.id);a&&(this.pending.delete(t.data.id),a({cols:t.data.cols,rows:t.data.rows,strength:t.data.strength,dir:t.data.dir}))}),this.worker}compute(t,a,e,r,i,o){let n=this.nextId++,c=t.buffer,u={id:n,buf:c,w:a,h:e,cols:r,rows:i,smooth:o};return new Promise(h=>{this.pending.set(n,h),this.ensure().postMessage(u,[c])})}},Rt=`#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform float u_time, u_grain, u_glow, u_blur, u_fringe, u_warm;
uniform vec4 u_tone;        // contrast factor, brightness offset, 1 / gamma, unused
uniform vec2 u_aspect;      // picture width / height normalised, for round glow
in vec2 v_uv;
out vec4 o;

vec3 samp(vec2 uv) { return texture(u_tex, vec2(clamp(uv.x, 0.0, 1.0), 1.0 - clamp(uv.y, 0.0, 1.0))).rgb; }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // Soft sideways blur, with the red and blue channels pulled apart toward the edges.
  vec2 fr = cc * u_fringe * 0.014 * (0.35 + 2.0 * r2);
  float span = u_blur * 0.011;
  vec3 col = vec3(0.0);
  for (int i = -3; i <= 3; i++) {
    float t = float(i) / 3.0;
    float w = 1.0 - 0.6 * abs(t);
    vec2 d = vec2(t * span, t * span * 0.12);
    col += vec3(samp(uv + d + fr).r, samp(uv + d).g, samp(uv + d - fr).b) * w;
  }
  col /= 4.6;

  // Halation: bright parts bleed a warm red-orange glow into their surroundings.
  vec3 hal = vec3(0.0);
  for (int k = 0; k < 16; k++) {
    float a = float(k) * 2.39996;
    float rad = (0.004 + 0.032 * sqrt(float(k) / 16.0)) * (0.4 + u_glow);
    vec3 s = samp(uv + vec2(cos(a), sin(a)) * rad * u_aspect);
    hal += max(s - 0.6, 0.0);
  }
  hal /= 16.0;
  col += hal * vec3(1.0, 0.5, 0.28) * u_glow * 1.0 + hal * 0.25 * u_glow;

  // Tone from the Tone section, then the film curve: crushed blacks, a gentle shoulder.
  col = (col - 0.5) * u_tone.x + 0.5 + u_tone.y;
  col = pow(clamp(col, 0.0, 1.0), vec3(u_tone.z));
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
  float lum = dot(col, vec3(0.299, 0.587, 0.114));

  // Warm cast: amber in the shadows, a touch of cream in the highlights.
  col += vec3(0.045, 0.018, -0.02) * (1.0 - lum) * u_warm;
  col *= mix(vec3(1.0), vec3(1.05, 1.0, 0.93), u_warm * smoothstep(0.4, 1.0, lum));

  // Grain: strongest in the mid tones, a little colour in it, changes 24 times a second.
  float f = floor(u_time * 24.0);
  float n = hash(gl_FragCoord.xy + f * 17.13) - 0.5;
  float n2 = hash(gl_FragCoord.xy * 1.7 + f * 31.7 + 5.0) - 0.5;
  float amp = u_grain * 0.3 * (0.45 + 0.55 * (1.0 - abs(lum - 0.5) * 2.0));
  col += (vec3(n) + vec3(n2, -n2, n) * 0.35) * amp;

  o = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,de=724,tt=de*de,Ft=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_tex;
uniform vec2 u_fit;
uniform float u_px, u_dens, u_time, u_drift, u_splash, u_gather, u_depth, u_melt, u_amount;
uniform vec4 u_tone;        // contrast factor, brightness offset, 1 / gamma, cutoff 0..1
uniform vec4 u_look;        // colour mode (0 original, 1 mono, 2 palette), boost, invert, unused
uniform vec3 u_mono;
uniform vec3 u_pal[4];
out vec4 v_col;

float h(float n) {
  uint x = uint(n);
  x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16;
  return float(x & 0xffffffu) / 16777216.0;
}

void main() {
  int id = gl_VertexID;
  float fx = float(id % ${de}), fy = float(id / ${de});
  float r1 = h(float(id) + 1.0), r2 = h(float(id) + 7.0), r3 = h(float(id) + 13.0), r4 = h(float(id) + 29.0);
  vec2 uv = (vec2(fx, fy) + vec2(r1, r2)) / ${de}.0;
  vec3 c = texture(u_tex, uv).rgb;
  float lum0 = dot(c, vec3(0.299, 0.587, 0.114));
  // Tone: the same contrast, brightness and gamma as the other styles.
  float lum = clamp((lum0 - 0.5) * u_tone.x + 0.5 + u_tone.y, 0.0, 1.0);
  lum = pow(lum, u_tone.z);
  if (u_look.z > 0.5) lum = 1.0 - lum;
  float mx = lum;
  // Dark pixels carry no point, so the background stays empty.
  // Amount: only this share of the points is drawn; the rest are sent off screen.
  if (h(float(id) + 41.0) > u_amount) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_col = vec4(0.0);
    return;
  }
  // Hide shadows: tones darker than the cutoff carry no point.
  float cut = 0.18 + u_tone.w * 0.5;
  float live = smoothstep(cut, cut + 0.25, mx);

  vec2 p = (uv - 0.5) * 2.0;
  p.y = -p.y;
  float z = (lum - 0.35) * u_depth * 1.6;                 // brighter = closer

  // Breathing in place.
  float ph = u_time * (0.25 + r3 * 0.5) + r4 * 6.28;
  p += vec2(sin(ph * 1.3 + r1 * 9.0), cos(ph + r2 * 9.0)) * u_drift * 0.012 * (0.4 + r3);

  // Sparks: a share of the points leave to one side and fade on the way.
  float spark = step(1.0 - u_splash * 0.22, r4);
  float life = fract(u_time * (0.1 + r1 * 0.22) + r2);
  float alpha = 1.0;
  if (spark > 0.5) {
    float ease = life * life;
    float reach = (0.1 + r3 * 0.7) * (0.5 + u_splash);
    if (u_melt > 0.5) {
      p.y -= ease * reach * 0.5;
      p.x += (r1 - 0.5) * ease * 0.1;
    } else {
      p.x += ease * reach;
      p.y += (r1 - 0.5) * ease * 0.16 * (0.3 + u_splash) + sin(life * 5.0 + r2 * 6.0) * 0.01;
    }
    alpha = (1.0 - life) * smoothstep(0.0, 0.06, life);
  }
  // How tightly the swarm holds to the shape.
  p += (vec2(r1, r2) - 0.5) * (1.0 - u_gather) * 0.06;

  gl_Position = vec4((p * u_fit).xy, 0.0, 1.0);
  gl_PointSize = u_px * (1.1 + z * 0.7 + (spark > 0.5 ? 0.0 : r3 * 0.5));
  // Colour: the original, one colour, or a palette read along the brightness.
  vec3 col;
  if (u_look.x < 0.5) {
    col = mix(vec3(lum0), c, 1.0 + u_look.y) * (lum / max(lum0, 0.04));
    if (u_look.z > 0.5) col = vec3(lum) * normalize(c + 0.001) * 1.4;
    col = clamp(col, 0.0, 1.0) * 1.25;
  } else if (u_look.x < 1.5) {
    col = u_mono * (0.45 + 0.8 * lum);
  } else {
    float t = lum * 3.0;
    int i = int(min(2.0, floor(t)));
    col = mix(u_pal[i], u_pal[i + 1], t - float(i)) * 1.15;
  }
  v_col = vec4(col, alpha * live * (0.35 + 0.55 * r3) * u_dens * min(2.0, inversesqrt(max(u_amount, 0.05))));
}`,Tt=`#version 300 es
precision mediump float;
in vec4 v_col;
out vec4 o;
void main() {
  float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
  o = vec4(v_col.rgb * v_col.a * a, v_col.a * a);
}`,me=`#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ct=`#version 300 es
layout(location = 0) in vec2 a_corner;
layout(location = 1) in uvec3 a_cell;
layout(location = 2) in vec4 a_color;
uniform vec2 u_cellPx;
uniform vec2 u_canvas;
uniform vec2 u_atlasCell;
uniform float u_atlasCols;
out vec2 v_uv;
out vec4 v_color;
void main() {
  vec2 px = (vec2(a_cell.xy) + a_corner) * u_cellPx;
  vec2 clip = px / u_canvas * 2.0 - 1.0;
  clip.y = -clip.y;
  gl_Position = vec4(clip, 0.0, 1.0);
  float g = float(a_cell.z);
  vec2 cell = vec2(mod(g, u_atlasCols), floor(g / u_atlasCols));
  v_uv = (cell + a_corner) * u_atlasCell;
  v_color = a_color;
}`,St=`#version 300 es
precision mediump float;
uniform sampler2D u_atlas;
in vec2 v_uv;
in vec4 v_color;
out vec4 o;
void main() {
  float a = texture(u_atlas, v_uv).a;
  o = vec4(v_color.rgb * a, a) * v_color.a;
}`,Bt=`#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_texel;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = vec3(0.0);
  c += texture(u_src, v_uv + u_texel * vec2(-1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2( 1.0, -1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2(-1.0,  1.0)).rgb;
  c += texture(u_src, v_uv + u_texel * vec2( 1.0,  1.0)).rgb;
  c *= 0.25;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  float k = smoothstep(0.12, 0.55, max(l, max(c.r, max(c.g, c.b)) * 0.6));
  o = vec4(c * k, 1.0);
}`,It=`#version 300 es
precision mediump float;
uniform sampler2D u_src;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 o;
void main() {
  vec3 c = texture(u_src, v_uv).rgb * 0.2270270270;
  c += texture(u_src, v_uv + u_dir * 1.0).rgb * 0.1945945946;
  c += texture(u_src, v_uv - u_dir * 1.0).rgb * 0.1945945946;
  c += texture(u_src, v_uv + u_dir * 2.0).rgb * 0.1216216216;
  c += texture(u_src, v_uv - u_dir * 2.0).rgb * 0.1216216216;
  c += texture(u_src, v_uv + u_dir * 3.0).rgb * 0.0540540541;
  c += texture(u_src, v_uv - u_dir * 3.0).rgb * 0.0540540541;
  c += texture(u_src, v_uv + u_dir * 4.0).rgb * 0.0162162162;
  c += texture(u_src, v_uv - u_dir * 4.0).rgb * 0.0162162162;
  o = vec4(c, 1.0);
}`,Dt=`#version 300 es
precision highp float;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform bool u_pass;
uniform float u_bloomAmt;
uniform float u_scan;
uniform float u_curve;
uniform float u_chroma;
uniform float u_vig;
uniform float u_grain;
uniform float u_flicker;
uniform float u_time;
uniform float u_rows;
in vec2 v_uv;
out vec4 o;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  if (u_pass) {
    o = texture(u_scene, v_uv);
    return;
  }

  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // Barrel distortion, normalised so the corners stay on the frame.
  if (u_curve > 0.0) {
    float k = u_curve * 0.5;
    uv = 0.5 + cc * (1.0 + k * r2) / (1.0 + k * 0.5);
  }

  // Chromatic aberration grows toward the edges.
  float off = u_chroma * 0.006 * (0.35 + 2.0 * r2);
  vec2 dir = normalize(cc + 1e-5);
  float r = texture(u_scene, uv + dir * off).r;
  float g = texture(u_scene, uv).g;
  float b = texture(u_scene, uv - dir * off).b;
  vec3 col = vec3(r, g, b);

  vec3 bloom = texture(u_bloom, uv).rgb;
  col += bloom * u_bloomAmt * 1.7;

  // Scanlines: one dark band per text row, slowly rolling when animated.
  if (u_scan > 0.0) {
    float l = sin((uv.y + u_time * 0.01) * u_rows * 6.2831853);
    col *= 1.0 - u_scan * 0.42 * (0.5 - 0.5 * l);
  }

  if (u_vig > 0.0) {
    col *= 1.0 - u_vig * 0.9 * smoothstep(0.28, 0.78, length(cc) * 1.25);
  }

  if (u_flicker > 0.0) {
    col *= 1.0 + (hash(vec2(floor(u_time * 24.0), 1.7)) - 0.5) * u_flicker * 0.16;
  }

  if (u_grain > 0.0) {
    float n = hash(gl_FragCoord.xy + fract(u_time) * 91.7) - 0.5;
    col += n * u_grain * 0.22;
  }

  // Rounded black corners when the screen is curved.
  float mask = 1.0;
  if (u_curve > 0.0) {
    vec2 d = abs(cc) - (0.5 - 0.03);
    float rr = length(max(d, 0.0));
    mask = 1.0 - smoothstep(0.0, 0.02, rr - 0.0);
    mask *= step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  }

  o = vec4(clamp(col, 0.0, 1.0) * mask, 1.0);
}`,Gt=`#version 300 es
precision highp float;
uniform sampler2D u_base;
uniform sampler2D u_glyphs;
uniform vec3 u_bg;
uniform float u_amount;
uniform float u_opacity;
uniform int u_mode;
in vec2 v_uv;
out vec4 o;

vec3 blendFn(vec3 b, vec3 s, int mode) {
  if (mode == 1) {                       // overlay
    return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));
  }
  if (mode == 2) {                       // soft light
    vec3 d = mix(((16.0 * b - 12.0) * b + 4.0) * b, sqrt(b), step(0.25, b));
    return mix(b - (1.0 - 2.0 * s) * b * (1.0 - b), b + (2.0 * s - 1.0) * (d - b), step(0.5, s));
  }
  if (mode == 3) return 1.0 - (1.0 - b) * (1.0 - s);   // screen
  if (mode == 4) return b * s;                         // multiply
  return s;                                            // normal
}

void main() {
  vec4 img = texture(u_base, vec2(v_uv.x, 1.0 - v_uv.y));
  vec3 onBg = mix(u_bg, img.rgb, img.a);
  vec3 base = mix(u_bg, onBg, u_amount);

  vec4 g = texture(u_glyphs, v_uv);
  vec3 src = g.a > 0.0 ? g.rgb / g.a : vec3(0.0);
  vec3 blended = blendFn(base, src, u_mode);
  o = vec4(mix(base, blended, g.a * u_opacity), 1.0);
}`,at=class{canvas;gl;glyph;bright;blur;comp;blend;points;film;emptyVao;glyphVao;cornerBuf;instBuf;atlasTex;atlasKey="";scene=null;bloomA=null;bloomB=null;layer=null;baseTex;baseKey="";scratch=null;transparent;constructor(t,a){this.canvas=t,this.transparent=a.alpha;let e=t.getContext("webgl2",{alpha:a.alpha,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:a.keepPixels??!0,powerPreference:"high-performance"});if(!e)throw Error("WebGL2 is not available in this browser.");this.gl=e,this.glyph=this.program(Ct,St,["u_cellPx","u_canvas","u_atlasCell","u_atlasCols","u_atlas"]),this.bright=this.program(me,Bt,["u_src","u_texel"]),this.blur=this.program(me,It,["u_src","u_dir"]),this.comp=this.program(me,Dt,["u_scene","u_bloom","u_pass","u_bloomAmt","u_scan","u_curve","u_chroma","u_vig","u_grain","u_flicker","u_time","u_rows"]),this.blend=this.program(me,Gt,["u_base","u_glyphs","u_bg","u_amount","u_tone","u_look","u_mono","u_pal","u_opacity","u_mode"]),this.points=this.program(Ft,Tt,["u_tex","u_fit","u_px","u_dens","u_time","u_drift","u_splash","u_gather","u_depth","u_melt","u_amount","u_tone","u_look","u_mono","u_pal"]),this.film=this.program(me,Rt,["u_tex","u_time","u_grain","u_glow","u_blur","u_fringe","u_warm","u_tone","u_aspect"]),this.emptyVao=e.createVertexArray(),this.cornerBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),this.instBuf=e.createBuffer(),this.glyphVao=e.createVertexArray(),e.bindVertexArray(this.glyphVao),e.bindBuffer(e.ARRAY_BUFFER,this.cornerBuf),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.enableVertexAttribArray(1),e.vertexAttribIPointer(1,3,e.UNSIGNED_SHORT,12,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,12,8),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.atlasTex=e.createTexture(),this.baseTex=e.createTexture()}program(t,a,e){let r=this.gl,i=(c,u)=>{let h=r.createShader(c);if(r.shaderSource(h,u),r.compileShader(h),!r.getShaderParameter(h,r.COMPILE_STATUS))throw Error(`Shader compile failed: ${r.getShaderInfoLog(h)}`);return h},o=r.createProgram();if(r.attachShader(o,i(r.VERTEX_SHADER,t)),r.attachShader(o,i(r.FRAGMENT_SHADER,a)),r.linkProgram(o),!r.getProgramParameter(o,r.LINK_STATUS))throw Error(`Program link failed: ${r.getProgramInfoLog(o)}`);let n={};for(let c of e)n[c]=r.getUniformLocation(o,c);return{prog:o,u:n}}target(t,a,e,r){let i=this.gl;if(t&&t.w===a&&t.h===e)return t;t&&(i.deleteTexture(t.tex),i.deleteFramebuffer(t.fbo));let o=i.createTexture();i.bindTexture(i.TEXTURE_2D,o),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,a,e,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);let n=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,n),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,o,0),{tex:o,fbo:n,w:a,h:e}}uploadAtlas(t){if(t.key===this.atlasKey)return;let a=this.gl;a.bindTexture(a.TEXTURE_2D,this.atlasTex),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t.canvas),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.atlasKey=t.key}uploadBase(t){if(t.key!==null&&t.key===this.baseKey)return;let a=this.gl,e=Math.min(8192,a.getParameter(a.MAX_TEXTURE_SIZE)),r=t.el;if(Math.max(t.w,t.h)>e){let i=e/Math.max(t.w,t.h),o=this.scratch??=document.createElement("canvas");o.width=Math.max(1,Math.round(t.w*i)),o.height=Math.max(1,Math.round(t.h*i)),o.getContext("2d").drawImage(t.el,0,0,o.width,o.height),r=o}a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.baseTex),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.baseKey=t.key}fullscreen(){let t=this.gl;t.bindVertexArray(this.emptyVao),t.drawArrays(t.TRIANGLES,0,3)}draw(t,a){let e=this.gl,r=Math.round(t.cols*t.cellW),i=Math.round(t.rows*t.cellH);this.canvas.width!==r&&(this.canvas.width=r),this.canvas.height!==i&&(this.canvas.height=i),this.scene=this.target(this.scene,r,i,e.LINEAR);let o=this.scene;this.uploadAtlas(t.atlas);let n=t.base;n&&(this.layer=this.target(this.layer,r,i,e.LINEAR));let c=n&&this.layer?this.layer:o;e.bindFramebuffer(e.FRAMEBUFFER,c.fbo),e.viewport(0,0,r,i);let[u,h,l,f]=t.bg;if(n?e.clearColor(0,0,0,0):e.clearColor(u*f,h*f,l*f,f),e.clear(e.COLOR_BUFFER_BIT),t.film){let s=t.film;this.uploadBase(s),e.useProgram(this.film.prog),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.baseTex),e.uniform1i(this.film.u.u_tex,0),e.uniform1f(this.film.u.u_time,s.time),e.uniform1f(this.film.u.u_grain,s.grain),e.uniform1f(this.film.u.u_glow,s.glow),e.uniform1f(this.film.u.u_blur,s.blur),e.uniform1f(this.film.u.u_fringe,s.fringe),e.uniform1f(this.film.u.u_warm,s.warm),e.uniform4f(this.film.u.u_tone,s.tone.contrast,s.tone.brightness,s.tone.gamma,0);let g=Math.max(r,i);e.uniform2f(this.film.u.u_aspect,g/r,g/i),this.fullscreen()}else if(t.particle){let s=t.particle;this.uploadBase(s),e.enable(e.BLEND),s.additive?e.blendFunc(e.ONE,e.ONE):e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(this.points.prog),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.baseTex),e.uniform1i(this.points.u.u_tex,0),e.uniform2f(this.points.u.u_fit,1,1),e.uniform1f(this.points.u.u_px,Math.max(1,Math.min(r,i)/560)),e.uniform1f(this.points.u.u_dens,Math.min(1,Math.max(.3,r*i/tt*.9))),e.uniform1f(this.points.u.u_time,s.time),e.uniform1f(this.points.u.u_drift,s.drift),e.uniform1f(this.points.u.u_splash,s.splash),e.uniform1f(this.points.u.u_gather,s.gather),e.uniform1f(this.points.u.u_depth,s.depth),e.uniform1f(this.points.u.u_melt,+!!s.melt),e.uniform1f(this.points.u.u_amount,s.amount),e.uniform4f(this.points.u.u_tone,s.tone.contrast,s.tone.brightness,s.tone.gamma,s.tone.cutoff),e.uniform4f(this.points.u.u_look,s.look.mode,s.look.boost,+!!s.look.invert,0),e.uniform3f(this.points.u.u_mono,s.look.mono[0],s.look.mono[1],s.look.mono[2]),e.uniform3fv(this.points.u.u_pal,s.look.pal),e.bindVertexArray(this.emptyVao),e.drawArrays(e.POINTS,0,tt),e.disable(e.BLEND)}else t.count>0&&(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(this.glyph.prog),e.uniform2f(this.glyph.u.u_cellPx,t.cellW,t.cellH),e.uniform2f(this.glyph.u.u_canvas,r,i),e.uniform2f(this.glyph.u.u_atlasCell,t.atlas.cellW/t.atlas.canvas.width,t.atlas.cellH/t.atlas.canvas.height),e.uniform1f(this.glyph.u.u_atlasCols,t.atlas.cols),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.uniform1i(this.glyph.u.u_atlas,0),e.bindVertexArray(this.glyphVao),e.bindBuffer(e.ARRAY_BUFFER,this.instBuf),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(t.buf,0,t.count*12),e.DYNAMIC_DRAW),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.count),e.disable(e.BLEND));n&&this.layer&&(this.uploadBase(n),e.bindFramebuffer(e.FRAMEBUFFER,o.fbo),e.viewport(0,0,r,i),e.useProgram(this.blend.prog),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.baseTex),e.uniform1i(this.blend.u.u_base,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.layer.tex),e.uniform1i(this.blend.u.u_glyphs,1),e.uniform3f(this.blend.u.u_bg,u,h,l),e.uniform1f(this.blend.u.u_amount,n.amount),e.uniform1f(this.blend.u.u_opacity,n.opacity),e.uniform1i(this.blend.u.u_mode,n.mode),this.fullscreen(),e.activeTexture(e.TEXTURE0));let m=a.bloom>0&&!this.transparent;if(m){let s=Math.max(2,Math.round(t.cellH/4)),g=Math.max(1,Math.ceil(r/s)),v=Math.max(1,Math.ceil(i/s));this.bloomA=this.target(this.bloomA,g,v,e.LINEAR),this.bloomB=this.target(this.bloomB,g,v,e.LINEAR);let w=this.bloomA,D=this.bloomB;e.bindFramebuffer(e.FRAMEBUFFER,w.fbo),e.viewport(0,0,g,v),e.useProgram(this.bright.prog),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.tex),e.uniform1i(this.bright.u.u_src,0),e.uniform2f(this.bright.u.u_texel,s*.25/r,s*.25/i),this.fullscreen(),e.useProgram(this.blur.prog),e.uniform1i(this.blur.u.u_src,0);for(let R=0;R<2;R++)e.bindFramebuffer(e.FRAMEBUFFER,D.fbo),e.bindTexture(e.TEXTURE_2D,w.tex),e.uniform2f(this.blur.u.u_dir,1/g,0),this.fullscreen(),e.bindFramebuffer(e.FRAMEBUFFER,w.fbo),e.bindTexture(e.TEXTURE_2D,D.tex),e.uniform2f(this.blur.u.u_dir,0,1/v),this.fullscreen()}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,r,i),e.useProgram(this.comp.prog),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o.tex),e.uniform1i(this.comp.u.u_scene,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,m&&this.bloomA?this.bloomA.tex:o.tex),e.uniform1i(this.comp.u.u_bloom,1);let d=m||a.scanlines>0||a.curvature>0||a.chroma>0||a.vignette>0||a.grain>0||a.flicker>0;e.uniform1i(this.comp.u.u_pass,this.transparent||!d?1:0),e.uniform1f(this.comp.u.u_bloomAmt,m?a.bloom/100:0),e.uniform1f(this.comp.u.u_scan,a.scanlines/100),e.uniform1f(this.comp.u.u_curve,a.curvature/100),e.uniform1f(this.comp.u.u_chroma,a.chroma/100),e.uniform1f(this.comp.u.u_vig,a.vignette/100),e.uniform1f(this.comp.u.u_grain,a.grain/100),e.uniform1f(this.comp.u.u_flicker,a.flicker/100),e.uniform1f(this.comp.u.u_time,a.time),e.uniform1f(this.comp.u.u_rows,t.rows),this.fullscreen(),e.activeTexture(e.TEXTURE0)}dispose(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}};function Pt(){let t=1280,a=document.createElement("canvas");a.width=t,a.height=800;let e=a.getContext("2d"),r=e.createRadialGradient(t*.32,144,40,t*.5,496,t*.85);r.addColorStop(0,"#2c2288"),r.addColorStop(.5,"#0e0a30"),r.addColorStop(1,"#04030a"),e.fillStyle=r,e.fillRect(0,0,t,800);let i=(u,h,l,f)=>{e.save(),e.translate(u+l*.12,h+l*1.02),e.scale(1,.2);let m=e.createRadialGradient(0,0,0,0,0,l*1.15);m.addColorStop(0,"rgba(0,0,0,0.7)"),m.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=m,e.beginPath(),e.arc(0,0,l*1.15,0,Math.PI*2),e.fill(),e.restore();let d=e.createRadialGradient(u-l*.36,h-l*.42,l*.04,u,h,l);for(let[g,v]of f)d.addColorStop(g,v);e.fillStyle=d,e.beginPath(),e.arc(u,h,l,0,Math.PI*2),e.fill();let s=e.createRadialGradient(u-l*.4,h-l*.46,0,u-l*.4,h-l*.46,l*.22);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(u-l*.4,h-l*.46,l*.22,0,Math.PI*2),e.fill()},o=t*.47,n=(u,h)=>{e.save(),e.translate(o,376),e.rotate(-.32);let l=e.createLinearGradient(-432,0,432,0);l.addColorStop(0,"#ffffff"),l.addColorStop(.5,"#cbbcff"),l.addColorStop(1,"#8a81f2"),e.strokeStyle=l,e.lineWidth=240*.085,e.beginPath(),e.ellipse(0,0,427.2,110.4,0,u,h),e.stroke(),e.restore()};n(Math.PI,Math.PI*2),i(o,376,240,[[0,"#ffffff"],[.3,"#f4f0ff"],[.62,"#d2c9ff"],[.88,"#9d92f7"],[1,"#7064dc"]]),n(0,Math.PI),i(t*.8,240,76,[[0,"#fff7e0"],[.4,"#ffd27d"],[.8,"#f0883a"],[1,"#c4561c"]]),i(t*.19,560,800*.068,[[0,"#e8ffff"],[.4,"#7aeaf5"],[.8,"#35b2d2"],[1,"#1a7c9c"]]);let c=e.createLinearGradient(0,624,0,800);return c.addColorStop(0,"rgba(138,129,242,0)"),c.addColorStop(1,"rgba(138,129,242,0.18)"),e.fillStyle=c,e.fillRect(0,624,t,176),a}function Ut(){let t=1280,a=document.createElement("canvas");a.width=t,a.height=800;let e=a.getContext("2d"),r=e.createLinearGradient(0,0,t,800);r.addColorStop(0,"#0e1240"),r.addColorStop(1,"#3a1d8f"),e.fillStyle=r,e.fillRect(0,0,t,800);let i=(o,n,c,[u,h,l])=>{let f=e.createRadialGradient(o,n,0,o,n,c);f.addColorStop(0,`rgba(${u},${h},${l},0.95)`),f.addColorStop(.45,`rgba(${u},${h},${l},0.5)`),f.addColorStop(1,`rgba(${u},${h},${l},0)`),e.fillStyle=f,e.fillRect(0,0,t,800)};return i(t*.18,176,t*.55,[255,72,140]),i(t*.86,144,t*.5,[48,200,255]),i(t*.72,736,t*.5,[255,172,64]),i(t*.3,704,t*.42,[128,84,255]),a}function Lt(){let t=1280,a=document.createElement("canvas");a.width=t,a.height=800;let e=a.getContext("2d"),r=e.createLinearGradient(0,0,0,800);r.addColorStop(0,"#16303f"),r.addColorStop(.45,"#07121c"),r.addColorStop(1,"#02050a"),e.fillStyle=r,e.fillRect(0,0,t,800);let i=e.createRadialGradient(t*.5,-48,0,t*.5,-48,t*.6);return i.addColorStop(0,"rgba(205,225,240,0.95)"),i.addColorStop(.35,"rgba(110,150,180,0.5)"),i.addColorStop(1,"rgba(30,60,90,0)"),e.fillStyle=i,e.fillRect(0,0,t,800),a}var rt=[{name:"Rocket",video:"/ascii-generator/samples/rocket.mp4"},{name:"Orb",make:Pt},{name:"Gradient",make:Ut},{name:"Spotlight",make:Lt}],Ot=class{id=0;kind="none";name="";width=0;height=0;el=null;video=null;isSample=!1;bytes=null;url=null;get isVideo(){return this.video!==null}get isMoving(){return!!this.video&&!this.video.paused}get duration(){return this.video&&Number.isFinite(this.video.duration)?this.video.duration:0}borrowed=!1;reset(){this.video&&!this.borrowed&&(this.video.pause(),this.video.removeAttribute("src"),this.video.load()),this.url&&URL.revokeObjectURL(this.url),this.video=null,this.url=null,this.el=null,this.bytes=null,this.borrowed=!1}borrowVideo(t,a,e){this.reset(),this.borrowed=!0,this.video=t,this.el=t,this.kind="video",this.width=a,this.height=e,this.name="Preview",this.isSample=!0,this.id++}sampleIdx=-1;loadSample(t){this.sampleIdx=t??(this.sampleIdx+1)%rt.length;let a=rt[this.sampleIdx];if("video"in a)return this.loadVideo(a.video,`Sample \xB7 ${a.name}`,!0);this.reset();let e=a.make();this.setImage(e,e.width,e.height,`Sample \xB7 ${a.name}`,!0)}async loadUrl(t,a){this.reset();let e=await fetch(t);if(!e.ok)throw Error(`The picture ${a} could not be loaded.`);let r=await createImageBitmap(await e.blob());this.setImage(r,r.width,r.height,a,!0)}loadCanvas(t,a){this.reset(),this.setImage(t,t.width,t.height,a,!0)}async loadFile(t){if(t.type.startsWith("video/"))await this.loadVideo(t);else{if(!t.type.startsWith("image/"))throw Error("That file type is not supported. Use an image or a video.");this.reset(),this.bytes=t.size;try{let a=await createImageBitmap(t);this.setImage(a,a.width,a.height,t.name,!1)}catch{let a=URL.createObjectURL(t);try{let e=new Image;e.src=a,await e.decode();let r=e.naturalWidth||1024,i=e.naturalHeight||1024,o=document.createElement("canvas");o.width=r,o.height=i,o.getContext("2d").drawImage(e,0,0,r,i),this.setImage(o,r,i,t.name,!1)}finally{URL.revokeObjectURL(a)}}}}setImage(t,a,e,r,i){this.kind="image",this.el=t,this.width=a,this.height=e,this.name=r,this.isSample=i,this.id++}async loadVideo(t,a,e=!1){this.reset(),this.bytes=typeof t=="string"?null:t.size;let r=document.createElement("video");if(r.muted=!0,r.loop=!0,r.playsInline=!0,r.preload="auto",r.crossOrigin="anonymous",typeof t=="string"){let i=await fetch(t);if(!i.ok)throw Error("The sample video could not be loaded.");this.url=URL.createObjectURL(await i.blob())}else this.url=URL.createObjectURL(t);r.src=this.url,await new Promise((i,o)=>{r.onloadeddata=()=>i(),r.onerror=()=>o(Error("This video could not be decoded by your browser."))}),this.video=r,this.kind="video",this.el=r,this.width=r.videoWidth,this.height=r.videoHeight,this.name=a??(typeof t=="string"?"Video":t.name),this.isSample=e,this.id++,await r.play().catch(()=>{})}async seek(t){let a=this.video;a&&(Math.abs(a.currentTime-t)<.001||await new Promise(e=>{let r=()=>{a.removeEventListener("seeked",r),clearTimeout(i),e()},i=setTimeout(r,2500);a.addEventListener("seeked",r),a.currentTime=t}))}},Xt=["normal","overlay","soft","screen","multiply"],At=["720p","1080p","4K"],Nt={style:"classic",customRamp:" .:-=+*#%@",font:"geist",cols:130,spacing:.5,tileGap:30,tileSoft:50,tileInk:"auto",tileAccent:100,tileFlip:100,fGrain:45,fGlow:50,fBlur:30,fFringe:35,fWarm:55,pAmount:100,pDrift:35,pSplash:55,pGather:70,pDepth:50,pMelt:!1,brightness:0,contrast:0,gamma:1,cutoff:6,scatter:0,autoLevels:!0,invert:!1,colorMode:"palette",monoColor:"#F4F4F7",palette:"devault",boost:25,bgMode:"dark",bgColor:"#0D0D12",edges:!0,edgeStrength:55,edgeSmooth:40,bloom:22,scanlines:0,curvature:0,chroma:0,vignette:18,grain:0,flicker:0,shimmer:0,animate:!1,overlay:!1,underlay:100,glyphOpacity:70,glyphFade:0,blend:"normal",ditherPattern:"bayer4",exportScale:2,exportSeconds:5},it={style:"classic",font:"geist",spacing:.5,tileGap:30,tileSoft:50,tileInk:"auto",tileAccent:100,tileFlip:100,fGrain:45,fGlow:50,fBlur:30,fFringe:35,fWarm:55,pAmount:100,pDrift:35,pSplash:55,pGather:70,pDepth:50,pMelt:!1,brightness:0,contrast:0,gamma:1,cutoff:6,autoLevels:!0,invert:!1,scatter:0,colorMode:"mono",monoColor:"#F4F4F7",palette:"devault",boost:25,bgMode:"dark",edges:!1,edgeStrength:55,edgeSmooth:40,bloom:0,scanlines:0,curvature:0,chroma:0,vignette:0,grain:0,flicker:0,shimmer:0,animate:!1,overlay:!1,underlay:100,glyphOpacity:70,glyphFade:0,blend:"normal",ditherPattern:"bayer4"},T=(t,a,e)=>({id:t,label:a,patch:{...it,...e}}),ot=[T("devault","Devault",{colorMode:"palette",palette:"devault",edges:!0,bloom:22,vignette:18,cols:130}),T("mono","Mono",{}),T("terminal","Old monitor",{colorMode:"palette",palette:"phosphor",bgMode:"black",bloom:38,scanlines:35,curvature:20,vignette:35,grain:14,flicker:10,animate:!0}),T("amber","Amber glow",{style:"detailed",colorMode:"palette",palette:"amber",bgMode:"black",bloom:45,scanlines:25,vignette:30,grain:10,cols:150}),T("matrix","Digital rain",{style:"binary",colorMode:"palette",palette:"phosphor",bgMode:"black",bloom:50,shimmer:70,contrast:25,animate:!0}),T("newsprint","Printed page",{style:"detailed",colorMode:"mono",monoColor:"#14141A",bgMode:"paper",contrast:20,grain:18,cols:150}),T("braille","Braille",{style:"braille",colorMode:"palette",palette:"ice",bloom:15,cols:110}),T("halftone","Halftone",{style:"dots",colorMode:"mono",bgMode:"black",contrast:20,cols:90}),T("colour","True colour",{style:"detailed",colorMode:"source",boost:35,edges:!0,bloom:15,cols:150}),T("bricks","Brick mosaic",{style:"lego",colorMode:"source",boost:45,contrast:12,cols:64}),T("tiles","Letter tiles",{style:"tiles",colorMode:"source",boost:30,bgMode:"custom",bgColor:"#FAFAF9",cutoff:10,contrast:14,tileInk:"light",cols:110}),T("film","Film",{style:"film",colorMode:"source",bgMode:"black",bloom:14,vignette:30,animate:!0,edges:!1,contrast:0}),T("particle","Particle",{style:"particle",colorMode:"source",bgMode:"black",bloom:20,vignette:0,animate:!0,edges:!1}),T("tiles-grey","Grey tiles",{style:"tiles",colorMode:"mono",bgMode:"custom",bgColor:"#FAFAF9",contrast:12,cutoff:12,tileInk:"light",cols:110}),T("ascii-gradient","ASCII Gradient",{overlay:!0,style:"custom",customRamp:" .xXSO0#@",colorMode:"mono",monoColor:"#FFFFFF",glyphOpacity:55,glyphFade:70,scatter:60,cols:125,spacing:.62,cutoff:10,grain:6}),T("binary-gradient","Binary Gradient",{overlay:!0,style:"custom",customRamp:" .o0018",colorMode:"mono",monoColor:"#FFFFFF",glyphOpacity:72,glyphFade:65,scatter:30,cols:165,spacing:.68,cutoff:8,grain:8}),T("dither-gradient","Dither Gradient",{overlay:!0,style:"dither",colorMode:"mono",monoColor:"#FFFFFF",glyphOpacity:45,glyphFade:40,blend:"soft",cols:240,cutoff:0,contrast:10}),T("halftone-gradient","Halftone Gradient",{overlay:!0,style:"dots",colorMode:"mono",monoColor:"#000000",glyphOpacity:45,blend:"multiply",invert:!0,cols:110,cutoff:4})],Vt={tiles:"Every cell becomes a tile in your picture's own colours, with a letter on it, on a light page.","tiles-grey":"Grey tiles with a letter on each, on a light page, with a few letters in colour.",bricks:"Rebuilds the picture from toy bricks with studs, in a limited set of brick colours.","ascii-gradient":"Keeps your gradient and scatters small ASCII characters across it, brightest where the gradient is brightest.","binary-gradient":"Keeps your gradient and fills it with tiny 0s and 1s that fade out in the shadows.","dither-gradient":"Keeps your gradient and adds a fine ordered-dither grain on top.","halftone-gradient":"Keeps your gradient and prints dark halftone dots over it."};for(let t of ot)t.hint=Vt[t.id];var $t=class{state;listeners=new Set;constructor(t){this.state={...t}}get(){return this.state}set(t){let a=[],e={...this.state};for(let r of Object.keys(t))e[r]!==t[r]&&(e[r]=t[r],a.push(r));a.length&&(this.state=e,this.listeners.forEach(r=>r(this.state,a)))}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}};function ke(t){let a=t.bgMode==="dark"?"#0D0D12":t.bgMode==="black"?"#000000":t.bgMode==="paper"?"#F2EFE8":t.bgColor,e=/^#?([0-9a-f]{6})$/i.exec(a.trim()),r=e?parseInt(e[1],16):855314;return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255,t.bgMode==="transparent"?0:1]}function lt(t){if(t.bgMode==="paper")return!0;if(t.bgMode!=="custom")return!1;let[a,e,r]=ke(t);return .299*a+.587*e+.114*r>.55}function jt(t){let a=Ze(t),e=new Float32Array(12);return[0,85,170,255].forEach((r,i)=>{for(let o=0;o<3;o++)e[i*3+o]=a[r*3+o]/255}),e}var Yt=600,zt=class{store;canvas;stage;pad;cover;source=new Ot;renderer;analyzer=new yt;edgeClient=new kt;edgeCache=null;latestEdges=null;running=!1;dirty=!1;raf=0;t0=performance.now();onFrame=null;metrics=null;error=null;constructor(t,a,e,r=!0,i=48,o=!1,n=!0){this.store=t,this.canvas=a,this.stage=e,this.pad=i,this.cover=o,this.renderer=new at(a,{alpha:!1,keepPixels:n}),r&&(t.subscribe(()=>this.invalidate()),new ResizeObserver(()=>this.invalidate()).observe(e))}analyzeParams(t,a,e,r){let i=!t.overlay&&lt(t);return{cols:a,aspect:this.aspectOf(t),style:we(t.style,t.customRamp),brightness:t.brightness,contrast:t.contrast,gamma:t.gamma,autoLevels:t.autoLevels,cutoff:t.cutoff,invert:t.invert!==i,lightBg:i,colorMode:t.colorMode,mono:Me(t.monoColor),lut:Ze(t.palette),boost:t.boost,edges:e,edgeStrength:t.edgeStrength,time:r,shimmer:t.shimmer,ditherPattern:t.ditherPattern,overlay:t.overlay,glyphFade:t.glyphFade,scatter:t.scatter,tileGap:t.tileGap,tileSoft:t.tileSoft,tileInk:t.tileInk,tileAccent:t.tileAccent,tileFlip:t.tileFlip}}fx(t,a){return{bloom:t.bloom,scanlines:t.scanlines,curvature:t.curvature,chroma:t.chroma,vignette:t.vignette,grain:t.grain,flicker:t.flicker,time:a}}now(){return(performance.now()-this.t0)/1e3}get animating(){return this.store.get().animate||this.source.isMoving}aspectOf(t){return Qe(we(t.style,t.customRamp).kind,t.spacing)}colsFor(t){let a=this.source;if(!a.width)return t.cols;let e=a.height/a.width*this.aspectOf(t);return Math.max(4,Math.min(t.cols,Math.floor(Yt/e)))}async edgesFor(t,a,e,r,i){let o=this.source;if(!o.el)return null;let n=o.isVideo&&(o.isMoving||i==="export"),c=r/100;if(!n){let h=`${o.id}|${o.isVideo?o.video?.currentTime:0}|${t}|${a}|${r}`;if(this.edgeCache?.key===h)return this.edgeCache.res;let l=this.analyzer.edgeInput(o.el,o.width,o.height,t,a,e),f=await this.edgeClient.compute(l.pixels,l.w,l.h,t,a,c);return this.edgeCache={key:h,res:f},f}if(i==="export"){let h=this.analyzer.edgeInput(o.el,o.width,o.height,t,a,e);return this.edgeClient.compute(h.pixels,h.w,h.h,t,a,c)}if(!this.edgeClient.busy){let h=this.analyzer.edgeInput(o.el,o.width,o.height,t,a,e);this.edgeClient.compute(h.pixels,h.w,h.h,t,a,c).then(l=>{this.latestEdges={cols:t,rows:a,res:l}})}let u=this.latestEdges;return u&&u.cols===t&&u.rows===a?u.res:null}async buildCells(t,a){let e=this.source;if(!e.el||!e.width)return null;let r=this.store.get(),i=this.aspectOf(r),o=this.colsFor(r),n=Ue(e.width,e.height,o,i),c=r.edges?await this.edgesFor(o,n,i,r.edgeSmooth,a):null,u=this.store.get(),h=this.colsFor(u),l=c&&c.cols===h&&c.rows===Ue(e.width,e.height,h,this.aspectOf(u))?c:null;return this.analyzer.run(e.el,e.width,e.height,this.analyzeParams(u,h,u.edges?l:null,t))}async drawFrame(t,a,e,r){let i=this.store.get(),o=this.source;if(i.style==="film"&&o.el&&o.width)return t.draw({cols:1,rows:1,cellW:a.w,cellH:a.h,count:0,buf:new ArrayBuffer(0),atlas:Oe(we("classic",""),i.font,4,8,0),bg:ke(i),film:{el:o.el,w:o.width,h:o.height,key:o.isVideo?null:String(o.id),grain:i.fGrain/100,glow:i.fGlow/100,blur:i.fBlur/100,fringe:i.fFringe/100,warm:i.fWarm/100,tone:{contrast:2**(i.contrast/50),brightness:i.brightness/200,gamma:1/Math.max(.05,i.gamma)},time:e}},this.fx(i,e)),{cols:1,rows:1,cellW:a.w,cellH:a.h,width:a.w,height:a.h};if(i.style==="particle"&&o.el&&o.width)return t.draw({cols:1,rows:1,cellW:a.w,cellH:a.h,count:0,buf:new ArrayBuffer(0),atlas:Oe(we("classic",""),i.font,4,8,0),bg:ke(i),particle:{el:o.el,w:o.width,h:o.height,key:o.isVideo?null:String(o.id),drift:i.pDrift/100,splash:i.pSplash/100,gather:i.pGather/100,depth:i.pDepth/100,melt:i.pMelt,amount:i.pAmount/100,tone:{contrast:2**(i.contrast/50),brightness:i.brightness/200,gamma:1/Math.max(.05,i.gamma),cutoff:i.cutoff/100},look:{mode:i.colorMode==="source"?0:i.colorMode==="mono"?1:2,boost:i.boost/100,invert:i.invert,mono:Me(i.monoColor).map(d=>d/255),pal:jt(i.palette)},time:e,additive:!lt(i)}},this.fx(i,e)),{cols:1,rows:1,cellW:a.w,cellH:a.h,width:a.w,height:a.h};let n=await this.buildCells(e,r);if(!n)return null;let c=this.store.get(),u=Math.max(2,Math.round(a.w/n.cols)),h=Math.max(4,Math.round(a.h/n.rows)),l=Oe(n.style,c.font,u,h,c.tileGap),f=this.source,m=c.overlay&&f.el?{el:f.el,w:f.width,h:f.height,key:f.isVideo?null:String(f.id),amount:c.underlay/100,opacity:c.glyphOpacity/100,mode:Math.max(0,Xt.indexOf(c.blend))}:void 0;return t.draw({cols:n.cols,rows:n.rows,cellW:u,cellH:h,count:n.count,buf:n.buf,atlas:l,bg:ke(c),base:m},this.fx(c,e)),{cols:n.cols,rows:n.rows,cellW:u,cellH:h,width:n.cols*u,height:n.rows*h}}async getText(){if(this.store.get().style==="particle"||this.store.get().style==="film")return"";let t=await this.buildCells(this.animating?this.now():0,"await");return t?xt(t):""}exportBox(t,a,e=!1){let r=this.source;if(!r.width||!r.height)return null;let i=Math.min(a,Math.max(t,Math.max(r.width,r.height)))/Math.max(r.width,r.height),o=Math.max(2,Math.round(r.width*i)),n=Math.max(2,Math.round(r.height*i));return e&&(o-=o%2,n-=n%2),{w:o,h:n}}invalidate(){this.forced=!0,this.schedule()}schedule(){this.raf||=requestAnimationFrame(()=>{this.raf=0,this.tick()})}async tick(){if(this.running){this.dirty=!0;return}this.running=!0;let t=performance.now(),a=!1;try{do this.dirty=!1,await this.renderPreview()&&(a=!0);while(this.dirty)}catch(e){this.error=e instanceof Error?e.message:String(e),console.error(e)}finally{this.running=!1}if(this.animating){let e=a?this.minFrameMs-(performance.now()-t):0;e>4?window.setTimeout(()=>this.schedule(),e):this.schedule()}}minFrameMs=0;setMaxFps(t){this.minFrameMs=t>0?1e3/t:0}newFramesOnly=!1;minVideoStep=0;forced=!0;drawnAt=-1;setNewFramesOnly(t,a=0){this.newFramesOnly=t,this.minVideoStep=a>0?1/a-.004:0}async renderPreview(){let t=this.source;if(!t.el||!t.width)return!1;let a=t.video?t.video.currentTime:-1;if(this.newFramesOnly&&!this.forced&&t.video&&!this.store.get().animate){let m=a-this.drawnAt;if(m===0||m>0&&m<this.minVideoStep)return!1}this.forced=!1,this.drawnAt=a;let e=Math.min(window.devicePixelRatio||1,2),r=Math.max(120,this.stage.clientWidth-this.pad),i=Math.max(120,this.stage.clientHeight-this.pad),o=(this.cover?Math.max:Math.min)(r/t.width,i/t.height),n=t.width*o,c=t.height*o,u={w:Math.min(4096,Math.round(n*e)),h:Math.min(4096,Math.round(c*e))},h=this.animating?this.now():0,l=t.isMoving?"latest":"await",f=await this.drawFrame(this.renderer,u,h,l);return f?(this.canvas.style.width=`${n}px`,this.canvas.style.height=`${c}px`,this.metrics=f,this.error=null,this.onFrame?.(f),!0):!1}};export{$t as a,Ge as c,ot as i,xe as l,it as n,At as o,Nt as r,at as s,zt as t};
