import { test, expect } from '@playwright/test';
const { EMAIL, PASSWORD } = process.env;

test("should be able to login using api", async ({ request }) => {
  const apiReq = await request.post("https://todo.qacart.com/api/v1/users/login", {
    data: {
      email: EMAIL!,
      password: PASSWORD!
    }
  });

  await expect(apiReq.ok).toBeTruthy();
  await expect(await apiReq.json()).toHaveProperty("firstName", "Aya");
});
