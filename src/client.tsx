import React from 'react';
import {createSidebarArt} from './sidebar';
import {composerGlowCss} from './composer-glow';
import {createBackgroundComponents} from './background';
import {createUserBubbleStyle} from './user-bubble';
import {WorkParticles} from './work-particles';
import {themeTokens} from './theme-tokens';
import type { ComponentType } from 'react';
import type { ThemeContext } from './contracts';
declare const require: { asset(path: string): string };
const urls: Record<string,string> = {"crystal-flower": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/crystal-flower.d5fd89baf84c.png", "composer-wrap": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/composer-wrap-smooth-v8.png", "composer-wrap-br": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/composer-wrap-br-smooth-v8.png"};
for (const id of Object.keys(urls)) urls[id] = require.asset(urls[id]);
const h=React.createElement;
const slots = [
  {name: 'conversation.hero.options', order: 90},
  {name: 'conversation.input.overlay', order: 90},
  {name: 'conversation.input.right', order: 95},
];
const css=".cyr{box-sizing:border-box;max-width:100%;pointer-events:none}.cyr-hero{display:none;pointer-events:none;width:52px;height:32px}.cyr-hero svg{display:block;pointer-events:none}@supports(anchor-name:--cyrene-hero-title){span:has(>[data-slot=\"conversation.hero.brand.mark\"])+span{anchor-name:--cyrene-hero-title}.cyr-hero{display:block;position:absolute;position-anchor:--cyrene-hero-title;left:anchor(right);top:anchor(center);margin-left:8px;transform:translateY(-50%);position-visibility:anchors-visible}}.cyr-wrap-tl{position:absolute;left:0;right:0;top:0;height:0;z-index:1;pointer-events:none}.cyr-wrap-tl img{position:absolute;display:block;left:-22px;top:-18px;width:148px;height:112px;object-fit:contain;opacity:.72;filter:brightness(.84) saturate(.86);pointer-events:none;user-select:none}.cyr-wrap-br{position:absolute;display:block;right:-14px;bottom:-24px;width:148px;height:112px;object-fit:contain;opacity:.72;filter:brightness(.84) saturate(.86);z-index:1;pointer-events:none;user-select:none}@media(max-width:600px){.cyr-wrap-tl img{left:-14px;top:-12px;width:96px;height:73px}.cyr-wrap-br{right:-9px;bottom:-16px;width:96px;height:73px}}";
export const inject=['slots','theme'];
export function apply(ctx:ThemeContext){
const UserBubbleStyle=createUserBubbleStyle(require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/user-bubble-rose-smooth-v2.png'),require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/user-bubble-ribbon-smooth-v2.png'));
ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'cyrene-user-bubbles',order:5},UserBubbleStyle));
const SidebarArt=createSidebarArt(
  require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/sidebar-workspace-leaf-v4.png'),
  require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/sidebar-footer-glow-v3.png'),
  {
    day: require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/cyrene-day-1254x3762.png'),
    night: require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/cyrene-night-1254x3762.png'),
  },
);
ctx.slots.inject('sidebar.footer.action',()=>ctx.slots.register({name:'sidebar.footer.action',id:'cyrene-sidebar-art',order:90},SidebarArt));
const {Background,ThemeSettings}=createBackgroundComponents(require.asset('plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/conversation-background.v1.png'));
ctx.slots.inject('shell.overlay',()=>ctx.slots.register({name:'shell.overlay',id:'cyrene-background',order:0},Background));
ctx.slots.inject('settings.section',()=>ctx.slots.register({name:'settings.section',id:'cyrene-theme',order:25,label:'主题'},ThemeSettings));
ctx.slots.inject('conversation.input.overlay',()=>ctx.slots.register({name:'conversation.input.overlay',id:'cyrene-work-particles',order:85},WorkParticles));
ctx.effect(()=>ctx.theme.overrideTokens('cyrene-reverie',themeTokens));
function TopLeftWrap(){return h('div',{className:'cyr-wrap-tl','aria-hidden':true},h('style',null,css+composerGlowCss),h('img',{src:urls['composer-wrap'],alt:'',draggable:false}));}
function BottomRightWrap(){return h(React.Fragment,null,h('style',null,css),h('img',{className:'cyr-wrap-br',src:urls['composer-wrap-br'],alt:'','aria-hidden':true,draggable:false}));}
function HeroFlower(){return h('div',{className:'cyr-hero','aria-hidden':true},h('style',null,css),h('svg',{width:52,height:32,viewBox:'440 60 1060 630',preserveAspectRatio:'xMidYMid meet'},h('image',{href:urls['crystal-flower'],width:1942,height:809})));}
const components: ComponentType[]=[HeroFlower,TopLeftWrap,BottomRightWrap];
slots.forEach((slot,i:number)=>ctx.slots.inject(slot.name,()=>ctx.slots.register({name:slot.name,id:'cyrene-reverie-'+i,order:slot.order},components[i])));
}
