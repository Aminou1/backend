const { sequelize, DataTypes, Categorie } = require("../services/models");

/* async function ajouter(req, res) {
  try {
    const resultat = await Categorie.create(req.body);
    
    res.json({error: false, message: "Ajout Categorie effectué", categorie: resultat})
  } catch (error) {
    console.error("erreur ajouter categorie " + error);
    res.json({error: true, message: error, client: null})
  }
} */

  async function ajouter(req, res) {
  try {
    const { nom } = req.body;

    // Vérifier si le champ obligatoire est présent
    if (!nom) {
      return res.status(400).json({
        error: true,
        message: "Le champ 'nom' est requis",
        categorie: null
      });
    }

    // Création de la catégorie
    const categorie = await Categorie.create(req.body);

    res.status(201).json({
      error: false,
      message: "Catégorie ajoutée avec succès",
      categorie
    });

  } catch (error) {
    console.error("Erreur ajouter catégorie :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de l'ajout de la catégorie",
      categorie: null
    });
  }
}


async function modifier(req, res) {
  try {
    const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la catégorie est requis",
        categorie: null
      });
    }

    // Rechercher la catégorie
    const categorie = await Categorie.findByPk(id);

    if (!categorie) {
      return res.status(404).json({
        error: true,
        message: "Catégorie introuvable",
        categorie: null
      });
    }

    // Mettre à jour la catégorie
    await categorie.update(data);

    res.json({
      error: false,
      message: "Catégorie modifiée avec succès",
      categorie
    });

  } catch (error) {
    console.error("Erreur modifier catégorie :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      categorie: null
    });
  }
}


async function supprimer(req, res) {
  try {
    const { id } = req.body; // tu peux aussi utiliser req.body.id si tu préfères

    // Vérifier si l'ID est fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la catégorie est requis",
        categorie: null
      });
    }

    // Vérifier si la catégorie existe
    const categorie = await Categorie.findByPk(id);

    if (!categorie) {
      return res.status(404).json({
        error: true,
        message: "Catégorie introuvable",
        categorie: null
      });
    }

    // Suppression
    await categorie.destroy();

    res.json({
      error: false,
      message: "Catégorie supprimée avec succès",
      categorie
    });

  } catch (error) {
    console.error("Erreur suppression catégorie :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression de la catégorie",
      categorie: null
    });
  }
}

  async function modifier(req, res) {
  try {
    const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de la catégorie est requis",
        categorie: null
      });
    }

    // Rechercher la catégorie
    const categorie = await Categorie.findByPk(id);

    if (!categorie) {
      return res.status(404).json({
        error: true,
        message: "Catégorie introuvable",
        categorie: null
      });
    }

    // Mettre à jour la catégorie
    await categorie.update(data);

    res.json({
      error: false,
      message: "Catégorie modifiée avec succès",
      categorie
    });

  } catch (error) {
    console.error("Erreur modifier catégorie :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification de catégorie",
      categorie: null
    });
  }
}


async function liste(req, res) {
  try {
    const categories = await Categorie.findAll();

    if (!categories || categories.length === 0) {
      return res.json({
        error: false,
        message: "Aucune catégorie trouvée",
        categories: []
      });
    }

    res.json({
      error: false,
      message: "Catégories trouvées avec succès",
      categories
    });
  } catch (error) {
    console.error("Erreur liste catégories :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des catégories",
      categories: null
    });
  }
}

module.exports={ajouter, modifier, supprimer, liste}