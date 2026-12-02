-- Approved by Karim 2026-12-02 (via main): image_url only, 3 XSD rows, exact OEM match on cowtotal.com
UPDATE products SET image_url='/products/xsd-22.jpg' WHERE sku='XSD-22' AND image_url IS NULL;
UPDATE products SET image_url='/products/xsd-47.jpg' WHERE sku='XSD-47' AND image_url IS NULL;
UPDATE products SET image_url='/products/xsd-48.jpg' WHERE sku='XSD-48' AND image_url IS NULL;
