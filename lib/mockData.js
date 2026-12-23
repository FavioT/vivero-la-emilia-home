const rawCsv = `SKU,Categoria,Subcategoria,Descripcion,Unidad de Medida,Proveedor,Precio Costo,Precio Venta,Margen %,Stock Minimo,Ubicacion,Colores disponibles,Colores
PLA-001,Plantas,Exterior,Petunia doble,unidad,Alfonsin,600,2000,70.0%,225,Invernadero,,
PLA-002,Plantas,Exterior,Petunia simple,unidad,Alfonsin,600,2000,70.0%,225,Invernadero,,
PLA-003,Plantas,Exterior,Aleli,unidad,Alfonsin,600,2000,70.0%,15,Invernadero,,
PLA-004,Plantas,Exterior,Aromáticas - Orégano,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-005,Plantas,Exterior,Aromáticas - Tomillo,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-006,Plantas,Exterior,Aromáticas - Menta,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-007,Plantas,Exterior,Aromáticas - Romero,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-008,Plantas,Exterior,Aromáticas - Buscapina,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-009,Plantas,Exterior,Aromáticas - Ruda Macho/Hembra,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-010,Plantas,Exterior,Aromáticas - Burrito,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-011,Plantas,Exterior,Aromáticas - Cedrón,unidad,Alfonsin,500,1500,66.7%,20,Invernadero,,
PLA-012,Plantas,Exterior,Aromáticas - Frutilla,unidad,Alfonsin,500,1500,66.7%,,,,
PLA-013,Plantas,Exterior,Calanchoe,unidad,Alfonsin,600,2000,70.0%,60,Invernadero,,
PLA-014,Plantas,Exterior,Caléndula,unidad,Alfonsin,600,2000,70.0%,6,Invernadero,,
PLA-015,Plantas,Exterior,Gazania,unidad,Alfonsin,600,2000,70.0%,60,Invernadero,,
PLA-016,Plantas,Exterior,Primavera,unidad,Alfonsin,600,2000,70.0%,6,Invernadero,,
PLA-017,Plantas,Exterior,Enredadera - Jazmín chino,unidad,Alfonsin,2500,10000,75.0%,3,Invernadero,,
PLA-018,Plantas,Exterior,Enredadera - Jazmín de leche,unidad,Alfonsin,2500,15000,83.3%,8,Invernadero,,
PLA-019,Plantas,Exterior,Trepadora - Enamorada del muro,unidad,Alfonsin,2500,7000,64.3%,,Invernadero,,
PLA-020,Plantas,Exterior,Marimonia,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-021,Plantas,Exterior,Margarita Brachycome Blanca,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-022,Plantas,Exterior,Margarita Brachycome Violeta,,,600,2000,70.0%,,Invernadero,,
PLA-023,Plantas,Exterior,Lavanda Chica Maceta N° 12,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-024,Plantas,Exterior,Alyssum,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-025,Plantas,Exterior,Alegría del hogar,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-026,Plantas,Exterior,Cineraria,unidad,Alfonsin,600,2000,70.0%,,Invernadero,,
PLA-027,Plantas,Exterior,Dimorphotheca,unidad,Alfonsin,1000,2500,60.0%,,Invernadero,,
PLA-028,Plantas,Exterior,Girasol,unidad,Alfonsin,1000,2500,60.0%,,Invernadero,,
PLA-029,Plantas,Exterior,Calceolaria,unidad,Alfonsin,1000,2500,60.0%,,,,
PLA-030,Plantas,Exterior,Azalea,unidad,Alfonsin,,25000,,,,,
PLA-031,Plantas,Interior,Monstera N° 12 - Variedades,unidad,Alfonsin,,15000,,,,,
PLA-032,Plantas,Interior,Drácena Limón,unidad,Alfonsin,,,,,,,
PLA-033,Plantas,Interior,Drácena Rubra Chica,unidad,Alfonsin,,15000,,,,,
PLA-034,Plantas,Interior,Drácena Rubra Mediana,unidad,Alfonsin,,40000,,,,,
PLA-035,Plantas,Interior,Drácena Rubra Grande,unidad,Alfonsin,,70000,,,,,
PLA-036,Plantas,Interior,Diettenbachia,unidad,Alfonsin,,,,,,,
PLA-037,Plantas,Interior,Calatea Grande,unidad,Alfonsin,,,,,,,
PLA-038,Plantas,Interior,Calatea Chica,unidad,Alfonsin,,,,,,,
PLA-039,Plantas,Interior,Aglaonema - Variedades,unidad,Alfonsin,,40000,,,,,
PLA-040,Plantas,Interior,Areca Grande,unidad,Alfonsin,,70000,,,,,
PLA-041,Plantas,Interior,Areca Chica,unidad,Alfonsin,,,,,,,
PLA-042,Plantas,Interior,Cunas de Moisés - Spatifilium Chica,unidad,Alfonsin,,15000,,,,,
PLA-043,Plantas,Interior,Cunas de Moisés - Spatifilium Mediana,unidad,Alfonsin,,40000,,,,,
PLA-044,Plantas,Interior,Cunas de Moisés - Spatifilium Grande,unidad,Alfonsin,,55000,,,,,
PLA-045,Plantas,Interior,Palo de agua Chica,unidad,Alfonsin,,15000,,,,,
PLA-046,Plantas,Interior,Palo de agua Mediana,unidad,Alfonsin,,40000,,,,,
PLA-047,Plantas,Interior,Palo de agua Grande,unidad,Alfonsin,,50000,,,,,
PLA-048,Plantas,Interior,Strelitzia Nicolai Mediana,unidad,Alfonsin,,,,,,,
PLA-049,Plantas,Interior,Yuca,unidad,Alfonsin,,40000,,,,,
PLA-050,Plantas,Interior,Gomero Amarillo,unidad,Alfonsin,,60000,,,,,
PLA-051,Plantas,Interior,Gomero Rubí,unidad,Alfonsin,,50000,,,,,
PLA-052,Plantas,Interior,Gomero Común,unidad,Alfonsin,,25000,,,,,
PLA-053,Plantas,Interior,Palmito Maceta N° 12,unidad,Alfonsin,,15000,,,,,
PLA-054,Plantas,Exterior,Enredadera - Ojo de poeta,unidad,,,,,,,,
PLA-055,Plantas,Exterior,Gasania gigante,unidad,,,,,,,,
PLA-056,Plantas,Exterior,Enredadera - Santa Rita,unidad,,,,,,,,
PLA-057,Plantas,Exterior,Alegría brasilera,unidad,,,,,,,,
PLA-058,Plantas,Exterior,Girasol enano,unidad,,,,,,,,
CAC-001,Cactus,Exterior,Cactus de colección N° 8,unidad,Verde Vivero,,5600,,,,,
CAC-002,Cactus,Exterior,Cactus de colección N° 6,unidad,Verde Vivero,,3000,,,,,
CAC-003,Cactus,Exterior,Cactus Lithops - Cactus piedra,unidad,Verde Vivero,,,,,,,
SUC-001,Suculentas,Exterior,Suculentas de colección N° 8,unidad,Verde Vivero,,5600,,,,,
SUC-002,Suculentas,Exterior,Suculentas de colección N° 6,unidad,Verde Vivero,,2500,,,,,
ARB-001,Arboles/Arbustos,Exterior,Buxus Variegata,unidad,Vivero Santa María,,20000,,2,Invernadero,,
ARB-002,Arboles/Arbustos,Exterior,Coronita de novia - Palomita de maiz,unidad,Vivero Santa María,12500,,,,Invernadero,,
ARB-003,Arboles/Arbustos,Exterior,Coronita de novia - Espirea,unidad,Vivero Santa María,12500,,,,Invernadero,,
ARB-004,Arboles/Arbustos,Exterior,Dietes - Chica,unidad,Alfonsin,7000,15000,53.3%,,Invernadero,,
ARB-005,Arboles/Arbustos,Exterior,Dietes - Mediana,unidad,Alfonsin,10000,20000,50.0%,,Invernadero,,
ARB-006,Arboles/Arbustos,Exterior,Dietes - Grande,unidad,Alfonsin,12500,25000,50.0%,,Invernadero,,
ARB-007,Arboles/Arbustos,Exterior,Olía texana arbustiva - roja,unidad,Vivero Santa María,13000,25000,48.0%,,Invernadero,,
ARB-008,Arboles/Arbustos,Exterior,Olía texana arbustiva - rosa,unidad,Vivero Santa María,13000,25000,48.0%,,Invernadero,,
ARB-009,Arboles/Arbustos,Exterior,Olía texana arbustiva - blanca,unidad,Vivero Santa María,13000,25000,48.0%,,Invernadero,,
ARB-010,Arboles/Arbustos,Exterior,Laurel de jardín,unidad,Vivero Santa María,17200,25000,31.2%,,Invernadero,,
ARB-011,Arboles/Arbustos,Exterior,Agapantus Azul,unidad,Vivero Santa María,10000,20000,50.0%,,Invernadero,,
ARB-012,Arboles/Arbustos,Exterior,Jazmín Kimura,unidad,Alfonsin,4000,7000,42.9%,,Invernadero,,
ARB-013,Arboles/Arbustos,Exterior,Lavanda Grande 3 Lts.,unidad,Alfonsin,2500,5000,50.0%,,Invernadero,,
ARB-014,Arboles/Arbustos,Exterior,Rosa,unidad,,,,,,,,
ARB-015,Arboles/Arbustos,Exterior,Fornio Rubra,unidad,Alfonsin,15000,25000,40.0%,,Invernadero,,
ARB-016,Arboles/Arbustos,Exterior,Buxus Bocha Chico,unidad,Alfonsin,,20000,,,Invernadero,,
ARB-017,Arboles/Arbustos,Exterior,Buxus Bocha Grande,unidad,Alfonsin,,25000,,,Invernadero,,
ARB-018,Arboles/Arbustos,Exterior,Rosa China doble - simple,unidad,,,,,,,,
ARB-019,Arboles/Arbustos,Exterior,Farolito chino,,,,,,,,,
MAC-001,Macetas,Con estampa,N°18,unidad,,70,3500,98.0%,,Local - Estanteria A,,
MAC-002,Macetas,Con estampa,N°10,unidad,,,2500,,,,,
MAC-003,Macetas,Con estampa,N°8,unidad,,50,800,93.8%,,,,
MAC-004,Macetas,Con estampa,N°6,unidad,,,600,,,,,
MAC-005,Macetas,Jardinera,Cuadrada Gruesa N°35,unidad,,,4000,,8,Local - Estanteria A,,
MAC-006,Macetas,Jardinera,Cuadrada Gruesa N°45,unidad,,,6000,,,,,
MAC-007,Macetas,Jardinera,Cuadrada Gruesa N°55,unidad,,,8000,,,,,
MAC-008,Macetas,Balconera,,unidad,,,8000,,,,,
MAC-009,Macetas,Milán,Rayadita N°16,unidad,,,6000,,,,,
MAC-010,Macetas,Milán,Rayadita N°17,unidad,,,7500,,,,,
MAC-011,Macetas,Milán,Rayadita N°20,unidad,,,8000,,,,,
MAC-012,Macetas,Milán,Rayadita N°25,unidad,,,13000,,,,,
MAC-013,Macetas,Facetada,N°16,unidad,,,6000,,,,"Blanco, Arena, Coral, Musgo, Negro, Cemento","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-014,Macetas,Facetada,N°20,unidad,,,8000,,,,"Blanco, Arena, Coral, Musgo, Negro, Cemento","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-015,Macetas,Facetada,N°24,unidad,,,13000,,,,"Blanco, Arena, Coral, Musgo, Negro, Cemento","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-016,Macetas,Facetada,N°25,unidad,,,,,,,"Blanco, Arena, Coral, Musgo, Negro, Cemento","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-017,Macetas,Facetada,N°29,unidad,,,,,,,"Blanco, Arena, Coral, Musgo, Negro, Cemento","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-018,Macetas,Premium,Clásica Cuadrada N°16,unidad,,,3500,,,,,
MAC-019,Macetas,Premium,Clásica Cuadrada -,unidad,,,7000,,,,,
MAC-020,Macetas,Premium,Lisa negra N°12,unidad,,,4000,,,,,
MAC-021,Macetas,Premium,Lisa negra N°18,unidad,,,8000,,,,,
MAC-022,Macetas,Diamantada,,unidad,,,13000,,,,,
MAC-023,Macetas,Owen Red,N°18,unidad,,,5000,,,,,
MAC-024,Macetas,Rocío,Maceta Económica N°13,unidad,,,1200,,,,,
MAC-025,Macetas,Rocío,Maceta Económica N°15,unidad,,,1600,,,,,
MAC-026,Macetas,Rocío,Maceta Económica N°17,unidad,,,2100,,,,,
MAC-027,Macetas,Rocío,Maceta Económica N°19,unidad,,,2700,,,,,
MAC-028,Macetas,Rocío,Maceta Económica N°20,unidad,,,3100,,,,,
MAC-029,Macetas,Rocío,Maceta Económica N°21,unidad,,,3800,,,,,
MAC-030,Macetas,Rocío,Maceta Económica N°24,unidad,,,4500,,,,,
MAC-031,Macetas,Rocío,Maceta Económica N°30,unidad,,,6000,,,,,
MAC-032,Macetas,Rocío,Bols N°18,unidad,,,2500,,,,,
MAC-033,Macetas,Premium,T.A Plastic Redonda Lisas N°8,unidad,,,,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-034,Macetas,Premium,T.A Plastic Redonda Lisas N°12,unidad,,,4000,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-035,Macetas,Premium,T.A Plastic Redonda Lisas N°16,unidad,,,,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-036,Macetas,Premium,T.A Plastic Redonda Lisas N°18,unidad,,,8000,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-037,Macetas,Premium,T.A Plastic Redonda Lisas N°22,unidad,,,,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-038,Macetas,Premium,T.A Plastic Redonda Lisas N°27,unidad,,,13000,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-039,Macetas,Premium,T.A Plastic Redonda Lisas N°35,unidad,,,,,,,"Negro, Naranja","Surtido, Amarillo, Arena, Blanco, Bordo, Naranja, Negro, Verde manzana, Violeta"
MAC-040,Macetas,Premium Clásica,T.A Plastic N°12,unidad,,,,,,,"Negro, Turquesa","Surtido, Amarillo, Arena, Blanco, Fuscia, Naranja, Negro, Turquesa, Verde manzana"
MAC-041,Macetas,Premium Clásica,T.A Plastic N°16,unidad,,,3500,,,,"Negro, Turquesa","Surtido, Amarillo, Arena, Blanco, Fuscia, Naranja, Negro, Turquesa, Verde manzana"
MAC-042,Macetas,Premium Clásica,T.A Plastic N°20,unidad,,,,,,,"Negro, Turquesa","Surtido, Amarillo, Arena, Blanco, Fuscia, Naranja, Negro, Turquesa, Verde manzana"
MAC-043,Macetas,Premium Clásica,T.A Plastic N°24,unidad,,,,,,,"Negro, Turquesa","Surtido, Amarillo, Arena, Blanco, Fuscia, Naranja, Negro, Turquesa, Verde manzana"
MAC-044,Macetas,Milán,N°16,unidad,,,6000,,,,"Arena, Coral, Cemento, Musgo, Negro","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-045,Macetas,Milán,N°20,unidad,,,8000,,,,"Arena, Coral, Cemento, Musgo, Negro","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-046,Macetas,Milán,N°25,unidad,,,13000,,,,"Arena, Coral, Cemento, Musgo, Negro","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-047,Macetas,Milán,N°30,unidad,,,,,,,"Arena, Coral, Cemento, Musgo, Negro","Surtido, Arena, Blanco, Coral, Cemento, Musgo, Negro"
MAC-048,Macetas,París,N°18,unidad,,,,,,,"Turquesa, Negro","Surtido, Arena, Blanco, Musgo, Negro"
MAC-049,Macetas,París,N°22,unidad,,,8000,,,,"Turquesa, Negro","Surtido, Arena, Blanco, Musgo, Negro"
MAC-050,Macetas,París,N°27,unidad,,,,,,,"Turquesa, Negro","Surtido, Arena, Blanco, Musgo, Negro"
MAC-051,Macetas,Premium Diamante,N°15,unidad,,,,,,,"Verde pastel, Negro","Surtido, Arena, Blanco, Bordo, Negro, Verde pastel"
MAC-052,Macetas,Premium Diamante,N°19,unidad,,,,,,,"Verde pastel, Negro","Surtido, Arena, Blanco, Bordo, Negro, Verde pastel"
MAC-053,Macetas,Premium Diamante,N°25,unidad,,,13000,,,,"Verde pastel, Negro","Surtido, Arena, Blanco, Bordo, Negro, Verde pastel"
MAC-054,Macetas,Venecia,N°14,unidad,,,,,,,,
MAC-054,Macetas,Venecia,N°17,unidad,,,7500,,,,,
MAC-054,Macetas,Venecia,N°21,unidad,,,,,,,,
MAC-055,Macetas,Owen Redonda,N°18,unidad,,,5000,,,,Blanco,"Surtido, Arena, Barro, Blanco, Cemento, Negro"
MAC-056,Macetas,Owen Redonda,N°24,unidad,,,,,,,Blanco,"Surtido, Arena, Barro, Blanco, Cemento, Negro"
MAC-057,Macetas,Owen Redonda,N°30,unidad,,,,,,,Blanco,"Surtido, Arena, Barro, Blanco, Cemento, Negro"
MAC-058,Macetas,Owen Redonda,N°40,unidad,,,,,,,Blanco,"Surtido, Arena, Barro, Blanco, Cemento, Negro"
MAC-059,Macetas,Deluxe,N°18,unidad,,,,,,,Cemento,"Surtido, Arena, Cemento, Barro, Blanco, Negro"
MAC-060,Macetas,Deluxe,N°24,unidad,,,17000,,,,Cemento,"Surtido, Arena, Cemento, Barro, Blanco, Negro"
MAC-061,Macetas,Josephine,N°12,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-062,Macetas,Josephine,N°16,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-063,Macetas,Josephine,N°14,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-064,Macetas,Josephine,N°28,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-065,Macetas,Josephine,N°20,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-066,Macetas,Josephine,N°24,unidad,,,,,,,"Naranja, Arena, Negro, Chocolate, Verde claro, Cemento, Violeta, Dorado","Amarillo, Arena, Barro, Blanco, Bronce, Cemento, Chocolate, Cobre, Cromo, Dorado, Naranja, Negro, Óxido, Rojo, Rosa, Terracota, Traslúcido, Verde, Verde metal, Violeta"
MAC-067,Macetas,Rocío,N°6,unidad,,,,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-068,Macetas,Rocío,N°8,unidad,,,,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-069,Macetas,Rocío,N°10,unidad,,,,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-070,Macetas,Rocío,N°12,unidad,,,1200,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-071,Macetas,Rocío,N°14,unidad,,,1600,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-072,Macetas,Rocío,N°17,unidad,,,2100,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-073,Macetas,Rocío,N°19,unidad,,,2700,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-074,Macetas,Rocío,N°21,unidad,,,3800,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-075,Macetas,Rocío,N°24,unidad,,,4500,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-076,Macetas,Rocío,N°30,unidad,,,6000,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-077,Macetas,Rocío,N°35,unidad,,,,,,,"Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro","Surtido, Amarillo, Naranja, Rojo, Verde manzana, Violeta, Blanco, Negro"
MAC-078,Macetas,Bols Mónaco,N°12,unidad,,,,,,,"Surtido, Amarillo, Barro, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta","Surtido, Amarillo, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta"
MAC-079,Macetas,Bols Mónaco,N°15,unidad,,,,,,,"Surtido, Amarillo, Barro, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta","Surtido, Amarillo, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta"
MAC-080,Macetas,Bols Mónaco,N°18,unidad,,,2500,,,,"Surtido, Amarillo, Barro, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta","Surtido, Amarillo, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta"
MAC-081,Macetas,Bols Mónaco,N°21,unidad,,,,,,,"Surtido, Amarillo, Barro, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta","Surtido, Amarillo, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta"
MAC-082,Macetas,Bols Mónaco,N°24,unidad,,,,,,,"Surtido, Amarillo, Barro, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta","Surtido, Amarillo, Blanco, Naranja, Rojo, Terra, Verde, Verde manzana, Violeta"
MAC-083,Macetas,Jardinera,Rocío N°35,unidad,,,4000,,,,"Arena, Blanco, Negro","Surtido, Amarillo, Arena, Barro, Blanco, Naranja, Negro, Rojo, Terra, Verde manzana, Violeta"
MAC-084,Macetas,Jardinera,Rocío N°45,unidad,,,6000,,,,"Arena, Blanco, Negro","Surtido, Amarillo, Arena, Barro, Blanco, Naranja, Negro, Rojo, Terra, Verde manzana, Violeta"
MAC-085,Macetas,Jardinera,Rocío N°55,unidad,,,9000,,,,"Arena, Blanco, Negro","Surtido, Amarillo, Arena, Barro, Blanco, Naranja, Negro, Rojo, Terra, Verde manzana, Violeta"
MAC-086,Macetas,Jardinera,Premium N°25,unidad,,,,,,,,
MAC-087,Macetas,Jardinera,Premium N°35,unidad,,,,,,,,
MAC-088,Macetas,Línea Clásica,N°13,unidad,,,,,,,,
MAC-089,Macetas,Línea Clásica,N°15,unidad,,,,,,,,
MAC-090,Macetas,Línea Clásica,N°17,unidad,,,,,,,,
MAC-091,Macetas,Línea Clásica,N°19,unidad,,,,,,,,
MAC-092,Macetas,Línea Clásica,N°21,unidad,,,,,,,,
MAC-093,Macetas,Línea Clásica,N°24,unidad,,,,,,,,
MAC-094,Macetas,Línea Clásica,N°27,unidad,,,,,,,,
MAC-095,Macetas,Línea Clásica,N°30,unidad,,,,,,,,
MAC-096,Macetas,Línea Clásica,N°35,unidad,,,,,,,,
MAC-097,Macetas,Línea Clásica,N°40,unidad,,,,,,,,
MAC-098,Macetas,Línea Clásica,N°45,unidad,,,,,,,,
MAC-099,Macetas,Línea Clásica,N°50,unidad,,,,,,,,
MAC-100,Macetas,Balconera,Ovalada N°40,unidad,,,,,,,,
MAC-101,Macetas,Balconera,Redonda N°25,unidad,,,14500,,,,"Rosa, Amarillo, Verde","Surtido, Barro, Blanco, Cemento, Negro"
MAC-102,Macetas,Balconera,Redonda N°30,unidad,,,,,,,"Rosa, Amarillo, Verde","Surtido, Barro, Blanco, Cemento, Negro"
MAC-103,Macetas,Porto Bosco,N°20,unidad,,,7000,,,,"Blanco, Gris","Blanco, Negro, Arena, Cemento"
MAC-104,Macetas,Cerámica,Deco N°,unidad,,,11000,,,,,
MAC-105,Macetas,Cerámica,Deco N°,unidad,,,14000,,,,,
MAC-106,Macetas,Cerámica,x 3 N°1,unidad,,,12000,,,,,
MAC-107,Macetas,Cerámica,x 3 N°2,unidad,,,15000,,,,,
MAC-108,Macetas,Cerámica,x 3 N°3,unidad,,,20000,,,,,
MAC-109,Macetas,Cerámica,x 3 con plato N°1,unidad,,,25000,,,,,
MAC-110,Macetas,Cerámica,x 3 con plato N°2,unidad,,,30000,,,,,
MAC-111,Macetas,Cerámica,x 3 con plato N°3,unidad,,,40000,,,,,
MAC-112,Macetas,Con estampa,Clasic N°6,unidad,,,600,,,,,
MAC-113,Macetas,Con estampa,Clasic N°8,unidad,,,800,,,,,
MAC-114,Macetas,Con estampa,Clasic N°16,unidad,,,2500,,,,,
MAC-115,Macetas,Con estampa,Clasic N°18,unidad,,,3500,,,,,
MAC-116,Macetas,Con estampa,Plástic,,,,,,,,,
ARO-001,Aromas,Humidificador,Con esencia,,,,20000,,30,Local - Gondola B,,
ARO-002,Aromas,Humidificador,Sin esecia,,,,15000,,,,,
HOG-000,Hogar,Humidificadores,Humidificador ultrasonico 300ml,unidad,Import Hogar SA,8500,15900,46.5%,5,Local - Gondola C,,
HOG-000,Hogar,Muebles,Mueble esquinero de madera,unidad,Muebles Artesanales,22000,39900,44.9%,3,Local - Deposito interno,,
CES-001,Cesped,Rollo,Cesped en rollo tipo esmeralda,m2,,350,650,46.2%,20,Deposito exterior,,
TIE-001,Tierra,Sustrato,Tierra negra bolsa 25kg,bolsa,,900,1600,43.8%,15,Deposito exterior,,
TIE-002,Tierra,Compost,Compost bolsa 5kg,bolsa,,400,750,46.7%,25,Deposito exterior,,`;
const parseCsvLine = (line) => {
  const values = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
      continue;
    }

    current += char;
  }

  values.push(current.trim());
  return values;
};

