const Token = require('../models/Token');
const ChainDataAgent = require('./agents/ChainDataAgent');
const SocialTrendAgent = require('./agents/SocialTrendAgent');
const ScoringAgent = require('./agents/ScoringAgent');
const logger = require('../utils/logger');

class TokenAnalysisService {
  constructor() {
    this.chainDataAgent = new ChainDataAgent();
    this.socialTrendAgent = new SocialTrendAgent();
    this.scoringAgent = new ScoringAgent();
  }

  /**
   * 分析单个代币
   * @param {string} address - 代币地址
   * @param {number} chainId - 链ID
   * @returns {Promise<Object>} 分析结果
   */
  async analyzeToken(address, chainId) {
    try {
      logger.info(`Starting analysis for token ${address} on chain ${chainId}`);

      // 并行执行所有代理分析
      const [chainData, socialData, scoringData] = await Promise.all([
        this.chainDataAgent.analyze(address, chainId),
        this.socialTrendAgent.analyze(address, chainId),
        this.scoringAgent.analyze(address, chainId)
      ]);

      // 计算综合评分
      const overallScore = this.calculateOverallScore(chainData, socialData, scoringData);

      // 更新数据库
      const updateData = {
        'agentAnalysis.chainDataAgent': {
          score: chainData.score,
          data: chainData.data,
          lastUpdate: new Date()
        },
        'agentAnalysis.socialTrendAgent': {
          score: socialData.score,
          data: socialData.data,
          lastUpdate: new Date()
        },
        'agentAnalysis.scoringAgent': {
          score: scoringData.score,
          data: scoringData.data,
          lastUpdate: new Date()
        },
        aiScore: {
          overall: overallScore,
          onchain: chainData.score,
          social: socialData.score,
          liquidity: scoringData.liquidityScore,
          risk: scoringData.riskScore,
          potential: scoringData.potentialScore
        },
        riskFactors: scoringData.riskFactors,
        lastAnalysis: new Date()
      };

      await Token.findOneAndUpdate(
        { address: address.toLowerCase(), chainId },
        updateData,
        { new: true, upsert: true }
      );

      logger.info(`Analysis completed for token ${address}`);

      return {
        success: true,
        data: {
          address,
          chainId,
          overallScore,
          chainData,
          socialData,
          scoringData,
          timestamp: new Date()
        }
      };

    } catch (error) {
      logger.error(`Error analyzing token ${address}:`, error);
      throw new Error(`Failed to analyze token: ${error.message}`);
    }
  }

  /**
   * 批量分析代币
   * @param {Array} tokens - 代币列表
   * @returns {Promise<Array>} 分析结果列表
   */
  async analyzeMultipleTokens(tokens) {
    const results = [];
    const batchSize = 5; // 限制并发数量

    for (let i = 0; i < tokens.length; i += batchSize) {
      const batch = tokens.slice(i, i + batchSize);
      const batchPromises = batch.map(token => 
        this.analyzeToken(token.address, token.chainId)
          .catch(error => ({
            success: false,
            address: token.address,
            error: error.message
          }))
      );

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);

      // 添加延迟避免API限制
      if (i + batchSize < tokens.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    return results;
  }

  /**
   * 计算综合评分
   * @param {Object} chainData - 链上数据
   * @param {Object} socialData - 社交数据
   * @param {Object} scoringData - 评分数据
   * @returns {number} 综合评分
   */
  calculateOverallScore(chainData, socialData, scoringData) {
    const weights = {
      onchain: 0.3,
      social: 0.25,
      liquidity: 0.25,
      risk: 0.2
    };

    const onchainScore = chainData.score || 0;
    const socialScore = socialData.score || 0;
    const liquidityScore = scoringData.liquidityScore || 0;
    const riskScore = scoringData.riskScore || 0;

    // 风险分数越低越好，所以用100减去风险分数
    const adjustedRiskScore = 100 - riskScore;

    const overallScore = Math.round(
      onchainScore * weights.onchain +
      socialScore * weights.social +
      liquidityScore * weights.liquidity +
      adjustedRiskScore * weights.risk
    );

    return Math.max(0, Math.min(100, overallScore));
  }

  /**
   * 获取热门代币
   * @param {number} chainId - 链ID
   * @param {number} limit - 限制数量
   * @returns {Promise<Array>} 热门代币列表
   */
  async getTrendingTokens(chainId, limit = 10) {
    try {
      const tokens = await Token.findTrending(chainId, limit);
      return {
        success: true,
        data: tokens,
        count: tokens.length
      };
    } catch (error) {
      logger.error(`Error getting trending tokens:`, error);
      throw new Error(`Failed to get trending tokens: ${error.message}`);
    }
  }

  /**
   * 获取高潜力代币
   * @param {number} chainId - 链ID
   * @param {number} limit - 限制数量
   * @returns {Promise<Array>} 高潜力代币列表
   */
  async getHighPotentialTokens(chainId, limit = 10) {
    try {
      const tokens = await Token.findHighPotential(chainId, limit);
      return {
        success: true,
        data: tokens,
        count: tokens.length
      };
    } catch (error) {
      logger.error(`Error getting high potential tokens:`, error);
      throw new Error(`Failed to get high potential tokens: ${error.message}`);
    }
  }

  /**
   * 获取代币分析历史
   * @param {string} address - 代币地址
   * @param {number} chainId - 链ID
   * @param {number} days - 天数
   * @returns {Promise<Object>} 分析历史
   */
  async getAnalysisHistory(address, chainId, days = 7) {
    try {
      const token = await Token.findOne({ 
        address: address.toLowerCase(), 
        chainId 
      });

      if (!token) {
        throw new Error('Token not found');
      }

      // 这里可以扩展为从历史记录表获取数据
      return {
        success: true,
        data: {
          address,
          chainId,
          currentScore: token.aiScore,
          lastAnalysis: token.lastAnalysis,
          riskFactors: token.riskFactors,
          agentScores: token.agentAnalysis
        }
      };

    } catch (error) {
      logger.error(`Error getting analysis history:`, error);
      throw new Error(`Failed to get analysis history: ${error.message}`);
    }
  }

  /**
   * 重新分析代币
   * @param {string} address - 代币地址
   * @param {number} chainId - 链ID
   * @returns {Promise<Object>} 重新分析结果
   */
  async reanalyzeToken(address, chainId) {
    try {
      logger.info(`Reanalyzing token ${address} on chain ${chainId}`);
      
      // 清除旧的分析数据
      await Token.findOneAndUpdate(
        { address: address.toLowerCase(), chainId },
        {
          $unset: {
            'agentAnalysis': 1,
            'aiScore': 1,
            'riskFactors': 1
          }
        }
      );

      // 执行新的分析
      return await this.analyzeToken(address, chainId);

    } catch (error) {
      logger.error(`Error reanalyzing token ${address}:`, error);
      throw new Error(`Failed to reanalyze token: ${error.message}`);
    }
  }
}

module.exports = TokenAnalysisService;
