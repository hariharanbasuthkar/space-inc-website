# Space Inc website

The website of Space Inc Interiors, Chennai.

Open it with any static server, for example `python -m http.server`, or host the folder as it is.

- `index.html`: the page
- `design.html`: the house planner, with furniture in `models/` and supplier ranges in `catalog/`
- `frames/wide`, `frames/tall`: rendered scroll frames for desktop and phone

Furniture models and materials: [Poly Haven](https://polyhaven.com) (CC0). Most planner pieces were modelled for this project in Blender.

Supplier ranges in the planner's Brands tab are shown under the makers' own names and codes, and the designs, pictures and names belong to them: The Icon (STC Wallpaper), Okhlla and Okhlla Phase 1, Astra (Cilia by Fedora, made by Gaenari), Estella Decor louvers, Kajaria Eternity tiles, Lamiwood floors, Jaquar, GM LED and Livsmart by Ebco. Prices are left out. Wood floors use one plank texture tinted to each catalogue colour. Jaquar toilets, basins and tubs are simple shapes at catalogue size.

## Walking person

The woman in `walk.html` is from the Microsoft Rocketbox avatar library (MIT licence), rendered in our own concept rooms.

## Quotation in the planner

The Quote tab in `design.html` measures the plan, prices the work and the furniture, and fits them to a budget.

- `rates.js` is the price list and the only file to edit. **Its prices are samples, not Space Inc's.** While `approved` is `false`, the tab shows only at `design.html?quote`. Put in the real prices, then set it to `true`.
- `quote.js` does the sums. Over budget, it starts with the simplest finish and leaves out what can wait. With room to spare, it raises the finish, most needed things first.
