import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-dark-300 border-t border-white/5 py-10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Logo ya Name Section */}
                    <div className="text-xl font-bold text-white">
                        Shubham<span className="text-purple">.</span>
                    </div>

                    {/* Copyright Section */}
                    <p className="text-gray-400 text-sm">
                        © 2026 Created By <span className="text-white font-medium hover:text-purple transition-colors cursor-default">Shubham Sharma</span>. All rights reserved.
                    </p>

                    {/* Back to Top or Small Links (Optional) */}
                    <div className="text-gray-500 text-sm flex gap-4">
                        <span className="hover:text-purple cursor-pointer transition-colors">Privacy</span>
                        <span className="hover:text-purple cursor-pointer transition-colors">Terms</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer