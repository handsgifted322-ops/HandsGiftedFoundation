/** Isolated UI route smoke test, NOT a real Supabase authentication/RLS test.
 * Requires a production build with NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:59999
 * and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_fictional_navigation_test.
 * No actual account, credentials, data, or network destinations are used.
 */
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {workAreas,areaHref} from '../app/command-center/_lib/work-areas.ts';
const owner={id:'fixture-owner',email:'fixture@example.invalid',aud:'authenticated',role:'authenticated'};
const org='fixture-family';
const tripId='11111111-1111-4111-8111-111111111111';
const itemId='22222222-2222-4222-8222-222222222222';
const now=Math.floor(Date.now()/1000);
const b64=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const token=b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:owner.id,role:'authenticated',exp:now+3600})+'.fixture';
const cookie='sb-127-auth-token=base64-'+b64({access_token:token,refresh_token:'fixture',expires_at:now+3600,expires_in:3600,token_type:'bearer',user:owner});
const hits=[];
const data={
 tasks:[{id:'old-rent',title:'Fixture former rent',description:'Historical amount retained',status:'archived',priority:'high',due_at:'2026-09-01T12:00:00Z'}],
 household_needs:[{id:'old-need',title:'[Historical — not a current bill] Fixture former utility',category:'housing',description:'Historical amount retained',status:'submitted',priority:'high',needed_by:'2026-09-01'}],
 organization_members:[{organization_id:org,role:'owner'}],
 household_members:[{id:'child-1',display_name:'Fixture Child',household_role:'child',age_group:'school'},{id:'parent-1',display_name:'Fixture Parent',household_role:'parent',age_group:'adult',organization_id:org}],
 household_routines:[{id:'r1',routine_name:'Fixture Sabbath prayer',instruction:'Read and reflect',start_time:'08:00'},{id:'r2',routine_name:'Fixture laundry',instruction:'Fold clothes',start_time:'12:00'},{id:'r3',routine_name:'Spiritual Scripture Study • Shots of Real-Life Inspiration 01 — A New Beginning',instruction:'Fixture study content: Isaiah 43:18–19'}],
 household_inventory:[{id:'i1',item_name:'Fixture cereal',status:'low',quantity:1,unit:'box',storage_location:'pantry',category:'food'},{id:'i2',item_name:'Fixture spoiled produce',status:'replace',quantity:0,unit:'head',storage_location:'refrigerator',category:'food'}],
 kitchen_shopping_trips:[{id:tripId,store:'Fixture Market',shopping_date:'2026-12-26',status:'planned'}],
 kitchen_shopping_items:[{id:itemId,trip_id:tripId,item_name:'Fixture shopping item',status:'planned',target_quantity:1,unit:'pack',notes:'Fixture planned-only item'}],
 kitchen_meal_plans:[{id:'meal-1',meal_date:'2026-12-28',meal_type:'lunch',notes:'Fixture weekday lunch'}],
 household_sops:[{id:'sop-1',title:'Monday childcare and meal routine — fixture',steps:[{step:'Sunday reset',instruction:'Fixture labeled meal prep'}]}],
 school_records:[{id:'school-1',household_member_id:'child-1',school_name:'Sample Elementary',source_metadata:{grade:'4',family_schedule:{school:'Sample Elementary',grade:'4',bus:'06:57',return:'16:17',weeknight:'20:00',weekend:'21:00'}}}],
 household_zones:[{id:'zone-1',name:'Kitchen reset',daily_standard:'Wipe the counter and put food away',age_guidance:'Parent checks'}],
 household_chore_rotation_state:[{id:'rotation-1',zone_id:'zone-1',current_member_id:'child-1',hold_weeks:1,extension_weeks:0,reminder_count:0,started_on:'2026-12-25',next_rotation_on:'2027-01-01'}],
 projects:[{id:'p1',name:'Fixture website redesign',status:'active'},{id:'p2',name:'Fixture housing',status:'active'}],
 academy_assignments:[{id:'a1',title:'Fixture reading assignment',status:'todo'}],
 project_context_entries:[{id:'c1',title:'Fixture faith note',area:'faith_family_rhythm'},{id:'c2',title:'Fixture business note',area:'hands_gifted_ceo'},{id:'c3',title:'Fixture housing note',area:'housing_stability'}]
};
const mock=createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1:59999');
 res.setHeader('content-type','application/json');
 if(u.pathname==='/auth/v1/user'){res.end(JSON.stringify(owner));return}
 if(!u.pathname.startsWith('/rest/v1/')){res.statusCode=404;res.end('{}');return}
 const table=u.pathname.split('/').pop();
 hits.push([table,table==='kitchen_shopping_items'?u.searchParams.get('trip_id'):table==='household_members'&&u.searchParams.get('user_id')==='eq.'+owner.id?'owner-member-lookup':u.searchParams.get('organization_id')]);
 let rows=data[table]??[];
 if(table!=='organization_members'&&!(table==='household_members'&&u.searchParams.get('user_id')==='eq.'+owner.id)&&!(table==='school_records'&&u.searchParams.get('household_member_id')==='in.(child-1)')&&!(table==='kitchen_shopping_items'&&u.searchParams.get('trip_id')==='eq.'+tripId)&&u.searchParams.get('organization_id')!=='eq.'+org) {res.statusCode=400;res.end(JSON.stringify({message:'Missing fixture tenant scope'}));return}
 if(table==='school_records'&&u.searchParams.get('record_type')==='eq.school_profile_historical')rows=[];
 if(table==='household_members'&&u.searchParams.has('user_id'))rows=rows.filter(r=>r.household_role==='parent');
 if(table==='household_members'&&u.searchParams.get('household_role')==='eq.child')rows=rows.filter(r=>r.household_role==='child');
 if(table==='project_context_entries'){
  const filter=u.searchParams.get('area')??'';
  rows=rows.filter(r=>filter.includes(r.area))
 }
 if(req.method==='PATCH'&&table==='kitchen_shopping_items'){if(u.searchParams.get('id')!=='eq.'+itemId){res.statusCode=404;res.end('{}');return}let body='';req.on('data',d=>body+=d);req.on('end',()=>{const patch=JSON.parse(body);if(!['planned','in_cart'].includes(patch.status)){res.statusCode=400;res.end('{}');return}data.kitchen_shopping_items[0].status=patch.status;res.end(JSON.stringify(data.kitchen_shopping_items[0]));});return}
 res.end(JSON.stringify((req.headers.accept??'').includes('vnd.pgrst.object')?rows[0]??null:rows));
});
await new Promise((resolve,reject)=>mock.listen(59999,'127.0.0.1',resolve).on('error',reject));
const app=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','3017'],{env:{...process.env,NEXT_PUBLIC_SUPABASE_URL:'http://127.0.0.1:59999',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_fictional_navigation_test'},stdio:'ignore'});
try{
 let ready=false;for(let i=0;i<40;i++){try{const r=await fetch('http://127.0.0.1:3017/command-center/dashboard');if(r.ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,250))}
 assert.ok(ready,'Local app could not start');
 const get=async(path,signed=true)=>{const r=await fetch('http://127.0.0.1:3017'+path,{headers:signed?{cookie}:{}});assert.equal(r.status,200,path);return r.text()};
 const dashboard=await get('/command-center/dashboard');
 assert.ok(!dashboard.includes("Fixture former rent"));assert.ok(!dashboard.includes("Fixture former utility"));
 const stability=await get("/command-center/family-stability");assert.ok(!stability.includes("Fixture former rent"));assert.ok(!stability.includes("Fixture former utility"));
 const history=await get("/command-center/family-history");assert.ok(history.includes("Fixture former rent"));assert.ok(history.includes("Fixture former utility"));
 for(const area of workAreas){
  const path=areaHref(area.id);
  assert.ok(dashboard.includes('href="'+path.replaceAll('&','&amp;')+'"'),area.title+' missing from rendered dashboard');
  const html=await get(path);
  assert.ok(html.includes('<h1>'+area.title.replaceAll('&','&amp;')+'</h1>'),area.title+' signed-in page missing');
  assert.ok(html.includes('Back to My Day'));
  const guest=await get(path,false);
  assert.ok(/Sign in required|AUTH REQUIRED/i.test(guest));
  assert.ok(!guest.includes('Fixture Child'));
 }
 const children=await get(areaHref('children'));assert.ok(children.includes('Fixture Child'));assert.ok(!children.includes('Fixture Parent'));
 const spiritual=await get(areaHref('spiritual'));assert.ok(spiritual.includes('Fixture Sabbath prayer'));assert.ok(!spiritual.includes('Fixture laundry'));
 const home=await get(areaHref('home'));assert.ok(home.includes('Kitchen reset'));assert.ok(!home.includes('Fixture Sabbath prayer'));
 const website=await get(areaHref('website'));assert.ok(website.includes('Fixture website redesign'));assert.ok(!website.includes('Fixture housing'));
 assert.ok((await get(areaHref('inventory'))).includes('Fixture cereal'));
 assert.ok((await get(areaHref('academy'))).includes('Fixture Child'));
 assert.ok((await get('/command-center/kitchen?view=shopping')).includes('Fixture shopping item'));
 assert.ok((await get('/command-center/kitchen?view=shopping')).includes('Fixture spoiled produce'));
 assert.ok((await get('/command-center/kitchen?view=routine')).includes('Fixture labeled meal prep'));
 assert.ok((await get('/command-center/kitchen?view=meals')).includes('Fixture weekday lunch'));
 assert.ok(!(await get('/command-center/kitchen?view=shopping',false)).includes('Fixture shopping item'));
 assert.ok(hits.every(([table,scope])=>table==='organization_members'||table==='school_records'||(table==='household_members'&&scope==='owner-member-lookup')||(table==='kitchen_shopping_items'&&scope==='eq.'+tripId)||scope==='eq.'+org));
 if(process.env.VISUAL_CHECK==="1"){
  const {chromium}=await import("playwright-core");
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
  try{
   for(const device of [{name:"mobile",width:390,height:844},{name:"desktop",width:1280,height:900}]){
    const ctx=await browser.newContext({viewport:{width:device.width,height:device.height}});
    await ctx.addCookies([{name:"sb-127-auth-token",value:cookie.slice(cookie.indexOf("=")+1),url:"http://127.0.0.1:3017"}]);
    const page=await ctx.newPage();await page.goto("http://127.0.0.1:3017/command-center/dashboard");
    await page.screenshot({path:"/tmp/hg-"+device.name+"-dashboard.png",fullPage:true});
    for(const a of workAreas){
     await page.goto("http://127.0.0.1:3017/command-center/dashboard");
     await page.getByRole("link",{name:a.title,exact:false}).filter({has:page.locator("strong",{hasText:a.title})}).first().click();
     await page.waitForURL(url=>url.pathname+url.search===areaHref(a.id));
     await page.getByRole("heading",{name:a.title,exact:true}).waitFor();
     assert.ok(await page.getByText("HANDS GIFTED",{exact:true}).isVisible());
     assert.ok(await page.getByRole("link",{name:"Back to My Day",exact:false}).isVisible());
     if(a.id==="kitchen"){assert.equal(await page.getByText("Fixture spoiled produce",{exact:true}).isVisible(),false);await page.locator('details[name="inventory-storage"] > summary').filter({hasText:"Refrigerator"}).click();await page.getByText("Fixture spoiled produce",{exact:true}).waitFor();assert.ok(await page.getByRole("link",{name:"Shopping list",exact:true}).isVisible());}
     if(a.id==="children"){assert.equal(await page.getByText("Sample Elementary",{exact:false}).first().isVisible(),false);await page.locator("#child-child-1 > summary").click();await page.getByText("Sample Elementary",{exact:false}).first().waitFor();}
     if(a.id==="spiritual"){assert.equal(await page.getByText("Fixture study content:",{exact:false}).isVisible(),false);await page.locator('details[name="faith-sections"] > summary').filter({hasText:"Shots of Real-Life Inspiration"}).click();await page.locator('details[name="inspiration-lessons"] > summary').click();await page.getByText("Fixture study content:",{exact:false}).waitFor();}
     if(a.id==="home"){await page.locator('details[name="home-tools"] > summary').click();await page.getByText("Kitchen reset",{exact:true}).first().waitFor();}
     const width=await page.evaluate(()=>document.documentElement.scrollWidth);
     assert.ok(width<=device.width+2,device.name+" overflow on "+a.title+" "+width);
     if(["children","spiritual","kitchen"].includes(a.id))await page.screenshot({path:"/tmp/hg-"+device.name+"-"+a.id+".png",fullPage:true});
    }
    await page.goto("http://127.0.0.1:3017/command-center/school");
    const child=page.locator('#child-child-1');
    assert.equal(await child.evaluate(el=>el.open),false);
    await child.locator(":scope > summary").click();
    await page.getByText("Sample Elementary",{exact:false}).first().waitFor();
    await child.locator(":scope > summary").click();assert.equal(await child.evaluate(el=>el.open),false);
    await page.evaluate(()=>window.dispatchEvent(new Event("beforeprint")));assert.equal(await child.evaluate(el=>el.open),true);
    await page.evaluate(()=>window.dispatchEvent(new Event("afterprint")));assert.equal(await child.evaluate(el=>el.open),false);
    await page.goto("http://127.0.0.1:3017/command-center/school#child-child-1");
    await page.getByText("Sample Elementary",{exact:false}).first().waitFor();
    await page.screenshot({path:"/tmp/hg-"+device.name+"-school.png",fullPage:true});
    await page.goto("http://127.0.0.1:3017/command-center/kitchen");
    const pantry=page.locator('details[name="inventory-storage"] > summary').filter({hasText:/^📦Pantry/});
    await pantry.click(); await page.getByText("Fixture cereal",{exact:true}).waitFor();
    const item=page.locator("#i1"); await item.locator(':scope > summary').click();assert.ok(await item.getByRole("button",{name:"Save count"}).isVisible());
    await page.getByRole("link",{name:"Shopping list",exact:true}).click();await page.waitForURL("**/command-center/kitchen?view=shopping");await page.locator("#shopping-trip > summary").click();await page.getByText("Fixture shopping item",{exact:true}).waitFor();
    await page.getByRole("button",{name:"Check Fixture shopping item",exact:true}).click();await page.getByRole("button",{name:"Uncheck Fixture shopping item",exact:true}).waitFor();assert.equal(data.kitchen_shopping_items[0].status,"in_cart");
    await page.reload();await page.getByRole("button",{name:"Uncheck Fixture shopping item",exact:true}).waitFor();await page.getByRole("button",{name:"Uncheck Fixture shopping item",exact:true}).click();await page.getByRole("button",{name:"Check Fixture shopping item",exact:true}).waitFor();assert.equal(data.kitchen_shopping_items[0].status,"planned");
    await page.screenshot({path:"/tmp/hg-"+device.name+"-shopping.png",fullPage:true});
    await page.getByRole("link",{name:"Prep & care",exact:true}).click();await page.locator('details[name="care-plans"] > summary').first().click();await page.getByText("Fixture labeled meal prep",{exact:true}).waitFor();
    await page.screenshot({path:"/tmp/hg-"+device.name+"-inventory.png",fullPage:true});
    await page.goto("http://127.0.0.1:3017/command-center/household");
    await page.locator('details[name="home-tools"] > summary').click();await page.getByText("Kitchen reset",{exact:true}).first().waitFor();
    await page.screenshot({path:"/tmp/hg-"+device.name+"-chores.png",fullPage:true});
    for(const path of ["/command-center/school","/command-center/checklists","/command-center/household","/command-center/academy","/command-center/kitchen?view=stock","/command-center/routines?focus=faith","/command-center/projects?focus=website","/command-center/content","/family/academy/resources"]){
     await page.goto("http://127.0.0.1:3017"+path);
     assert.ok(await page.getByText("HANDS GIFTED",{exact:true}).isVisible(),path);
     assert.ok(await page.getByRole("link",{name:"Back to My Day",exact:false}).isVisible(),path);
     assert.ok((await page.evaluate(()=>document.documentElement.scrollWidth))<=device.width+2,device.name+" overflow "+path);
    }
    await page.goto("http://127.0.0.1:3017/family/academy/resources");await page.locator('details[name="resource-groups"] > summary').filter({hasText:"practical-life guides"}).click();await page.locator('details[name="resource-guides"] > summary').first().click();await page.getByText("Fixture labeled meal prep",{exact:true}).waitFor();await ctx.close();
   }
  }finally{await browser.close()}
  console.log("Mobile and desktop visual navigation checks; screenshots saved locally.")
 }
 console.log('12 rendered dashboard links, 12 fictional owner destinations, 12 signed-out guards; six content-specific checks and tenant query checks passed.');
}finally{app.kill();mock.close();}
