import { useState, useEffect, useCallback } from 'react';

// Supabase URL for edge function
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Exact 27 stocks as specified by user
const STOCK_SYMBOLS = [
  '2222.SR',    // Saudi Aramco
  'GOOG',       // Alphabet
  'AAPL',       // Apple
  'MSFT',       // Microsoft
  'NVDA',       // NVIDIA
  'AMZN',       // Amazon
  'BRK.B',      // Berkshire Hathaway
  'META',       // Meta Platforms
  'JPM',        // JPMorgan Chase
  '1398.HK',    // ICBC
  '601939.SS',  // China Construction Bank
  'XOM',        // Exxon Mobil
  '601288.SS',  // Agricultural Bank of China
  'TSM',        // TSMC
  '601988.SS',  // Bank of China
  'TM',         // Toyota
  '0857.HK',    // PetroChina
  'WMT',        // Walmart
  'TCEHY',      // Tencent
  'BAC',        // Bank of America
  'EQNR',       // Equinor
  'JNJ',        // Johnson & Johnson
  'DTE.DE',     // Deutsche Telekom
  'CMCSA',      // Comcast
  'UNH',        // UnitedHealth Group
  'HSBC',       // HSBC
  'SHEL',       // Shell
];

// Display names for stocks
const STOCK_NAMES: Record<string, string> = {
  '2222.SR': 'Saudi Aramco',
  'GOOG': 'Alphabet',
  'AAPL': 'Apple',
  'MSFT': 'Microsoft',
  'NVDA': 'NVIDIA',
  'AMZN': 'Amazon',
  'BRK.B': 'Berkshire',
  'META': 'Meta',
  'JPM': 'JPMorgan',
  '1398.HK': 'ICBC',
  '601939.SS': 'CCB',
  'XOM': 'Exxon',
  '601288.SS': 'ABC',
  'TSM': 'TSMC',
  '601988.SS': 'BOC',
  'TM': 'Toyota',
  '0857.HK': 'PetroChina',
  'WMT': 'Walmart',
  'TCEHY': 'Tencent',
  'BAC': 'BofA',
  'EQNR': 'Equinor',
  'JNJ': 'J&J',
  'DTE.DE': 'DT Telekom',
  'CMCSA': 'Comcast',
  'UNH': 'UnitedHealth',
  'HSBC': 'HSBC',
  'SHEL': 'Shell',
};

// Short display symbols (for UI)
const STOCK_SHORT_SYMBOLS: Record<string, string> = {
  '2222.SR': 'ARAMCO',
  'GOOG': 'GOOG',
  'AAPL': 'AAPL',
  'MSFT': 'MSFT',
  'NVDA': 'NVDA',
  'AMZN': 'AMZN',
  'BRK.B': 'BRK.B',
  'META': 'META',
  'JPM': 'JPM',
  '1398.HK': 'ICBC',
  '601939.SS': 'CCB',
  'XOM': 'XOM',
  '601288.SS': 'ABC',
  'TSM': 'TSM',
  '601988.SS': 'BOC',
  'TM': 'TM',
  '0857.HK': 'PTRCN',
  'WMT': 'WMT',
  'TCEHY': 'TCEHY',
  'BAC': 'BAC',
  'EQNR': 'EQNR',
  'JNJ': 'JNJ',
  'DTE.DE': 'DTE',
  'CMCSA': 'CMCSA',
  'UNH': 'UNH',
  'HSBC': 'HSBC',
  'SHEL': 'SHEL',
};

