
import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useProducts } from '../context/ProductContext';
import AnimatedSection from '../components/AnimatedSection';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgegrvde';

type FormState = {
    name: string;
    company: string;
    email: string;
    phone: string;
    message: string;
    honeypot: string; // For spam protection
};

export default function RequestQuotePage() {
    const [searchParams] = useSearchParams();
    const { products } = useProducts();

    const [formState, setFormState] = useState<FormState>({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: '',
        honeypot: '',
    });

    const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [selectedProductName, setSelectedProductName] = useState<string | null>(null);

    useEffect(() => {
        const productId = searchParams.get('product');
        if (productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                setSelectedProductName(product.name);
                setFormState(prev => ({
                    ...prev,
                    message: `I'm interested in getting a quote for: ${product.name}.\n\n`
                }));
            }
        }
    }, [searchParams, products]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (formState.honeypot) {
            console.log('Spam detected.');
            return;
        }

        setSubmissionStatus('submitting');
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { honeypot, ...formData } = formState;

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, _subject: `Quote Request for ${selectedProductName || 'General Inquiry'}` }),
            });
            if (response.ok) {
                setSubmissionStatus('success');
            } else {
                setSubmissionStatus('error');
            }
        } catch (error) {
            console.error(error);
            setSubmissionStatus('error');
        }
    };

    const formFields = [
        { name: 'name', label: 'Full Name', type: 'text', required: true, autoComplete: 'name' },
        { name: 'company', label: 'Company Name', type: 'text', required: false, autoComplete: 'organization' },
        { name: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
        { name: 'phone', label: 'Phone Number', type: 'tel', required: false, autoComplete: 'tel' },
    ];

    return (
        <>
            <Helmet>
                <title>Request a Quote | Tape India</title>
                <meta name="description" content="Get a personalized quote for your industrial tape needs. Fill out our form, and our experts will get back to you with pricing and information." />
                <link rel="canonical" href="https://delightful-panda-036f75.netlify.app/request-quote" />
            </Helmet>
            <main className="bg-brand-gray py-16 md:py-24">
                <div className="container mx-auto px-5 lg:px-8">
                    <AnimatedSection>
                        <div className="text-center mb-12">
                            <h1 className="font-extrabold">Request a Quote</h1>
                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                                Tell us about your project, and our adhesive experts will provide a customized quote to meet your needs.
                            </p>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection className="delay-100">
                        <div className="max-w-4xl mx-auto bg-white p-8 md:p-10 rounded-lg shadow-lg">
                            {submissionStatus === 'success' ? (
                                <div className="text-center py-10">
                                    <i className="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
                                    <h2 className="text-2xl font-bold text-brand-blue-dark">Thank You!</h2>
                                    <p className="text-gray-600 mt-2 mb-6">Your quote request has been sent successfully. Our team will review it and get back to you shortly.</p>
                                    <Link to="/products" className="font-semibold text-brand-accent hover:text-brand-accent-dark transition-colors group">
                                        Continue Browsing Products <span className="transition-transform duration-300 inline-block group-hover:translate-x-1">&rarr;</span>
                                    </Link>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {formFields.map(field => (
                                            <div key={field.name}>
                                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                                                    {field.label}{field.required && <span className="text-red-500">*</span>}
                                                </label>
                                                <input
                                                    type={field.type}
                                                    id={field.name}
                                                    name={field.name}
                                                    value={formState[field.name as keyof Omit<FormState, 'honeypot'|'message'>]}
                                                    onChange={handleChange}
                                                    autoComplete={field.autoComplete}
                                                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                                                    required={field.required}
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Honeypot field for spam */}
                                    <input type="text" name="honeypot" value={formState.honeypot} onChange={handleChange} className="hidden" aria-hidden="true" tabIndex={-1} />

                                    <div className="mt-6">
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                            Message / Product Requirements<span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={6}
                                            value={formState.message}
                                            onChange={handleChange}
                                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                                            required
                                            placeholder="Please describe your application, required dimensions, quantity, and any other specifications."
                                        ></textarea>
                                    </div>

                                    <div className="mt-8 text-center">
                                        <button
                                            type="submit"
                                            disabled={submissionStatus === 'submitting'}
                                            className="bg-brand-yellow text-brand-blue-dark font-bold py-3 px-12 rounded-lg text-lg hover:bg-yellow-400 transition-colors transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                        >
                                            {submissionStatus === 'submitting' ? 'Submitting...' : 'Send Request'}
                                        </button>
                                        {submissionStatus === 'error' && (
                                            <p className="text-red-500 text-sm mt-4">Sorry, there was an error sending your message. Please try again or contact us directly.</p>
                                        )}
                                    </div>
                                </form>
                            )}
                        </div>
                    </AnimatedSection>
                </div>
            </main>
        </>
    );
}