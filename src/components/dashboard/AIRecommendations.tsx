import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, BookOpen, Target, Loader2, RefreshCw, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type RecommendationType = 'jobs' | 'learning' | 'skills' | 'general';

interface JobRecommendation {
  title: string;
  company: string;
  matchScore: number;
  reasons: string[];
  skillsToHighlight: string[];
}

interface LearningPath {
  title: string;
  difficulty: string;
  duration: string;
  skills: string[];
  impact: string;
}

interface SkillRecommendation {
  name: string;
  priority: string;
  demand: string;
  resourceType: string;
  benefit: string;
}

interface AIRecommendationsProps {
  userProfile?: {
    name?: string;
    skills?: string[];
    experience?: string;
    goals?: string[];
    currentRole?: string;
  };
}

export default function AIRecommendations({ userProfile = {} }: AIRecommendationsProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState<RecommendationType>('jobs');
  const [recommendations, setRecommendations] = useState<any>(null);

  const fetchRecommendations = async (type: RecommendationType) => {
    setLoading(true);
    setActiveType(type);
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-recommendations', {
        body: { 
          type,
          userProfile: {
            ...userProfile,
            name: userProfile.name || 'User',
            skills: userProfile.skills || ['JavaScript', 'React', 'TypeScript'],
            experience: userProfile.experience || '2-3 years',
            goals: userProfile.goals || ['Career growth', 'Learn new technologies'],
            currentRole: userProfile.currentRole || 'Software Developer'
          }
        }
      });

      if (error) throw error;
      
      setRecommendations(data.recommendations);
      toast.success('AI recommendations generated!');
    } catch (error: any) {
      console.error('Error fetching recommendations:', error);
      if (error.message?.includes('429')) {
        toast.error('Rate limit exceeded. Please try again later.');
      } else if (error.message?.includes('402')) {
        toast.error('AI credits needed. Please add funds to continue.');
      } else {
        toast.error('Failed to generate recommendations');
      }
    } finally {
      setLoading(false);
    }
  };

  const renderJobRecommendations = (jobs: JobRecommendation[]) => (
    <div className="space-y-4">
      {jobs.map((job, idx) => (
        <Card key={idx} className="glass-card border-primary/20 hover:border-primary/40 transition-all neon-border">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg gradient-text">{job.title}</CardTitle>
                <CardDescription>{job.company}</CardDescription>
              </div>
              <Badge variant="outline" className="bg-gradient-primary text-white border-0">
                {job.matchScore}% Match
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium mb-2">Why it's a great fit:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {job.reasons.map((reason, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Skills to highlight:</p>
              <div className="flex flex-wrap gap-2">
                {job.skillsToHighlight.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <Button 
              className="w-full gap-2 mt-2"
              onClick={() => navigate('/jobs')}
            >
              View Jobs
              <ExternalLink className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderLearningPaths = (paths: LearningPath[]) => (
    <div className="space-y-4">
      {paths.map((path, idx) => (
        <Card key={idx} className="glass-card border-accent/20 hover:border-accent/40 transition-all">
          <CardHeader>
            <CardTitle className="text-lg gradient-text">{path.title}</CardTitle>
            <div className="flex gap-2 mt-2">
              <Badge variant="outline">{path.difficulty}</Badge>
              <Badge variant="secondary">{path.duration}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium mb-2">Skills you'll gain:</p>
              <div className="flex flex-wrap gap-2">
                {path.skills.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Impact: </span>
              {path.impact}
            </p>
            <Button 
              className="w-full gap-2 mt-2"
              onClick={() => navigate('/learning')}
            >
              Explore Learning
              <ExternalLink className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderSkillRecommendations = (skills: SkillRecommendation[]) => (
    <div className="space-y-4">
      {skills.map((skill, idx) => (
        <Card key={idx} className="glass-card border-success/20 hover:border-success/40 transition-all">
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg gradient-text">{skill.name}</CardTitle>
              <Badge 
                variant={skill.priority === 'High' ? 'default' : 'secondary'}
                className={skill.priority === 'High' ? 'bg-gradient-primary text-white border-0' : ''}
              >
                {skill.priority} Priority
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Market Demand</p>
                <p className="font-medium">{skill.demand}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Learn via</p>
                <p className="font-medium">{skill.resourceType}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground pt-2">
              <span className="font-medium text-foreground">Benefit: </span>
              {skill.benefit}
            </p>
            <Button 
              className="w-full gap-2 mt-2"
              onClick={() => navigate('/skills')}
            >
              Develop Skills
              <ExternalLink className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <Card className="glass-card border-primary/30">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-2xl gradient-text">
              <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              AI-Powered Recommendations
            </CardTitle>
            <CardDescription className="mt-2">
              Personalized suggestions based on your profile and goals
            </CardDescription>
          </div>
          {recommendations && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchRecommendations(activeType)}
              disabled={loading}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={activeType === 'jobs' ? 'default' : 'outline'}
            size="sm"
            onClick={() => fetchRecommendations('jobs')}
            disabled={loading}
            className={activeType === 'jobs' ? 'bg-gradient-primary text-white' : ''}
          >
            <Target className="h-4 w-4 mr-2" />
            Job Matches
          </Button>
          <Button
            variant={activeType === 'learning' ? 'default' : 'outline'}
            size="sm"
            onClick={() => fetchRecommendations('learning')}
            disabled={loading}
            className={activeType === 'learning' ? 'bg-gradient-accent text-white' : ''}
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Learning Paths
          </Button>
          <Button
            variant={activeType === 'skills' ? 'default' : 'outline'}
            size="sm"
            onClick={() => fetchRecommendations('skills')}
            disabled={loading}
            className={activeType === 'skills' ? 'bg-gradient-success text-white' : ''}
          >
            <TrendingUp className="h-4 w-4 mr-2" />
            Skill Development
          </Button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
              <p className="text-sm text-muted-foreground">
                Generating personalized recommendations...
              </p>
            </div>
          </div>
        )}

        {!loading && !recommendations && (
          <div className="text-center py-12 space-y-4">
            <div className="h-20 w-20 rounded-full bg-gradient-primary/10 flex items-center justify-center mx-auto">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Get AI-Powered Insights</h3>
              <p className="text-sm text-muted-foreground">
                Click any category above to receive personalized recommendations
              </p>
            </div>
          </div>
        )}

        {!loading && recommendations && (
          <div>
            {activeType === 'jobs' && recommendations.jobs && renderJobRecommendations(recommendations.jobs)}
            {activeType === 'learning' && recommendations.learningPaths && renderLearningPaths(recommendations.learningPaths)}
            {activeType === 'skills' && recommendations.skills && renderSkillRecommendations(recommendations.skills)}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
