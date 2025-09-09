const { sequelize, DataTypes, Commande } = require("../services/models");

async function ajouter(req, res) {
  try {
    const resultat = await Commande.create(req.body);
    res.json({error: false, message: "Ajout commande effectué", commande: resultat})
  } catch (error) {
    console.error("erreur ajouter commande " + error);
    res.json({error: true, message: error, commande: null})
  }
}


/* async function modifier(req, res) {
  try {
    let commandes = await Commande.findByPk(req.body.id);
        commandes.update(req.body);
        res.json({error: false, message: "Commande modifié", commandes: commandes})
  } catch (error) {
    console.error("erreur modifier commande " + error);
  res.json({error: true, message: error, commande: null})
  }
} */



async function modifier(req, res) {
  try {
    const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la commande est requis",
        commande: null
      });
    }

    // Rechercher la catégorie
    const commandes = await Commande.findByPk(id);

    if (!commandes) {
      return res.status(404).json({
        error: true,
        message: "Commande introuvable",
        commande: null
      });
    }

    // Mettre à jour la catégorie
    await commandes.update(data);

    res.json({
      error: false,
      message: "Commande modifiée avec succès",
      commandes
    });

  } catch (error) {
    console.error("Erreur modifier commande :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      commande: null
    });
  }
}

async function supprimer(req, res) {
  try {
    const { id } = req.body; 

    // Vérifier si l'ID commande est fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la commande est requis",
        commande: null
      });
    }

    // Vérifier si la commande existe
    const commande = await Commande.findByPk(id);

    if (!commande) {
      return res.status(404).json({
        error: true,
        message: "Commande introuvable",
        commande: null
      });
    }

    // Suppression
    await commande.destroy();

    res.json({
      error: false,
      message: "Commande supprimé avec succès",
      commande
    });

  } catch (error) {
    console.error("Erreur suppression commande:", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression de la commande",
      commande: null
    });
  }
}

async function liste(req, res) {
  try {
    const commandes = await Commande.findAll();
   
    if (!commandes || commandes.length === 0) {
      return res.json({
        error: false,
        message: "Aucune commande trouvée",
        commandes: []
      });
    }
    res.json({error: false,
       message: "commande trouvé avec succes",
       commandes
      })
  } catch (error) {
    console.error("erreur liste commande " + error);
     res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des commandes",
      categories: null
    });
   
    res.json({error: true, message: error, commande: null})
  }
}

module.exports={ajouter, modifier,supprimer, liste}