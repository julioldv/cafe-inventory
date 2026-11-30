import { pool } from './pool.js';

async function getAllCategories() {
  const { rows } = await pool.query('SELECT * FROM categories ORDER BY name ASC');

  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query('SELECT * FROM categories WHERE id=$1', [id]);

  return rows[0];
}

async function getItemsByCategoryId(id) {
  const { rows } = await pool.query(
    'SELECT * FROM items WHERE category_id = $1 ORDER BY name ASC',
    [id],
  );

  return rows;
}

async function getItemById(id) {
  const { rows } = await pool.query(
    `SELECT
        i.id,
        i.name,
        i.quantity,
        i.unit,
        i.category_id,
        c.name AS category_name
     FROM items AS i
     INNER JOIN categories AS c
        ON i.category_id = c.id
     WHERE i.id = $1`,
    [id],
  );

  return rows[0];
}

async function createCategory(categoryData) {
  const { name, description } = categoryData;

  const { rows } = await pool.query(
    `INSERT INTO categories (name, description)
     VALUES ($1, $2)
     RETURNING *`,
    [name, description ?? null],
  );

  return rows[0];
}

async function createItem(itemData) {
  const { name, category_id, quantity, unit } = itemData;

  const { rows } = await pool.query(
    `INSERT INTO items (name, category_id, quantity, unit)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, category_id, quantity, unit],
  );

  return rows[0];
}

async function updateCategory(id, categoryData) {
  const { name, description } = categoryData;

  const { rows } = await pool.query(
    `UPDATE categories
     SET name = $1, description = $2
     WHERE id = $3
     RETURNING *`,
    [name, description ?? null, id],
  );

  return rows[0];
}

async function updateItem(id, itemData) {
  const { name, category_id, quantity, unit } = itemData;

  const { rows } = await pool.query(
    `UPDATE items
     SET name = $1,
         category_id = $2,
         quantity = $3,
         unit = $4
     WHERE id = $5
     RETURNING *`,
    [name, category_id, quantity, unit, id],
  );

  return rows[0];
}

async function deleteItem(id) {
  const { rows } = await pool.query(
    `DELETE FROM items
     WHERE id = $1
     RETURNING *`,
    [id],
  );

  return rows[0];
}

async function deleteCategory(id) {
  const { rows } = await pool.query(
    `DELETE FROM categories
     WHERE id = $1
     RETURNING *`,
    [id],
  );

  return rows[0];
}

export {
  getAllCategories,
  getCategoryById,
  getItemsByCategoryId,
  getItemById,
  createCategory,
  createItem,
  updateCategory,
  updateItem,
  deleteItem,
  deleteCategory,
};
