# XMOON API - AI-Powered DeFi Research Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.0.0+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.0+-blue.svg)](https://www.mongodb.com/)

> **Phase 2: Enhancement (Q4 2025)** - Advanced Multi-Agent System, Real-time Scoring Algorithm, Social Sentiment Analysis, Partnership with Major DEXs

## 🚀 Overview

XMOON API is a comprehensive DeFi research platform that leverages artificial intelligence and multi-agent systems to analyze cryptocurrency tokens. The platform provides real-time scoring, social sentiment analysis, and comprehensive risk assessment for tokens across multiple blockchain networks.

## ✨ Features

### 🔬 **Advanced Multi-Agent System**
- **ChainDataAgent**: Analyzes on-chain data, transactions, and holder patterns
- **SocialTrendAgent**: Monitors social media sentiment and trending metrics
- **ScoringAgent**: Provides comprehensive scoring and risk assessment

### 📊 **Real-time Scoring Algorithm**
- Multi-factor weighted scoring system
- Dynamic risk assessment
- Liquidity and market depth analysis
- Potential growth prediction

### 📱 **Social Sentiment Analysis**
- Twitter, Telegram, and Reddit monitoring
- Real-time sentiment scoring
- Trending topic detection
- Community engagement metrics

### 🔗 **Partnership with Major DEXs**
- Uniswap integration
- PancakeSwap integration
- SushiSwap integration
- Cross-chain liquidity analysis

## 🏗️ Architecture

```
XMOON API
├── Multi-Agent System
│   ├── ChainDataAgent (On-chain Analysis)
│   ├── SocialTrendAgent (Social Sentiment)
│   └── ScoringAgent (Risk & Scoring)
├── Real-time Data Processing
│   ├── Market Data Aggregation
│   ├── Social Media Monitoring
│   └── Blockchain Data Collection
├── AI-Powered Analysis
│   ├── Sentiment Analysis
│   ├── Risk Assessment
│   └── Growth Prediction
└── API Integration Layer
    ├── RESTful Endpoints
    ├── WebSocket Support
    └── Rate Limiting
```

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Redis
- **Blockchain**: Web3.js, Ethers.js
- **AI/ML**: OpenAI API, Custom Algorithms
- **APIs**: Etherscan, BSCScan, Social Media APIs
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Deployment**: Docker, PM2

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- MongoDB 5.0 or higher
- Redis 6.0 or higher
- API keys for external services

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/xmoon-project/xmoon-api.git
cd xmoon-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

```bash
cp env.example .env
# Edit .env with your API keys and configuration
```

### 4. Start the Server

```bash
# Development mode
npm run dev

# Production mode
npm start
```

### 5. Access API Documentation

Open your browser and navigate to: `http://localhost:3000/api-docs`

## 📚 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh token

### Token Analysis
- `POST /api/v1/analysis/token` - Analyze single token
- `POST /api/v1/analysis/batch` - Batch token analysis
- `GET /api/v1/analysis/trending` - Get trending tokens
- `GET /api/v1/analysis/potential` - Get high potential tokens
- `GET /api/v1/analysis/history/:address` - Get analysis history
- `POST /api/v1/analysis/reanalyze` - Reanalyze token

### Scoring & Risk Assessment
- `GET /api/v1/scoring/token/:address` - Get token score
- `GET /api/v1/scoring/ranking` - Get token rankings
- `GET /api/v1/scoring/risk/:address` - Get risk assessment

### Social Sentiment
- `GET /api/v1/social/sentiment/:address` - Get sentiment data
- `GET /api/v1/social/trends` - Get trending topics
- `GET /api/v1/social/mentions/:address` - Get mention data

### DEX Integration
- `GET /api/v1/dex/liquidity/:address` - Get liquidity data
- `GET /api/v1/dex/volume/:address` - Get volume data
- `GET /api/v1/dex/pairs/:address` - Get trading pairs

## 🔧 Configuration

### Environment Variables

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/xmoon
REDIS_URL=redis://localhost:6379

# API Keys
ETHERSCAN_API_KEY=your-etherscan-api-key
BSCSCAN_API_KEY=your-bscscan-api-key
OPENAI_API_KEY=your-openai-api-key

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Supported Blockchains

- **Ethereum (1)**: Mainnet
- **BSC (56)**: Binance Smart Chain
- **Polygon (137)**: Polygon Network
- **XDC (196)**: XDC Network
- **Arbitrum (42161)**: Arbitrum One
- **Avalanche (43114)**: Avalanche C-Chain

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- --testPathPattern=analysis.test.js
```

## 📖 Documentation

### API Documentation
- **Swagger UI**: `http://localhost:3000/api-docs`
- **OpenAPI Spec**: `http://localhost:3000/api-docs/swagger.json`

### Code Documentation
- **JSDoc**: Inline documentation for all functions
- **README**: Comprehensive setup and usage guide
- **Examples**: Sample API calls and responses

## 🔒 Security Features

- **Rate Limiting**: Prevents API abuse
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configurable cross-origin policies
- **Helmet Security**: HTTP security headers
- **Rate Limiting**: Flexible rate limiting per endpoint

## 📊 Performance Features

- **Redis Caching**: Fast data retrieval
- **Database Indexing**: Optimized queries
- **Compression**: Gzip response compression
- **Connection Pooling**: Efficient database connections
- **Batch Processing**: Bulk operations support

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [API Docs](http://localhost:3000/api-docs)
- **Issues**: [GitHub Issues](https://github.com/xmoon-project/xmoon-api/issues)
- **Discussions**: [GitHub Discussions](https://github.com/xmoon-project/xmoon-api/discussions)
- **Email**: support@xmoon.ai

## 🌟 Roadmap

### **Phase 2: Enhancement (Q4 2025)** - Current ✅
- Advanced Multi-Agent System
- Real-time Scoring Algorithm
- Social Sentiment Analysis
- Partnership with Major DEXs

### **Phase 3: Expansion (Q1 2026)** - Next 🚀
- Advanced Risk Assessment
- Portfolio Management Tools
- API Integration for Developers
- Mobile App Development

### **Phase 4: Global Scale (Q2 2026)** - Future 🌍
- Cross-Chain Bridge Monitoring
- Institutional Grade Tools
- Global Market Coverage
- Advanced AI Predictions

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- Ethereum Foundation for blockchain infrastructure
- MongoDB for database technology
- Express.js community for web framework
- All contributors and supporters

---

**XMOON** - From Research to 100x 🚀

*Built with ❤️ by the XMOON Team*
