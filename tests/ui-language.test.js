import test from 'node:test';
import assert from 'node:assert/strict';
import {detectUiLanguage,resolveUiLanguage,withUiLanguage} from '../app/js/ui/i18n.js';

test('explicit suite language takes priority over saved and browser preferences',()=>{
 assert.equal(resolveUiLanguage({requested:'fr',saved:'it',legacy:'de',preferences:['es-ES']}),'fr');
 assert.equal(resolveUiLanguage({requested:'xx',saved:'it',legacy:'de',preferences:['es-ES']}),'it');
});
test('existing Proxy preference migrates when no suite preference is available',()=>{
 assert.equal(resolveUiLanguage({legacy:'de',preferences:['it-IT']}),'de');
 assert.equal(resolveUiLanguage({saved:'es',legacy:'de',preferences:['it-IT']}),'es');
});
test('browser detection chooses the first supported preference and falls back to English',()=>{
 assert.equal(detectUiLanguage(['ja-JP','FR_ca','it-IT']),'fr');
 assert.equal(resolveUiLanguage({requested:'invalid',saved:'invalid',legacy:'invalid',preferences:['ja-JP']}),'en');
});
test('suite links carry interface language without replacing existing search or calculation hash',()=>{
 const url=new URL(withUiLanguage('https://retroformats.com/probability/?keep=1&ui_lang=it#v1=example','fr'));
 assert.equal(url.searchParams.get('keep'),'1');assert.equal(url.searchParams.get('ui_lang'),'fr');assert.equal(url.hash,'#v1=example');
 assert.equal(withUiLanguage('proxy/','de','https://retroformats.com/'),'https://retroformats.com/proxy/?ui_lang=de');
});
test('unsupported suite languages are ignored in navigation',()=>{
 assert.equal(withUiLanguage('/proxy/','ja','https://retroformats.com/'),'/proxy/');
});
