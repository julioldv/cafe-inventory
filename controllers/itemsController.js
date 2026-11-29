import { validationResult, matchedData } from 'express-validator';
import * as db from '../db/queries.js';

async function getItemDetails(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).send('Invalid item ID');
  }

  const requestedItemId = req.params.itemId;
  const item = await db.getItemById(requestedItemId);

  if (!item) {
    return res.status(404).send('Item not found');
  }

  return res.render('item', { item });
}

async function getNewItemForm(req, res) {
  const categories = await db.getAllCategories();

  return res.render('newItem', {
    categories,
    errors: [],
    values: {
      name: '',
      category_id: '',
      quantity: '',
      unit: '',
    },
  });
}

async function createItem(req, res) {
  const errors = validationResult(req);

  const toFormValue = (value) =>
    typeof value === 'string' || typeof value === 'number' ? String(value) : '';

  const values = {
    name: toFormValue(req.body?.name),
    category_id: toFormValue(req.body?.category_id),
    quantity: toFormValue(req.body?.quantity),
    unit: toFormValue(req.body?.unit),
  };

  if (!errors.isEmpty()) {
    const categories = await db.getAllCategories();

    return res.status(400).render('newItem', {
      errors: errors.array(),
      values,
      categories,
    });
  }

  const itemData = matchedData(req, {
    locations: ['body'],
  });

  try {
    const item = await db.createItem(itemData);

    return res.redirect(303, `/categories/${item.category_id}`);
  } catch (error) {
    if (error.code === '23503' && error.constraint === 'items_category_id_fkey') {
      const categories = await db.getAllCategories();

      return res.status(409).render('newItem', {
        errors: [
          {
            msg: 'The selected category no longer exists. Please select another category.',
            path: 'category_id',
          },
        ],
        values,
        categories,
      });
    }

    throw error;
  }
}

async function getEditItemForm(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).send('Invalid item ID');
  }

  const itemId = req.params.itemId;
  const item = await db.getItemById(itemId);

  if (!item) {
    return res.status(404).send('Item not found');
  }

  const categories = await db.getAllCategories();

  return res.render('editItem', {
    itemId: item.id,
    categories,
    errors: [],
    values: {
      name: item.name,
      category_id: String(item.category_id),
      quantity: String(item.quantity),
      unit: item.unit,
    },
  });
}

async function updateItem(req, res) {
  const errors = validationResult(req);
  const validationErrors = errors.array();

  const hasInvalidId = validationErrors.some((error) => error.location === 'params');

  if (hasInvalidId) {
    return res.status(400).send('Invalid item ID');
  }

  const itemId = req.params.itemId;

  const toFormValue = (value) =>
    typeof value === 'string' || typeof value === 'number' ? String(value) : '';

  const values = {
    name: toFormValue(req.body?.name),
    category_id: toFormValue(req.body?.category_id),
    quantity: toFormValue(req.body?.quantity),
    unit: toFormValue(req.body?.unit),
  };

  if (!errors.isEmpty()) {
    const item = await db.getItemById(itemId);

    if (!item) {
      return res.status(404).send('Item not found');
    }

    const categories = await db.getAllCategories();

    return res.status(400).render('editItem', {
      itemId,
      errors: validationErrors,
      values,
      categories,
    });
  }

  const itemData = matchedData(req, {
    locations: ['body'],
  });

  try {
    const item = await db.updateItem(itemId, itemData);

    if (!item) {
      return res.status(404).send('Item not found');
    }

    return res.redirect(303, `/items/${item.id}`);
  } catch (error) {
    if (error.code === '23503' && error.constraint === 'items_category_id_fkey') {
      const categories = await db.getAllCategories();

      return res.status(409).render('editItem', {
        itemId,
        errors: [
          {
            msg: 'The selected category no longer exists. Please select another category.',
            path: 'category_id',
          },
        ],
        values,
        categories,
      });
    }

    throw error;
  }
}

async function getDeleteItemForm(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).send('Invalid item ID');
  }

  const itemId = req.params.itemId;

  const item = await db.getItemById(itemId);

  if (!item) {
    return res.status(404).send('Item not found');
  }

  return res.render('deleteItem', { item });
}

async function deleteItem(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).send('Invalid item ID');
  }

  const itemId = req.params.itemId;

  const item = await db.deleteItem(itemId);

  if (!item) {
    return res.status(404).send('Item not found');
  }

  return res.redirect(303, `/categories/${item.category_id}`);
}

export {
  getItemDetails,
  getNewItemForm,
  createItem,
  getEditItemForm,
  updateItem,
  getDeleteItemForm,
  deleteItem,
};
