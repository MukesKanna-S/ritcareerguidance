# Frontend Wiring Examples

This document shows how to wire existing frontend components to the new API endpoints.

## Example: Jobs Page

### Before (localStorage only):
```typescript
const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<number>>(new Set());

const toggleBookmark = (jobId: number) => {
  setBookmarkedJobs((prev) => {
    const newSet = new Set(prev);
    if (newSet.has(jobId)) {
      newSet.delete(jobId);
    } else {
      newSet.add(jobId);
    }
    return newSet;
  });
  localStorage.setItem("bookmarkedJobs", JSON.stringify(Array.from(bookmarkedJobs)));
};
```

### After (API + localStorage fallback):
```typescript
const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<number>>(new Set());
const [loading, setLoading] = useState(false);

const toggleBookmark = async (jobId: number) => {
  setLoading(true);
  try {
    const response = await fetch('/api/jobs/bookmark', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobId }),
    });
    const data = await response.json();
    
    if (data.bookmarked) {
      setBookmarkedJobs(prev => new Set([...prev, jobId]));
      toast.success('Job bookmarked');
    } else {
      setBookmarkedJobs(prev => {
        const newSet = new Set(prev);
        newSet.delete(jobId);
        return newSet;
      });
      toast.success('Bookmark removed');
    }
    
    // Fallback to localStorage
    localStorage.setItem("bookmarkedJobs", JSON.stringify(Array.from(bookmarkedJobs)));
  } catch (error) {
    toast.error('Failed to update bookmark');
    // Fallback to localStorage
    const local = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");
    if (local.includes(jobId)) {
      setBookmarkedJobs(prev => {
        const newSet = new Set(prev);
        newSet.delete(jobId);
        return newSet;
      });
    } else {
      setBookmarkedJobs(prev => new Set([...prev, jobId]));
    }
  } finally {
    setLoading(false);
  }
};

// Load bookmarks on mount
useEffect(() => {
  const loadBookmarks = async () => {
    try {
      const response = await fetch('/api/jobs?bookmarked=true');
      const data = await response.json();
      setBookmarkedJobs(new Set(data.jobs.map((j: any) => j.id)));
    } catch {
      // Fallback to localStorage
      const saved = localStorage.getItem("bookmarkedJobs");
      if (saved) {
        setBookmarkedJobs(new Set(JSON.parse(saved)));
      }
    }
  };
  loadBookmarks();
}, []);
```

## Example: Profile Page

### Before:
```typescript
const handleSaveProfile = () => {
  localStorage.setItem("profileData", JSON.stringify(profileData));
  toast.success("Profile updated successfully!");
};
```

### After:
```typescript
const handleSaveProfile = async () => {
  setLoading(true);
  try {
    const response = await fetch('/api/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData),
    });
    
    if (!response.ok) throw new Error('Failed to save');
    
    const data = await response.json();
    toast.success("Profile updated successfully!");
    
    // Fallback to localStorage
    localStorage.setItem("profileData", JSON.stringify(profileData));
  } catch (error) {
    toast.error("Failed to save profile");
    // Fallback to localStorage
    localStorage.setItem("profileData", JSON.stringify(profileData));
  } finally {
    setLoading(false);
  }
};

// Load profile on mount
useEffect(() => {
  const loadProfile = async () => {
    try {
      const response = await fetch('/api/me');
      const data = await response.json();
      setProfileData(data);
    } catch {
      // Fallback to localStorage
      const saved = localStorage.getItem("profileData");
      if (saved) {
        setProfileData(JSON.parse(saved));
      }
    }
  };
  loadProfile();
}, []);
```

## Example: Cover Letter Generation

### Before:
```typescript
const handleGenerate = () => {
  setGenerated(true);
  // Static content
};
```

### After:
```typescript
const handleGenerate = async () => {
  if (!formData.company || !formData.position) {
    toast.error("Please fill in company name and position");
    return;
  }
  
  setLoading(true);
  try {
    const response = await fetch('/api/cover-letter/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobTitle: formData.position,
        company: formData.company,
        jobDesc: formData.jobDesc,
        tone: 'professional',
        resumeId: selectedResumeId, // Optional
      }),
    });
    
    if (!response.ok) throw new Error('Generation failed');
    
    const data = await response.json();
    setCoverLetter(data.coverLetter.content);
    setGenerated(true);
    setCoverLetterId(data.coverLetter.id);
    toast.success("Cover letter generated successfully!");
  } catch (error) {
    toast.error("Failed to generate cover letter");
  } finally {
    setLoading(false);
  }
};
```

## Example: Goals with Milestones

### Before:
```typescript
const toggleMilestone = (goalId: number, milestoneIndex: number) => {
  // Local state only
};
```

### After:
```typescript
const toggleMilestone = async (goalId: number, milestoneId: string, currentDone: boolean) => {
  try {
    const response = await fetch(`/api/goals/${goalId}/milestones`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        milestoneId,
        done: !currentDone,
      }),
    });
    
    const data = await response.json();
    // Update local state with server response
    setGoals(prev => prev.map(g => 
      g.id === goalId ? data.goal : g
    ));
    toast.success("Progress updated!");
  } catch (error) {
    toast.error("Failed to update milestone");
  }
};
```

## Example: India Localization

### Currency Formatting:
```typescript
import { formatSalaryRange, formatINR } from '@/lib/india-localization';

// In component:
<div className="flex items-center gap-2">
  <DollarSign className="h-4 w-4" />
  {formatSalaryRange(job.salaryMin, job.salaryMax)}
</div>
```

### Date Formatting:
```typescript
import { formatDateIST } from '@/lib/india-localization';

<span>Deadline: {formatDateIST(goal.deadline)}</span>
```

### Phone Validation:
```typescript
import { formatPhone, validateIndianPhone } from '@/lib/india-localization';

<Input 
  value={phone}
  onChange={(e) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
  }}
  onBlur={() => {
    if (!validateIndianPhone(phone)) {
      toast.error('Invalid Indian phone number');
    }
  }}
/>
```

## API Client Utility (Optional)

Create `lib/api.ts` for reusable API calls:

```typescript
const API_BASE = process.env.NEXT_PUBLIC_APP_URL || '';

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}/api${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

// Usage:
const jobs = await apiRequest<{ jobs: Job[] }>('/jobs?search=engineer');
const profile = await apiRequest<User>('/me');
```

