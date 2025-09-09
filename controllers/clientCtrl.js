const { sequelize, DataTypes, Client } = require("../services/models");

async function ajouter(req, res) {
  try {
    const resultat = await Client.create(req.body);
    res.json({error: false, message: "Ajout Client effectué", client: resultat})
  } catch (error) {
    console.error("erreur ajouter Client " + error);
    res.json({error: true, message: error, client: null})
  }
}


async function modifier(req, res) {
  try {
      const { id, ...data } = req.body;
         if (!id) {
      return res.status(400).json({
        error: true,
        message: "L'ID du client est requis",
        client: null
      });
    }
    
     // Rechercher l' Id du client
    const clients = await Client.findByPk(id);
       if (!clients) {
      return res.status(404).json({
        error: true,
        message: "Client introuvable",
        client: null
      });
    }

     // Mettre à jour la catégorie
      await clients.update(data);
     res.json({
      error: false,
      message: "Client modifié avec succès",
      clients
    });
  } catch (error) {
    console.error("erreur modifier Client " + error);
     res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la modification",
      client: null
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
        message: "L'ID du client est requis",
        client: null
      });
    }

    // Vérifier si la catégorie existe
    const client = await Client.findByPk(id);

    if (!client) {
      return res.status(404).json({
        error: true,
        message: "Client introuvable",
        client: null
      });
    }

    // Suppression
    await client.destroy();

    res.json({
      error: false,
      message: "Client supprimé avec succès",
      client
    });

  } catch (error) {
    console.error("Erreur suppression client :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la suppression du client",
      client: null
    });
  }
}

async function liste(req, res) {
  try {
    const clients = await Client.findAll();

    if (!clients || clients.length === 0) {
      return res.json({
        error: false,
        message: "Aucune client trouvée",
        clients: []
      });
    }

    res.json({
      error: false,
      message: "client trouvé avec succès",
      clients
    });
  } catch (error) {
    console.error("Erreur liste client :", error.message);
    res.status(500).json({
      error: true,
      message: "Une erreur est survenue lors de la récupération des clients",
      clients: null
    });
  }
}

module.exports={ajouter, modifier,supprimer, liste}
//module.exports={ajouter, modifier, liste, getById}