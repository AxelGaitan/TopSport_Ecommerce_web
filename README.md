# TopSport | Sportswear storefront

Independent portfolio project by Axel Gaitan. An interactive, responsive sportswear shopping experience using HTML, CSS and JavaScript.

**[Live demo — TopSport](https://axelgaitan.github.io/TopSport_Ecommerce_web/)** · [Successful browser and image validation and deployment](https://github.com/AxelGaitan/TopSport_Ecommerce_web/actions/runs/50950679107).

## Explore the demo

Browse six fictional sports bra concepts, search by product, color or activity, filter by collection and support level, sort prices, select sizes and add items to the bag. Change quantities, remove items or refresh the page to verify local cart persistence. Place a demo order to clear the bag and display the confirmed subtotal.

All prices are illustrative USD values. Support and construction descriptions are design concepts, not verified garment performance. Product visuals are real reference photographs licensed through Pexels. Catalog names and performance specifications are fictional and do not identify the depicted brands or imply endorsement. No real orders, payment processing, contact details or server-side storage are involved in the public demo.

## Architecture

- `demo/`: standalone browser edition. No runtime dependencies, API keys or external services. Only this directory is deployed.
- `public/`, `server.js`: original Express/SQLite prototype, retained as historical development material. Its frontend and order API are not part of the deployed demonstration and are not production-ready.
- `test_demo.py`: Chromium regression for the public edition.
- `docs/case-study.md`: design decisions, reproducible acceptance criteria and limitations.

For local development:

```sh
python -m pip install pillow==11.3.0
python prepare_photos.py
python -m http.server 8000 --bind 127.0.0.1 --directory demo
```

Open http://127.0.0.1:8000.

## Verification and deployment

```sh
python -m pip install playwright==1.51.0 pillow==11.3.0
python prepare_photos.py
python -m playwright install chromium
python test_demo.py
```

[GitHub Actions](https://github.com/AxelGaitan/TopSport_Ecommerce_web/actions) records test results and generates desktop, bag and mobile screenshots. The Pages workflow deploys only after the real browser regression passes. Use GitHub Actions as the Pages source and manually run **TopSport validation and publication** on main.

[Case study](docs/case-study.md)

## Production boundaries

A real shop would require authoritative pricing and inventory, validated server-side order creation, authenticated administration, payment-provider integration, data protection and operational monitoring. The portfolio demo deliberately does not pretend to provide these services.

## Photography

[Source manifest](photo-sources.json) and [credits](demo/photo-credits.html). The build downloads and validates licensed photographs, creates optimized JPEGs up to 1920 pixels, and serves them locally. No remote images are loaded by visitors. [Pexels license](https://www.pexels.com/legal-pages/license/).

## Selected work by Axel Gaitan

[View the complete software portfolio: live demonstrations, source code, case studies and test evidence](https://github.com/AxelGaitan/business-analytics-dashboard/blob/main/docs/portfolio.md).
