const {ajouter, liste, modifier,supprimer, getById, form_create,recherche}=require('./../controllers/utilisateurCtrl')
const express=require('express')
const router=express.Router();

router.post('/insert', ajouter);
router.post('/edit', modifier);
router.get('/liste', liste);
router.get('/delete/:id', supprimer);

module.exports=router