import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
                *{
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            <footer className=" mt-32 px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm text-slate-500 bg-white pt-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">

                    {/* Brand Section */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2">
                            <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text">
                                Socialora
                            </span>
                        </Link>

                        <p className="text-sm mt-6">
                            Socialora is a modern social-media marketplace where you can
                            buy & sell social accounts, build trust, and grow your digital presence
                            with confidence.
                        </p>
                    </div>

                    {/* Company Section */}
                    <div className="flex flex-col lg:items-center lg:justify-center">
                        <div className="flex flex-col text-sm space-y-2.5">
                            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>

                            <Link className="hover:text-slate-600 transition" to="/about">
                                About Us
                            </Link>

                            <Link className="hover:text-slate-600 transition" to="/careers">
                                Careers
                                <span className="text-xs text-white bg-indigo-600 rounded-md ml-2 px-2 py-1">
                                    We’re hiring!
                                </span>
                            </Link>

                            <Link className="hover:text-slate-600 transition" to="/contact">
                                Contact Us
                            </Link>

                            <Link className="hover:text-slate-600 transition" to="/privacy-policy">
                                Privacy Policy
                            </Link>
                        </div>
                    </div>

                    {/* Newsletter Section */}
                    <div>
                        <h2 className="font-semibold text-gray-800 mb-5">
                            Subscribe to our newsletter
                        </h2>
                        <div className="text-sm space-y-6 max-w-sm">
                            <p>
                                Get marketplace tips, growth strategies, and platform updates
                                delivered weekly to your inbox.
                            </p>

                            <div className="flex items-center justify-center gap-2 p-2 rounded-md bg-indigo-50">
                                <input
                                    className="focus:ring-2 bg-white ring-indigo-600 outline-none w-full max-w-64 py-2 rounded px-2"
                                    type="email"
                                    placeholder="Enter your email"
                                />
                                <button className="bg-indigo-600 px-4 py-2 text-white rounded">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="py-4 text-center border-t mt-6 border-slate-200">
                    Copyright © {new Date().getFullYear()}
                    <Link to="/" className="text-indigo-600 ml-1">Socialora</Link>
                    . All Rights Reserved.
                </p>
            </footer>
        </>
    )
}

export default Footer
