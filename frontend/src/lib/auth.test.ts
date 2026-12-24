import { getSessionUser, isTokenExpired, saveToken } from "@/lib/auth";

function fakeJwt(payload: object): string {
  const b64 = btoa(JSON.stringify(payload)).replace(/\+/g, "-").replace(/\//g, "_");
  return `header.${b64}.signature`;
}

const inOneHour = () => Math.floor(Date.now() / 1000) + 3600;

describe("isTokenExpired", () => {
  it("is false before exp and true after it", () => {
    expect(isTokenExpired(fakeJwt({ exp: inOneHour() }))).toBe(false);
    expect(isTokenExpired(fakeJwt({ exp: 1 }))).toBe(true);
  });

  it("treats a token without exp as not expired", () => {
    expect(isTokenExpired(fakeJwt({ id: 1 }))).toBe(false);
  });
});

describe("getSessionUser", () => {
  it("reads id and username from the stored token", () => {
    saveToken(fakeJwt({ id: 7, username: "ann", exp: inOneHour() }));

    expect(getSessionUser()).toEqual({ id: 7, username: "ann" });
  });

  it("is null without a token or with a malformed one", () => {
    expect(getSessionUser()).toBeNull();
    saveToken("not-a-jwt");
    expect(getSessionUser()).toBeNull();
  });
});
