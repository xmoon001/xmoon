const express = require('express');
const router = express.Router();
const TokenAnalysisService = require('../services/TokenAnalysisService');
const { validateTokenAddress, validateChainId } = require('../middleware/validation');
const { rateLimiter } = require('../middleware/rateLimiter');
const { authenticateToken } = require('../middleware/auth');

const analysisService = new TokenAnalysisService();

/**
 * @swagger
 * /api/v1/analysis/token:
 *   post:
 *     summary: 分析单个代币
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *               - chainId
 *             properties:
 *               address:
 *                 type: string
 *                 description: 代币合约地址
 *                 example: "0x1234567890123456789012345678901234567890"
 *               chainId:
 *                 type: number
 *                 description: 区块链网络ID
 *                 enum: [1, 56, 137, 196, 42161, 43114]
 *                 example: 1
 *     responses:
 *       200:
 *         description: 分析成功
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     address:
 *                       type: string
 *                     chainId:
 *                       type: number
 *                     overallScore:
 *                       type: number
 *                     chainData:
 *                       type: object
 *                     socialData:
 *                       type: object
 *                     scoringData:
 *                       type: object
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: 请求参数错误
 *       401:
 *         description: 未授权
 *       429:
 *         description: 请求过于频繁
 *       500:
 *         description: 服务器内部错误
 */
router.post('/token', 
  authenticateToken,
  rateLimiter,
  validateTokenAddress,
  validateChainId,
  async (req, res) => {
    try {
      const { address, chainId } = req.body;
      
      const result = await analysisService.analyzeToken(address, chainId);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/analysis/batch:
 *   post:
 *     summary: 批量分析代币
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tokens
 *             properties:
 *               tokens:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     address:
 *                       type: string
 *                     chainId:
 *                       type: number
 *     responses:
 *       200:
 *         description: 批量分析成功
 *       400:
 *         description: 请求参数错误
 *       401:
 *         description: 未授权
 *       429:
 *         description: 请求过于频繁
 *       500:
 *         description: 服务器内部错误
 */
router.post('/batch',
  authenticateToken,
  rateLimiter,
  async (req, res) => {
    try {
      const { tokens } = req.body;
      
      if (!Array.isArray(tokens) || tokens.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Tokens array is required and must not be empty'
        });
      }

      if (tokens.length > 20) {
        return res.status(400).json({
          success: false,
          error: 'Maximum 20 tokens can be analyzed at once'
        });
      }

      const result = await analysisService.analyzeMultipleTokens(tokens);
      
      res.status(200).json({
        success: true,
        data: result,
        count: result.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/analysis/trending:
 *   get:
 *     summary: 获取热门代币
 *     tags: [Analysis]
 *     parameters:
 *       - in: query
 *         name: chainId
 *         schema:
 *           type: number
 *           enum: [1, 56, 137, 196, 42161, 43114]
 *         description: 区块链网络ID
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           minimum: 1
 *           maximum: 50
 *         description: 返回数量限制
 *         example: 10
 *     responses:
 *       200:
 *         description: 获取成功
 *       400:
 *         description: 请求参数错误
 *       500:
 *         description: 服务器内部错误
 */
router.get('/trending',
  async (req, res) => {
    try {
      const { chainId, limit = 10 } = req.query;
      
      if (!chainId) {
        return res.status(400).json({
          success: false,
          error: 'Chain ID is required'
        });
      }

      const chainIdNum = parseInt(chainId);
      if (isNaN(chainIdNum) || ![1, 56, 137, 196, 42161, 43114].includes(chainIdNum)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid chain ID'
        });
      }

      const limitNum = Math.min(parseInt(limit) || 10, 50);
      
      const result = await analysisService.getTrendingTokens(chainIdNum, limitNum);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/analysis/potential:
 *   get:
 *     summary: 获取高潜力代币
 *     tags: [Analysis]
 *     parameters:
 *       - in: query
 *         name: chainId
 *         schema:
 *           type: number
 *           enum: [1, 56, 137, 196, 42161, 43114]
 *         description: 区块链网络ID
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           minimum: 1
 *           maximum: 50
 *         description: 返回数量限制
 *         example: 10
 *     responses:
 *       200:
 *         description: 获取成功
 *       400:
 *         description: 请求参数错误
 *       500:
 *         description: 服务器内部错误
 */
router.get('/potential',
  async (req, res) => {
    try {
      const { chainId, limit = 10 } = req.query;
      
      if (!chainId) {
        return res.status(400).json({
          success: false,
          error: 'Chain ID is required'
        });
      }

      const chainIdNum = parseInt(chainId);
      if (isNaN(chainIdNum) || ![1, 56, 137, 196, 42161, 43114].includes(chainIdNum)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid chain ID'
        });
      }

      const limitNum = Math.min(parseInt(limit) || 10, 50);
      
      const result = await analysisService.getHighPotentialTokens(chainIdNum, limitNum);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/analysis/history/{address}:
 *   get:
 *     summary: 获取代币分析历史
 *     tags: [Analysis]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: 代币合约地址
 *       - in: query
 *         name: chainId
 *         required: true
 *         schema:
 *           type: number
 *           enum: [1, 56, 137, 196, 42161, 43114]
 *         description: 区块链网络ID
 *       - in: query
 *         name: days
 *         schema:
 *           type: number
 *           minimum: 1
 *           maximum: 30
 *         description: 历史天数
 *         example: 7
 *     responses:
 *       200:
 *         description: 获取成功
 *       400:
 *         description: 请求参数错误
 *       404:
 *         description: 代币未找到
 *       500:
 *         description: 服务器内部错误
 */
router.get('/history/:address',
  async (req, res) => {
    try {
      const { address } = req.params;
      const { chainId, days = 7 } = req.query;
      
      if (!chainId) {
        return res.status(400).json({
          success: false,
          error: 'Chain ID is required'
        });
      }

      const chainIdNum = parseInt(chainId);
      if (isNaN(chainIdNum) || ![1, 56, 137, 196, 42161, 43114].includes(chainIdNum)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid chain ID'
        });
      }

      const daysNum = Math.min(Math.max(parseInt(days) || 7, 1), 30);
      
      const result = await analysisService.getAnalysisHistory(address, chainIdNum, daysNum);
      
      res.status(200).json(result);
    } catch (error) {
      if (error.message === 'Token not found') {
        return res.status(404).json({
          success: false,
          error: 'Token not found'
        });
      }
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

/**
 * @swagger
 * /api/v1/analysis/reanalyze:
 *   post:
 *     summary: 重新分析代币
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *               - chainId
 *             properties:
 *               address:
 *                 type: string
 *               chainId:
 *                 type: number
 *     responses:
 *       200:
 *         description: 重新分析成功
 *       400:
 *         description: 请求参数错误
 *       401:
 *         description: 未授权
 *       429:
 *         description: 请求过于频繁
 *       500:
 *         description: 服务器内部错误
 */
router.post('/reanalyze',
  authenticateToken,
  rateLimiter,
  validateTokenAddress,
  validateChainId,
  async (req, res) => {
    try {
      const { address, chainId } = req.body;
      
      const result = await analysisService.reanalyzeToken(address, chainId);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
);

module.exports = router;
