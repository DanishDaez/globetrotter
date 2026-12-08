const assert = require('node:assert/strict');
const { test } = require('node:test');

const { listingSchema } = require('../schema');

const listing = {
    title: 'Lakeside cabin',
    description: 'A quiet cabin near a lake.',
    location: 'Windermere',
    country: 'United Kingdom',
    price: 120,
    category: 'Trending',
};

test('accepts a listing with all required fields', () => {
    const { error } = listingSchema.validate({ listing });

    assert.ifError(error);
});

test('rejects a listing without a title', () => {
    const listingWithoutTitle = { ...listing };
    delete listingWithoutTitle.title;

    const { error } = listingSchema.validate({ listing: listingWithoutTitle });

    assert.equal(error?.details[0].type, 'any.required');
    assert.deepEqual(error?.details[0].path, ['listing', 'title']);
});

test('rejects a negative price', () => {
    const { error } = listingSchema.validate({ listing: { ...listing, price: -1 } });

    assert.equal(error?.details[0].type, 'number.min');
    assert.deepEqual(error?.details[0].path, ['listing', 'price']);
});

test('rejects a category that is not supported', () => {
    const { error } = listingSchema.validate({ listing: { ...listing, category: 'Other' } });

    assert.equal(error?.details[0].type, 'any.only');
    assert.deepEqual(error?.details[0].path, ['listing', 'category']);
});
