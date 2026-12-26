import { createProductionRuntime } from './app/production-runtime.js?v=2026-09-29-v09';
import { registerFeatures } from './app/register-features.js?v=2026-12-26-v01';
import { register as registerScanner } from './features/owner/card-scanner.js?v=2026-11-22-v05';
import { register as registerScannerStyle } from './features/owner/card-scanner-style.js?v=2026-10-25-v02';
import { register as registerInventorySortToolbar } from './features/inventory/sort-toolbar.js?v=2026-10-31-v02';
import { initializeApp } from './app/initialize.js?v=2026-12-26-v01';
import { setup as setup1 } from './ui/enhancement-1.js';
import { setup as setup2 } from './ui/enhancement-2.js?v=2026-12-14-v01';
import { setup as setup3 } from './ui/enhancement-3.js';

try{
  registerScannerStyle();
  const runtime=createProductionRuntime();
  const appContext={localStorage:runtime.localStorage,sessionStorage:runtime.sessionStorage,fetch:runtime.fetch};
  // Older invoices cached display fields in this tab. Remove only those keys.
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith("collect-tcg.invoice-details.v1:")) sessionStorage.removeItem(key);
    }
  } catch {}
  registerFeatures(appContext);
  registerInventorySortToolbar(appContext);
  registerScanner(appContext);
  initializeApp(appContext,runtime);
  setup1(appContext);setup2(appContext);setup3(appContext);
}catch(error){console.error('Collect TCG startup failed:',error);const notice=document.createElement('p');notice.setAttribute('role','alert');notice.textContent='Collect TCG could not start: '+error.message;document.body.prepend(notice);}
