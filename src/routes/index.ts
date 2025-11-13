import { Router } from 'express';

import { CreateUser, SubmitValidation, GetValidation, ListValidations, GatherMarketData, AnalyzeCompetitors, EvaluateSeoOpportunity, AssessRisks, GenerateReport, ReviewValidationData, CreateCheckoutSession, HandleWebhook } from '../actions/index.js';

export const router = Router();


  router.post('/users', async (req, res, next) => {
    try {
      const input = {
    email: req.body.email,
    password: req.body.password,
    name: req.body.name
  };
      const result = await CreateUser(input);
      res.status(201).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.post('/validations', async (req, res, next) => {
    try {
      const input = {
    idea_description: req.body.idea_description,
    target_market: req.body.target_market === '' ? undefined : req.body.target_market
  };
      const result = await SubmitValidation(input);
      res.status(201).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/validations/:id', async (req, res, next) => {
    try {
      const input = {
    id: req.params.id
  };
      const result = await GetValidation(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/validations', async (req, res, next) => {
    try {
      const input = {
    user_id: req.params.id
  };
      const result = await ListValidations(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/gathermarketdata', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    keywords: req.body.keywords
  };
      const result = await GatherMarketData(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/analyzecompetitors', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    idea_description: req.body.idea_description
  };
      const result = await AnalyzeCompetitors(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/evaluateseoopportunity', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    keywords: req.body.keywords
  };
      const result = await EvaluateSeoOpportunity(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/assessrisks', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    idea_description: req.body.idea_description,
    market_analysis: req.body.market_analysis,
    competitor_analysis: req.body.competitor_analysis
  };
      const result = await AssessRisks(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/generatereport', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    market_analysis: req.body.market_analysis,
    competitor_analysis: req.body.competitor_analysis,
    seo_analysis: req.body.seo_analysis,
    risk_assessment: req.body.risk_assessment
  };
      const result = await GenerateReport(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/reviewvalidationdata', async (req, res, next) => {
    try {
      const input = {
    validation_id: req.params.id,
    raw_data: req.body.raw_data
  };
      const result = await ReviewValidationData(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.post('/checkoutsessions', async (req, res, next) => {
    try {
      const input = {
    user_id: req.params.id,
    tier: req.body.tier
  };
      const result = await CreateCheckoutSession(input);
      res.status(201).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });

  router.get('/handlewebhook', async (req, res, next) => {
    try {
      const input = {
    event_type: req.body.event_type,
    payload: req.body.payload
  };
      const result = await HandleWebhook(input);
      res.status(200).json(result);
    } catch (error) {
      // Pass error to observability middleware
      next(error);
    }
  });
