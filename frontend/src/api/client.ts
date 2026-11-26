import type { Project, ContactMessage } from '../types';

// Use environment variable if available, otherwise fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : 'http://localhost:5162/api';

export const getProjects = async (): Promise<Project[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/projects`, { signal: AbortSignal.timeout(12000) });
        if (!response.ok) {
            throw new Error('Failed to fetch projects');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching projects:', error);
        return [];
    }
};

export const sendContactMessage = async (message: ContactMessage): Promise<boolean> => {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(message),
            signal: AbortSignal.timeout(12000),
        });
        return response.ok;
    } catch (error) {
        console.error('Error sending message:', error);
        return false;
    }
};
