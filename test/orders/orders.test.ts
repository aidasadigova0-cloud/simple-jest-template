import { StatusCodes } from 'http-status-codes';
import { spec } from 'pactum';

const BASE_URL = 'https://backend.tallinn-learning.ee';
const VALID_API_KEY = '1234567890123456';
const INVALID_API_KEY = 'invalid-key';

const updatedOrder = {
  status: 'OPEN',
  courierId: 1,
  customerName: 'John',
  customerPhone: '12345678',
  comment: 'Updated order',
  id: 1,
};

describe('GET /test-orders/{id}', () => {
  it('should return 200 with valid ID', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/1`)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.OK);
  });

  it('should return 400 with invalid ID', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/99`)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.BAD_REQUEST);
  });
});

describe('PUT /test-orders/{id}', () => {
  it('should update an order with a valid ID and valid API key (200)', async () => {
    const response = await spec()
      .put(`${BASE_URL}/test-orders/1`)
      .withHeaders({ api_key: VALID_API_KEY })
      .withJson(updatedOrder)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.OK);
  });

  it('should return 400 when API key is missing', async () => {
    const response = await spec()
      .put(`${BASE_URL}/test-orders/1`)
      .withJson(updatedOrder)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.BAD_REQUEST);
  });

  it('should return 401 when API key is invalid', async () => {
    const response = await spec()
      .put(`${BASE_URL}/test-orders/1`)
      .withHeaders({ api_key: INVALID_API_KEY })
      .withJson(updatedOrder)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.UNAUTHORIZED);
  });

  it('should return 400 when request body is empty', async () => {
    const response = await spec()
      .put(`${BASE_URL}/test-orders/1`)
      .withHeaders({ api_key: VALID_API_KEY })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.BAD_REQUEST);
  });
});

describe('DELETE /test-orders/{id}', () => {
  it('should delete an order with a valid ID and valid API key (204)', async () => {
    const response = await spec()
      .delete(`${BASE_URL}/test-orders/1`)
      .withHeaders({ api_key: VALID_API_KEY })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.NO_CONTENT);
  });

  it('should return 400 when API key is missing', async () => {
    const response = await spec()
      .delete(`${BASE_URL}/test-orders/1`)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.BAD_REQUEST);
  });

  it('should return 401 when API key contains non-digit characters', async () => {
    const response = await spec()
      .delete(`${BASE_URL}/test-orders/1`)
      .withHeaders({ api_key: INVALID_API_KEY })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.UNAUTHORIZED);
  });

  it('should return 200 after delete - order no longer exists', async () => {
    await spec()
      .delete(`${BASE_URL}/test-orders/2`)
      .withHeaders({ api_key: VALID_API_KEY })
      .toss();
    const response = await spec()
      .get(`${BASE_URL}/test-orders/2`)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.OK);
  });
});

describe('GET /test-orders/auth', () => {
  it('should return 200 with valid username and password', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/auth`)
      .withQueryParams({ username: 'user', password: 'password' })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.OK);
  });

  it('should return 500 when username is missing', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/auth`)
      .withQueryParams({ password: 'password' })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.INTERNAL_SERVER_ERROR);
  });

  it('should return 500 when password is missing', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/auth`)
      .withQueryParams({ username: 'user' })
      .toss();
    expect(response.statusCode).toBe(StatusCodes.INTERNAL_SERVER_ERROR);
  });

  it('should return 500 when both are missing', async () => {
    const response = await spec()
      .get(`${BASE_URL}/test-orders/auth`)
      .toss();
    expect(response.statusCode).toBe(StatusCodes.INTERNAL_SERVER_ERROR);
  });
});
