/* 云服务初始化：所有配置均为公开配置，来自 WorkBuddy 云服务的 publicConfig */
(function () {
  'use strict';

  var CONFIG = {
    endpoint: 'https://k12-learning-tool.app.workbuddy.host',
    oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
    publishableKey: 'wbpk_h7ACkpOie53eoPqUxSOAiM_2rOhbUOR64GBQI9m27F8nPha7WZeDrIM'
  };

  function init() {
    if (!window.WorkBuddyCloud) return false;
    window.K12_CLOUD = window.WorkBuddyCloud.createWorkBuddyCloud(CONFIG);
    return true;
  }

  // CDN 脚本可能尚未加载完成，等 load 事件再初始化一次
  if (!init()) {
    window.addEventListener('load', init);
  }
})();
