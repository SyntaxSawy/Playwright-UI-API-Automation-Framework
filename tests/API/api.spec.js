const { test, expect } = require("@playwright/test");

const Ajv = require("ajv");
const apiData = require("../../test-data/apiData.json");
const postSchema = require("../../test-data/postSchema.json");
const xmlData = require("./xmlData");

const ajv = new Ajv();
const validatePost = ajv.compile(postSchema);

// Read XML data
const xml = xmlData.api;

const baseURL = xml.baseURL;
const endpoints = xml.endpoints;
const expected = xml.expectedResults;

test.describe("API Automation Tests", () => {
  // GET - Fetch all posts
  test("GET - Fetch all posts", async ({ request }) => {
    const startTime = Date.now();

    const response = await request.get(baseURL + endpoints.posts);

    const endTime = Date.now();
    const responseBody = await response.json();

    expect(response.status()).toBe(Number(expected.getStatus));
    expect(responseBody.length).toBeGreaterThan(0);
    expect(response.headers()["content-type"]).toContain("application/json");
    expect(endTime - startTime).toBeLessThan(5000);

    expect(
      validatePost(responseBody),
      JSON.stringify(validatePost.errors),
    ).toBe(true);
  });

  // POST - Create a new post
  test("POST - Create a new post", async ({ request }) => {
    const response = await request.post(baseURL + endpoints.posts, {
      data: apiData.testData.newPost,
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(Number(expected.postStatus));
    expect(responseBody.title).toBe(apiData.testData.newPost.title);
    expect(responseBody.body).toBe(apiData.testData.newPost.body);
    expect(responseBody.id).toBeTruthy();
  });

  // PUT - Update an existing post
  test("PUT - Update an existing post", async ({ request }) => {
    const response = await request.put(baseURL + endpoints.singlePost, {
      data: apiData.testData.updatedPost,
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(Number(expected.putStatus));
    expect(responseBody.title).toBe(apiData.testData.updatedPost.title);
    expect(responseBody.body).toBe(apiData.testData.updatedPost.body);
  });

  // PATCH - Partially update a post
  test("PATCH - Partially update a post", async ({ request }) => {
    const response = await request.patch(baseURL + endpoints.singlePost, {
      data: apiData.testData.patchedPost,
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(Number(expected.patchStatus));
    expect(responseBody.title).toBe(apiData.testData.patchedPost.title);
  });

  // DELETE - Delete a post
  test("DELETE - Delete a post", async ({ request }) => {
    const response = await request.delete(baseURL + endpoints.singlePost);

    expect(response.status()).toBe(Number(expected.deleteStatus));
  });
});
