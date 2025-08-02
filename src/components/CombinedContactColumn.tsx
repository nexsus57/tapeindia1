
import { useState, type FormEvent, type ChangeEvent } from 'react';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgegrvde';

export default function CombinedContactColumn() {
    const [formState, setFormState] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        honeypot: '', // Spam protection
    });
    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!formState.email || !formState.name) {
            alert('Please fill in your name and email.');
            return;
        }
        if (formState.honeypot) {
            console.log("Spam detected!");
            return;
        }

        setSubmissionStatus('submitting');
        const { honeypot, ...formData } = formState;

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, source: 'Footer Enquiry Form' }),
            });

            if (response.ok) {
                setSubmissionStatus('success');
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error(error);
            setSubmissionStatus('error');
        }
    };

    return (
        <div>
            <h4 className="text-xl font-semibold text-white mb-6 border-b-2 border-brand-yellow pb-2 inline-block">
                Quick Enquiry
            </h4>

            {submissionStatus === 'success' ? (
                <div className="bg-green-500/10 text-green-300 p-4 rounded-md">
                    <p className="font-semibold">Thank you!</p>
                    <p className="text-sm">Your enquiry has been sent. We'll be in touch soon.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                    <input type="text" name="honeypot" className="hidden" value={formState.honeypot} onChange={handleFormChange} />
                    
                    <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleFormChange}
                        placeholder="Name*"
                        required
                        className="w-full bg-brand-blue-dark p-3 text-white border border-white/20 rounded-md placeholder-gray-400 focus:ring-2 focus:ring-brand-yellow focus:border-brand-yellow outline-none transition"
                        aria-label="Name"
                    />
                    <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleFormChange}
                        placeholder="E-mail*"
                        required
                        className="w-full bg-brand-blue-dark p-3 text-white border border-white/20 rounded-md placeholder-gray-400 focus:ring-2 focus:ring-brand-yellow focus:border-brand-yellow outline-none transition"
                        aria-label="E-mail"
                    />
                    <input
                        type="tel"
                        name="phone"
                        value={formState.phone}
                        onChange={handleFormChange}
                        placeholder="Phone Number"
                        className="w-full bg-brand-blue-dark p-3 text-white border border-white/20 rounded-md placeholder-gray-400 focus:ring-2 focus:ring-brand-yellow focus:border-brand-yellow outline-none transition"
                        aria-label="Phone Number"
                    />
                    <button
                        type="submit"
                        disabled={submissionStatus === 'submitting'}
                        className="w-full bg-brand-yellow text-brand-blue-dark font-bold py-3 px-4 rounded-md hover:bg-yellow-400 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        {submissionStatus === 'submitting' ? 'Submitting...' : 'Submit'}
                    </button>
                    {submissionStatus === 'error' && (
                        <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                    )}
                </form>
            )}

            <div className="space-y-6 mt-8 border-t border-white/10 pt-8">
                <div className="flex items-start">
                    <i className="fas fa-map-marker-alt text-brand-yellow w-5 text-center mt-1 mr-4 flex-shrink-0"></i>
                    <p className="text-gray-300">SHA KUNDANMAL MISRIMAL, #52, Narayana Mudali Street, Sowcarpet, Chennai - 600 079</p>
                </div>
                <div className="flex items-start">
                    <i className="fas fa-phone-alt text-brand-yellow w-5 text-center mt-1 mr-4 flex-shrink-0"></i>
                    <div>
                        <a href="tel:+919840647096" className="text-gray-300 hover:text-white transition-colors">+91-9840647096</a>, <a href="tel:+919841137052" className="text-gray-300 hover:text-white transition-colors">9841137052</a>
                    </div>
                </div>
                <div className="flex items-start">
                    <i className="fas fa-envelope text-brand-yellow w-5 text-center mt-1 mr-4 flex-shrink-0"></i>
                    <a href="mailto:Tapeindia@yahoo.com" className="text-gray-300 hover:text-white transition-colors">Tapeindia@yahoo.com</a>
                </div>
            </div>
        </div>
    );
}