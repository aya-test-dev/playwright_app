import { request} from "@playwright/test";
const { EMAIL, PASSWORD } = process.env;

async function globalSetup() {

    // const browser = await chromium.launch();
    // const page = await browser.newPage();

    // await page.goto("https://todo.qacart.com/login");

    // await page.locator('[data-testid="email"]').fill(EMAIL!);
    // await page.locator('[type="password"]').fill(PASSWORD!);
    // const loginButton =  page.locator('button:has-text("Login")');
    // await loginButton.click();

    // const welcomeMessage = page.locator('[data-testid="welcome"]');
    // await expect(welcomeMessage).toBeVisible();

    // await page.context().storageState({ 
    //     path : "storageState.json"
    // })

    const requestContext = await request.newContext();
    if (!EMAIL || !PASSWORD) {
        throw new Error("Missing EMAIL or PASSWORD environment variables");
    }
    await requestContext.post("https://todo.qacart.com/api/v1/users/login",{
        data:{
            email: EMAIL!,
            password: PASSWORD!
        }
    })

    await requestContext.storageState({
        path : "storageState.json"
    })
}

export default globalSetup;