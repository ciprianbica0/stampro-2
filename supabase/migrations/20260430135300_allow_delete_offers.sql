-- Allow deleting offers
CREATE POLICY "Allow anonymous delete access to offers" ON "public"."offers" FOR DELETE TO "anon" USING (true);
CREATE POLICY "Allow authenticated delete access to offers" ON "public"."offers" FOR DELETE TO "authenticated" USING (true);
