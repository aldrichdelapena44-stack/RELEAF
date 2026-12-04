import test from "node:test";
import assert from "node:assert/strict";
import { validateAccountEnvelope } from "../js/core/account-envelope-migration.mjs";

const identity = { name:"Test User", role:"user" };
const key = JSON.stringify(["user","test user"]);
const envelope = () => ({ version:3, accountState:{version:1,accounts:[identity],active:{kind:"account",...identity}}, identities:[{key,id:"account-0123456789abcdef0123456789abcdef",credential:{version:1,algorithm:"PBKDF2-SHA256",iterations:600000,salt:"a".repeat(32),hash:"b".repeat(64)}}], gardens:[{ownerId:"account-0123456789abcdef0123456789abcdef",records:[{plantId:"tomato",plantingDate:"2026-01-01",daysToHarvest:60,harvestDate:"2026-03-02",readHarvestDate:null}]}] });

test("accepts a complete v3 account envelope and reports counts",()=>{ assert.deepEqual(validateAccountEnvelope(envelope()),{valid:true,accountCount:1,identityCount:1,gardenCount:1,reminderCount:1}); });
test("rejects incomplete identity mappings",()=>{ const v=envelope(); v.identities=[]; assert.throws(()=>validateAccountEnvelope(v),/identity mapping is incomplete/); });
test("rejects malformed password records without changing source",()=>{ const v=envelope(); v.identities[0].credential.hash="bad"; assert.throws(()=>validateAccountEnvelope(v),/Malformed password record/); });
test("rejects duplicate account identities",()=>{ const v=envelope(); v.accountState.accounts.push({...identity,name:" test user "}); assert.throws(()=>validateAccountEnvelope(v),/Duplicate account identity/); });
test("rejects unknown garden owners",()=>{ const v=envelope(); v.gardens[0].ownerId="account-ffffffffffffffffffffffffffffffff"; assert.throws(()=>validateAccountEnvelope(v),/Invalid or duplicate garden owner/); });
test("rejects inconsistent harvest dates",()=>{ const v=envelope(); v.gardens[0].records[0].harvestDate="2026-03-01"; assert.throws(()=>validateAccountEnvelope(v),/harvest date does not match/); });
