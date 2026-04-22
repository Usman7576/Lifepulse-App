import React, { useEffect, useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api from '../utils/axiosInstance';
import { questions } from '../data/questions';

function ResultsPage() {
    const [scores, setScores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await api.get('/survey/me');
                if (res.data && res.data.answers) {
                    calculateScores(res.data.answers);
                } else {
                    setLoading(false);
                }
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchResults();
    }, []);

    const calculateScores = (answers) => {
        // Group questions by category
        const categorizedData = {};
        
        questions.forEach(q => {
            if (!categorizedData[q.category]) {
                categorizedData[q.category] = { total: 0, count: 0 };
            }
            if (answers[q.id] !== undefined) {
                // normalize score to 0-100% simply based on index or position roughly
                // Since data types vary aggressively, we just assign a arbitrary weight based on their answer values for demonstration
                let normalized = 50; 
                if (q.type === 'slider' || q.type === 'range') {
                   let maxDist = q.max - q.min || 1;
                   normalized = ((answers[q.id] - (q.min||0)) / maxDist) * 100;
                } else if (q.type === 'emoji-scale' || q.type === 'image-choice' || q.type === 'mcq') {
                   let opts = q.options?.length || 5;
                   normalized = ((answers[q.id]) / (opts - 1)) * 100;
                }
                
                categorizedData[q.category].total += normalized;
                categorizedData[q.category].count += 1;
            }
        });

        const formatted = Object.keys(categorizedData).map(cat => ({
            subject: cat,
            A: categorizedData[cat].count > 0 ? Math.round(categorizedData[cat].total / categorizedData[cat].count) : 0,
            fullMark: 100,
        }));

        setScores(formatted);
        setLoading(false);
    };

    if (loading) return <div>Loading results...</div>;

    if (scores.length === 0) return (
        <div className="page-container" style={{ textAlign:'center' }}>
            <h2>No Results Found</h2>
            <p>Please complete your survey first.</p>
        </div>
    );

    return (
        <div className="page-container">
            <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Your LifePulse Analysis</h1>
            
            <div className="question-card" style={{ height: '400px', display:'flex', justifyContent:'center', alignItems:'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={scores}>
                        <PolarGrid stroke="rgba(255,255,255,0.2)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#f8fafc', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Score" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                        <Tooltip contentStyle={{ backgroundColor:'#1e293b', border:'none', borderRadius:'8px' }}/>
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div className="question-card" style={{ height: '300px', marginTop: '2rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scores} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="subject" stroke="#f8fafc" />
                        <YAxis stroke="#f8fafc" domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor:'#1e293b', border:'none', borderRadius:'8px' }} />
                        <Bar dataKey="A" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <a href="/survey" className="btn btn-primary">Update Answers</a>
            </div>
        </div>
    );
}

export default ResultsPage;
