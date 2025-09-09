const { sequelize, DataTypes, LigneCommande } = require("../services/models");

async function ajouter(req, res) {
  try {
    const resultat = await LigneCommande.create(req.body);
    res.json({error: false, message: "Ajout ligne commande effectué", lignecommandes: resultat})
  } catch (error) {
    console.error("erreur ajouter ligne commandes " + error);
    res.json({error: true, message: error, client: null})
  }
}


/* async function modifier(req, res) {
  try {
    let lignecommandes = await LigneCommande.findByPk(req.body.id);
        lignecommandes.update(req.body);
        res.json({error: false, message: "ligne commande modifié", lignecommandes: lignecommandes})
  } catch (error) {
    console.error("erreur modifier ligne commandes " + error);
  res.json({error: true, message: error, lignecommandes: null})
  }
} */


async function modifier(req, res) {
  try {
    const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la ligne commande est requis",
        lignecommande: null
      });
    }

    // Rechercher la ligne de commande
    const lignecommandes = await ligneCommande.findByPk(id);

    if (!lignecommandes) {
      return res.status(404).json({
        error: true,
        message: "Ligne commande introuvable",
        lignecommande: null
      });
    }

    // Mettre à jour la ligne de commande
    await ligneCommande.update(data);

    res.json({
      error: false,
      message: "Ligne commande modifiée avec succès",
      lignecommandes
    });

  } catch (error) {
    console.error("Erreur modifier lgine commande :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      lignecommande: null
    });
  }
}

async function supprimer(req, res) {
  try {
    const { id } = req.body; 

    // Vérifier si l'ID du fournisseur est fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la ligne de commande est requis",
        lignecommande: null
      });
    }

    // Vérifier si le fournisseur existe
    const lignecommande = await ligneCommande.findByPk(id);

    if (!fournisseur) {
      return res.status(404).json({
        error: true,
        message: "ligne de commande introuvable",
        lignecommande: null
      });
    }

    // Suppression
    await lignecommande.destroy();

    res.json({
      error: false,
      message: "Ligne de commande supprimé avec succès",
      fournisseur
    });

  } catch (error) {
    console.error("Erreur suppression ligne de commande:", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression de la ligne de commande",
      fournisseur: null
    });
  }
}

  async function liste(req, res) {
  try {
    const lignecommandes = await ligneCommande.findAll();
   
    if (!lignecommandes || lignecommandes.length === 0) {
      return res.json({
        error: false,
        message: "Aucune ligne commande trouvée",
        lignecommandes: []
      });
    }
    res.json({error: false,
       message: "Ligne des commandes trouvé avec succes",
       lignecommandes
      })
  } catch (error) {
    console.error("erreur liste ligne commande " + error);
     res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des lignes de commandes",
      lignecommandes: null
    });
   
    res.json({error: true, message: error, lignecommandes: null})
  }
}

module.exports={ajouter, modifier,supprimer, liste}