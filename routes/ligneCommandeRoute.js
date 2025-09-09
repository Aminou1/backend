const {ajouter, liste, modifier, getById,recherche}=require('./../controllers/ligneCommandeCtrl')
const express=require('express')
const router=express.Router();

router.post('/insert', ajouter);
router.post('/edit', modifier);
router.get('/liste', liste);
//router.get('/delete/:id', supprimer);

module.exports=router