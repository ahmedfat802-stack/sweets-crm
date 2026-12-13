-- Price list (per kilo). Run once after schema.sql, or edit later from the app's Products page.
-- Safe to re-run: existing products keep their IDs and get the prices below.
with data(name, price, cost, sort) as (values
  ('السابليه - عادي',                      380, 200, 1),
  ('السابليه - بونبون',                    550, 300, 2),
  ('الغريبة - سادة',                       300, 125, 3),
  ('الغريبة - لولي',                       310, 125, 4),
  ('الغريبة - مكسرات',                     350, 155, 5),
  ('الكحك - سادة',                         290, 127, 6),
  ('الكحك - عجوة',                         310, 150, 7),
  ('الكحك - ملبن',                         310, 150, 8),
  ('البيتي فور - سادة',                    280, 205, 9),
  ('البيتي فور - مغطى شوكولاتة',           360, 245, 10),
  ('البيتي فور - شوكولاتة ومكسرات',        380, 215, 11),
  ('بسكوت الزبدة',                         220, 150, 12),
  ('المشكل',                               450, 250, 13)
), up as (
  insert into public.products (name, price, sort)
  select name, price, sort from data
  on conflict (name) do update set price = excluded.price, sort = excluded.sort
  returning id, name
)
insert into public.product_costs (product_id, cost)
select up.id, data.cost from up join data using (name)
on conflict (product_id) do update set cost = excluded.cost;
