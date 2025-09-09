const express = require('express');
const app = express();
const db = require('./services/models');
// Routes API
const clientRoute = require('./routes/clientRoute');
const commandeRoute = require('./routes/commandeRoute');
const ligneCommandeRoute = require('./routes/ligneCommandeRoute');
const fournisseurRoute = require('./routes/fournisseurRoute');
const categorieRoute = require('./routes/categorieRoute');
const produitRoute = require('./routes/produitRoute');
const utilisateurRoute = require('./routes/utilisateurRoute');

const { Op } = require('sequelize');
const { sequelize, Produit, Utilisateur, Categorie, Fournisseur, Client, Commande, lingeCommande } = require('./services/models');
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set EJS as the default engine
app.set('view engine', 'ejs');

app.set('views', './vues')

//Appel des Routes
app.use('/utilisateur', utilisateurRoute);
app.use('/commande', commandeRoute);
app.use('/client', clientRoute);
app.use('/fournisseur', fournisseurRoute);
app.use('/lignecommande', ligneCommandeRoute);
app.use('/categorie', categorieRoute);
app.use('/produit', produitRoute);

// Route test
app.get('/', (req, res) => res.send('Hello, Express!'));

app.get('/', (req, res) => {
  res.render('accueil'); // charge index.ejs
});


/* app.get('/recherche', async (req, res) => {
  const search = req.query.q || ''; // paramètre ?q=

  try {
    let enseignants;

    if (search) {
      enseignants = await Enseignant.findAll({
        where: {
          [Op.or]: [
            { nom: { [Op.like]: `%${search}%` } },
            { prenom: { [Op.like]: `%${search}%` } },
            { telephone: { [Op.like]: `%${search}%` } },
            { adresse: { [Op.like]: `%${search}%` } }
          ]
        }
      });
    } else {
      enseignants = await Enseignant.findAll();
    }
      res.render("enseignants/liste", { "enseignants": enseignants });
    //res.render('/enseignants', { enseignants, search }); // passer aussi "search" pour pré-remplir le champ
  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur serveur");
  }
});

app.get('/recherches', async (req, res) => {
  const search = req.query.q || ''; // paramètre ?q=

  try {
    let matieres;

    if (search) {
      matieres = await Matiere.findAll({
        where: {
          [Op.or]: [
            { libelle: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } }
          ]
        }
      });
    } else {
      matieres = await Matiere.findAll();
    }
    //  res.render("enseignants/liste", { "enseignants": enseignants });
    res.render("matieres/liste", { "matieres": matieres });
      //res.render('/enseignants', { enseignants, search }); // passer aussi "search" pour pré-remplir le champ
  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur serveur");
  }
});
 */

// Lancer le serveur
const PORT = 3000;
app.listen(PORT, async () => {
    console.log(`Serveur lancé sur http://localhost:${PORT} 🚀`);
    try {
        await sequelize.authenticate();
        console.log("Connexion BD : OK ✅");
      //  await db.sequelize.sync({ force: true }); // ⚠ supprime et recrée les tables
    } catch (error) {
        console.error("Erreur de connexion BD ❌", error);
    }
});

