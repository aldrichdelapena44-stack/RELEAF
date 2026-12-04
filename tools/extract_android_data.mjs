import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

function extract(source, resourcePaths) {
  const datasets = {};
  const reports = {
    formattedStrings: [],
    htmlStrings: [],
    warnings: []
  };

  const routes = {
    MainActivity:"/welcome",
    HomeActivity:"/home",
    MenuActivity:null,
    ProfileSetupActivity:"/profile/setup",
    ProfileActivity:"/profile",
    FAQActivity:"/faq",
    AboutActivity:"/about",
    TermsActivity:"/terms",
    CameraActivity:"/camera",
    ImageActivity:"/gallery/photos",
    VideoActivity:"/gallery/videos",
    ImageViewerActivity:"/gallery/photos/:id",
    VideoViewerActivity:"/gallery/videos/:id",
    NotificationActivity:"/notifications",
    WasteManagementActivity:"/waste",
    WasteClassificationActivity:"/waste/classification",
    BiodegradableActivity:"/waste/classification/biodegradable",
    NonBiodegradableActivity:"/waste/classification/non-biodegradable",
    RecyclableActivity:"/waste/classification/recyclable",
    WasteSegregationActivity:"/waste/segregation",
    RecyclableMaterialsActivity:"/waste/materials",
    RecyclingConceptsActivity:"/waste/recycling-concepts",
    RecyclingTipsActivity:"/waste/recycling-tips",
    PlantationManagementActivity:"/plantation",
    PlantInformationActivity:"/plantation/plants",
    PlantDetailActivity:"/plantation/plants/:id",
    PlantCareActivity:"/plantation/care",
    PlantCareDetailActivity:"/plantation/care/:id",
    RecommendedPlantsActivity:"/plantation/recommended",
    SeasonalPlantingGuideActivity:"/plantation/seasons",
    SeasonDetailActivity:"/plantation/seasons/:id",
    SoilRequirementsActivity:"/plantation/soil",
    SoilDetailActivity:"/plantation/soil/:topic",
    PestControlActivity:"/pests",
    CommonPestsActivity:"/pests/common",
    PestCharacteristicsActivity:"/pests/characteristics",
    PestDetailActivity:"/pests/details/:id",
    PestCausesActivity:"/pests/causes",
    PestPreventionActivity:"/pests/prevention",
    PestTechniquesActivity:"/pests/techniques",
    PestIdentificationActivity:"/pests/identification"
  };

  const line = (f,i=0) => f.s.slice(0,i).split("\n").length;

  function fail(f,i,m) {
    throw Error(`${f?.name || "extractor"}:${f ? line(f,i) : 1}: ${m}`);
  }

  function check(b,f,i,m) {
    if (!b) fail(f,i,m);
  }

  function note(f,i,v) {
    for (const [key,re] of [
      ["formattedStrings",/%(?:\d+\$)?[sdif]\b/g],
      ["htmlStrings",/<\/?[a-zA-Z][^>]*>/g]
    ]) {
      const matches = v.match(re);
      if (matches) {
        reports[key].push({
          source:f.name,line:line(f,i),matches,value:v
        });
      }
    }
    return v;
  }

  function escapes(v,f,i,xml=false) {
    return v.replace(
      /\\(u+[0-9a-fA-F]{4}|[0-3][0-7]{0,2}|[4-7][0-7]?|[\s\S])/g,
      (_,a) => {
        const map = {
          n:"\n",r:"\r",t:"\t",b:"\b",f:"\f",s:" ",
          '"':'"',"'":"'","\\":"\\"
        };
        if (Object.hasOwn(map,a)) return map[a];
        if (xml && ["@","?"].includes(a)) return a;
        if (/^u+[a-fA-F0-9]{4}$/.test(a))
          return String.fromCharCode(parseInt(a.slice(-4),16));
        if (/^[0-7]+$/.test(a))
          return String.fromCharCode(parseInt(a,8));
        fail(f,i,`Unknown escape ${a}`);
      }
    );
  }

  const files = Object.fromEntries(
    Object.entries(source).map(([name,s]) => [name,{name,s}])
  );

  const java = Object.values(files).filter(f => f.name.endsWith(".java"));
  const xml = Object.values(files).filter(f => f.name.endsWith(".xml"));

  function get(name) {
    const a = Object.values(files).filter(
      f => f.name === name || f.name.endsWith("/"+name)
    );
    if (a.length !== 1)
      throw Error(`${name}:1: Missing or ambiguous source file`);
    return a[0];
  }

  const lex =
    /\s+|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\r\n])*"|'(?:\\[\s\S]|[^'\\\r\n])*'|[A-Za-z_$][\w$]*|\d+|->|[^\s]/gy;

  for (const f of java) {
    f.t = [];
    let cursor = 0;

    while (cursor < f.s.length) {
      lex.lastIndex = cursor;
      const m = lex.exec(f.s);
      check(m,f,cursor,"Java tokenization failed");

      const r = m[0];
      cursor = lex.lastIndex;

      if (/^\s|^\/\/|^\/\*/.test(r)) continue;

      check(r !== '"' && r !== "'",f,m.index,
        "Unterminated Java string");

      f.t.push({
        r,i:m.index,
        ...(r.startsWith('"')
          ? {v:note(f,m.index,escapes(r.slice(1,-1),f,m.index))}
          : {})
      });
    }
  }

  const raw = t => t.map(x => x.r).join("");
  const at = (t,i,a) => a.every((r,j) => t[i+j]?.r === r);
  const find = (t,a) => t.flatMap((_,i) => at(t,i,a) ? [i] : []);
  const pairs = {"(":")","[":"]","{":"}"};

  function end(t,i,f) {
    const st = [];
    for (let j=i;j<t.length;j++) {
      const r=t[j].r;
      if (Object.hasOwn(pairs,r)) st.push(pairs[r]);
      else if (")]}".includes(r)) {
        check(st.pop() === r,f,t[j].i,"Unbalanced expression");
        if (!st.length) return j;
      }
    }
    fail(f,t[i]?.i,"Unclosed expression");
  }

  function split(t,del,f) {
    const a=[];
    let s=0;
    for (let j=0;j<t.length;j++) {
      if (Object.hasOwn(pairs,t[j].r)) j=end(t,j,f);
      else if (t[j].r===del) {
        check(j>s,f,t[j].i,"Empty expression");
        a.push(t.slice(s,j));
        s=j+1;
      }
    }
    if (s<t.length) a.push(t.slice(s));
    return a;
  }

  function init(f,n) {
    const a=find(f.t,[n,"="]);
    check(a.length===1,f,0,
      `Expected one initializer ${n}, found ${a.length}`);

    const s=a[0]+2;
    for (let j=s;j<f.t.length;j++) {
      if (Object.hasOwn(pairs,f.t[j].r)) j=end(f.t,j,f);
      else if (f.t[j].r===";") return f.t.slice(s,j);
    }
    fail(f,f.t[s].i,`Unclosed initializer ${n}`);
  }

  function arr(t,f) {
    const i=t.findIndex(x=>x.r==="{");
    check(i>=0 &&
      /^(?:new(?:String|int|long|boolean)(?:\[\])+)?$/.test(raw(t.slice(0,i))),
      f,t[0]?.i,"Invalid array");

    check(end(t,i,f)===t.length-1,f,t[i].i,"Array trailing tokens");
    return split(t.slice(i+1,-1),",",f);
  }

  function expr(t,p,f) {
    check(at(t,0,[...p,"("]) &&
      end(t,p.length,f)===t.length-1,
      f,t[0]?.i,`Expected ${p.join("")} call`);

    return split(t.slice(p.length+1,-1),",",f);
  }

  function calls(f,n) {
    return find(f.t,[n,"("]).flatMap(i=>{
      const j=end(f.t,i+1,f);
      return f.t[j+1]?.r==="{"
        ? []
        : [{i,args:split(f.t.slice(i+2,j),",",f),pos:f.t[i].i}];
    });
  }

  function one(f,n,p=()=>true) {
    const a=calls(f,n).filter(p);
    check(a.length===1,f,0,
      `Expected one ${n} call, found ${a.length}`);
    return a[0];
  }

  const arity=(a,n,f,i=0)=>
    check(a.length===n,f,i,
      `Expected ${n} arguments; found ${a.length}`);

  function entity(v,f,i) {
    return v.replace(/&(?:#[xX][\da-fA-F]+|#\d+|\w+);|&/g,a=>{
      const map={
        "&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&apos;":"'"
      };
      if (Object.hasOwn(map,a)) return map[a];
      if (/^&#x/i.test(a))
        return String.fromCodePoint(parseInt(a.slice(3,-1),16));
      if (/^&#\d+;$/.test(a))
        return String.fromCodePoint(parseInt(a.slice(2,-1),10));
      fail(f,i,`Unknown XML entity ${a}`);
    });
  }

  function parseXml(f) {
    const doc={tag:"document",c:[],a:{},i:0};
    const stack=[doc];
    const re=/<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<(?:"[^"]*"|'[^']*'|[^'"<>])*>|[^<]+/gy;

    let pos=0;
    while (pos<f.s.length) {
      re.lastIndex=pos;
      const m=re.exec(f.s);
      check(m,f,pos,"Malformed XML");

      const r=m[0],i=pos,p=stack.at(-1);
      pos=re.lastIndex;

      if (r.startsWith("<!--") || r.startsWith("<?")) continue;

      if (r.startsWith("<![CDATA[")) {
        p.c.push({v:r.slice(9,-3)});
        continue;
      }

      if (!r.startsWith("<")) {
        p.c.push({v:entity(r,f,i)});
        continue;
      }

      if (r.startsWith("</")) {
        check(stack.length>1 && p.tag===r.slice(2,-1).trim(),
          f,i,"Mismatched XML tag");
        stack.pop();
        continue;
      }

      const o=r.match(/^<([\w:.-]+)/);
      check(o,f,i,"Unsupported XML tag");

      const self=/\/\s*>$/.test(r);
      const attrs=r.slice(o[0].length,self?r.lastIndexOf("/"):-1);
      const node={tag:o[1],a:{},c:[],i,opening:r,self};

      const reA=/\s+([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gy;

      let k=0;
      while (attrs.slice(k).trim()) {
        reA.lastIndex=k;
        const a=reA.exec(attrs);
        check(a,f,i,"Invalid XML attribute");
        node.a[a[1]]=entity(a[2]??a[3],f,i);
        k=reA.lastIndex;
      }

      p.c.push(node);
      if (!self) stack.push(node);
    }

    check(stack.length===1 && doc.c.filter(x=>x.tag).length===1,
      f,0,"Invalid XML root");

    return doc.c.find(x=>x.tag);
  }

  const children=n=>n.c.filter(x=>x.tag);
  const all=n=>[n,...children(n).flatMap(all)];

  const body=n=>n.c.map(
    x=>x.tag
      ? x.opening+(x.self?"":body(x)+`</${x.tag}>`)
      : x.v
  ).join("");

  for (const f of xml) f.x=parseXml(f);

  const strings={},plurals={},strLoc={};

  for (const f of xml.filter(
    f=>/^res\/values\/[^/]+\.xml$/.test(f.name)
  )) {
    for (const n of children(f.x)) {
      const k=n.a.name;
      if (n.tag==="string") {
        check(k&&!Object.hasOwn(strings,k),f,n.i,
          "Duplicate or unnamed string");
        strings[k]=escapes(body(n),f,n.i,true);
        strLoc[k]=[f,n.i];
      }

      if (n.tag==="plurals") {
        check(k&&!Object.hasOwn(plurals,k),f,n.i,
          "Duplicate or unnamed plurals");
        plurals[k]={};

        for (const a of children(n)) {
          check(a.tag==="item" && a.a.quantity &&
            !Object.hasOwn(plurals[k],a.a.quantity),
            f,a.i,"Malformed plural");

          plurals[k][a.a.quantity]=note(
            f,a.i,escapes(body(a),f,a.i,true)
          );
        }
      }
    }
  }

  function resolve(k,f,i,seen=new Set()) {
    check(Object.hasOwn(strings,k)&&!seen.has(k),
      f,i,`Missing or cyclic string ${k}`);

    const m=strings[k].match(/^@string\/(\w+)$/);
    return m
      ? resolve(m[1],...strLoc[k],new Set([...seen,k]))
      : strings[k];
  }

  for (const k of Object.keys(strings))
    strings[k]=note(...strLoc[k],resolve(k,...strLoc[k]));

  function xt(v,f,i) {
    const m=v.match(/^@string\/(\w+)$/);
    return note(f,i,m?resolve(m[1],f,i):escapes(v,f,i,true));
  }

  function str(t,f,env={}) {
    check(t.length,f,0,"Empty string expression");
    return note(f,t[0].i,split(t,"+",f).map(a=>{
      if (a.length===1 && Object.hasOwn(a[0],"v"))
        return a[0].v;

      const r=raw(a);
      const m=r.match(/^(?:getString\()?R\.string\.(\w+)\)?$/);

      if (m) return resolve(m[1],f,a[0].i);
      if (Object.hasOwn(env,r)) return env[r];

      fail(f,a[0].i,`Unsupported string ${r}`);
    }).join(""));
  }

  function num(t,f) {
    const r=raw(t);
    check(/^-?\d+$/.test(r)&&Number.isSafeInteger(+r),
      f,t[0]?.i,`Invalid integer ${r}`);
    return +r;
  }

  const stringsOf=(f,n)=>arr(init(f,n),f).map(t=>str(t,f));
  const con=(f,n)=>str(init(f,n),f);

  const equal=(f,...a)=>check(
    a[0].length>0 && a.every(x=>x.length===a[0].length),
    f,0,"Parallel arrays have different lengths"
  );

  const unique=(f,a)=>check(
    a.length>0 && new Set(a.map(x=>x.id)).size===a.length,
    f,0,"Empty dataset or duplicate IDs"
  );

  function route(activity,f,i,id=null) {
    check(Object.hasOwn(routes,activity),f,i,
      `Unapproved route: ${activity}`);

    const r=routes[activity];
    return r===null ? null : "#"+(
      id===null?r:r.replace(/:(?:id|topic)/g,encodeURIComponent(id))
    );
  }

  function classOf(t,f) {
    const m=raw(t).match(/(\w+Activity)\.class/);
    check(m,f,t[0]?.i,"Activity not found");
    return m[1];
  }

  const resources=new Map();

  for (const p of resourcePaths) {
    const m=p.match(/^res\/(drawable|mipmap)(?:-[^/]+)?\/([^/]+)\.([^.]+)$/);
    if (!m) continue;

    const [,type,n,ext]=m;
    const k=type+":"+n;
    const e={
      source:p,extension:ext.toLowerCase(),
      kind:files[p]?.x?.tag??null
    };

    if (!resources.has(k)) resources.set(k,[]);
    resources.get(k).push(e);
  }

  function webPath(n,e,type) {
    let folder="waste";

    if (n==="chatgpt_image_reference")
      return "img/recycling/recycling_symbol.png";

    if (/^quote_\d+$/.test(n) ||
      ["ic_greeting_bird","releaf_logo_wordmark","splash_bottom_art"].includes(n))
      folder="banners";

    else if (n==="plant_border_design" || /^releaf_(logo|splash)/.test(n))
      folder="branding";

    else if (/^(plant|pest|season|soil)_/.test(n))
      folder=({plant:"plants",pest:"pests",season:"seasons",soil:"soil"})[n.split("_")[0]];

    else if (n==="drainage") folder="soil";

    else if (/^(guide|practice)_/.test(n)||n==="recycle_standard")
      folder="recycling";

    else if (type==="mipmap"||/^(ic_|icon_|overview_|home_)/.test(n))
      folder="icons";

    return `img/${folder}/${n}.${e}`;
  }

  function asset(type,n) {
    const v=resources.get(type+":"+n)||[];
    let image=null,disposition="unresolved";

    if (v.length) {
      if (v.every(x=>/^(png|webp|jpe?g|svg|gif|bmp|avif|ico)$/.test(x.extension)) &&
          new Set(v.map(x=>x.extension)).size===1) {
        image=webPath(n,v[0].extension,type);
        disposition="copy-original-image";
      } else if (v.every(x=>x.kind==="vector")) {
        image=`img/icons/${n}.svg`;
        disposition="convert-vector-to-svg";
      } else if (v.every(x=>["shape","selector"].includes(x.kind))) {
        disposition="adapt-to-existing-css-tokens";
      } else {
        disposition="composite-or-variant-review";
      }
    }

    return {
      drawable:n,androidResourceType:type,
      androidResourceFiles:v.map(x=>x.source),
      image,disposition
    };
  }

  function img(t,f) {
    const m=raw(t).match(/^R\.(drawable|mipmap)\.(\w+)$/);
    check(m,f,t[0]?.i,"Invalid drawable expression");

    const a=asset(m[1],m[2]);
    check(a.image,f,t[0]?.i,`Missing required image ${m[2]}`);
    return a;
  }

  const imgs=(f,n)=>arr(init(f,n),f).map(t=>img(t,f));

  function add(file,name,data,src,counts) {
    datasets[file]={
      name,data,sources:src.map(s=>get(s).name),counts
    };
  }
  const p=get("PlantRepository.java");
  const pe=get("PestRepository.java");

  const plants=arr(init(p,"ALL"),p).map(t=>{
    const a=expr(t,["p"],p);
    arity(a,15,p,t[0].i);
    const s=i=>str(a[i],p);

    return {
      id:s(0),name:s(1),...img(a[2],p),
      season:s(3),description:s(4),
      sunlight:s(5),watering:s(6),
      soil:s(7),plantingPeriod:s(8),
      careSteps:[
        {title:s(9),body:s(10)},
        {title:s(11),body:s(12)},
        {title:s(13),body:s(14)}
      ]
    };
  });

  unique(p,plants);

  const pests=arr(init(pe,"ALL"),pe).map(t=>{
    const a=expr(t,["p"],pe);
    arity(a,10,pe,t[0].i);
    const s=i=>str(a[i],pe);

    return {
      id:s(0),name:s(1),...img(a[2],pe),
      meaning:s(3),scientificName:s(4),
      type:s(5),affects:s(6),mainProblem:s(7),
      commonInfo:s(8),characteristicsInfo:s(9)
    };
  });

  unique(pe,pests);

  add("plants.js","plants",plants,["PlantRepository.java"],{
    records:plants.length,
    careSteps:plants.reduce((n,x)=>n+x.careSteps.length,0)
  });

  add("pests.js","pests",pests,["PestRepository.java"],{
    records:pests.length,
    commonDescriptions:pests.filter(x=>x.commonInfo).length,
    characteristicsDescriptions:pests.filter(x=>x.characteristicsInfo).length
  });

  const h=get("PlantHarvestData.java");
  const b=find(h.t,["static","{"]);

  check(b.length===1,h,0,"Harvest static block not unique");
  const start=b[0]+1;

  function hv(a) {
    arity(a,2,h);
    const daysToHarvest=num(a[0],h);
    check(daysToHarvest>0,h,0,"Invalid harvest days");

    return {
      daysToHarvest,
      harvestDescription:str(a[1],h)
    };
  }

  const harvest=split(
    h.t.slice(start+1,end(h.t,start,h)),";",h
  ).map(t=>{
    const a=expr(t,["HARVEST_DATA",".","put"],h);
    arity(a,2,h,t[0].i);

    return {
      id:str(a[0],h),
      ...hv(expr(a[1],["new","HarvestInfo"],h))
    };
  });

  unique(h,harvest);

  check(
    harvest.length===plants.length &&
    plants.every(x=>harvest.some(y=>x.id===y.id)),
    h,0,"Harvest IDs differ from plants"
  );

  const fallback=hv(one(
    h,"HarvestInfo",c=>at(h.t,c.i-2,["return","new"])
  ).args);

  add("harvest_data.js","harvestData",
    {records:harvest,fallback},
    ["PlantHarvestData.java"],
    {records:harvest.length,fallbackDays:fallback.daysToHarvest}
  );

  const se=get("SeasonRepository.java");
  const sd=get("SeasonDetailActivity.java");

  check(
    !find(sd.t,["setOnClickListener","("]).length &&
    !find(sd.t,["new","Intent"]).length,
    sd,0,"Season detail navigation changed"
  );

  const seasons=arr(init(se,"ALL"),se).map(t=>{
    const a=expr(t,["new","Season"],se);
    arity(a,5,se,t[0].i);

    const ns=arr(a[3],se).map(t=>str(t,se));
    const ds=arr(a[4],se).map(t=>str(t,se));

    equal(se,ns,ds);

    return {
      id:str(a[0],se),
      name:str(a[1],se),
      dates:str(a[2],se),
      crops:ns.map((name,i)=>({
        name,description:ds[i],
        opensDetail:false,detailRoute:null
      }))
    };
  });

  unique(se,seasons);

  function seasonIcons(f) {
    const m={};
    let fallback=null;

    for (const i of find(f.t,["return","R",".","drawable","."])) {
      const a=img(f.t.slice(i+1,i+6),f);
      const pre=f.t.slice(i-9,i);

      if (pre[0]?.r==="if" &&
          Object.hasOwn(pre[2]||{},"v") &&
          raw(pre.slice(3))===".equals(id))") {
        m[pre[2].v]=a;
      } else {
        check(!fallback,f,f.t[i].i,"Multiple season icon defaults");
        fallback=a;
      }
    }

    const missing=seasons.filter(s=>!Object.hasOwn(m,s.id));

    check(missing.length===1&&fallback,f,0,"Season icons incomplete");
    m[missing[0].id]=fallback;
    return m;
  }

  const si=seasonIcons(get("SeasonPickerBaseActivity.java"));
  for (const s of seasons) Object.assign(s,si[s.id]);

  add("seasons.js","seasons",seasons,[
    "SeasonRepository.java",
    "SeasonDetailActivity.java",
    "SeasonPickerBaseActivity.java"
  ],{
    records:seasons.length,
    cropEntries:seasons.reduce((n,x)=>n+x.crops.length,0)
  });

  const r=get("RecommendedPlantsActivity.java");
  const ri=seasonIcons(r);

  const recommended=arr(init(r,"SEASONS"),r).map(t=>{
    const [name,id,...plantIds]=arr(t,r).map(t=>str(t,r));

    check(
      seasons.some(x=>x.id===id) &&
      plantIds.length &&
      plantIds.every(id=>plants.some(x=>x.id===id)),
      r,t[0].i,"Invalid recommended plant/season"
    );

    return {id,name,...ri[id],plantIds};
  });

  unique(r,recommended);

  const placements=recommended.flatMap(x=>x.plantIds);

  add("recommended_plants.js","recommendedPlants",
    recommended,["RecommendedPlantsActivity.java"],{
      groups:recommended.length,
      placements:placements.length,
      distinctPlantIds:new Set(placements).size
    }
  );

  const w=get("WasteClassificationActivity.java");

  const waste=calls(w,"addWasteCard").map(({args:a,pos})=>{
    arity(a,4,w,pos);

    const androidActivity=classOf(a[3],w);
    const f=get(androidActivity+".java");

    const labels=stringsOf(f,"labels");
    const images=imgs(f,"images");
    const descs=stringsOf(f,"descriptions");
    const c=one(f,"renderExamplesWithDescription");

    arity(c.args,5,f,c.pos);
    equal(f,labels,images,descs);

    check(c.args.slice(2).map(raw).join(",")==="labels,images,descriptions",
      f,c.pos,"Unexpected example array binding");

    return {
      label:str(a[1],w),...img(a[2],w),
      androidActivity,
      route:route(androidActivity,w,pos),
      title:str(c.args[0],f),
      description:str(c.args[1],f),
      examples:labels.map((label,i)=>({
        label,description:descs[i],...images[i]
      }))
    };
  });

  check(waste.length>0,w,0,"No waste categories");

  add("waste.js","waste",waste,[
    "WasteClassificationActivity.java",
    ...waste.map(x=>x.androidActivity+".java")
  ],{
    categories:waste.length,
    examples:waste.reduce((n,x)=>n+x.examples.length,0),
    categoryCounts:waste.map(x=>({
      title:x.title,records:x.examples.length
    }))
  });

  function paired(f,tn="TITLES",dn="DETAILS") {
    const a=stringsOf(f,tn),b=stringsOf(f,dn);
    equal(f,a,b);

    return a.map((title,i)=>({title,description:b[i]}));
  }

  for (const [filename,name,src] of [
    ["waste_segregation.js","wasteSegregation","WasteSegregationActivity.java"],
    ["recycling_tips.js","recyclingTips","RecyclingTipsActivity.java"]
  ]) {
    const d=paired(get(src));
    add(filename,name,d,[src],{records:d.length});
  }

  const rm=get("RecyclableMaterialsActivity.java");
  const ns=stringsOf(rm,"NAMES");
  const intro=stringsOf(rm,"INTRO");
  const im=imgs(rm,"IMAGES");

  const labs=arr(init(rm,"EXAMPLE_LABELS"),rm)
    .map(t=>arr(t,rm).map(t=>str(t,rm)));

  const ics=arr(init(rm,"EXAMPLE_ICONS"),rm)
    .map(t=>arr(t,rm).map(t=>img(t,rm)));

  equal(rm,ns,intro,im,labs,ics);

  const mats=ns.map((name,i)=>{
    equal(rm,labs[i],ics[i]);

    return {
      name,introduction:intro[i],...im[i],
      examples:labs[i].map((label,j)=>({label,...ics[i][j]}))
    };
  });

  add("recyclable_materials.js","recyclableMaterials",
    mats,["RecyclableMaterialsActivity.java"],{
      groups:mats.length,
      examples:mats.reduce((n,x)=>n+x.examples.length,0)
    }
  );

  const rc=get("RecyclingConceptsActivity.java");
  const steps=paired(rc,"STEPS","DETAILS");
  const images=imgs(rc,"IMAGES");
  equal(rc,steps,images);

  const hd=one(rc,"addHeading",c=>raw(c.args[0])==="definition");
  const bd=one(rc,"addParagraph",c=>raw(c.args[0])==="definition");

  const hero=one(rc,"setImageResource",
    c=>raw(c.args[0])==="R.drawable.chatgpt_image_reference");

  add("recycling_practices.js","recyclingPractices",{
    definitionHeading:str(hd.args[1],rc),
    definition:str(bd.args[1],rc),
    heroImage:img(hero.args[0],rc),
    steps:steps.map((x,i)=>({...x,...images[i]}))
  },["RecyclingConceptsActivity.java"],{steps:steps.length});

  const sr=get("SoilRequirementsActivity.java");
  const sl=get("SoilDetailActivity.java");

  const ids=stringsOf(sr,"IDS");
  const names=stringsOf(sr,"NAMES");
  const soilImages=imgs(sr,"IMAGES");

  equal(sr,ids,names,soilImages);

  const details=calls(sl,"show").map(({args:a,i,pos})=>{
    arity(a,5,sl,pos);

    const pre=sl.t.slice(i-10,i);
    let id=null;

    if (pre[0]?.r==="if" && raw(pre.slice(3))===".equals(topic)){")
      id=pre[2].v;
    else
      check(raw(pre.slice(-2))==="else{",sl,pos,"Unknown soil branch");

    return {
      id,title:str(a[1],sl),
      description:str(a[2],sl),
      importance:str(a[3],sl),
      tips:str(a[4],sl)
    };
  });

  const remaining=ids.filter(id=>!details.some(d=>d.id===id));
  const def=details.filter(x=>x.id===null);

  check(remaining.length===1&&def.length===1,
    sl,0,"Soil fallback ambiguous");

  def[0].id=remaining[0];

  unique(sl,details);

  check(details.length===ids.length &&
    ids.every(id=>details.some(d=>d.id===id)),
    sl,0,"Soil IDs mismatch");

  add("soil.js","soil",{
    topics:ids.map((id,i)=>({
      id,name:names[i],...soilImages[i],
      detail:details.find(d=>d.id===id)
    })),
    detailBranchOrder:details.map(d=>d.id),
    fallbackTopic:remaining[0]
  },[
    "SoilRequirementsActivity.java","SoilDetailActivity.java"
  ],{
    topics:ids.length,detailBranches:details.length
  });

  const pg={
    causes:paired(get("PestCausesActivity.java")),
    prevention:paired(get("PestPreventionActivity.java")),
    techniques:paired(get("PestTechniquesActivity.java"))
  };

  add("pest_guidance.js","pestGuidance",pg,[
    "PestCausesActivity.java",
    "PestPreventionActivity.java",
    "PestTechniquesActivity.java"
  ],Object.fromEntries(
    Object.entries(pg).map(([k,v])=>[k,v.length])
  ));

  const pi=get("res/layout/activity_pest_identification.xml");
  const ml=children(pi.x);

  check(pi.x.tag==="ScrollView"&&ml.length===1&&ml[0].tag==="LinearLayout",
    pi,0,"Guide layout changed");

  const dc=children(ml[0]);
  const direct=dc.filter(x=>x.tag==="TextView");

  check(direct.length===2 &&
    dc.every(x=>["FrameLayout","TextView","LinearLayout"].includes(x.tag)),
    pi,0,"Unknown guide structure");

  function textOf(n) {
    check(typeof n.a["android:text"]==="string",
      pi,n.i,"Missing guide text");

    return xt(n.a["android:text"],pi,n.i);
  }

  const blocks=dc.filter(x=>x.tag==="LinearLayout").map(n=>({
    texts:all(n).filter(x=>x.tag==="TextView").map(textOf)
  }));

  check(blocks.length&&blocks.every(x=>x.texts.length),
    pi,0,"Empty guide block");

  add("pest_identification_guide.js","pestIdentificationGuide",{
    title:textOf(direct[0]),
    introduction:textOf(direct[1]),
    blocks
  },[
    "PestIdentificationActivity.java",
    "res/layout/activity_pest_identification.xml"
  ],{blocks:blocks.length});

  const fq=get("FaqRepository.java");
  const questions=stringsOf(fq,"QUESTIONS");
  const answers=stringsOf(fq,"ANSWERS");

  equal(fq,questions,answers);

  add("faqs.js","faqs",questions.map((question,index)=>({
    index,question,answer:answers[index]
  })),["FaqRepository.java"],{
    questions:questions.length,answers:answers.length
  });

  const ab=get("AboutActivity.java");
  const ac=n=>con(ab,n);

  const features=["WASTE","PLANTATION","PEST"].map(n=>({
    heading:ac(`FEATURE_${n}_HEADING`),
    body:ac(`FEATURE_${n}_TEXT`)
  }));

  const contact=ac("CONTACT_TEXT");
  const emails=contact.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)||[];

  const sections=[
    {id:"description",body:ac("APP_DESCRIPTION")},
    {id:"mission",heading:ac("MISSION_HEADING"),body:ac("MISSION_TEXT")},
    {id:"features",heading:ac("FEATURES_HEADING"),features},
    {id:"audience",heading:ac("AUDIENCE_HEADING"),body:ac("AUDIENCE_TEXT")},
    {id:"development-team",heading:ac("TEAM_HEADING"),body:ac("TEAM_TEXT")},
    {id:"contact",heading:ac("CONTACT_HEADING"),body:contact,emails,display:false},
    {id:"version",heading:ac("VERSION_HEADING"),body:ac("VERSION_TEXT")}
  ];

  add("about_content.js","aboutContent",{
    title:ac("PAGE_TITLE"),displayContacts:false,sections
  },["AboutActivity.java"],{
    sections:sections.length,
    features:features.length,
    contactEmails:emails.length
  });

  const te=get("TermsActivity.java");

  const clauses=calls(te,"addSection").map(c=>{
    arity(c.args,3,te,c.pos);
    return {
      heading:str(c.args[1],te),
      body:str(c.args[2],te)
    };
  });

  add("terms_content.js","termsContent",{
    title:con(te,"PAGE_TITLE"),
    introduction:con(te,"INTRO_TEXT"),
    clauses,
    closing:con(te,"CLOSING_TEXT")
  },["TermsActivity.java"],{
    clauses:clauses.length,
    introductoryBlocks:1,
    closingBlocks:1
  });

  const no=get("NotificationActivity.java");

  const defaults=calls(no,"addDefaultReminder").map(c=>{
    arity(c.args,2,no,c.pos);
    return {
      title:str(c.args[0],no),
      message:str(c.args[1],no),
      clickable:false,supportsReadState:false
    };
  });

  add("notification_defaults.js","notificationDefaults",
    defaults,["NotificationActivity.java"],
    {records:defaults.length});

  const ho=get("HomeActivity.java");
  const bi=imgs(ho,"bannerImages");
  const bdsc=stringsOf(ho,"bannerDescriptions");

  equal(ho,bi,bdsc);

  const intervalMs=num(one(ho,"setFlipInterval").args[0],ho);

  add("home_banner_slides.js","homeBannerSlides",{
    intervalMs,
    slides:bi.map((x,i)=>({...x,description:bdsc[i]}))
  },["HomeActivity.java"],{
    slides:bi.length,intervalMs
  });
  const sc=get("SearchRepository.java");
  const lc=get("LiveSearchController.java");
  const dest={};

  for (const i of find(lc.t,["case"]).filter(i=>lc.t[i+2]?.r===":")) {
    let j=i+3;

    while (j<lc.t.length && !["case","default"].includes(lc.t[j].r))
      j++;

    const m=[...raw(lc.t.slice(i+3,j)).matchAll(/(\w+Activity)\.class/g)];

    if (m.length) {
      check(m.length===1,lc,lc.t[i].i,"Ambiguous search destination");
      dest[lc.t[i+1].r]=m[0][1];
    }
  }

  const normalize=v=>v.normalize("NFD")
    .replace(/\p{M}+/gu,"")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g," ")
    .trim()
    .replace(/\s+/g," ");

  function searchRow(title,category,d,contentId,keywords,i) {
    const m=raw(d).match(/^Destination\.(\w+)$/);

    check(m&&dest[m[1]],sc,i,"Unresolved search destination");

    const androidActivity=dest[m[1]];

    return {
      title,category,keywords,
      destination:m[1],androidActivity,contentId,
      route:route(androidActivity,sc,i,contentId),
      searchableText:normalize(`${title} ${category} ${keywords}`)
    };
  }

  const topics=arr(init(sc,"TOPICS"),sc).map(t=>{
    const a=expr(t,["topic"],sc);
    arity(a,4,sc,t[0].i);

    return searchRow(
      str(a[0],sc),str(a[1],sc),
      a[2],null,str(a[3],sc),t[0].i
    );
  });

  function dynamic(v,rs) {
    const c=one(sc,"SearchResult",c=>raw(c.args[0])===v+".name");

    arity(c.args,5,sc,c.pos);

    return rs.map(r=>{
      const env=Object.fromEntries(
        Object.entries(r)
          .filter(([k,x])=>typeof x==="string")
          .map(([k,x])=>[v+"."+k,x])
      );

      const s=i=>str(c.args[i],sc,env);

      return searchRow(
        s(0),s(1),c.args[2],s(3),s(4),c.pos
      );
    });
  }

  const ps=dynamic("plant",plants);
  const pes=dynamic("pest",pests);

  add("search_topics.js","searchTopics",[...topics,...ps,...pes],[
    "SearchRepository.java",
    "LiveSearchController.java",
    "PlantRepository.java",
    "PestRepository.java"
  ],{
    total:topics.length+ps.length+pes.length,
    staticTopics:topics.length,
    plantResults:ps.length,
    pestResults:pes.length
  });

  function cards(f,method,n,titleIdx,imageIdx,actIdx,descIdx=null) {
    return calls(f,method).map(c=>{
      const a=c.args;
      arity(a,n,f,c.pos);

      const androidActivity=classOf(a[actIdx],f);

      return {
        title:str(a[titleIdx],f),
        ...(imageIdx===null?{}:img(a[imageIdx],f)),
        ...(descIdx===null?{}:{description:str(a[descIdx],f)}),
        androidActivity,
        route:route(androidActivity,f,c.pos)
      };
    });
  }

  const constants=f=>Object.fromEntries(
    find(f.t,["static","final","String"])
      .filter(i=>f.t[i+4]?.r==="=")
      .map(i=>[f.t[i+3].r,con(f,f.t[i+3].r)])
  );

  const exclusions=[
    "FaqDetailActivity.java",
    "SeasonalPlantingActivity.java",
    "GetStartedActivity.java",
    "AboutActivity.java"
  ];

  const sourceTextInventory=java.filter(
    f=>!f.name.includes("/data/") &&
    !exclusions.some(x=>f.name.endsWith("/"+x))
  ).map(f=>({
    source:f.name,
    literals:f.t.filter(t=>Object.hasOwn(t,"v")).map(t=>({
      line:line(f,t.i),value:t.v
    }))
  }));

  const layoutTexts=xml.filter(
    f=>/^res\/layout[^/]*\//.test(f.name) &&
    ![
      "activity_seasonal_planting.xml",
      "activity_get_started.xml",
      "activity_about.xml"
    ].some(x=>f.name.endsWith("/"+x))
  ).map(f=>({
    source:f.name,
    entries:all(f.x).flatMap(n=>[
      "android:text","android:hint","android:contentDescription"
    ].filter(k=>Object.hasOwn(n.a,k)).map(attribute=>({
      attribute,
      line:line(f,n.i),
      value:xt(n.a[attribute],f,n.i)
    })))
  }));

  const app={
    strings,plurals,
    welcome:constants(get("MainActivity.java")),
    profileSetup:constants(get("ProfileSetupActivity.java")),
    profile:constants(get("ProfileActivity.java")),

    home:{
      modules:cards(ho,"addHomeCard",6,2,1,4,3),
      mediaShortcuts:cards(ho,"createMediaShortcut",3,1,0,2)
    },

    menu:cards(get("MenuActivity.java"),"addMenuEntry",3,1,null,2),

    overviews:{
      waste:cards(get("WasteManagementActivity.java"),"addOverviewCard",4,1,2,3),
      plantation:cards(get("PlantationManagementActivity.java"),"addOverviewCard",4,1,2,3),
      pests:cards(get("PestControlActivity.java"),"addOverviewCard",4,1,2,3)
    },

    sourceTextInventory,
    layoutTexts
  };

  add("app_content.js","appContent",app,[
    "MainActivity.java",
    "HomeActivity.java",
    "ProfileSetupActivity.java",
    "ProfileActivity.java",
    "MenuActivity.java",
    "WasteManagementActivity.java",
    "PlantationManagementActivity.java",
    "PestControlActivity.java",
    "res/values/strings.xml"
  ],{
    strings:Object.keys(strings).length,
    plurals:Object.keys(plurals).length,
    homeModules:app.home.modules.length,
    mediaShortcuts:app.home.mediaShortcuts.length,
    menuEntries:app.menu.length
  });

  const mf=get("AndroidManifest.xml");
  const legacyNames=["FaqDetailActivity","SeasonalPlantingActivity"];

  const manifest=all(mf.x).filter(n=>n.tag==="activity").map(n=>{
    const androidName=n.a["android:name"];

    check(androidName,mf,n.i,"Missing activity name");

    const name=androidName.split(".").at(-1);
    const f=get(name+".java");
    const legacy=legacyNames.includes(name);

    return {
      name,androidName,source:f.name,legacy,
      route:legacy?null:route(name,mf,n.i)
    };
  });

  check(Object.keys(routes).every(n=>manifest.some(x=>x.name===n)),
    mf,0,"Approved route missing from manifest");

  check(legacyNames.every(n=>manifest.some(x=>x.name===n)),
    mf,0,"Expected legacy Activity missing from manifest");

  const refs=new Map();

  function ref(f,i,type,n) {
    const k=type+":"+n;

    if (!refs.has(k)) refs.set(k,[]);

    refs.get(k).push({
      source:f.name,line:line(f,i)
    });
  }

  for (const f of java) {
    for (const i of find(f.t,["R","."])) {
      const type=f.t[i+2]?.r;
      const n=f.t[i+4]?.r;

      if (f.t[i+3]?.r!==".") continue;

      if (["drawable","mipmap"].includes(type))
        ref(f,f.t[i].i,type,n);

      if (type==="string")
        resolve(n,f,f.t[i].i);
    }
  }

  for (const f of xml) {
    const s=f.s.replace(
      /<!--[\s\S]*?-->/g,
      m=>m.replace(/[^\r\n]/g," ")
    );

    for (const m of s.matchAll(/@(drawable|mipmap|string)\/(\w+)/g)) {
      if (m[1]==="string")
        resolve(m[2],f,m.index);
      else
        ref(f,m.index,m[1],m[2]);
    }
  }

  const references=[...refs]
    .sort(([a],[b])=>a.localeCompare(b))
    .map(([k,usedBy])=>({
      ...asset(...k.split(":")),usedBy
    }));

  const unresolved=references.filter(x=>x.disposition==="unresolved");

  for (const a of unresolved) {
    check(a.drawable==="releaf_logo",
      get(a.usedBy[0].source),0,
      `Unexpected missing asset ${a.drawable}`);

    reports.warnings.push(`Known missing drawable: ${a.drawable}`);
  }

  const imageFiles=resourcePaths.filter(
    p=>/\.(png|webp|jpe?g|svg|gif|bmp|avif|ico)$/i.test(p)
  );

  const snapshot={
    schemaVersion:1,

    sourceInventory:{
      javaFiles:java.length,
      xmlFiles:xml.length,
      manifestActivities:manifest.length,
      requiredActivities:manifest.filter(x=>!x.legacy).length,
      legacyActivities:manifest.filter(x=>x.legacy).map(x=>x.name)
    },

    manifest,

    sourceQuirks:{
      recommendedPlants:{
        source:r.name,
        repeatedPlantIds:[...new Set(placements)]
          .map(id=>({
            id,count:placements.filter(x=>x===id).length
          }))
          .filter(x=>x.count>1),
        omittedRepositoryPlantIds:plants
          .filter(x=>!placements.includes(x.id))
          .map(x=>x.id)
      },

      seasonalGuide:{
        source:sd.name,
        cropEntriesOpenDetail:false
      }
    },

    contactVisibility:{allowedToRender:false},

    assetAudit:{
      physicalImageFiles:imageFiles.length,
      imageFiles,
      distinctReferencedResources:references.length,
      unresolvedResources:unresolved,
      references
    },

    reports
  };

  return {datasets,snapshot};
}

