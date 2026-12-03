var assert = require('assert');
var request = require('supertest');
var app = require('../index.js');

describe('GET /', function () {
    it('responds with 200 and the welcome message', function (done) {
        request(app)
            .get('/')
            .expect(200)
            .expect(function (res) {
                var body = JSON.parse(res.text);
                assert.strictEqual(body.response, 'Hello, Welcome to alfredogames26123');
            })
            .end(done);
    });
});

describe('GET /will', function () {
    it('responds with 200 and "Hello World"', function (done) {
        request(app)
            .get('/will')
            .expect(200)
            .expect(function (res) {
                var body = JSON.parse(res.text);
                assert.strictEqual(body.response, 'Hello World');
            })
            .end(done);
    });
});

describe('GET /ready', function () {
    it('responds with 200 and a readiness message', function (done) {
        request(app)
            .get('/ready')
            .expect(200)
            .expect(function (res) {
                var body = JSON.parse(res.text);
                assert.strictEqual(body.response, ' Great!, It works!');
            })
            .end(done);
    });
});

describe('API Edge Cases', function () {
    it('responds with 404 for a non-existent route', function (done) {
        request(app)
            .get('/not-found')
            .expect(404, done);
    });
});
