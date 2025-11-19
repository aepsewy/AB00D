import { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { X, Plus, MessageSquare, Loader2, Trash2 } from "lucide-react";

export default function HistoryPanel({ onNewChat, onLoadSession, onClose, preferences }) {
    const [sessions, setSessions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {
        setIsLoading(true);
        const fetchedSessions = await base44.entities.ChatSession.list("-created_date", 50);
        setSessions(fetchedSessions);
        setIsLoading(false);
    };

    const handleDelete = async (e, sessionId) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this chat?")) {
            try {
                await base44.entities.ChatSession.delete(sessionId);
                setSessions(prev => prev.filter(s => s.id !== sessionId));
            } catch (error) {
                console.error("Failed to delete session:", error);
            }
        }
    };

    return (
        <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 h-full w-full max-w-sm bg-white/5 backdrop-blur-xl border-r border-white/10 shadow-2xl p-6 z-50 flex flex-col"
            style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
            >
            <div className="flex justify-between items-center mb-6">
                <h2 
                    className={`text-2xl font-bold ${preferences?.useTextGradient ? 'gradient-text' : ''}`}
                    style={!preferences?.useTextGradient ? { color: 'var(--color-primary)' } : {}}
                >
                    Chat History
                </h2>
                <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-white/10">
                    <X className="h-6 w-6" style={{ color: 'var(--color-text-secondary)' }} />
                </Button>
            </div>

            <Button
                className="w-full mb-6"
                onClick={onNewChat}
                style={{
                    backgroundColor: 'var(--color-primary)',
                    color: '#000'
                }}
            >
                <Plus className="mr-2 h-4 w-4" />
                New Chat
            </Button>

            <div className="flex-1 overflow-y-auto -mr-6 pr-6 space-y-2">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <Loader2 className="h-8 w-8 animate-spin" style={{ color: 'var(--color-primary)' }} />
                    </div>
                ) : sessions.length === 0 ? (
                    <div className="text-center pt-10" style={{ color: 'var(--color-text-secondary)' }}>
                        No saved chats.
                    </div>
                ) : (
                    sessions.map(session => (
                        <div
                            key={session.id}
                            className="w-full text-left p-3 rounded-lg hover:bg-white/5 transition-colors flex items-start gap-3 group border border-transparent hover:border-white/10"
                        >
                            <button
                                onClick={() => onLoadSession(session.id)}
                                className="flex-1 flex items-start gap-3 text-left"
                            >
                                <MessageSquare className="h-4 w-4 mt-1 flex-shrink-0" style={{ color: 'var(--color-primary)' }} />
                                <div className="flex-1">
                                    <p className="font-medium truncate" style={{ color: 'var(--color-text)' }}>{session.title}</p>
                                    <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                                        {new Date(session.created_date).toLocaleString()}
                                    </p>
                                </div>
                            </button>
                            <button
                                onClick={(e) => handleDelete(e, session.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
                                title="Delete chat"
                            >
                                <Trash2 className="h-4 w-4 text-red-400" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </motion.div>
    );
}