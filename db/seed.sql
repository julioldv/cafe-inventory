
BEGIN;

-- Insert inventory categories.
INSERT INTO categories (name, description)
VALUES
    (
        'Coffee',
        'Coffee beans for espresso and filter brewing.'
    ),
    (
        'Milk & Alternatives',
        'Dairy and plant-based milk for beverages.'
    ),
    (
        'Syrups & Ingredients',
        'Additional beverage ingredients and sweeteners.'
    ),
    (
        'Consumables',
        'Disposable supplies and brewing accessories.'
    ),
    (
        'Cleaning Supplies',
        'Products for cleaning and maintaining equipment.'
    );

-- Coffee
INSERT INTO items (name, category_id, quantity, unit)
VALUES
    (
        'House espresso blend',
        (SELECT id FROM categories WHERE name = 'Coffee'),
        2500,
        'g'
    ),
    (
        'Guest filter coffee',
        (SELECT id FROM categories WHERE name = 'Coffee'),
        500,
        'g'
    ),
    (
        'Decaffeinated coffee',
        (SELECT id FROM categories WHERE name = 'Coffee'),
        0,
        'g'
    );

-- Milk & Alternatives
INSERT INTO items (name, category_id, quantity, unit)
VALUES
    (
        'Whole milk',
        (SELECT id FROM categories WHERE name = 'Milk & Alternatives'),
        6000,
        'ml'
    ),
    (
        'Oat milk',
        (SELECT id FROM categories WHERE name = 'Milk & Alternatives'),
        2000,
        'ml'
    );

-- Syrups & Ingredients
INSERT INTO items (name, category_id, quantity, unit)
VALUES
    (
        'Vanilla syrup',
        (SELECT id FROM categories WHERE name = 'Syrups & Ingredients'),
        750,
        'ml'
    ),
    (
        'Chocolate powder',
        (SELECT id FROM categories WHERE name = 'Syrups & Ingredients'),
        500,
        'g'
    ),
    (
        'Sugar',
        (SELECT id FROM categories WHERE name = 'Syrups & Ingredients'),
        1000,
        'g'
    );

-- Consumables
INSERT INTO items (name, category_id, quantity, unit)
VALUES
    (
        'Paper cups',
        (SELECT id FROM categories WHERE name = 'Consumables'),
        100,
        'pcs'
    ),
    (
        'V60 paper filters',
        (SELECT id FROM categories WHERE name = 'Consumables'),
        40,
        'pcs'
    ),
    (
        'Napkins',
        (SELECT id FROM categories WHERE name = 'Consumables'),
        150,
        'pcs'
    );

-- Cleaning Supplies
INSERT INTO items (name, category_id, quantity, unit)
VALUES
    (
        'Espresso machine detergent',
        (SELECT id FROM categories WHERE name = 'Cleaning Supplies'),
        300,
        'g'
    ),
    (
        'Milk system cleaner',
        (SELECT id FROM categories WHERE name = 'Cleaning Supplies'),
        500,
        'ml'
    );

COMMIT;
