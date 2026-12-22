s=open('/home/user/nobody-to-noble/index.html').read()
b=open('/home/user/test/bot.js').read()
a="window.__game={"
assert s.count(a)==1
s=s.replace(a,b+"\n"+a)
a="  update(dt);render();hud();"
assert s.count(a)==1
s=s.replace(a,"  if(!window.BOTMODE){update(dt);render();hud();}")
open('/home/user/test/bot.html','w').write(s)
