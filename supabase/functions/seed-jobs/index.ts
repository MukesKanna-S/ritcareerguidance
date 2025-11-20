import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Sample job data from Indian companies
const SAMPLE_JOBS = [
  {
    title: "Senior Software Engineer",
    company: "TCS",
    location: "Bangalore",
    type: "Full-time",
    salary_min: 1200000,
    salary_max: 1800000,
    description: "TCS is looking for a Senior Software Engineer to join our team. You will work on cutting-edge projects using React, Node.js, and AWS.",
    requirements: ["5+ years of experience", "React", "Node.js", "AWS"],
    tags: ["React", "Node.js", "AWS"],
    source: "manual",
  },
  {
    title: "Full Stack Developer",
    company: "Infosys",
    location: "Hyderabad",
    type: "Full-time",
    salary_min: 1000000,
    salary_max: 1500000,
    description: "Join Infosys as a Full Stack Developer. You will build scalable applications using JavaScript and Python.",
    requirements: ["3+ years of experience", "JavaScript", "Python", "Docker"],
    tags: ["JavaScript", "Python", "Docker"],
    source: "manual",
  },
  {
    title: "Frontend Engineer",
    company: "Flipkart",
    location: "Bangalore",
    type: "Full-time",
    salary_min: 1500000,
    salary_max: 2200000,
    description: "Flipkart is seeking a Frontend Engineer with expertise in React, TypeScript, and modern CSS.",
    requirements: ["4+ years of experience", "React", "TypeScript", "CSS"],
    tags: ["React", "TypeScript", "CSS"],
    source: "manual",
  },
  {
    title: "Backend Developer",
    company: "Paytm",
    location: "Noida",
    type: "Full-time",
    salary_min: 1300000,
    salary_max: 1900000,
    description: "Paytm is hiring a Backend Developer. Experience with Java, Spring framework, and Kubernetes is required.",
    requirements: ["4+ years of experience", "Java", "Spring", "Kubernetes"],
    tags: ["Java", "Spring", "Kubernetes"],
    source: "manual",
  },
  {
    title: "Data Scientist",
    company: "Zomato",
    location: "Gurgaon",
    type: "Full-time",
    salary_min: 1400000,
    salary_max: 2000000,
    description: "Zomato is looking for a Data Scientist to join our analytics team. You will work on ML models for recommendation systems.",
    requirements: ["3+ years of experience", "Python", "ML", "Data Science"],
    tags: ["Python", "ML", "Data Science"],
    source: "manual",
  },
  {
    title: "DevOps Engineer",
    company: "Wipro",
    location: "Pune",
    type: "Full-time",
    salary_min: 1100000,
    salary_max: 1600000,
    description: "Wipro is seeking a DevOps Engineer to manage cloud infrastructure and CI/CD pipelines.",
    requirements: ["3+ years of experience", "Docker", "Kubernetes", "AWS", "CI/CD"],
    tags: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    source: "manual",
  },
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    console.log('Seeding jobs into database...');

    // Insert sample jobs
    const { data, error } = await supabaseClient
      .from('jobs')
      .upsert(SAMPLE_JOBS, { onConflict: 'external_id' });

    if (error) {
      console.error('Error seeding jobs:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to seed jobs' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Successfully seeded ${SAMPLE_JOBS.length} jobs`);

    return new Response(
      JSON.stringify({ success: true, count: SAMPLE_JOBS.length }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in seed-jobs function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});