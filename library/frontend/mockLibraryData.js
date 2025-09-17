// Mock data for LibraryViewer and SignalReport
export const mockLibraryFiles = [
  {
    id: 1,
    title: "Order Flow Basics",
    tags: ["orderflow", "education"],
    author: "Jane Doe",
    date: "2024-01-01T00:00:00Z",
    type: "pdf",
    thumbnail_url: "https://via.placeholder.com/60x60?text=PDF",
    extracted_text: "Order flow is..."
  },
  {
    id: 2,
    title: "Breakout Example",
    tags: ["breakout", "BTCUSDT"],
    author: "John Smith",
    date: "2024-02-01T00:00:00Z",
    type: "image",
    thumbnail_url: "https://via.placeholder.com/60x60?text=IMG",
    extracted_text: "Breakout pattern..."
  }
];

export const mockSignalReport = {
  id: 101,
  symbol: "BTCUSDT",
  timeframe: "1h",
  triggered_at: "2025-09-17T12:00:00Z",
  reason: "Breakout at resistance zone detected (rules: close > prev high, volume spike)",
  order_suggestion: { entry: 43000, limit: 43100, sl: 42800, tp: 43500 },
  library_references: [
    { file_id: 1, page: 3, snippet: "See orderflow imbalance on page 3", link: "/library/1?page=3" },
    { file_id: 2, timecode: "00:01:23", snippet: "Breakout visual example", link: "/library/2?time=83" }
  ]
};
