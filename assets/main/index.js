System.register("chunks:///_virtual/Bird.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(e){var t,i,r,n,o,l,s,a,p,u,c,h;return{setters:[function(e){t=e.applyDecoratedDescriptor,i=e.inheritsLoose,r=e.initializerDefineProperty,n=e.assertThisInitialized},function(e){o=e.cclegacy,l=e._decorator,s=e.SpriteFrame,a=e.CCFloat,p=e.Collider2D,u=e.Contact2DType,c=e.Sprite,h=e.Component}],execute:function(){var v,d,B,g,f,m,y,C,b,T,z;o._RF.push({},"00622a5he1G5K52LzcIrj66","Bird",void 0);var F=l.ccclass,M=l.property;e("Bird",(v=F("Bird"),d=M({type:s}),B=M({type:s}),g=M({type:s}),f=M({type:a}),v((C=t((y=function(e){function t(){for(var t,i=arguments.length,o=new Array(i),l=0;l<i;l++)o[l]=arguments[l];return t=e.call.apply(e,[this].concat(o))||this,r(t,"spriteBirdBiru",C,n(t)),r(t,"spriteBirdKuning",b,n(t)),r(t,"spriteBirdMerah",T,n(t)),r(t,"scaleMultiplier",z,n(t)),t.listToRemove=[],t.level=0,t}i(t,e);var o=t.prototype;return o.start=function(){var e=this.getComponent(p);e&&(e.on(u.BEGIN_CONTACT,this.onBeginContact,this),e.on(u.END_CONTACT,this.onEndContact,this))},o.onEnable=function(){this.level=0;var e=this.getComponent(c);e&&this.spriteBirdBiru&&(e.spriteFrame=this.spriteBirdBiru)},o.onBeginContact=function(e,i,r){if(e.group==i.group){var n=i.node.getComponent(t);n&&this.level==n.level&&(this.levelUp(),this.listToRemove.push(i.node))}console.log("OnBeginContact")},o.levelUp=function(){this.level++;var e=this.getComponent(c);1==this.level&&this.spriteBirdKuning?e.spriteFrame=this.spriteBirdKuning:2==this.level&&this.spriteBirdMerah&&(e.spriteFrame=this.spriteBirdMerah);var t=1+.2*this.level;this.node.setScale(t,t,1),console.log("level: "+this.level)},o.update=function(e){for(var t=0;t<this.listToRemove.length;t++)this.listToRemove[t].active=!1;this.listToRemove=[]},t}(h)).prototype,"spriteBirdBiru",[d],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),b=t(y.prototype,"spriteBirdKuning",[B],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),T=t(y.prototype,"spriteBirdMerah",[g],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),z=t(y.prototype,"scaleMultiplier",[f],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return 1}}),m=y))||m));o._RF.pop()}}}));

System.register("chunks:///_virtual/GameController.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(t){var o,e,n,i,r,a,l,c,s,p,u,d,y,f,h;return{setters:[function(t){o=t.applyDecoratedDescriptor,e=t.inheritsLoose,n=t.initializerDefineProperty,i=t.assertThisInitialized},function(t){r=t.cclegacy,a=t._decorator,l=t.Node,c=t.input,s=t.Input,p=t.instantiate,u=t.RigidBody2D,d=t.ERigidBody2DType,y=t.tween,f=t.Vec3,h=t.Component}],execute:function(){var g,m,v,T,C;r._RF.push({},"ef40aVyfTtGm5Kn2+rxD/IS","GameController",void 0);var b=a.ccclass,w=a.property;t("GameController",(g=b("GameController"),m=w({type:l}),g((C=o((T=function(t){function o(){for(var o,e=arguments.length,r=new Array(e),a=0;a<e;a++)r[a]=arguments[a];return o=t.call.apply(t,[this].concat(r))||this,n(o,"bird",C,i(o)),o}e(o,t);var r=o.prototype;return r.start=function(){c.on(s.EventType.TOUCH_START,this.onTouchStart,this)},r.onTouchStart=function(t){console.log(t.getUILocation());var o=t.getUILocation(),e=p(this.bird);this.node.addChild(e),e.setWorldPosition(o.x,o.y,0),e.getComponent(u).type=d.Dynamic,e.getComponent(u).wakeUp()},r.moveToX=function(t,o,e){void 0===e&&(e=.5);var n=t.worldPosition.clone();y(t).to(e,{worldPosition:new f(o,n.y,n.z)}).start()},r.update=function(t){},o}(h)).prototype,"bird",[m],{configurable:!0,enumerable:!0,writable:!0,initializer:null}),v=T))||v));r._RF.pop()}}}));

System.register("chunks:///_virtual/main",["./Bird.ts","./GameController.ts"],(function(){return{setters:[null,null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});