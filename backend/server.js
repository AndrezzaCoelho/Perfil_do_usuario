// backend/server.js
// API de perfil de usuário: Node.js + Express + MySQL.
// Para rodar localmente: copie .env.example para .env, preencha os
// dados do seu MySQL e execute `npm install` e `npm start`.

require('dotenv').config();

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Pool de conexões: reutiliza conexões e se recupera de quedas.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
});

async function initializeDatabase() {
    await pool.execute(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome_completo VARCHAR(255),
            data_nascimento DATE,
            cidade VARCHAR(255),
            estado VARCHAR(255),
            cep VARCHAR(10),
            rua VARCHAR(255),
            bairro VARCHAR(255),
            biografia TEXT,
            foto_perfil LONGBLOB,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `);
    console.log('[Backend] Conectado ao MySQL e tabela "usuarios" verificada.');
}

function fotoParaBase64(foto) {
    return foto ? Buffer.from(foto).toString('base64') : null;
}

function fotoParaBuffer(foto) {
    if (!foto || typeof foto !== 'string') return null;
    const base64Data = foto.replace(/^data:image\/(png|jpeg|jpg|gif|bmp|webp);base64,/, '');
    return base64Data ? Buffer.from(base64Data, 'base64') : null;
}

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/user/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM usuarios WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        const userData = rows[0];
        userData.foto_perfil = fotoParaBase64(userData.foto_perfil);
        res.json(userData);
    } catch (error) {
        console.error('[Backend] Erro ao buscar usuário:', error);
        res.status(500).json({ message: 'Erro interno do servidor ao buscar usuário.' });
    }
});

// Criar ou atualizar o perfil (POST e PUT compartilham a mesma lógica).
async function salvarUsuario(req, res) {
    const userId = req.params.id;
    const { nome_completo, data_nascimento, cidade, estado, cep, rua, bairro, biografia, foto_perfil } = req.body;

    if (!nome_completo || !cidade || !estado || !cep || !rua || !bairro) {
        return res.status(400).json({ message: 'Preencha nome, endereço completo e CEP.' });
    }

    try {
        const fotoBuffer = fotoParaBuffer(foto_perfil);
        const [existing] = await pool.execute('SELECT id FROM usuarios WHERE id = ?', [userId]);

        if (existing.length > 0) {
            await pool.execute(
                `UPDATE usuarios SET nome_completo = ?, data_nascimento = ?, cidade = ?,
                    estado = ?, cep = ?, rua = ?, bairro = ?, biografia = ?, foto_perfil = ?
                 WHERE id = ?`,
                [nome_completo, data_nascimento || null, cidade, estado, cep, rua, bairro,
                 biografia || null, fotoBuffer, userId]
            );
            return res.status(200).json({ message: 'Dados do usuário atualizados com sucesso!' });
        }

        await pool.execute(
            `INSERT INTO usuarios (id, nome_completo, data_nascimento, cidade, estado, cep, rua, bairro, biografia, foto_perfil)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, nome_completo, data_nascimento || null, cidade, estado, cep, rua, bairro,
             biografia || null, fotoBuffer]
        );
        return res.status(201).json({ message: 'Novo usuário cadastrado com sucesso!' });
    } catch (error) {
        console.error('[Backend] Erro ao salvar usuário:', error);
        return res.status(500).json({ message: 'Erro interno do servidor ao salvar dados do usuário.' });
    }
}

app.post('/api/user/:id', salvarUsuario);
app.put('/api/user/:id', salvarUsuario);

// Só sobe o servidor depois de confirmar a conexão com o banco.
initializeDatabase()
    .then(() => {
        app.listen(port, () => {
            console.log(`[Backend] Servidor rodando em http://localhost:${port}`);
        });
    })
    .catch((error) => {
        console.error('[Backend] ERRO CRÍTICO: falha ao conectar no MySQL.', error.message);
        process.exit(1);
    });
