import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
head=open('head.part').read()
calc="\n".join(l for l in open('calc.js').read().split("\n") if "module.exports" not in l)
out=head+open('css.part').read()+"</head>\n"+open('body.part').read()+"<script>{\n"+calc+"\n"+open('cities.part').read()+"\n"+open('app2.js').read()+"\n"+open('features.js').read()+"\n"+open('planner.js').read()+"\n"+open('dyn.js').read()+"\n"+open('art.js').read()+"\n"+open('guide.js').read()+"\n"+open('wish.js').read()+"\n"+open('china.js').read()+"\n"+open('aiastro.js').read()+"\n"+open('affirm.js').read()+"\n"+open('cardart.js').read()+"\n"+open('i18n.js').read()+"\n"+open('swe.js').read()+"\n"+open('standalone.js').read()+"\nsweInit().then(()=>{applyLang();route();});\n}</script></body></html>"
open('index.html','w').write(out)
