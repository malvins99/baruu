import { db } from '../firebase';
import { collection, addDoc, getDocs, doc, setDoc } from 'firebase/firestore';
import { restaurants, offers } from '../data/restaurants';
import { useState } from 'react';
import { Loader2, Database, CheckCircle, AlertCircle } from 'lucide-react';

const Seed = () => {
    const [status, setStatus] = useState('idle'); // idle, seeding, success, error
    const [message, setMessage] = useState('');

    const seedData = async () => {
        setStatus('seeding');
        setMessage('Uploading restaurants and menu items...');
        try {
            // Upload Restaurants
            for (const restaurant of restaurants) {
                // We use setDoc with a custom ID if we want, or addDoc for auto-ID
                // For this demo, I'll use IDs 1, 2, 3 as document IDs for simplicity
                const { id, ...rest } = restaurant;
                await setDoc(doc(db, "restaurants", id.toString()), rest);
            }

            setMessage('Uploading offers...');
            for (const offer of offers) {
                const { id, ...rest } = offer;
                await setDoc(doc(db, "offers", id.toString()), rest);
            }

            setStatus('success');
            setMessage('Database seeded successfully! You can now browse the app.');
        } catch (error) {
            console.error("Error seeding data:", error);
            setStatus('error');
            setMessage(`Failed to seed database: ${error.message}`);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-100 text-center">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Database className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-3xl font-black text-secondary mb-4">Database Setup</h1>
                <p className="text-gray-500 mb-8 font-medium">To see the food items, we need to upload the initial dummy data to your Firebase Firestore.</p>

                {status === 'idle' && (
                    <button
                        onClick={seedData}
                        className="w-full btn-primary py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2"
                    >
                        Seed Database Now
                    </button>
                )}

                {status === 'seeding' && (
                    <div className="flex flex-col items-center gap-4">
                        <Loader2 className="w-8 h-8 text-primary animate-spin" />
                        <p className="text-primary font-bold">{message}</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center gap-4">
                        <div className="bg-green-100 p-4 rounded-full">
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <p className="text-green-600 font-bold">{message}</p>
                        <a href="/" className="btn-primary w-full mt-4 py-4 rounded-2xl font-black text-lg">Go to Home</a>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center gap-4">
                        <div className="bg-red-100 p-4 rounded-full">
                            <AlertCircle className="w-8 h-8 text-red-500" />
                        </div>
                        <p className="text-red-600 font-bold">{message}</p>
                        <button
                            onClick={seedData}
                            className="btn-primary w-full mt-4 py-4 rounded-2xl font-black text-lg"
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Seed;
