const { sequelize, DataTypes, Utilisateur } = require("../services/models");


async function ajouter(req, res) {
  try {
    const resultat = await Utilisateur.create(req.body);
    res.json({error: false, message: "Ajout utilisateur effectué", user: resultat})
  } catch (error) {
    console.error("erreur ajouter utilisateur " + error);
    res.json({error: true, message: error, utilisateur: null})
  }
}

async function modifier(req, res) {
  try {
      const { id, ...data } = req.body;

    // Vérifier si l'ID est bien fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID de l'utilisateur est requis",
        users: null
      });
    }

    const users = await Utilisateur.findByPk(id);
     
    if (!users) {
      return res.status(404).json({
        error: true,
        message: "Utilisteur introuvable",
        users: null
      });
    }
    
    // Mettre à jour l'utilisateur
    await users.update(req.body);
      res.json({
        error: false,
        message: "Utilisateur modifié avec succès",
        users
    })
    //res.redirect("/enseignant/liste");
  } catch (error) {
    console.error("erreur modifier utilisateur " + error);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      user: null
    });
  }
}

async function supprimer(req, res) {
  try {
    const { id } = req.body; 

    // Vérifier si l'ID utilisateur est fourni
    if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID utilisateur est requis",
        utilisateur: null
      });
    }

    // Vérifier si ll'utlisateur existe
    const utilisateur = await Utilisateur.findByPk(id);

    if (!utilisateur) {
      return res.status(404).json({
        error: true,
        message: "Utilisateur introuvable",
        utilisateur: null
      });
    }

    // Suppression
    await utilisateur.destroy();

    res.json({
      error: false,
      message: "Utilisateur supprimé avec succès",
      utilisateur
    });

  } catch (error) {
    console.error("Erreur suppression utilisateur:", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression de l'utilisateur",
      utilisateur: null
    });
  }
}

async function liste(req, res) {
  try {
    const users = await Utilisateur.findAll();

    if (!users || users.length === 0) {
      return res.json({
        error: false,
        message: "Aucune utilisateur trouvé",
        users: []
      });
    }

    res.json({
      error: false,
      message: "Utilisateur trouvé avec succes",
      users
    });
  } catch (error) {
    console.error("Erreur liste utilisateur :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des utilisateurs",
      users: null
    });
  }
}
module.exports={ajouter, modifier,supprimer, liste}