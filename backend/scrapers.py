from botasaurus_server.server import Server
from src.scrape_heading_task import scrape_google_maps_task

# Add the scrapers to the server
Server.add_scraper(scrape_google_maps_task)
