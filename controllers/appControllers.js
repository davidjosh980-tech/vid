import pool from '../config/db.js';

export const home = async (req, res) => {
    const user = await pool.query('SELECT * FROM users');
    res.render('port/home', {
        layout: 'layouts/main',
        user: user.rows[0]
    });
};

export const about = (req, res) => {
    res.render('port/about', {
        layout: 'layouts/main'
    });
};

export const services = async (req, res) => {
    const info = await pool.query('SELECT * FROM info');
    console.log(info.rows);
    res.render('port/services', {
        layout: 'layouts/main',
        info: info.rows
    });
};

export const adm = async (req, res) => {
    console.log(info);
    res.render('port/adm', {
        layout: 'layouts/main',
    });
};

export const postAdm = async (req, res) => {
    const { title, message, source } = req.body;
    const info = await pool.query(`INSERT INTO info (title, message, source) VALUES ($1, $2, $3)`, [title, message, source]);
    console.log(info);
    res.redirect('/services');
};
