// Only the loopback visual test server inserts this script.
if (document.documentElement.dataset.rikiTraining === 'isolated' && location.hostname === '127.0.0.1') {
  const empty = new URLSearchParams(location.search).get('inventory') === 'empty'
  const inv = [
    {id:'one', nm:'Pet Snake', sh:'pet_snake', v:4},
    {id:'two', nm:'Ice Cream', sh:'ice_cream', v:5},
    {id:'three', nm:'Plush Pepe', sh:'plush_pepe', v:20},
    {id:'four', nm:'Scared Cat', sh:'scared_cat', v:12},
  ]
  localStorage.setItem('riki_v5', JSON.stringify({bal:100, inv:empty ? [] : inv}))
  window.historyFixture = [{
    id:12345, t:Date.now()-10000, n:'Example A', wuid:2, uids:[2,3], tot:10, ch:50,
    pl:[{uid:2,name:'Example A',ton:5,amt:5,gifts:[]},{uid:3,name:'Example B',ton:5,amt:5,gifts:[]}],
  }]
}
