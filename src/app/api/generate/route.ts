import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: Request) {
  const { deliverableType, engagementType, clientIndustry, problemStatement, scope, objectives, timeline, stakeholders } = await req.json();

  const prompt = `You are a senior management consultant specializing in strategy, operations, and transformation engagements. Generate a comprehensive consulting deliverable framework.

**Deliverable Type:** ${deliverableType}
**Engagement Type:** ${engagementType}
**Client Industry:** ${clientIndustry}
**Problem Statement:** ${problemStatement}
**Scope:** ${scope}
**Objectives:** ${objectives}
**Timeline:** ${timeline}
**Stakeholders:** ${stakeholders}

**INSTRUCTIONS:**
Generate a comprehensive consulting deliverable framework with the following sections:

1. **Engagement Summary** — 
   - Business question / problem being solved
   - Scope boundaries and out-of-scope items
   - Key stakeholders and decision makers
   - Success criteria and how impact will be measured
   - Engagement timeline and key milestones

2. **Problem Statement & Hypothesis:**
   - Refined problem statement
   - Leading hypotheses to be tested
   - Key analytical questions
   - "So what?" — why this matters to the business

3. **Analytical Framework:**
   - Recommended analytical approach
   - Data requirements and sources
   - Key metrics and KPIs to analyze
   - Comparison frameworks (benchmarks, peer sets)
   - Analytical techniques (e.g., financial modeling, customer segmentation, process mining)

4. **Information Architecture:**
   - Data sources needed (internal + external)
   - Interviews and workshops required
   - Research deliverables
   - Key assumptions and risks to validate early

5. **Deliverable Structure Outline:**
   For each major section of the final deliverable, provide:
   - Section name and purpose
   - Key content elements
   - Recommended format (exhibit, narrative, table)
   - Supporting analysis needed

6. **Executive Presentation Framework:**
   - Recommended story arc / narrative flow
   - Key slides structure (situation, complication, resolution)
   - Recommended visualizations per section
   - Anticipated objections and how to address them

7. **Work Plan:**
   - Phase-by-phase breakdown with objectives
   - Key milestones and dates
   - Resource requirements
   - Deliverable checkpoints

8. **Key Insights Framework:**
   - Categories of insights to develop
   - "One-pager" opportunities
   - Recommendations architecture (strategic, operational, tactical)

9. **Implementation Roadmap Structure:**
   - Phased approach with rationale
   - Quick wins to build momentum
   - Change management considerations
   - Success metrics and tracking approach

Use professional consulting language. Be structured and analytical. Format with clear section numbering and action-oriented recommendations.`;

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({ model, prompt });

  return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain' } });
}