const parseMoney = (value) => {
  if (!value) return null;
  const normalized = value.replace(/\$/g, '').replace(/,/g, '').trim();
  if (!normalized) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

const parsePercent = (value) => {
  if (!value) return null;
  const normalized = value.replace('%', '').trim();
  if (!normalized) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseColorList = (value) => {
  if (!value) return [];
  return value
    .split(',')
    .map((color) => color.trim())
    .filter(Boolean);
};

const parseInteger = (value) => {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const toCategorySlug = (value) =>
  (value || 'sin-categoria')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const productImagePaths = [
  '/Césped/cesped_grama_bahiana_1.png',
  '/Césped/cesped_grama_bahiana_2.png',
  '/Césped/cesped_grama_bahiana_3.png',
  '/Césped/cesped_grama_bahiana_4.png',
  '/Césped/cesped_grama_bahiana_5.png',
  '/Césped/cesped_grama_bahiana_6.png',
  '/Césped/cesped_grama_bahiana_7.png',
  '/Césped/cesped_grama_bahiana_8.png',
  '/Césped/cesped_grama_bahiana_9.png',
  '/Césped/cesped_grama_bahiana_10.png',
  '/Césped/cesped_grama_bahiana_11.png',
  '/Césped/cesped_grama_bahiana_12.png',
  '/Plantas/Exterior/Arboles-Arbustos/Agapantus Azul.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Fornio Rubra.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Jazmín Kimura.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Laurel de jardín.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Olía texana arbustiva.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Rosa.jpg',
  '/Plantas/Exterior/Arboles-Arbustos/Buxus/Boxus Bocha.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Buxus/Buxus variegata.png',
  '/Plantas/Exterior/Arboles-Arbustos/Coronita de novia/Coronita de novia - Espirea.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Coronita de novia/Coronita de novia - Palomita de maiz.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Dietes/Dietes.jpeg',
  '/Plantas/Exterior/Arboles-Arbustos/Lavanda/Lavanda 3 lt lavanda m 12.jpeg',
  '/Plantas/Exterior/Aromáticas/Burrito.jpeg',
  '/Plantas/Exterior/Aromáticas/Buscapina.jpeg',
  '/Plantas/Exterior/Aromáticas/Cedron.jpeg',
  '/Plantas/Exterior/Aromáticas/Frutilla.jpeg',
  '/Plantas/Exterior/Aromáticas/Menta.jpeg',
  '/Plantas/Exterior/Aromáticas/Orégano.jpeg',
  '/Plantas/Exterior/Aromáticas/Romero.jpeg',
  '/Plantas/Exterior/Aromáticas/Ruda Hembra - Macho.jpeg',
  '/Plantas/Exterior/Aromáticas/Tomillo.jpeg',
  '/Plantas/Exterior/Cactus/Cactus colección m n 6.jpeg',
  '/Plantas/Exterior/Cactus/Cactus de colección m n 8.jpeg',
  '/Plantas/Exterior/Cactus/Cactus Lithops-Cactus piedra.jpeg',
  '/Plantas/Exterior/Enredaderas/Enamorada del muro.jpeg',
  '/Plantas/Exterior/Enredaderas/Jazmin chino.png',
  '/Plantas/Exterior/Enredaderas/Jazmín de leche.jpeg',
  '/Plantas/Exterior/Flor/Alegría del hogar.jpeg',
  '/Plantas/Exterior/Flor/Aleli.png',
  '/Plantas/Exterior/Flor/Alyssum.jpeg',
  '/Plantas/Exterior/Flor/Azalea.jpeg',
  '/Plantas/Exterior/Flor/Calanchoe.png',
  '/Plantas/Exterior/Flor/Calceolaria.jpeg',
  '/Plantas/Exterior/Flor/Caléndula.png',
  '/Plantas/Exterior/Flor/Cineraria.jpeg',
  '/Plantas/Exterior/Flor/Gazania.png',
  '/Plantas/Exterior/Flor/Marimonias.jpeg',
  '/Plantas/Exterior/Flor/Primavera.png',
  '/Plantas/Exterior/Flor/Dimorphotheca/Dimorphotheca 1.jpeg',
  '/Plantas/Exterior/Flor/Dimorphotheca/Girasol.jpeg',
  '/Plantas/Exterior/Flor/Margarita Brachycome/Margarita Brachycome Blanca.jpeg',
  '/Plantas/Exterior/Flor/Margarita Brachycome/Margarita Brachycome Violeta.jpeg',
  '/Plantas/Exterior/Flor/Petunias/Petunia doble.png',
  '/Plantas/Exterior/Flor/Petunias/Petunia simple-exterior1.jpeg',
  '/Plantas/Exterior/Suculentas/Suculenta de colección m n 8.jpeg',
  '/Plantas/Exterior/Suculentas/Suculentas de colección m n 6.jpeg',
  '/Plantas/Interior/Areca.jpg',
  '/Plantas/Interior/Calatea.png',
  '/Plantas/Interior/Cunas de Moisés - Spatifilium.jpg',
  '/Plantas/Interior/Monstera.png',
  '/Plantas/Interior/Palmito.jpeg',
  '/Plantas/Interior/Palo de agua.jpg',
  '/Plantas/Interior/Strelitzia nicolai.jpg',
  '/Plantas/Interior/Yuca.jpg',
  '/Plantas/Interior/Aglaonema Variedades/Aglaonema.png',
  '/Plantas/Interior/Aglaonema Variedades/Diettenbachia.png',
  '/Plantas/Interior/Drácena/Dracena rubra.jpg',
  '/Plantas/Interior/Drácena/Drácena Limón.png',
  '/Plantas/Interior/Gomero/Gomero Amarillo.jpeg',
  '/Plantas/Interior/Gomero/Gomero Común.jpeg',
  '/Plantas/Interior/Gomero/Gomero Rubí.jpeg',
];

const normalizeForSearch = (value) =>
  (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/n°/g, 'n')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const tokenize = (value) =>
  normalizeForSearch(value)
    .split(' ')
    .filter((token) => token.length >= 3 && !['del', 'con', 'sin', 'tipo', 'para'].includes(token));

const imageIndex = productImagePaths.map((path) => {
  const searchable = normalizeForSearch(path.replace(/\.[^/.]+$/, ''));
  return {
    path: encodeURI(path),
    searchable,
    tokens: new Set(tokenize(searchable)),
  };
});

const resolveImageUrl = ({ sku, nombre, categoriaRaw, subcategoriaRaw, descripcionRaw }) => {
  const normalizedNombre = normalizeForSearch(nombre);
  const productTokens = tokenize([sku, nombre, categoriaRaw, subcategoriaRaw, descripcionRaw].filter(Boolean).join(' '));
  const subcategoria = normalizeForSearch(subcategoriaRaw);
  const categoria = normalizeForSearch(categoriaRaw);

  let bestMatch = null;

  imageIndex.forEach((entry) => {
    let score = 0;

    if (normalizedNombre && entry.searchable.includes(normalizedNombre)) {
      score += 100;
    }

    if (normalizedNombre && normalizedNombre.includes(entry.searchable)) {
      score += 40;
    }

    if (subcategoria && entry.searchable.includes(subcategoria)) {
      score += 8;
    }

    if (categoria && entry.searchable.includes(categoria)) {
      score += 5;
    }

    productTokens.forEach((token) => {
      if (entry.tokens.has(token)) {
        score += 3;
      }
    });

    if (!bestMatch || score > bestMatch.score) {
      bestMatch = { path: entry.path, score };
    }
  });

  return bestMatch && bestMatch.score >= 6
    ? bestMatch.path
    : '/sin-foto.svg';
};

const careByPrefix = {
  PLA: {
    riego: 'Mantener el sustrato apenas humedo; regar cuando se sequen los primeros 2-3 cm.',
    luz: 'Luz brillante filtrada o semisombra segun especie; evitar sol fuerte del mediodia.',
    temperatura: '18°C a 30°C',
    humedad: '45% a 70%',
    plagas: 'Pulgones, arañuela roja, trips y cochinilla.',
    tips: 'Retirar hojas o flores secas y usar sustrato suelto con buen drenaje.',
  },
  CAC: {
    riego: 'Riego escaso: solo cuando el sustrato este completamente seco.',
    luz: 'Mucha luz y varias horas de sol suave directo.',
    temperatura: '10°C a 35°C',
    humedad: 'Baja (30% a 50%)',
    plagas: 'Cochinilla algodonosa y podredumbre por exceso de agua.',
    tips: 'Maceta con excelente drenaje y nunca dejar agua acumulada en plato.',
  },
  SUC: {
    riego: 'Riego moderado-escaso; dejar secar totalmente entre riegos.',
    luz: 'Luz intensa con sol suave de manana o tarde.',
    temperatura: '12°C a 32°C',
    humedad: 'Baja a media (35% a 60%)',
    plagas: 'Cochinilla y hongos por exceso de humedad.',
    tips: 'Usar mezcla para suculentas con perlita o arena gruesa.',
  },
  ARB: {
    riego: 'Riego profundo 2-3 veces por semana en calor; reducir en invierno.',
    luz: 'Exterior con sol directo o media sombra segun variedad.',
    temperatura: '8°C a 34°C',
    humedad: '40% a 75%',
    plagas: 'Pulgones, orugas, cochinilla y manchas fungicas.',
    tips: 'Podas de formacion y mantenimiento; fertilizar en primavera/verano.',
  },
  MAC: {
    riego: 'No aplica (producto de contenedor).',
    luz: 'Guardar bajo techo o en area protegida del sol extremo.',
    temperatura: '5°C a 35°C',
    humedad: 'Seco',
    plagas: 'Sin plagas propias; limpiar para evitar hongos superficiales.',
    tips: 'Lavar antes de plantar y verificar drenaje en la base.',
  },
  ARO: {
    riego: 'No aplica.',
    luz: 'Usar en interior ventilado, lejos de sol directo continuo.',
    temperatura: '15°C a 30°C',
    humedad: 'Ambiente normal de interior',
    plagas: 'No aplica.',
    tips: 'Usar esencias aptas para humidificador y limpiar tanque cada 3-4 dias.',
  },
  HOG: {
    riego: 'No aplica.',
    luz: 'Interior seco, sin exposicion solar constante para prolongar vida util.',
    temperatura: '15°C a 30°C',
    humedad: 'Ambiente interior estable',
    plagas: 'No aplica.',
    tips: 'Limpiar con pano suave y evitar golpes o humedad excesiva.',
  },
  CES: {
    riego: 'Riego diario de implantacion 10-14 dias; luego 2-4 veces por semana.',
    luz: 'Pleno sol (minimo 5-6 horas).',
    temperatura: '15°C a 35°C',
    humedad: 'Media',
    plagas: 'Orugas, hongos de suelo y malezas invasoras.',
    tips: 'Primer corte cuando enraice firme; no cortar mas de 1/3 de hoja por vez.',
  },
  TIE: {
    riego: 'No aplica al producto en bolsa.',
    luz: 'Almacenar en sombra y lugar ventilado.',
    temperatura: '5°C a 35°C',
    humedad: 'Evitar humedad excesiva en almacen',
    plagas: 'Revisar presencia de insectos en bolsas abiertas.',
    tips: 'Cerrar bien la bolsa luego de usar para conservar estructura y nutrientes.',
  },
};

const careKeywordOverrides = [
  {
    tokens: ['aromaticas', 'oregano', 'tomillo', 'menta', 'romero', 'ruda', 'burrito', 'cedron', 'frutilla', 'buscapina'],
    care: {
      riego: 'Riego moderado y frecuente en verano; mantener sustrato ligeramente humedo.',
      luz: 'Sol suave o media sombra con buena ventilacion.',
      plagas: 'Pulgon, mosca blanca y oidio.',
      tips: 'Poda de puntas para estimular brotes y cosecha continua.',
    },
  },
  {
    tokens: ['petunia', 'aleli', 'calendula', 'alyssum', 'cineraria', 'gazania', 'primavera', 'calceolaria', 'alegria', 'margarita', 'girasol'],
    care: {
      riego: 'Riego regular, evitando encharcar; aumentar frecuencia durante floracion intensa.',
      luz: 'Mucha luz natural; varias de estas especies toleran sol directo suave.',
      plagas: 'Pulgones, trips, arañuela y botrytis en exceso de humedad.',
      tips: 'Quitar flores marchitas para prolongar la floracion.',
    },
  },
  {
    tokens: ['jazmin', 'enamorada del muro', 'enredadera', 'trepadora'],
    care: {
      riego: 'Riego profundo 2-3 veces por semana en etapa de crecimiento.',
      luz: 'Sol de manana o media sombra muy luminosa.',
      plagas: 'Pulgones y cochinilla en brotes tiernos.',
      tips: 'Guiar ramas con tutor o soporte para mejorar cobertura.',
    },
  },
  {
    tokens: ['dracena', 'gomero', 'monstera', 'aglaonema', 'calatea', 'spatifilium', 'palo de agua', 'strelitzia', 'yuca', 'palmito', 'areca', 'diettenbachia'],
    care: {
      riego: 'Riego moderado: dejar secar superficie entre riegos, sin encharcar.',
      luz: 'Luz brillante indirecta; evitar sol directo fuerte en interior.',
      temperatura: '18°C a 28°C',
      humedad: '50% a 75%',
      plagas: 'Arañuela roja, cochinilla y trips.',
      tips: 'Limpiar hojas con pano humedo para mejorar respiracion y prevenir plagas.',
    },
  },
  {
    tokens: ['azalea'],
    care: {
      riego: 'Mantener sustrato siempre ligeramente humedo, con agua de baja salinidad.',
      luz: 'Media sombra luminosa, sin sol fuerte de tarde.',
      temperatura: '12°C a 24°C',
      humedad: 'Alta (60% a 80%)',
      plagas: 'Arañuela roja, clorosis y hongos radiculares.',
      tips: 'Usar sustrato acido y abono para acidofilas en temporada.',
    },
  },
];

const resolveCareGuide = ({ sku, nombre, categoriaRaw, subcategoriaRaw }) => {
  const prefix = (sku || '').split('-')[0];
  const base = careByPrefix[prefix] || {
    riego: 'Riego segun uso del producto.',
    luz: 'Conservar o ubicar en lugar acorde al tipo de producto.',
    temperatura: '15°C a 30°C',
    humedad: 'Media',
    plagas: 'Revisiones periodicas para deteccion temprana.',
    tips: 'Seguir buenas practicas de manejo y limpieza.',
  };

  const searchable = normalizeForSearch([nombre, categoriaRaw, subcategoriaRaw].filter(Boolean).join(' '));
  const override = careKeywordOverrides.find((item) =>
    item.tokens.some((token) => searchable.includes(normalizeForSearch(token))),
  );

  return override ? { ...base, ...override.care } : base;
};

const lines = rawCsv
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

const skuOccurrences = new Map();

export const plantasMock = lines.slice(1).reduce((acc, line) => {
  const cols = parseCsvLine(line);
  const [
    sku,
    categoriaRaw,
    subcategoriaRaw,
    nombreRaw,
    unidadMedidaRaw,
    proveedorRaw,
    precioCostoRaw,
    precioVentaRaw,
    margenRaw,
    stockMinimoRaw,
    ubicacionRaw,
    coloresDisponiblesRaw,
    coloresRaw,
  ] = cols;

  if (!sku) {
    return acc;
  }

  const seen = skuOccurrences.get(sku) || 0;
  skuOccurrences.set(sku, seen + 1);
  const uniqueId = seen === 0 ? sku : `${sku}-${seen + 1}`;

  const categoriaLabel = categoriaRaw || 'Sin categoria';
  const categoria = toCategorySlug(categoriaLabel);
  const subcategoria = subcategoriaRaw || null;
  // Los productos de macetas suelen tener solo el tamaño como descripción (ej. "N°16").
  const soloTamanio = /^n\s*°?\s*\d+$/i.test((nombreRaw || '').trim());
  const nombre = soloTamanio && subcategoriaRaw
    ? `${subcategoriaRaw} ${nombreRaw.trim()}`
    : nombreRaw || [categoriaRaw, subcategoriaRaw].filter(Boolean).join(' - ') || sku;
  const precioCosto = parseMoney(precioCostoRaw);
  const precioVenta = parseMoney(precioVentaRaw);
  const precio = precioVenta ?? precioCosto;
  const imagenUrl = resolveImageUrl({
    sku: uniqueId,
    nombre,
    categoriaRaw,
    subcategoriaRaw,
    descripcionRaw: nombreRaw,
  });
  const guiaCuidado = resolveCareGuide({
    sku,
    nombre,
    categoriaRaw,
    subcategoriaRaw,
  });

  acc.push({
    id: uniqueId,
    sku,
    nombre,
    categoria,
    categoria_label: categoriaLabel,
    subcategoria,
    descripcion: [categoriaRaw, subcategoriaRaw].filter(Boolean).join(' - ') || 'Producto',
    imagen_url: imagenUrl,
    precio,
    precio_efectivo: precio,
    precio_tarjeta: precio,
    unidad_medida: unidadMedidaRaw || null,
    proveedor: proveedorRaw || null,
    margen_porcentaje: parsePercent(margenRaw),
    stock_minimo: parseInteger(stockMinimoRaw),
    ubicacion: ubicacionRaw || null,
    colores_disponibles: parseColorList(coloresDisponiblesRaw),
    colores: parseColorList(coloresRaw),
    riego: guiaCuidado.riego,
    luz: guiaCuidado.luz,
    temperatura: guiaCuidado.temperatura,
    humedad: guiaCuidado.humedad,
    plagas: guiaCuidado.plagas,
    tips: guiaCuidado.tips,
  });

  return acc;
}, []);

const categoriaLabels = plantasMock.reduce((labels, planta) => {
  if (!labels[planta.categoria]) {
    labels[planta.categoria] = planta.categoria_label;
  }
  return labels;
}, {});

export const getPlantaById = (id) => {
  return plantasMock.find((planta) => planta.id === id);
};

export const getAllPlantas = () => {
  return plantasMock;
};

export const getPlantasByCategoria = (categoria) => {
  return plantasMock.filter((planta) => planta.categoria === categoria);
};

export const getCategorias = () => {
  const categorias = [...new Set(plantasMock.map((p) => p.categoria))];
  return categorias.sort();
};

export const getCategoriaLabel = (categoria) => {
  return categoriaLabels[categoria] || categoria;
};
