import pool from '../config/db.js';

export const createPost = async (req, res) => {
    try {
        const { content } = req.body;
        const url = req.file ? `/uploads/${req.file.filename}` : null;
        const type = req.file ? req.file.mimetype.startsWith('image/') ? 'image' : 'video' : null;

        const result = await pool.query(`INSERT INTO posts (content, url, type) VALUES ($1, $2, $3)`, [content?.trim() || null, url, type]);

        res.redirect('/');
    } catch (error) {
        console.log(error);
    }
}

export const post = async (req, res) => {
    return res.render('port/adm')
}

export const getPost = async (req, res) => {
    const result = await pool.query('SELECT * FROM posts');
    return res.render('port/home', {
        posts: result.rows
    })
}