jest.mock('@/lib/db', () => ({
    __esModule: true,
    default: jest.fn(),
}));

const { POST } = require('@/app/api2/appointments/books/route.js');
const { cookies } = require('next/headers');

jest.mock('next/headers', () => ({
    cookies: jest.fn(() => ({
        get: jest.fn(() => undefined),
    })),
}));

describe('POST /api2/appointments/books', () => {
    test('should return 401 if no token is provided', async () => {
        const request = {
            json: () => ({}),
        };
        const response = await POST(request);
        expect(response.status).toBe(401);
    });
});
