/* Made by tools/make-levels.js. Do not edit by hand.
   best = fewest pours to win. careless = % of 200 near-random plays that win. */
(function (root) {
  root.LEVELS = {
  mix: [
    {"cups":["mm","kk"],"orders":["km"],"best":1,"careless":100},
    {"cups":["mmk","ssk","hh"],"orders":["km","hs"],"best":3,"careless":51},
    {"cups":["skmm","smmk","sskk",""],"orders":["ms","km","ks"],"best":6,"careless":86},
    {"cups":["sksm","kssk","mmkm",""],"orders":["ms","ks","km"],"best":9,"careless":68},
    {"cups":["mskm","hssk","mhsh","hkmk","",""],"orders":["hk","ms","ks","hm"],"best":13,"careless":100},
    {"cups":["sshs","hhsk","mkmk","mkhm",""],"orders":["km","hs","ks","hm"],"best":11,"careless":57},
    {"cups":["hsmk","mhsm","msks","khhk",""],"orders":["hm","hs","ks","km"],"best":14,"careless":45},
    {"cups":["smts","mhks","khkk","mmtt","htsh","",""],"orders":["hm","st","kt","km","hs"],"best":15,"careless":82},
    {"cups":["tkmh","mtmh","tssh","kksh","ktsm",""],"orders":["hm","st","ms","kt","hk"],"best":15,"careless":32},
    {"cups":["skms","mtkt","smmk","tshh","hkth",""],"orders":["ht","hm","km","st","ks"],"best":17,"careless":6}
  ],
  sort: [
    {"cups":["smsm","kssm","mkkk","",""],"orders":[],"best":7,"careless":100},
    {"cups":["mkhh","kssk","hshk","mmsm","",""],"orders":[],"best":11,"careless":100},
    {"cups":["hhks","mhsk","kshk","mmsm","",""],"orders":[],"best":12,"careless":100},
    {"cups":["khtk","ssks","tsmh","hmth","mmkt","",""],"orders":[],"best":14,"careless":77},
    {"cups":["kmst","httk","skms","hhst","mkhm","",""],"orders":[],"best":15,"careless":100}
  ] };
  if (typeof module !== 'undefined') module.exports = root.LEVELS;
})(typeof window !== 'undefined' ? window : globalThis);
