import { test, expect } from "@playwright/test";
import { UserApi } from "../../api/userAPI.ts";

test.describe("Reqres API Automation", () => {
  let userApi: UserApi;

  test.beforeEach(async ({ request }) => {
    userApi = new UserApi(request);
  });

  test("TC-001 - GET list users page 2", async ({ request }) => {
    const response = await userApi.getUsers(2);

    // Validasi Status Code API
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validasi nomor halaman dan data response api
    expect(body.page).toBe(2);
    expect(body.per_page).toBe(6);
    expect(body.total).toBe(12);
    expect(body.total_pages).toBe(2);
  });

  test("TC-002 - Validate user data fields", async ({ request }) => {
    const response = await await userApi.getUsers(2);
    const body = await response.json();
    const firstUser = body.data[0];

    expect(response.status()).toBe(200);

    // Validasi response data API
    expect(firstUser).toHaveProperty("id");
    expect(firstUser).toHaveProperty("email");
    expect(firstUser).toHaveProperty("first_name");
    expect(firstUser).toHaveProperty("last_name");
    expect(firstUser).toHaveProperty("avatar");

    // Validasi type data response API
    expect(typeof firstUser.id).toBe("number");
    expect(typeof firstUser.email).toBe("string");
  });

  test("TC-003 - Verify specific user detail data", async ({ request }) => {
    const response = await await userApi.getUsers(2);
    const body = await response.json();
    const user_id_7 = body.data.find((user: any) => user.id === 7);

    expect(response.status()).toBe(200);

    // Validasi data user ID 7
    expect(user_id_7, "User with ID 7 should exist").toBeDefined();
    expect(user_id_7.first_name).toBe("Michael");
    expect(user_id_7.last_name).toBe("Lawson");
    expect(user_id_7.email).toBe("michael.lawson@reqres.in");
    expect(user_id_7.avatar).toBe("https://reqres.in/img/faces/7-image.jpg");
  });

  test("TC-004 - Check total items per page", async ({ request }) => {
    const response = await userApi.getUsers(2);

    // Validasi Status Code
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validasi jumlah data per halaman response API
    expect(body.data.length).toBe(6);
  });

  test("TC-005 - Request non-existent page", async ({ request }) => {
    const response = await userApi.getUsers(99);

    // Validasi Status Code
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validasi data array kosong
    expect(body.data).toBeDefined();
    expect(body.data.length).toBe(0);
  });

  test("TC-006 - GET single user (Success)", async ({ request }) => {
    const response = await userApi.getSingleUser(1);
    const body = await response.json();

    expect(response.status()).toBe(200);

    // Validasi data user ID 1
    expect(body.data.first_name).toBe("George");
    expect(body.data.last_name).toBe("Bluth");
    expect(body.data.email).toBe("george.bluth@reqres.in");
    expect(body.data.avatar).toBe("https://reqres.in/img/faces/1-image.jpg");
  });

  test("TC-007 - GET single user (Not Found)", async ({ request }) => {
    const response = await userApi.getSingleUser(15);

    // Validasi status code 404 sesuai testcase
    expect(response.status()).toBe(404);
  });
});
