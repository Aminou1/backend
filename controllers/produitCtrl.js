const { sequelize, DataTypes, Produit } = require("../services/models");

async function ajouter(req, res) {
  try {
    const resultat = await Produit.create(req.body);
    res.json({error: false, message: "Ajout produit effectué", produit: resultat})
  } catch (error) {
    console.error("erreur ajouter produit " + error);
    res.json({error: true, message: error, produit: null})
  }
}


async function modifier(req, res) {
  try {
    let produits = await Produit.findByPk(req.body.id);
        produits.update(req.body);
       res.json({error: false, message: "Produit modifié", produits: produits})
    //res.redirect("/enseignant/liste");
  } catch (error) {
    console.error("erreur modifier produit " + error);
  res.json({error: true, message: error, produits: null})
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
        produit: null
      });
    }

    // Rechercher le produit
    const produits = await Produit.findByPk(id);

    if (!produits) {
      return res.status(404).json({
        error: true,
        message: "Produit introuvable",
        produit: null
      });
    }

    // Mettre à jour le produit
    await produits.update(data);

    res.json({
      error: false,
      message: "Produit modifié avec succès",
      produit
    });

  } catch (error) {
    console.error("Erreur modifier produit :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      produit: null
    });
  }
}

async function supprimer(req, res) {
  try {
    const { id } = req.body; 

    // Vérifier si l'ID du produit est fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID du produit est requis",
        produit: null
      });
    }

    // Vérifier si le produit existe
    const produit = await Produit.findByPk(id);

    if (!produit) {
      return res.status(404).json({
        error: true,
        message: "Produit introuvable",
        produit: null
      });
    }

    // Suppression
    await produit.destroy();

    res.json({
      error: false,
      message: "Produit supprimé avec succès",
      produit
    });

  } catch (error) {
    console.error("Erreur suppression produit:", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression du produit",
      produit: null
    });
  }
}

async function liste(req, res) {
  try {
    const produits = await Produit.findAll();

    if (!produits || produits.length === 0) {
      return res.json({
        error: false,
        message: "Aucune produit trouvé",
        produits: []
      });
    }

    res.json({
      error: false,
      message: "Produit trouvé avec succes",
      produits
    });
  } catch (error) {
    console.error("Erreur liste produit :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des produits",
      produits: null
    });
  }
}

module.exports={ajouter, modifier,supprimer, liste}