// Node.js file-system wrapper.
// The Android directory is read-only.

function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true})
    .sort((a,b)=>a.name.localeCompare(b.name))
    .flatMap(entry=>{
      const p=path.join(dir,entry.name);
      return entry.isDirectory()
        ? walk(p)
        : entry.isFile()?[p]:[];
    });
}

function locateMain(input) {
  const base=path.resolve(input);

  const candidates=[
    base,
    path.join(base,"main"),
    path.join(base,"src","main"),
    path.join(base,"app","src","main")
  ];

  for (const root of candidates) {
    if (
      fs.existsSync(path.join(root,"AndroidManifest.xml")) &&
      fs.existsSync(path.join(root,"java")) &&
      fs.existsSync(path.join(root,"res"))
    ) return root;
  }

  throw Error(`Android source not found: ${base}`);
}

function main() {
  if (Number(process.versions.node.split(".")[0])<18)
    throw Error("Node.js 18+ is required.");

  if (process.argv.length!==3)
    throw Error("Usage: node tools/extract_android_data.mjs <Android source path>");

  const root=locateMain(process.argv[2]);

  const output=path.join(
    fileURLToPath(new URL("../",import.meta.url)),
    "data"
  );

  const relative=p=>path.relative(root,p).split(path.sep).join("/");

  const javaPaths=walk(path.join(root,"java"))
    .filter(p=>p.endsWith(".java"));

  const resources=walk(path.join(root,"res"));

  const inputs=[
    path.join(root,"AndroidManifest.xml"),
    ...javaPaths,
    ...resources.filter(p=>p.endsWith(".xml"))
  ];

  const source={};

  for (const p of inputs) {
    try {
      source[relative(p)]=new TextDecoder("utf-8",{fatal:true})
        .decode(fs.readFileSync(p))
        .replace(/^\uFEFF/,"");
    } catch (error) {
      throw Error(`${relative(p)}:1: ${error.message}`);
    }
  }

  console.log("RELEAF - Android Data Extraction");
  console.log(`Android source: ${root}`);
  console.log(`Output directory: ${output}`);

  const {datasets,snapshot}=extract(
    source,resources.map(relative)
  );

  snapshot.datasets=Object.fromEntries(
    Object.entries(datasets).map(([filename,d])=>[
      filename,{
        exportName:d.name,
        sources:d.sources,
        counts:d.counts,
        sha256:crypto.createHash("sha256")
          .update(JSON.stringify(d.data),"utf8")
          .digest("hex")
      }
    ])
  );

  // Write only after the extraction checks have completed.
  fs.mkdirSync(output,{recursive:true});

  for (const [filename,d] of Object.entries(datasets)) {
    const content=[
      "// AUTO-GENERATED FROM ANDROID SOURCE.",
      "// Do not edit manually.",
      ...d.sources.map(s=>`// Source: ${s}`),
      "",
      `export const ${d.name} = ${JSON.stringify(d.data,null,2)};`,
      "",
      `export default ${d.name};`,
      ""
    ].join("\n");

    fs.writeFileSync(path.join(output,filename),content,"utf8");

    console.log(`GENERATED: data/${filename}`);
  }

  fs.writeFileSync(
    path.join(output,"counts-snapshot.json"),
    JSON.stringify(snapshot,null,2)+"\n",
    "utf8"
  );

  console.table(
    Object.entries(datasets).map(([file,d])=>({
      file,counts:JSON.stringify(d.counts)
    }))
  );

  for (const warning of snapshot.reports.warnings)
    console.warn(`[WARNING] ${warning}`);

  console.log("EXTRACTION COMPLETED");
  console.log(`Generated datasets: ${Object.keys(datasets).length}`);
  console.log("Generated: data/counts-snapshot.json");
}

try {
  main();
} catch (error) {
  console.error("\nRELEAF EXTRACTION FAILED");
  console.error(error.message);
  process.exitCode=1;
}