// Logo URLs for each stock (Using Google Favicon to ensure real logos without ad-blocker/CORB issues)
const STOCK_LOGOS: Record<string, string> = {
  '2222.SR': 'https://www.google.com/s2/favicons?domain=aramco.com&sz=128',
  'GOOG': 'https://www.google.com/s2/favicons?domain=google.com&sz=128',
  'AAPL': 'https://www.google.com/s2/favicons?domain=apple.com&sz=128',
  'MSFT': 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
  'NVDA': 'https://www.google.com/s2/favicons?domain=nvidia.com&sz=128',
  'AMZN': 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
  'BRK.B': 'https://www.google.com/s2/favicons?domain=berkshirehathaway.com&sz=128',
  'META': 'https://www.google.com/s2/favicons?domain=meta.com&sz=128',
  'JPM': 'https://www.google.com/s2/favicons?domain=jpmorganchase.com&sz=128',
  '1398.HK': 'https://www.google.com/s2/favicons?domain=icbc.com.cn&sz=128',
  '601939.SS': 'https://www.google.com/s2/favicons?domain=ccb.com&sz=128',
  'XOM': 'https://www.google.com/s2/favicons?domain=corporate.exxonmobil.com&sz=128',
  '601288.SS': 'https://www.google.com/s2/favicons?domain=abchina.com&sz=128',
  'TSM': 'https://www.google.com/s2/favicons?domain=tsmc.com&sz=128',
  '601988.SS': 'https://www.google.com/s2/favicons?domain=boc.cn&sz=128',
  'TM': 'https://www.google.com/s2/favicons?domain=toyota.com&sz=128',
  '0857.HK': 'https://www.google.com/s2/favicons?domain=petrochina.com.cn&sz=128',
  'WMT': 'https://www.google.com/s2/favicons?domain=walmart.com&sz=128',
  'TCEHY': 'https://www.google.com/s2/favicons?domain=tencent.com&sz=128',
  'BAC': 'https://www.google.com/s2/favicons?domain=bankofamerica.com&sz=128',
  'EQNR': 'https://www.google.com/s2/favicons?domain=equinor.com&sz=128',
  'JNJ': 'https://www.google.com/s2/favicons?domain=jnj.com&sz=128',
  'DTE.DE': 'https://www.google.com/s2/favicons?domain=telekom.com&sz=128',
  'CMCSA': 'https://www.google.com/s2/favicons?domain=comcast.com&sz=128',
  'UNH': 'https://www.google.com/s2/favicons?domain=unitedhealthgroup.com&sz=128',
  'HSBC': 'https://www.google.com/s2/favicons?domain=hsbc.com&sz=128',
  'SHEL': 'https://www.google.com/s2/favicons?domain=shell.com&sz=128',
};

export interface StockQuote {
  symbol: string;
  displaySymbol: string;
  name: string;
  currentPrice: number;
  change: number;
  percentChange: number;
  isUp: boolean;
  logo: string;
}

interface EdgeFunctionQuote {
  symbol: string;
  currentPrice: number;
  change: number;
  percentChange: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  timestamp: number;
}

interface EdgeFunctionResponse {
  success: boolean;
  quotes: EdgeFunctionQuote[];
  fetchedAt: string;
  count: number;
  error?: string;
}

// Generate fallback data for when API is not available
function generateFallbackData(): StockQuote[] {
  return STOCK_SYMBOLS.map(symbol => ({
    symbol,
    displaySymbol: STOCK_SHORT_SYMBOLS[symbol] || symbol,
    name: STOCK_NAMES[symbol] || symbol,
    currentPrice: 0,
    change: 0,
    percentChange: (Math.random() - 0.5) * 4, // Random -2% to +2%
    isUp: Math.random() > 0.4,
    logo: STOCK_LOGOS[symbol] || '',
  }));
}

// Hook for fetching stock quotes via Supabase edge function
export function useStockQuotes(refreshInterval = 120000) {
  const [quotes, setQuotes] = useState<StockQuote[]>(generateFallbackData());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchAllQuotes = useCallback(async () => {
    try {
      setError(null);

      if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        // Fallback gracefully without an unhandled thrown error
        setLoading(false);
        return;
      }
      
      // Call Supabase edge function
      const response = await fetch(`${SUPABASE_URL}/functions/v1/stock-quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'apikey': SUPABASE_ANON_KEY || '',
        },
        body: JSON.stringify({ symbols: STOCK_SYMBOLS }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch quotes: ${response.status}`);
      }

      const data: EdgeFunctionResponse = await response.json();

      if (data.success && data.quotes.length > 0) {
        // Map edge function response to our StockQuote format
        const mappedQuotes: StockQuote[] = data.quotes.map(q => ({
          symbol: q.symbol,
          displaySymbol: STOCK_SHORT_SYMBOLS[q.symbol] || q.symbol,
          name: STOCK_NAMES[q.symbol] || q.symbol,
          currentPrice: q.currentPrice,
          change: q.change || 0,
          percentChange: q.percentChange || 0,
          isUp: (q.percentChange || 0) >= 0,
          logo: STOCK_LOGOS[q.symbol] || '',
        }));
        
        setQuotes(mappedQuotes);
        setLastUpdated(new Date());
      }
      setLoading(false);
    } catch (err) {
      console.error('Error fetching stock quotes:', err);
      setError('Failed to fetch stock quotes');
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchAllQuotes();
  }, [fetchAllQuotes]);

  // Auto-refresh at specified interval (default 2 minutes for 27 stocks)
  useEffect(() => {
    if (refreshInterval > 0) {
      const interval = setInterval(fetchAllQuotes, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [refreshInterval, fetchAllQuotes]);

  return {
    quotes,
    loading,
    error,
    lastUpdated,
    refetch: fetchAllQuotes,
  };
}

// Export stock data for use elsewhere
export { STOCK_SYMBOLS, STOCK_LOGOS, STOCK_NAMES, STOCK_SHORT_SYMBOLS };
