import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, userProfile } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    let systemPrompt = '';
    let userPrompt = '';

    // Generate different types of recommendations based on request type
    if (type === 'jobs') {
      systemPrompt = 'You are a career advisor specializing in job matching. Analyze user profiles and suggest personalized job opportunities.';
      userPrompt = `Based on this user profile: ${JSON.stringify(userProfile)}
      
      Suggest 3 highly relevant job opportunities. For each job, provide:
      - Job title
      - Company type/industry
      - Match score (0-100)
      - Key reasons why it's a good fit
      - Skills to highlight in application
      
      Format as JSON with structure: { jobs: [{ title, company, matchScore, reasons: [], skillsToHighlight: [] }] }`;
    } else if (type === 'learning') {
      systemPrompt = 'You are an educational advisor specializing in skill development and learning paths.';
      userPrompt = `Based on this user profile: ${JSON.stringify(userProfile)}
      
      Suggest 3 personalized learning paths. For each path, provide:
      - Course/Topic title
      - Difficulty level (Beginner/Intermediate/Advanced)
      - Estimated time to complete
      - Key skills gained
      - Career impact
      
      Format as JSON with structure: { learningPaths: [{ title, difficulty, duration, skills: [], impact }] }`;
    } else if (type === 'skills') {
      systemPrompt = 'You are a skills development expert who helps professionals identify growth opportunities.';
      userPrompt = `Based on this user profile: ${JSON.stringify(userProfile)}
      
      Suggest 3 high-impact skill development recommendations. For each skill, provide:
      - Skill name
      - Priority level (High/Medium/Low)
      - Current market demand
      - Learning resources type
      - Expected ROI/benefit
      
      Format as JSON with structure: { skills: [{ name, priority, demand, resourceType, benefit }] }`;
    } else {
      systemPrompt = 'You are a comprehensive career development advisor.';
      userPrompt = `Based on this user profile: ${JSON.stringify(userProfile)}
      
      Provide a quick career insight with 2 actionable recommendations.
      Format as JSON with structure: { insight: string, actions: [{ title, description }] }`;
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limits exceeded, please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Payment required, please add funds to your Lovable AI workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error('AI gateway error');
    }

    const data = await response.json();
    const recommendations = JSON.parse(data.choices[0].message.content);

    return new Response(
      JSON.stringify({ success: true, recommendations }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in ai-recommendations function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
