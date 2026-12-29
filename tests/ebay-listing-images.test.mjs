import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {register as registerDetails} from "../src/features/cards/details.js";
import {register as registerCatalogue} from "../src/services/catalogue.js";
import {register as registerPresentation} from "../src/features/cards/presentation.js";

function read(path){
  return fs.readFileSync(new URL(path, import.meta.url), "utf8");
}

test("eBay listing image ZIP uses logo-only photos from stored originals and omits the inventory QR while Facebook keeps both", async ()=>{
  const app={};
  registerDetails(app);
  const card={
    id:"00000000-0000-4000-8000-0000000000e1",
    name:"Original Photo Card",
    card_code:"EB-1",
    availability:"Sold"
  };
  const displayed=["https://cdn.example/watermarked.jpg","https://cdn.example/legacy-only.jpg"];
  const variants=[{
    image_key:"photo-1",
    original_url:"https://cdn.example/original.jpg",
    watermarked_url:"https://cdn.example/watermarked.jpg",
    active_variant:"watermarked"
  }];
  const zips=[];
  class Zip{
    constructor(){this.files=[];zips.push(this);}
    file(name,blob){this.files.push({name,blob});}
    async generateAsync(){return new Blob(["zip"]);}
  }
  app.owner=true;
  app.isOwnerMode=()=>app.owner;
  app.getImages=()=>displayed.slice();
  app.fetchOwnerCardImageVariants=async(_id,options={})=>{
    if(options.throwOnError && app.variantReadError) throw app.variantReadError;
    return variants.map(row=>({...row}));
  };
  app.safeHttpUrl=value=>String(value||"");
  app.shouldApplySoldDownloadWatermark=()=>String(card.availability).toLowerCase()==="sold";
  let soldOverlay=0;
  let qrBuilds=0;
  const fetched=[];
  app.renderSoldDownloadBlob=async()=>{soldOverlay+=1;return new Blob(["sold-overlay"],{type:"image/jpeg"});};
  app.imageSourceToBlob=async src=>{fetched.push(src);return new Blob([src],{type:"image/jpeg"});};
  app.imageExtensionFromBlob=()=>"jpg";
  app.createInventoryQrDownloadBlob=async()=>{qrBuilds+=1;return new Blob(["inventory-qr"],{type:"image/png"});};
  app.renderLogoOnlyDownloadBlob=async src=>{fetched.push(src);return new Blob(["logo-only:"+src],{type:"image/jpeg"});};
  app.ensureJsZip=async()=>Zip;
  const originalCreate=URL.createObjectURL;
  const originalRevoke=URL.revokeObjectURL;
  const originalDocument=globalThis.document;
  URL.createObjectURL=()=>"blob:ebay-zip-test";
  URL.revokeObjectURL=()=>{};
  globalThis.document={
    createElement:()=>({click(){},remove(){}}),
    body:{appendChild(){}}
  };
  try{
    const ebay=await app.downloadSingleCardImagesZip(card,null,{includeInventoryQr:false,useLogoOnlyPhotos:true});
    assert.equal(ebay.added,2);
    assert.equal(ebay.failed.length,0);
    assert.equal(soldOverlay,0);
    assert.equal(qrBuilds,0);
    assert.deepEqual(zips[0].files.map(file=>file.name),[
      "01 - EB-1 - Original Photo Card.jpg",
      "02 - EB-1 - Original Photo Card.jpg"
    ]);
    assert.deepEqual(fetched,[
      "https://cdn.example/original.jpg",
      "https://cdn.example/legacy-only.jpg"
    ]);
    assert.equal(await zips[0].files[0].blob.text(),"logo-only:https://cdn.example/original.jpg");

    fetched.length=0;
    const facebook=await app.downloadSingleCardImagesZip(card);
    assert.equal(facebook.added,3);
    assert.equal(soldOverlay,2);
    assert.equal(qrBuilds,1);
    assert.deepEqual(fetched,[]);
    assert.equal(zips[1].files.at(-1).name,"03 - Inventory QR.png");
    assert.equal(await zips[1].files[0].blob.text(),"sold-overlay");
    assert.equal(await zips[1].files.at(-1).blob.text(),"inventory-qr");

    app.variantReadError=new Error("variant read failed");
    await assert.rejects(
      ()=>app.downloadSingleCardImagesZip(card,null,{useLogoOnlyPhotos:true,includeInventoryQr:false}),
      /variant read failed/
    );
    assert.equal(zips.length,2);

    const marketplace=read("../src/features/social/posts-marketplace.js");
    const facebookPage=read("../src/features/social/posts.js");
    const hidden=read("../src/features/social/posts-hidden-ebay.js");
    const facebookEbay=read("../src/features/social/posts-facebook-ebay.js");
    const cardList=read("../src/features/social/posts-card-list.js");
    const presentation=read("../src/features/cards/presentation.js");
    assert.equal((marketplace.match(/downloadEbayListingImagesZip\(/g)||[]).length,3);
    assert.match(marketplace,/selectDisplayedImages:\(\)=>selectedImages\(\)/);
    assert.match(marketplace,/useLogoOnlyPhotos:true/);
    assert.doesNotMatch(facebookPage,/useOriginalPhotos|useLogoOnlyPhotos/);
    assert.match(facebookPage,/downloadSingleCardImagesZip\(\s*card,/);
    assert.match(facebookPage,/downloadSingleCardImagesZip\(\s*selectedCard,/);
    assert.doesNotMatch(hidden,/downloadSingleCardImagesZip|downloadEbayListingImagesZip|useOriginalPhotos|useLogoOnlyPhotos/);
    assert.match(hidden,/originalRenderEbayListingGeneratorPage/);
    assert.doesNotMatch(facebookEbay,/useOriginalPhotos|useLogoOnlyPhotos|downloadSingleCardImagesZip/);
    assert.match(facebookEbay,/downloadCardListFirstImagesZip/);
    assert.doesNotMatch(cardList,/useOriginalPhotos|useLogoOnlyPhotos|downloadSingleCardImagesZip/);
    assert.match(presentation,/function getImages\(c\)/);
    assert.doesNotMatch(presentation,/QR|qr/);
  }finally{
    if(originalCreate) URL.createObjectURL=originalCreate;
    else delete URL.createObjectURL;
    if(originalRevoke) URL.revokeObjectURL=originalRevoke;
    else delete URL.revokeObjectURL;
    if(originalDocument===undefined) delete globalThis.document;
    else globalThis.document=originalDocument;
  }
});

test("variant reads throw when asked and stay empty when variants are unsupported", async ()=>{
  const app={
    requireOwner(){return true;},
    cardImageVariantsSupported:true,
    safeCardId(value){return String(value||"");},
    safeHttpUrl(value){return String(value||"");},
    supabaseClient:{
      from(){
        return {
          select(){return this;},
          eq(){return {data:null,error:new Error("variant read failed")};}
        };
      }
    }
  };
  registerCatalogue(app);
  await assert.rejects(
    ()=>app.fetchOwnerCardImageVariants("card-1",{throwOnError:true}),
    /variant read failed/
  );
  const quiet=await app.fetchOwnerCardImageVariants("card-1");
  assert.deepEqual(quiet,[]);

  app.cardImageVariantsSupported=false;
  const unsupported=await app.fetchOwnerCardImageVariants("card-1",{throwOnError:true});
  assert.deepEqual(unsupported,[]);
});

test("getImages returns only stored card photos", ()=>{
  const app={};
  registerPresentation(app);
  assert.deepEqual(app.getImages({images:["https://cdn.example/a.jpg",""],image:"https://cdn.example/ignored.jpg"}),["https://cdn.example/a.jpg"]);
  assert.deepEqual(app.getImages({image:"https://cdn.example/legacy.jpg"}),["https://cdn.example/legacy.jpg"]);
  assert.deepEqual(app.getImages({}),[]);
});
