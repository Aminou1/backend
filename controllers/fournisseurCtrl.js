const { sequelize, DataTypes, Fournisseur } = require("../services/models");


async function ajouter(req, res) {
  try {
    const resultat = await Fournisseur.create(req.body);
    res.json({error: false, message: "Ajout fournisseur effectué", fournisseur: resultat})
  } catch (error) {
    console.error("erreur ajouter fournisseur " + error);
    res.json({error: true, message: error, enseignant: null})
  }
}


async function modifier(req, res) {
  try {
    const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID du fournisseur est requis",
        fournisseur: null
      });
    }

    // Rechercher la catégorie
    const fournisseurs = await Fournisseur.findByPk(id);

    if (!fournisseurs) {
      return res.status(404).json({
        error: true,
        message: "Founisseur introuvable",
        fournisseur: null
      });
    }

    // Mettre à jour la catégorie
    await fournisseurs.update(data);

    res.json({
      error: false,
      message: "Fournisseur modifiée avec succès",
      fournisseurs
    });

  } catch (error) {
    console.error("Erreur modifier fournisseur :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      fournisseur: null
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
        message: "L'ID du fournisseur est requis",
        fournisseur: null
      });
    }

    // Vérifier si le fournisseur existe
    const fournisseur = await Fournisseur.findByPk(id);

    if (!fournisseur) {
      return res.status(404).json({
        error: true,
        message: "Fournisseur introuvable",
        fournisseur: null
      });
    }

    // Suppression
    await fournisseur.destroy();

    res.json({
      error: false,
      message: "Fournisseur supprimé avec succès",
      fournisseur
    });

  } catch (error) {
    console.error("Erreur suppression fournisseur:", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression du fournisseur",
      fournisseur: null
    });
  }
}

async function liste(req, res) {
  try {
    const fournisseurs = await Fournisseur.findAll();

    if (!fournisseurs || fournisseurs.length === 0) {
      return res.json({
        error: false,
        message: "Aucun fournisseur trouvé",
        fournisseurs: []
      });
    }

    res.json({
      error: false,
      message: "Fournisseur trouvé avec succes",
      fournisseurs
    });
  } catch (error) {
    console.error("Erreur liste fournisseur :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des fournisseurs",
      fournisseurs: null
    });
  }
}

module.exports={ajouter, modifier,supprimer, liste}