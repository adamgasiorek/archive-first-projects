const env = process.env.NODE_ENV; // 'dev' or 'test'

const DEV = {
    app: {
        port: 8081
    },
    db: {
        user: 'devuser',
        password: 'devuser',
        host: '127.0.0.1',
        port: 27017,
        name: 'dev'
    },
    here: {
        app_id: 'GNrhMasGIURfYkVzUX3K',
        app_code: 'pqWFpp6NL3b8A46ba2WK5g'
    }
};


const PROD = {
    app: {
        port: 4200
    },
    db: {
        user: 'produser',
        password: 'produser',
        host: '127.0.0.1',
        port: 27017,
        name: 'prod'
    },
    here: {
        app_id: 'GNrhMasGIURfYkVzUX3K',
        app_code: 'pqWFpp6NL3b8A46ba2WK5g'
    }
};

const enviroments = {
    DEV,
    PROD
};

module.exports = enviroments[env];