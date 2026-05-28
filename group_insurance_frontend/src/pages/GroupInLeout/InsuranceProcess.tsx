import React from 'react';

const InsuranceProcess: React.FC = () => {
    return (
        <section className="py-2 mb-8 text-center">
            <div>
                <p className="text-green-500 font-semibold tracking-wide uppercase mb-3">
                    How We Work
                </p>
                <h2 className="text-3xl md:text-4xl font-bold leading-snug text-[#113a5f] mb-4">
                    From First Call to Last Claim – <span className="font-extrabold">We’re With You at Every Step</span>
                </h2>
                <p className="text-lg text-[#3d4f5c] max-w-3xl mx-auto">
                    We believe insurance should be simple, transparent, and people-first.
                    That’s why our proven 4-step journey ensures that every organization —
                    from SMEs to large corporates — experiences a smooth process with zero
                    confusion, maximum value, and long-term peace of mind.
                </p>
            </div>
        </section>
    );
};

export default InsuranceProcess;