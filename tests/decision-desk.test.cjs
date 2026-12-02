const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {loadTs}=require('./load-ts.cjs');

const drafts=loadTs('src/lib/data/decisionDeskDrafts.ts');
const visibility=loadTs('src/lib/developers/projectVisibility.ts');
const {mockDeveloperProjects}=loadTs('src/lib/data/mockDeveloperProjects.ts');
const {mockDevelopers}=loadTs('src/lib/data/mockDevelopers.ts');
const evidence=loadTs('src/lib/types/decisionDesk.ts');

test('every prepared listing is a draft and is not publicly visible',()=>{
 assert.equal(drafts.draftProjects.length,3);
 for(const project of drafts.draftProjects){
  assert.equal(project.publicVisibility,'draft',project.slug);
  assert.equal(visibility.isPubliclyVisible(project),false,project.slug);
 }
});

test('drafts claim no verification, RERA approval or media permission',()=>{
 for(const project of drafts.draftProjects){
  assert.equal(project.mslegacyVerificationStatus,'pending_verification');
  assert.equal(project.reraStatus,'pending_verification');
  for(const key of ['mediaPermissionStatus','logoPermissionStatus','brochurePermissionStatus','floorPlanPermissionStatus','infoPermissionStatus'])assert.equal(project[key],'pending_permission',project.slug+' '+key);
  assert.equal(visibility.isMediaCleared(project.mediaPermissionStatus),false);
  assert.equal(project.brochurePath,undefined,'no brochure download before permission');
  assert.equal(project.legalStatus,undefined);assert.equal(project.approvalsSummary,undefined);
 }
 for(const dossier of Object.values(drafts.draftDossiers)){
  assert.equal(evidence.countByBasis(dossier.keyFacts).mslegacy_checked,0,dossier.slug+' must not claim MS LEGACY checks that were not done');
  assert.equal(dossier.costLines.filter(line=>line.basis==='mslegacy_checked').length,0);
  assert.equal(dossier.brochure.available,false);
  const rera=dossier.checks.find(check=>check.label.startsWith('RERA number checked'));
  assert.equal(rera.state,'not_done');
 }
});

test('no duplicate project or developer records are created',()=>{
 const slugs=[...mockDeveloperProjects,...drafts.draftProjects].map(project=>project.slug);
 assert.equal(new Set(slugs).size,slugs.length,'duplicate project slug');
 const ids=[...mockDeveloperProjects,...drafts.draftProjects].map(project=>project.id);
 assert.equal(new Set(ids).size,ids.length,'duplicate project id');
 const developerIds=[...mockDevelopers,...drafts.draftDevelopers].map(developer=>developer.id);
 assert.equal(new Set(developerIds).size,developerIds.length,'duplicate developer id');
 const developerSlugs=[...mockDevelopers,...drafts.draftDevelopers].map(developer=>developer.slug);
 assert.equal(new Set(developerSlugs).size,developerSlugs.length,'duplicate developer slug');
 // Prestige and Godrej reuse the existing developer records.
 assert.equal(drafts.draftProjects.find(p=>p.slug==='prestige-avon').developerId,'dev-prestige');
 assert.equal(drafts.draftProjects.find(p=>p.slug==='godrej-woods').developerId,'dev-godrej');
 for(const project of drafts.draftProjects)assert.ok(developerIds.includes(project.developerId),project.slug+' developer exists');
});

test('every stated fact has a recorded source and every pending fact has no value',()=>{
 for(const dossier of Object.values(drafts.draftDossiers))for(const fact of dossier.keyFacts){
  if(fact.basis==='pending')assert.equal(fact.value,undefined,dossier.slug+': '+fact.label);
  else{assert.ok(fact.value,dossier.slug+': '+fact.label+' value');assert.ok(fact.source,dossier.slug+': '+fact.label+' source');}
 }
});

test('each draft has a dossier, unit types and media files that exist',()=>{
 for(const project of drafts.draftProjects){
  const dossier=drafts.draftDossiers[project.slug];assert.ok(dossier,project.slug);
  assert.ok(drafts.draftUnitTypes.some(unit=>unit.projectId===project.id));
  for(const file of [project.heroImage,project.cardImage,...dossier.gallery.map(i=>i.src),...dossier.plans.map(i=>i.src)]){
   assert.ok(fs.existsSync(path.join('public',file)),'missing '+file);
   assert.ok(fs.statSync(path.join('public',file)).size<600*1024,'image over 600 KB: '+file);
  }
  for(const image of dossier.gallery){assert.ok(image.alt.length>10);assert.match(image.credit,/Artist's impression/);}
 }
 for(const unit of drafts.draftUnitTypes)assert.equal(unit.availabilityStatus,'check_with_developer','availability is never assumed');
});

test('draft data is server-only and never imported by client components',()=>{
 assert.match(fs.readFileSync('src/lib/data/decisionDeskDrafts.ts','utf8'),/^import "server-only";/);
 const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):[path.join(dir,entry.name)]);
 for(const file of walk('src').filter(f=>/\.tsx?$/.test(f))){
  const source=fs.readFileSync(file,'utf8');
  if(/^\s*["']use client["']/.test(source))assert.doesNotMatch(source,/decisionDeskDrafts|developers\/decisionDesk["']|decision-desk\/toCard/,file+' is a client component importing draft data');
 }
});

test('public visibility mirrors the production row-level policy',()=>{
 assert.deepEqual([...visibility.PUBLIC_VISIBILITY_STATES],['published','public_information']);
 for(const state of ['draft','internal_only','legal_review_only','private_draft'])assert.equal(visibility.isPubliclyVisible({publicVisibility:state}),false,state);
 assert.equal(visibility.formatCrore(17000000),'₹1.70 Cr');assert.equal(visibility.formatCrore(4500000),'₹45 L');assert.equal(visibility.formatCrore(undefined),null);
});

test('sitemap lists published projects only',()=>{
 assert.match(fs.readFileSync('src/app/sitemap.ts','utf8'),/publicVisibility === "published"/);
});

test('enquiries carry the selected project into the CRM lead',async()=>{
 let saved;
 const actions=loadTs('src/app/actions/projectEnquiries.ts',{'@/app/contact/actions':{submitContactForm:async input=>{saved=input;return {success:true,reference:'ref'};}}});
 const result=await actions.submitProjectEnquiry({fullName:'Test Buyer',phone:'+919999999999',email:'buyer@example.com',interestType:'apartment_enquiry',message:'Hello',projectId:'proj-prestige-avon',projectName:'Prestige Avon',developerId:'dev-prestige'});
 assert.equal(result.success,true);
 const context=JSON.parse(saved.message.split('Project context: ')[1]);
 assert.deepEqual(context.projectIds,['proj-prestige-avon']);
 assert.equal(context.projectName,'Prestige Avon');assert.equal(context.developerId,'dev-prestige');assert.equal(context.source,'project_marketplace');
});
