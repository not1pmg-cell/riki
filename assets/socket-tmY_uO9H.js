const s=new Map,a={on(e,t){(s.get(e)??s.set(e,new Set).get(e)).add(t)},off(e,t){s.get(e)?.delete(t)},emit(e,t){s.get(e)?.forEach(o=>o(t))}};export{a as s};
