import { describe, expect, it } from "vitest";
import { ClerkClaimSchema } from "@fireproof/core-types-base";

describe("ClerkClaimSchema", () => {
  const claim = {
    role: "authenticated",
    sub: "user_test",
    userId: "user_test",
    params: {
      email: "test@example.com",
      email_verified: true,
      public_meta: {},
    },
  };

  it("defaults omitted profile fields in signup claims", () => {
    expect(ClerkClaimSchema.parse(claim).params).toEqual({
      ...claim.params,
      first: "",
      image_url: "",
      last: "",
      name: null,
    });
  });

  it.each(["email", "email_verified"] as const)("still requires %s", (field) => {
    const params = {
      ...claim.params,
      first: "Pat",
      image_url: "https://example.com/profile.png",
      last: "Smith",
      name: null,
      [field]: undefined,
    };
    expect(ClerkClaimSchema.safeParse({ ...claim, params }).success).toBe(false);
  });
});
