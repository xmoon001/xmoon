const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'XMOON API - AI-Powered DeFi Research Platform',
      version: '1.0.0',
      description: `
        ## 🚀 XMOON API Documentation
        
        **Phase 2: Enhancement (Q4 2025)** - Advanced Multi-Agent System, Real-time Scoring Algorithm, Social Sentiment Analysis, Partnership with Major DEXs
        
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
        
        ### 🌐 **Supported Blockchains**
        - **Ethereum (1)**: Mainnet
        - **BSC (56)**: Binance Smart Chain
        - **Polygon (137)**: Polygon Network
        - **XDC (196)**: XDC Network
        - **Arbitrum (42161)**: Arbitrum One
        - **Avalanche (43114)**: Avalanche C-Chain
        
        ### 🔑 **Authentication**
        Most endpoints require JWT authentication. Include your token in the Authorization header:
        \`Authorization: Bearer <your-jwt-token>\`
        
        ### 📈 **Rate Limiting**
        - **Free Tier**: 100 requests per 15 minutes
        - **Premium Tier**: 1000 requests per 15 minutes
        - **Enterprise**: Custom limits
        
        ### 🚨 **Error Codes**
        - **200**: Success
        - **400**: Bad Request - Invalid parameters
        - **401**: Unauthorized - Invalid or missing token
        - **403**: Forbidden - Insufficient permissions
        - **404**: Not Found - Resource doesn't exist
        - **429**: Too Many Requests - Rate limit exceeded
        - **500**: Internal Server Error - Something went wrong
        
        ### 📊 **Response Format**
        All successful responses follow this format:
        \`\`\`json
        {
          "success": true,
          "data": { ... },
          "timestamp": "2025-01-01T00:00:00.000Z"
        }
        \`\`\`
        
        ### 🔍 **Quick Start Examples**
        
        #### 1. Analyze a Token
        \`\`\`bash
        curl -X POST "https://api.xmoon.ai/api/v1/analysis/token" \\
          -H "Authorization: Bearer YOUR_TOKEN" \\
          -H "Content-Type: application/json" \\
          -d '{
            "address": "0x1234567890123456789012345678901234567890",
            "chainId": 1
          }'
        \`\`\`
        
        #### 2. Get Trending Tokens
        \`\`\`bash
        curl "https://api.xmoon.ai/api/v1/analysis/trending?chainId=1&limit=10"
        \`\`\`
        
        #### 3. Get High Potential Tokens
        \`\`\`bash
        curl "https://api.xmoon.ai/api/v1/analysis/potential?chainId=1&limit=10"
        \`\`\`
        
        ### 🆘 **Need Help?**
        - **Documentation**: [Full API Docs](https://docs.xmoon.ai)
        - **Support**: [support@xmoon.ai](mailto:support@xmoon.ai)
        - **Community**: [Discord](https://discord.gg/xmoon)
        - **GitHub**: [Issues](https://github.com/xmoon-project/xmoon-api/issues)
      `,
      contact: {
        name: 'XMOON Team',
        email: 'support@xmoon.ai',
        url: 'https://xmoon.ai'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      },
      servers: [
        {
          url: 'http://localhost:3000',
          description: 'Development server'
        },
        {
          url: 'https://api.xmoon.ai',
          description: 'Production server'
        }
      ]
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT token for authentication'
        }
      },
      schemas: {
        Token: {
          type: 'object',
          properties: {
            address: {
              type: 'string',
              description: 'Token contract address',
              example: '0x1234567890123456789012345678901234567890'
            },
            chainId: {
              type: 'number',
              description: 'Blockchain network ID',
              enum: [1, 56, 137, 196, 42161, 43114],
              example: 1
            },
            name: {
              type: 'string',
              description: 'Token name',
              example: 'XMOON Token'
            },
            symbol: {
              type: 'string',
              description: 'Token symbol',
              example: 'XMOON'
            },
            aiScore: {
              type: 'object',
              properties: {
                overall: {
                  type: 'number',
                  description: 'Overall AI score (0-100)',
                  example: 85
                },
                onchain: {
                  type: 'number',
                  description: 'On-chain analysis score (0-100)',
                  example: 90
                },
                social: {
                  type: 'number',
                  description: 'Social sentiment score (0-100)',
                  example: 80
                },
                liquidity: {
                  type: 'number',
                  description: 'Liquidity score (0-100)',
                  example: 75
                },
                risk: {
                  type: 'number',
                  description: 'Risk assessment score (0-100)',
                  example: 25
                }
              }
            }
          }
        },
        AnalysisRequest: {
          type: 'object',
          required: ['address', 'chainId'],
          properties: {
            address: {
              type: 'string',
              description: 'Token contract address',
              example: '0x1234567890123456789012345678901234567890'
            },
            chainId: {
              type: 'number',
              description: 'Blockchain network ID',
              enum: [1, 56, 137, 196, 42161, 43114],
              example: 1
            }
          }
        },
        AnalysisResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              properties: {
                address: {
                  type: 'string'
                },
                chainId: {
                  type: 'number'
                },
                overallScore: {
                  type: 'number'
                },
                chainData: {
                  type: 'object'
                },
                socialData: {
                  type: 'object'
                },
                scoringData: {
                  type: 'object'
                },
                timestamp: {
                  type: 'string',
                  format: 'date-time'
                }
              }
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              example: 'Error message'
            },
            timestamp: {
              type: 'string',
              format: 'date-time'
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ],
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication and authorization endpoints'
      },
      {
        name: 'Analysis',
        description: 'Token analysis and AI scoring endpoints'
      },
      {
        name: 'Scoring',
        description: 'Token scoring and risk assessment endpoints'
      },
      {
        name: 'Social',
        description: 'Social sentiment and trending analysis endpoints'
      },
      {
        name: 'DEX',
        description: 'DEX integration and liquidity analysis endpoints'
      },
      {
        name: 'Portfolio',
        description: 'Portfolio management and tracking endpoints'
      }
    ]
  },
  apis: [
    './src/routes/*.js',
    './src/models/*.js',
    './src/services/*.js'
  ]
};

module.exports = swaggerJsdoc(options);
