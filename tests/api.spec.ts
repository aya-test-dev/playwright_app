import { test, expect } from '@playwright/test';
import { LOGIN_API_ENDPOINT } from '../utils/constants';
const { EMAIL, PASSWORD } = process.env;

test("should be able to login using api", async ({ request }) => {
  const apiReq = await request.post(LOGIN_API_ENDPOINT, {
    data: {
      email: EMAIL!,
      password: PASSWORD!
    }
  });

  await expect(apiReq.ok).toBeTruthy();
  await expect(await apiReq.json()).toHaveProperty("firstName", "Aya");
});
