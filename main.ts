import a from'fs';const f=a.globSync(process.env.MAKEFUN_INPUT_DIR+'/*')+'';a.writeFileSync(f.replace('in','out').slice(0,-2)+'out',a.readFileSync(f).map(b=>b^32*((b|32)-97>>>0<26)))
