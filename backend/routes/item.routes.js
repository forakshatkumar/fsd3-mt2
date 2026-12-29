const c=require('../controllers/item.controller')
module.exports=require('express').Router().get('/',c.list).post('/',c.create).get('/:id',c.byId).put('/:id',c.byId).delete('/:id',c.byId)
