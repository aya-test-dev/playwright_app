import { request } from '@playwright/test';
import { LOGIN_API_ENDPOINT, STORAGE_STATE_PATH } from './constants';

const { EMAIL, PASSWORD } = process.env;

async function globalSetup() {
  const requestContext = await request.newContext();
  if (!EMAIL || !PASSWORD) {
    throw new Error('Missing EMAIL or PASSWORD environment variables');
  }
  await requestContext.post(LOGIN_API_ENDPOINT, {
    data: { email: EMAIL!, password: PASSWORD! },
  });

  await requestContext.storageState({ path: STORAGE_STATE_PATH });
}

export default globalSetup;
