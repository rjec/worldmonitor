// Real Estate Investor variant - realestate.worldmonitor.app
import type { PanelConfig, MapLayers } from '@/types';
import type { VariantConfig } from './base';

// Re-export base config
export * from './base';

// Re-export feeds infrastructure
export {
  SOURCE_TIERS,
  getSourceTier,
  SOURCE_TYPES,
  getSourceType,
  getSourcePropagandaRisk,
  type SourceRiskProfile,
  type SourceType,
} from '../feeds';

// Real estate-specific FEEDS configuration
import type { Feed } from '@/types';
import { rssProxyUrl } from '@/utils';

const rss = rssProxyUrl;

export const FEEDS: Record<string, Feed[]> = {
  // Housing Market & Real Estate News
  housing: [
    { name: 'Zillow Research', url: rss('https://news.google.com/rss/search?q=site:zillow.com+("housing+market"+OR+"home+prices"+OR+"home+values")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Redfin News', url: rss('https://news.google.com/rss/search?q=site:redfin.com+("housing+market"+OR+"home+prices"+OR+"real+estate")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Realtor.com', url: rss('https://news.google.com/rss/search?q=site:realtor.com+("housing+market"+OR+"home+prices"+OR+"real+estate+market")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Housing Wire', url: rss('https://www.housingwire.com/feed/') },
    { name: 'NAR Research', url: rss('https://news.google.com/rss/search?q=("National+Association+of+Realtors"+OR+NAR)+(housing+OR+"home+sales"+OR+"existing+home")+when:7d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Housing Market News', url: rss('https://news.google.com/rss/search?q=("housing+market"+OR+"home+prices"+OR+"housing+inventory"+OR+"home+sales")+when:1d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // Mortgage & Interest Rates
  mortgage: [
    { name: 'Mortgage Rates', url: rss('https://news.google.com/rss/search?q=("mortgage+rates"+OR+"mortgage+rate"+OR+"30-year+fixed"+OR+"15-year+fixed")+when:2d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Federal Reserve', url: rss('https://www.federalreserve.gov/feeds/press_all.xml') },
    { name: 'Fed Rate Watch', url: rss('https://news.google.com/rss/search?q=("federal+funds+rate"+OR+"Fed+rate"+OR+"interest+rate+decision"+OR+"rate+hike"+OR+"rate+cut")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Mortgage News Daily', url: rss('https://news.google.com/rss/search?q=site:mortgagenewsdaily.com+when:3d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // Commercial Real Estate
  commercial: [
    { name: 'Commercial Observer', url: rss('https://news.google.com/rss/search?q=site:commercialobserver.com+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'GlobeSt', url: rss('https://news.google.com/rss/search?q=site:globest.com+("commercial+real+estate"+OR+CRE+OR+multifamily+OR+office)+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Bisnow', url: rss('https://news.google.com/rss/search?q=site:bisnow.com+("commercial+real+estate"+OR+CRE+OR+development)+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'CRE News', url: rss('https://news.google.com/rss/search?q=("commercial+real+estate"+OR+CRE+OR+multifamily+OR+"office+vacancy"+OR+"retail+vacancy")+when:2d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // REITs & Real Estate Stocks
  reits: [
    { name: 'REIT News', url: rss('https://news.google.com/rss/search?q=(REIT+OR+"real+estate+investment+trust"+OR+"REIT+dividend")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Nareit', url: rss('https://news.google.com/rss/search?q=site:reit.com+when:7d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Seeking Alpha REITs', url: rss('https://news.google.com/rss/search?q=site:seekingalpha.com+(REIT+OR+"real+estate")+when:3d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // Construction & Development
  construction: [
    { name: 'Construction News', url: rss('https://news.google.com/rss/search?q=("housing+starts"+OR+"building+permits"+OR+"new+construction"+OR+"housing+construction")+when:3d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Multi-Housing News', url: rss('https://news.google.com/rss/search?q=("multifamily+development"+OR+"apartment+construction"+OR+"multifamily+housing")+when:7d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Builder Magazine', url: rss('https://news.google.com/rss/search?q=site:builderonline.com+when:7d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // Economic Indicators (RE-relevant)
  economic: [
    { name: 'Economic Data', url: rss('https://news.google.com/rss/search?q=(CPI+OR+inflation+OR+GDP+OR+"jobs+report"+OR+"consumer+confidence")+when:2d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Housing Data', url: rss('https://news.google.com/rss/search?q=("Case-Shiller"+OR+"FHFA+House+Price"+OR+"housing+affordability"+OR+"rent+prices")+when:7d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Labor Market', url: rss('https://news.google.com/rss/search?q=("jobs+report"+OR+"unemployment+rate"+OR+"nonfarm+payrolls"+OR+"wage+growth")+when:3d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // PropTech & RE Innovation
  proptech: [
    { name: 'PropTech News', url: rss('https://news.google.com/rss/search?q=(proptech+OR+"property+technology"+OR+"real+estate+technology"+OR+"RE+tech")+when:7d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'RE Tokenization', url: rss('https://news.google.com/rss/search?q=("real+estate+tokenization"+OR+"property+tokenization"+OR+"fractional+real+estate")+when:14d&hl=en-US&gl=US&ceid=US:en') },
  ],

  // Markets & Finance (broader context)
  markets: [
    { name: 'CNBC', url: rss('https://www.cnbc.com/id/100003114/device/rss/rss.html') },
    { name: 'Yahoo Finance', url: rss('https://finance.yahoo.com/rss/topstories') },
    { name: 'MarketWatch', url: rss('https://news.google.com/rss/search?q=site:marketwatch.com+markets+when:1d&hl=en-US&gl=US&ceid=US:en') },
    { name: 'Wall Street Journal RE', url: rss('https://news.google.com/rss/search?q=site:wsj.com+("real+estate"+OR+housing+OR+mortgage)+when:3d&hl=en-US&gl=US&ceid=US:en') },
  ],
};

// Panel configuration for real estate investor — intentionally lean
export const DEFAULT_PANELS: Record<string, PanelConfig> = {
  map: { name: 'Property Markets Map', enabled: true, priority: 1 },
  'live-news': { name: 'RE Headlines', enabled: true, priority: 1 },
  insights: { name: 'AI Market Insights', enabled: true, priority: 1 },
  housing: { name: 'Housing Market', enabled: true, priority: 1 },
  mortgage: { name: 'Mortgage & Rates', enabled: true, priority: 1 },
  commercial: { name: 'Commercial RE', enabled: true, priority: 1 },
  reits: { name: 'REITs & RE Stocks', enabled: true, priority: 1 },
  construction: { name: 'Construction & Dev', enabled: true, priority: 1 },
  markets: { name: 'Markets', enabled: true, priority: 2 },
  economic: { name: 'Economic Indicators', enabled: true, priority: 1 },
  'macro-signals': { name: 'Market Regime', enabled: true, priority: 2 },
  'fear-greed': { name: 'Fear & Greed', enabled: true, priority: 2 },
  proptech: { name: 'PropTech', enabled: true, priority: 2 },
  polymarket: { name: 'Predictions', enabled: true, priority: 2 },
  monitors: { name: 'My Monitors', enabled: true, priority: 2 },
};

// Minimal map layers — economic centers + natural events only
export const DEFAULT_MAP_LAYERS: MapLayers = {
  gpsJamming: false,
  satellites: false,
  conflicts: false,
  bases: false,
  cables: false,
  pipelines: false,
  hotspots: false,
  ais: false,
  nuclear: false,
  irradiators: false,
  sanctions: false,
  weather: true,
  economic: true,
  waterways: false,
  outages: false,
  cyberThreats: false,
  datacenters: false,
  protests: false,
  flights: false,
  military: false,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  ucdpEvents: false,
  displacement: false,
  climate: true,
  startupHubs: false,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: false,
  stockExchanges: false,
  financialCenters: true,
  centralBanks: true,
  commodityHubs: false,
  gulfInvestments: false,
  positiveEvents: false,
  kindness: false,
  happiness: false,
  speciesRecovery: false,
  renewableInstallations: false,
  tradeRoutes: false,
  iranAttacks: false,
  ciiChoropleth: false,
  dayNight: false,
  miningSites: false,
  processingPlants: false,
  commodityPorts: false,
  webcams: false,
  weatherRadar: false, diseaseOutbreaks: false,
};

// Mobile — even sparser for performance
export const MOBILE_DEFAULT_MAP_LAYERS: MapLayers = {
  gpsJamming: false,
  satellites: false,
  conflicts: false,
  bases: false,
  cables: false,
  pipelines: false,
  hotspots: false,
  ais: false,
  nuclear: false,
  irradiators: false,
  sanctions: false,
  weather: false,
  economic: true,
  waterways: false,
  outages: false,
  cyberThreats: false,
  datacenters: false,
  protests: false,
  flights: false,
  military: false,
  natural: true,
  spaceports: false,
  minerals: false,
  fires: false,
  ucdpEvents: false,
  displacement: false,
  climate: false,
  startupHubs: false,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: false,
  stockExchanges: false,
  financialCenters: false,
  centralBanks: true,
  commodityHubs: false,
  gulfInvestments: false,
  positiveEvents: false,
  kindness: false,
  happiness: false,
  speciesRecovery: false,
  renewableInstallations: false,
  tradeRoutes: false,
  iranAttacks: false,
  ciiChoropleth: false,
  dayNight: false,
  miningSites: false,
  processingPlants: false,
  commodityPorts: false,
  webcams: false,
  weatherRadar: false, diseaseOutbreaks: false,
};

export const VARIANT_CONFIG: VariantConfig = {
  name: 'realestate',
  description: 'Real estate investor intelligence dashboard',
  panels: DEFAULT_PANELS,
  mapLayers: DEFAULT_MAP_LAYERS,
  mobileMapLayers: MOBILE_DEFAULT_MAP_LAYERS,
};
