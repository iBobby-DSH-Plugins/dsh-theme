import React from 'react';

// Header has no additive Slot in DSH 0.2.2-rc.1. These owner classes and
// search-expanded behavior are verified against that runtime's WorkspaceBrowser.
const css = `
.cyr-sidebar-art{position:relative;z-index:1;width:100%;height:0;pointer-events:none}
.cyr-sidebar-art svg{display:block;pointer-events:none;user-select:none}
.cyr-sidebar-footer{position:absolute;right:4px;top:-10px;width:min(155px,58%);height:48px;opacity:.72}
.cyr-sidebar-header{display:none}
@supports(anchor-name:--cyr-workspace-label){
 .bhn1Oq_root:not(.bhn1Oq_rail) .bhn1Oq_sectionLabel{anchor-name:--cyr-workspace-label}
 .bhn1Oq_root:not(.bhn1Oq_rail) .bhn1Oq_searchSlot{anchor-name:--cyr-workspace-search}
 .cyr-sidebar-header{display:block;position:fixed;position-anchor:--cyr-workspace-label;left:calc(anchor(right) + 2px);right:calc(anchor(--cyr-workspace-search left) + 2px);top:anchor(center);transform:translateY(-50%);max-width:140px;height:24px;opacity:.68;position-visibility:anchors-visible}
 .cyr-sidebar-header svg{width:100%;height:100%}
 body:has(.bhn1Oq_searchExpanded) .cyr-sidebar-header{display:none}
}
`;

export function createSidebarArt(headerUrl:string,footerUrl:string){
  return function SidebarArt({wide=true}:{wide?:boolean}){
    if(!wide)return null;
    return <div className="cyr-sidebar-art" aria-hidden="true">
      <style>{css}</style>
      <div className="cyr-sidebar-header"><svg viewBox="140 175 1630 435" preserveAspectRatio="xMidYMid meet">
        <image href={headerUrl} width="1920" height="819"/>
      </svg></div>
      <svg className="cyr-sidebar-footer" viewBox="55 210 1560 490" preserveAspectRatio="xMidYMid meet">
        <image href={footerUrl} width="1808" height="870"/>
      </svg>
    </div>;
  };
}
