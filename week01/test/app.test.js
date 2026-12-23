// Tests for the Week 1 Lab. Don't change this file.
// Run them with: npm test
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('Home page (already works)', () => {
  it('GET / returns 200 and welcomes visitors', async () => {
    const res = await request(app).get('/');
    assert.equal(res.status, 200);
    assert.match(res.text, /Welcome to Grand River Outfitters/);
  });
});

describe('Task 1: About page', () => {
  it('GET /about returns 200', async () => {
    const res = await request(app).get('/about');
    assert.equal(res.status, 200);
  });
  it('GET /about names the store', async () => {
    const res = await request(app).get('/about');
    assert.match(res.text, /About Grand River Outfitters/);
  });
});

describe('Task 2: status check sends JSON', () => {
  it('GET /api/status has a JSON content type', async () => {
    const res = await request(app).get('/api/status');
    assert.match(res.headers['content-type'] ?? '', /application\/json/);
  });
  it('GET /api/status sends the store name and open: true', async () => {
    const res = await request(app).get('/api/status');
    assert.deepEqual(res.body, { store: 'Grand River Outfitters', open: true });
  });
});

describe('Task 3: product count', () => {
  it('GET /products/count says "We carry 5 products."', async () => {
    const res = await request(app).get('/products/count');
    assert.equal(res.text, 'We carry 5 products.');
  });
});

describe('Task 4: store hours', () => {
  it('GET /hours returns 200', async () => {
    const res = await request(app).get('/hours');
    assert.equal(res.status, 200);
  });
  it('GET /hours has the Store Hours heading', async () => {
    const res = await request(app).get('/hours');
    assert.match(res.text, /<h1>Store Hours<\/h1>/);
  });
  it('GET /hours lists all 7 days, Monday first and Sunday last', async () => {
    const res = await request(app).get('/hours');
    const items = res.text.match(/<li>.*?<\/li>/g) ?? [];
    assert.equal(items.length, 7);
    assert.equal(items[0], '<li>Monday: 10 AM to 8 PM</li>');
    assert.equal(items[6], '<li>Sunday: 11 AM to 6 PM</li>');
  });
});

describe('Task 5: not found handler', () => {
  it('an unknown path returns 404', async () => {
    const res = await request(app).get('/no-such-page');
    assert.equal(res.status, 404);
  });
  it('an unknown path gets the friendly message', async () => {
    const res = await request(app).get('/no-such-page');
    assert.equal(res.text, "Sorry, we can't find that page.");
  });
  it('the not found handler does not block real pages', async () => {
    const res = await request(app).get('/');
    assert.equal(res.status, 200);
  });
});
