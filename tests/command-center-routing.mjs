import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {workAreas,areaHref,isFaithRoutine,isWebsiteProject} from '../app/command-center/_lib/work-areas.ts';
assert.equal(workAreas.length,12);
assert.equal(new Set(workAreas.map(a=>areaHref(a.id))).size,12);
assert.equal(new Set(workAreas.map(a=>a.title)).size,12);
for(const a of workAreas){
 assert.ok(a.links.length>=3);
 assert.ok(existsSync('app/command-center/areas/[area]/page.tsx'));
 for(const [title,href] of a.links){
  let url=new URL(href,'http://localhost');
  let target='app'+url.pathname.replace(/\/$/,'')+'/page.tsx';
  assert.ok(existsSync(target),title+' points to '+target);
  if(url.hash)assert.ok(readFileSync(target,'utf8').includes(url.hash.slice(1)),title+' missing anchor '+url.hash);
 }
}
const area=id=>workAreas.find(a=>a.id===id);
assert.equal(area('children').links[0][1],'/command-center/school');
assert.equal(area('spiritual').links[1][1],'/command-center/routines?focus=faith');
assert.equal(areaHref('kitchen'),'/command-center/kitchen');
assert.equal(area('kitchen').links[0][1],'/command-center/kitchen?view=meals');
assert.equal(area('inventory').links[1][1],'/command-center/kitchen?view=check');
assert.equal(area('stability').links[0][1],'/command-center/family-stability');
assert.equal(area('website').links[0][1],'/command-center/projects?context=business&focus=website');
assert.equal(isFaithRoutine({routine_name:'Friday Sabbath prep'}),true);
assert.equal(isFaithRoutine({routine_name:'Laundry'}),false);
assert.equal(isWebsiteProject('Hands Gifted website'),true);
assert.equal(isWebsiteProject('Family housing'),false);
assert.ok(readFileSync('app/command-center/dashboard/page.tsx','utf8').includes('href={areaHref(id)}'));
assert.ok(readFileSync('app/command-center/areas/[area]/page.tsx','utf8').includes("redirect(areaHref(id))"));
for(const a of workAreas){const dest=new URL(areaHref(a.id),"https://test.invalid");assert.ok(!dest.pathname.includes("/areas/"),a.title+" still opens outline");assert.ok(existsSync("app"+dest.pathname+"/page.tsx"),a.title+" missing direct page");}
console.log('12 unique area routes; '+workAreas.reduce((sum,a)=>sum+a.links.length,0)+' existing destination checks; role and classification checks passed.');
