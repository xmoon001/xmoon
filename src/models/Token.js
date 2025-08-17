const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  // Basic Token Information
  address: {
    type: String,
    required: true,
    unique: true,
    index: true,
    lowercase: true
  },
  chainId: {
    type: Number,
    required: true,
    index: true,
    enum: [1, 56, 137, 196, 42161, 43114] // ETH, BSC, Polygon, XDC, Arbitrum, Avalanche
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  symbol: {
    type: String,
    required: true,
    trim: true,
    uppercase: true
  },
  decimals: {
    type: Number,
    default: 18,
    min: 0,
    max: 18
  },
  
  // Market Data
  price: {
    usd: { type: Number, default: 0, min: 0 },
    btc: { type: Number, default: 0, min: 0 },
    eth: { type: Number, default: 0, min: 0 }
  },
  marketCap: { type: Number, default: 0, min: 0 },
  volume24h: { type: Number, default: 0, min: 0 },
  priceChange24h: { type: Number, default: 0 },
  priceChange7d: { type: Number, default: 0 },
  
  // On-chain Data
  totalSupply: { type: String, default: '0' },
  circulatingSupply: { type: String, default: '0' },
  holders: { type: Number, default: 0, min: 0 },
  transactions24h: { type: Number, default: 0, min: 0 },
  gasUsed24h: { type: Number, default: 0, min: 0 },
  
  // Liquidity Data
  liquidity: {
    total: { type: Number, default: 0, min: 0 },
    locked: { type: Number, default: 0, min: 0 },
    dex: { type: String, default: '' },
    pairs: [{
      dex: String,
      pairAddress: String,
      liquidity: Number,
      volume24h: Number
    }]
  },
  
  // Social Metrics
  social: {
    twitterFollowers: { type: Number, default: 0, min: 0 },
    telegramMembers: { type: Number, default: 0, min: 0 },
    redditSubscribers: { type: Number, default: 0, min: 0 },
    sentiment: { type: Number, default: 0, min: -1, max: 1 }, // -1 to 1
    mentions24h: { type: Number, default: 0, min: 0 },
    trendingScore: { type: Number, default: 0, min: 0 }
  },
  
  // AI Analysis Results
  aiScore: {
    overall: { type: Number, default: 0, min: 0, max: 100 },
    onchain: { type: Number, default: 0, min: 0, max: 100 },
    social: { type: Number, default: 0, min: 0, max: 100 },
    liquidity: { type: Number, default: 0, min: 0, max: 100 },
    risk: { type: Number, default: 0, min: 0, max: 100 },
    potential: { type: Number, default: 0, min: 0, max: 100 }
  },
  
  // Risk Assessment
  riskFactors: [{
    type: { type: String, enum: ['high', 'medium', 'low'], required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    score: { type: Number, required: true, min: 0, max: 100 },
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Multi-Agent Analysis
  agentAnalysis: {
    chainDataAgent: {
      score: { type: Number, default: 0, min: 0, max: 100 },
      data: mongoose.Schema.Types.Mixed,
      lastUpdate: { type: Date, default: Date.now }
    },
    socialTrendAgent: {
      score: { type: Number, default: 0, min: 0, max: 100 },
      data: mongoose.Schema.Types.Mixed,
      lastUpdate: { type: Date, default: Date.now }
    },
    scoringAgent: {
      score: { type: Number, default: 0, min: 0, max: 100 },
      data: mongoose.Schema.Types.Mixed,
      lastUpdate: { type: Date, default: Date.now }
    }
  },
  
  // DEX Partnership Data
  dexData: {
    uniswap: {
      isListed: { type: Boolean, default: false },
      liquidity: { type: Number, default: 0 },
      volume24h: { type: Number, default: 0 },
      lastUpdate: { type: Date, default: Date.now }
    },
    pancakeswap: {
      isListed: { type: Boolean, default: false },
      liquidity: { type: Number, default: 0 },
      volume24h: { type: Number, default: 0 },
      lastUpdate: { type: Date, default: Date.now }
    },
    sushiswap: {
      isListed: { type: Boolean, default: false },
      liquidity: { type: Number, default: 0 },
      volume24h: { type: Number, default: 0 },
      lastUpdate: { type: Date, default: Date.now }
    }
  },
  
  // Metadata
  website: String,
  whitepaper: String,
  github: String,
  logo: String,
  description: String,
  tags: [String],
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  lastAnalysis: { type: Date, default: Date.now },
  lastPriceUpdate: { type: Date, default: Date.now }
});

// Indexes for better query performance
tokenSchema.index({ chainId: 1, aiScore: -1 });
tokenSchema.index({ chainId: 1, marketCap: -1 });
tokenSchema.index({ chainId: 1, volume24h: -1 });
tokenSchema.index({ 'aiScore.overall': -1 });
tokenSchema.index({ createdAt: -1 });
tokenSchema.index({ 'social.trendingScore': -1 });
tokenSchema.index({ 'social.sentiment': -1 });
tokenSchema.index({ 'dexData.uniswap.isListed': 1, 'dexData.pancakeswap.isListed': 1 });

// Update timestamp on save
tokenSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Virtual for market cap in USD
tokenSchema.virtual('marketCapUSD').get(function() {
  return this.price.usd * parseFloat(this.circulatingSupply);
});

// Virtual for 24h volume change
tokenSchema.virtual('volumeChange24h').get(function() {
  return this.volume24h > 0 ? ((this.volume24h - this.volume24h) / this.volume24h) * 100 : 0;
});

// Method to calculate overall AI score
tokenSchema.methods.calculateOverallScore = function() {
  const weights = {
    onchain: 0.3,
    social: 0.25,
    liquidity: 0.25,
    risk: 0.2
  };
  
  this.aiScore.overall = Math.round(
    this.aiScore.onchain * weights.onchain +
    this.aiScore.social * weights.social +
    this.aiScore.liquidity * weights.liquidity +
    (100 - this.aiScore.risk) * weights.risk
  );
  
  return this.aiScore.overall;
};

// Static method to find trending tokens
tokenSchema.statics.findTrending = function(chainId, limit = 10) {
  return this.find({ chainId })
    .sort({ 'social.trendingScore': -1, 'aiScore.overall': -1 })
    .limit(limit);
};

// Static method to find high potential tokens
tokenSchema.statics.findHighPotential = function(chainId, limit = 10) {
  return this.find({ 
    chainId,
    'aiScore.overall': { $gte: 70 },
    'aiScore.risk': { $lte: 30 }
  })
    .sort({ 'aiScore.potential': -1 })
    .limit(limit);
};

module.exports = mongoose.model('Token', tokenSchema);
