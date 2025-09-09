const {sequelize, DataTypes}=require('./provider')

const Client=sequelize.define('client', {
    'id':{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    'nom': {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    'telephone': {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    'adresse': {
        type: DataTypes.STRING(100),
        allowNull: true
    }

}, {
    timestamps: false,
    freezeTableName: true
});

const Fournisseur=sequelize.define('fournisseur', {
    'idFournisseur':{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    'nom': {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    'telephone': {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    'adresse': {
        type: DataTypes.STRING(100),
        allowNull: true
    }

}, {
    timestamps: false,
    freezeTableName: true
});

const Utilisateur=sequelize.define('utilisateur', {
    'id':{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    'nom': {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    'motDePasse': {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    'role': {
        type: DataTypes.STRING,
        allowNull: true
    }

}, {
    timestamps: false,
    freezeTableName: true
});

const Categorie=sequelize.define('categorie', {
    'idCategorie':{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    'nom': {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    'description': {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    }
}, {
    timestamps: false,
    freezeTableName: true
});


const LigneCommande = sequelize.define('ligneCommande', {
  idLigneCommande: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  quantite: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  prixVente: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  timestamps: false,
  freezeTableName: true
});



const Commande=sequelize.define('commande', {
    'idCommnde': {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    'dateCommande': {
        type: DataTypes.DATE,
        unique: true,
        allowNull: false
    },
    'statut': {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    timestamps: false,
    freezeTableName: true
})

const Produit=sequelize.define('produit', {
    'idProduit': {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    'nom': {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    'description': {
        type: DataTypes.STRING,
        allowNull: true
    },
     'prixUnitaire': {
        type: DataTypes.STRING,
        allowNull: true
    },
     'quantiteStock': {
        type: DataTypes.INTEGER,
        allowNull: true
    },
     'seuilAlerte': {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    timestamps: false,
    freezeTableName: true
})


Client.hasMany(Commande)
Utilisateur.hasMany(Commande)

Categorie.hasMany(Produit)

Commande.hasMany(LigneCommande)

Produit.hasMany(Fournisseur)

module.exports={sequelize, DataTypes, Produit,Categorie, Commande, LigneCommande, Client, Utilisateur,Fournisseur};