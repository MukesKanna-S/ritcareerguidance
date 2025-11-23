export type Activity = {
    action: string;
    timestamp: number;
    icon: 'FileText' | 'Briefcase' | 'CheckCircle2' | 'TrendingUp' | 'Mail';
};

export const addActivity = (action: string, icon: Activity['icon']) => {
    if (typeof window === 'undefined') return;

    try {
        const existing = JSON.parse(localStorage.getItem('recentActivities') || '[]');
        const newActivity: Activity = {
            action,
            timestamp: Date.now(),
            icon
        };

        // Add new activity to the beginning
        const updated = [newActivity, ...existing].slice(0, 10); // Keep last 10
        localStorage.setItem('recentActivities', JSON.stringify(updated));

        // Trigger storage event for other tabs/components
        window.dispatchEvent(new Event('activityUpdated'));
    } catch (error) {
        console.error('Failed to update recent activity:', error);
    }
};

export const getRecentActivities = (): Activity[] => {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem('recentActivities') || '[]');
    } catch {
        return [];
    }
};
