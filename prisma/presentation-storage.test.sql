-- Local-only integration check. Every invented record is rolled back.
BEGIN;
INSERT INTO "Product" ("id", "name", "normalizedName", "priceCents", "updatedAt")
VALUES ('test-presentation-product-a', 'TEST - Storage product A', 'test storage product a', 100, NOW()),
       ('test-presentation-product-b', 'TEST - Storage product B', 'test storage product b', 100, NOW());

INSERT INTO "ProductPresentation" ("id", "productId", "name", "normalizedName", "servings", "units")
VALUES ('test-presentation-a', 'test-presentation-product-a', 'Small', 'small', 2.5, 3),
       ('test-presentation-b', 'test-presentation-product-b', 'Small', 'small', NULL, NULL);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM "ProductPresentation" WHERE "id" = 'test-presentation-a' AND "servings" = 2.5 AND "units" = 3 AND "isActive" = true) THEN
    RAISE EXCEPTION 'Presentation values were not stored';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM "ProductPresentation" WHERE "id" = 'test-presentation-b' AND "servings" IS NULL AND "units" IS NULL) THEN
    RAISE EXCEPTION 'Optional values were not stored';
  END IF;
  BEGIN
    INSERT INTO "ProductPresentation" ("id", "productId", "name", "normalizedName")
    VALUES ('test-presentation-duplicate', 'test-presentation-product-a', 'SMALL', 'small');
    RAISE EXCEPTION 'Duplicate presentation name was accepted';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;
END $$;
ROLLBACK;
