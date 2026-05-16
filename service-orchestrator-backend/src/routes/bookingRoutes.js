import express from 'express';
import { WorkflowOrchestrator } from '../orchestrator/workflowOrchestrator.js';

const router = express.Router();

// Main endpoint: Process service request
router.post('/request', async (req, res) => {
  try {
    const { userInput } = req.body;

    if (!userInput || userInput.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'User input is required'
      });
    }

    // Execute Antigravity workflow
    const orchestrator = new WorkflowOrchestrator();
    const result = await orchestrator.executeWorkflow(userInput);

    res.json(result);
  } catch (error) {
    console.error('Booking request error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get agent traces for a workflow
router.get('/trace/:workflowId', async (req, res) => {
  try {
    const { workflowId } = req.params;
    // Retrieve trace from logs or database
    res.json({
      workflowId,
      message: 'Trace retrieval not yet implemented'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
