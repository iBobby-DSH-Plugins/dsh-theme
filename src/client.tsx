import React from 'react';
import assets from '../assets.json';
import {createSidebarArt} from './sidebar';
import {composerGlowCss} from './composer-glow';
import {createBackgroundComponents} from './background';
import {createUserBubbleStyle} from './user-bubble';
import {WorkParticles} from './work-particles';
import {themeTokens} from './theme-tokens';
import type { ComponentType } from 'react';
import type { ThemeContext } from './contracts';
declare const require: { asset(path: string): string };
function resolveAsset(name: keyof typeof assets): string {
  return require.asset(`plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/${assets[name]}`);
}
const crystalFlower = resolveAsset('crystalFlower');
const composerTopLeft = resolveAsset('composerTopLeft');
const composerBottomRight = resolveAsset('composerBottomRight');
const h=React.createElement;
const slots = [
  {name: 'conversation.hero.options', order: 90},
  {name: 'conversation.input.overlay', order: 90},
  {name: 'conversation.input.right', order: 95},
];
const css=".cyr{box-sizing:border-box;max-width:100%;pointer-events:none}.cyr-hero{display:none;pointer-events:none;width:52px;height:32px}.cyr-hero svg{display:block;pointer-events:none}@supports(anchor-name:--cyrene-hero-title){span:has(>[data-slot=\"conversation.hero.brand.mark\"])+span{anchor-name:--cyrene-hero-title}.cyr-hero{display:block;position:absolute;position-anchor:--cyrene-hero-title;left:anchor(right);top:anchor(center);margin-left:8px;transform:translateY(-50%);position-visibility:anchors-visible}}.cyr-wrap-tl{position:absolute;left:0;right:0;top:0;height:0;z-index:1;pointer-events:none}.cyr-wrap-tl img{position:absolute;display:block;left:-22px;top:-18px;width:148px;height:112px;object-fit:contain;filter:brightness(.85);pointer-events:none;user-select:none}.cyr-wrap-br{position:absolute;display:block;right:-14px;bottom:-24px;width:148px;height:112px;object-fit:contain;filter:brightness(.85);z-index:1;pointer-events:none;user-select:none}@media(max-width:600px){.cyr-wrap-tl img{left:-14px;top:-12px;width:96px;height:73px}.cyr-wrap-br{right:-9px;bottom:-16px;width:96px;height:73px}}";
export const inject=['slots','theme'];
const settingsCss = `
body[data-ds-dark-theme] [data-shortcut-modal="settings"] {
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, var(--dsw-alias-label-secondary));
  --dsw-specific-sidebar-nav-item-active: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dsw-alias-label-secondary));
}

[data-shortcut-modal="settings"] button[role="switch"][aria-checked="false"] {
  background-color: var(--dsw-alias-bg-base) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-tertiary) 80%, var(--dsw-alias-bg-base));
}

[data-shortcut-modal="settings"] button[role="switch"][aria-checked="false"] > span:only-child {
  background-color: var(--dsw-alias-label-tertiary) !important;
}
`;
export function apply(ctx:ThemeContext){
function SettingsColors(){return h('style',null,settingsCss);}
ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'cyrene-settings-colors',order:0},SettingsColors));
const UserBubbleStyle=createUserBubbleStyle(resolveAsset('userBubbleRose'),resolveAsset('userBubbleRibbon'));
ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'cyrene-user-bubbles',order:5},UserBubbleStyle));
const SidebarArt=createSidebarArt(
  resolveAsset('sidebarWorkspace'),
  resolveAsset('sidebarFooter'),
  {
    day: resolveAsset('sidebarDay'),
    night: resolveAsset('sidebarNight'),
  },
);
ctx.slots.inject('sidebar.footer.action',()=>ctx.slots.register({name:'sidebar.footer.action',id:'cyrene-sidebar-art',order:90},SidebarArt));
const {Background,ThemeSettings}=createBackgroundComponents(resolveAsset('conversationBackground'));
ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'cyrene-background',order:0},Background));
ctx.slots.inject('settings.section',()=>ctx.slots.register({name:'settings.section',id:'cyrene-theme',order:25,label:'主题'},ThemeSettings));
ctx.slots.inject('conversation.input.overlay',()=>ctx.slots.register({name:'conversation.input.overlay',id:'cyrene-work-particles',order:85},WorkParticles));
ctx.effect(()=>ctx.theme.overrideTokens('cyrene-reverie',themeTokens));
function TopLeftWrap(){return h('div',{className:'cyr-wrap-tl','aria-hidden':true},h('style',null,css+composerGlowCss),h('img',{src:composerTopLeft,alt:'',draggable:false}));}
function BottomRightWrap(){return h(React.Fragment,null,h('style',null,css),h('img',{className:'cyr-wrap-br',src:composerBottomRight,alt:'','aria-hidden':true,draggable:false}));}
function HeroFlower(){return h('div',{className:'cyr-hero','aria-hidden':true},h('style',null,css),h('svg',{width:52,height:32,viewBox:'440 60 1060 630',preserveAspectRatio:'xMidYMid meet'},h('image',{href:crystalFlower,width:1942,height:809})));}
const components: ComponentType[]=[HeroFlower,TopLeftWrap,BottomRightWrap];
slots.forEach((slot,i:number)=>ctx.slots.inject(slot.name,()=>ctx.slots.register({name:slot.name,id:'cyrene-reverie-'+i,order:slot.order},components[i])));
}
