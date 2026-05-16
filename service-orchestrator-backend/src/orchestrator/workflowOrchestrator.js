import { IntentAgent } from '../agents/intentAgent.js';
import { ProviderAgent } from '../agents/providerAgent.js';
import { MatchingAgent } from '../agents/matchingAgent.js';
import { BookingAgent } from '../agents/bookingAgent.js';
import { FollowUpAgent } from '../agents/followUpAgent.js';
import { logAgentTrace } from '../utils/logger.js';

/**
 * Antigravity Orchestrator
 * Coordinates multi-agent workflow for service booking
 */
export class WorkflowOrchestrator {
  constructor() {
    this.agents = {
      intent: new IntentAgent(),
      provider: new ProviderAgent(),
      matching: new MatchingAgent(),
      booking: new BookingAgent(),
      followUp: new FollowUpAgent()
    };
    this.trace = [];
  }

  async executeWorkflow(userInput) {
    const workflowId = `workflow_${Date.now()}`;
    
    try {
      // AGENT 1: Intent Understanding
      const intentResult = await this.agents.intent.process(userInput);
      this.logStep(workflowId, 'IntentAgent', intentResult);

      // AGENT 2: Provider Discovery
      const providerResult = await this.agents.provider.discover(
        intentResult.serviceType,
        intentResult.location
      );
      this.logStep(workflowId, 'ProviderAgent', providerResult);

      // AGENT 3: Matching & Ranking
      const matchingResult = await this.agents.matching.rank(
        providerResult.providers,
        intentResult
      );
      this.logStep(workflowId, 'MatchingAgent', matchingResult);

      // AGENT 4: Booking Simulation
      const bookingResult = await this.agents.booking.simulate(
        matchingResult.selectedProvider,
        intentResult
      );
      this.logStep(workflowId, 'BookingAgent', bookingResult);

      // AGENT 5: Follow-up Automation
      const followUpResult = await this.agents.followUp.schedule(
        bookingResult.bookingId,
        intentResult.timePreference
      );
      this.logStep(workflowId, 'FollowUpAgent', followUpResult);

      return {
        workflowId,
        success: true,
        intent: intentResult,
        providers: matchingResult.topProviders,
        selectedProvider: matchingResult.selectedProvider,
        booking: bookingResult,
        followUp: followUpResult,
        trace: this.trace
      };

    } catch (error) {
      this.logStep(workflowId, 'ERROR', { error: error.message });
      throw error;
    }
  }

  logStep(workflowId, agentName, result) {
    const step = {
      timestamp: new Date().toISOString(),
      workflowId,
      agent: agentName,
      result
    };
    this.trace.push(step);
    logAgentTrace(step);
  }
}
