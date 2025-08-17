const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Import routes
const authRoutes = require('./routes/auth');
const tokenRoutes = require('./routes/tokens');
const analysisRoutes = require('./routes/analysis');
const scoringRoutes = require('./routes/scoring');
const socialRoutes = require('./routes/social');
const dexRoutes = require('./routes/dex');
const portfolioRoutes = require('./routes/portfolio');

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.'
  }
});

// Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
  credentials: true
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    service: 'XMOON API',
    phase: 'Phase 2: Enhancement',
    features: [
      'Advanced Multi-Agent System',
      'Real-time Scoring Algorithm',
      'Social Sentiment Analysis',
      'Partnership with Major DEXs'
    ]
  });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tokens', tokenRoutes);
app.use('/api/v1/analysis', analysisRoutes);
app.use('/api/v1/scoring', scoringRoutes);
app.use('/api/v1/social', socialRoutes);
app.use('/api/v1/dex', dexRoutes);
app.use('/api/v1/portfolio', portfolioRoutes);

// Swagger documentation
if (process.env.NODE_ENV !== 'production') {
  const swaggerUi = require('swagger-ui-express');
  const swaggerSpec = require('../docs/swagger.json');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'XMOON API Documentation'
  }));
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist',
    availableEndpoints: [
      '/api/v1/auth',
      '/api/v1/tokens',
      '/api/v1/analysis',
      '/api/v1/scoring',
      '/api/v1/social',
      '/api/v1/dex',
      '/api/v1/portfolio'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 XMOON API Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
  console.log(`🎯 Phase: Phase 2 - Enhancement (Q4 2025)`);
});

module.exports = app;
