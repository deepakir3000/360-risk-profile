360 Risk Profile – Data Enrichment Pipeline
-------------------------------------------

Architecture & Flow
-------------------

-CSV ingestion layer

-Query generation module

-Browser automation search layer (Playwright + Bing)

-Structured extraction module

-Output writer

Tools Used
----------

-Node.js

-Playwright (Chromium automation)

-csv-parser

-fast-csv

How to Run
----------

-npm install
-npx playwright install
-node src/index.js

Query Strategy
--------------

-Query generated dynamically using: full_name + company + location

Extraction Strategy
-------------------

Rule-based parsing:

-Company confirmation via keyword match

-Job title detection via regex

-Profile URL detection via domain match (LinkedIn)

-Mentions count via name appearance

Tradeoffs & Assumptions
-----------------------

-Uses Bing to reduce bot blocking

-Limited to top 5 results

-No login or restricted data access

-Heuristic extraction (not NLP heavy)

Improvements with More Time
---------------------------

-Add rate limiting

-Add retry mechanism

-Add concurrency with Promise.all

-Add config file

-Add LLM-based extraction

-Add Dockerfile

-Add pluggable search provider

Ethical Considerations
----------------------

-Only publicly accessible information

-No authentication bypass

-No paywall scraping

-No private data extraction

-No persistent scraping or crawling