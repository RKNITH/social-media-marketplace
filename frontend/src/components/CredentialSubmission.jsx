import { useAuth } from '@clerk/clerk-react';
import { CirclePlus, X } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux';
import api from '../configs/axios';
import { getAllUserListings } from '../app/features/listingSlice';

const CredentialSubmission = ({ onClose, listing }) => {

    const { getToken } = useAuth()
    const dispatch = useDispatch()

    const [newField, setNewField] = useState("");
    const [credential, setCredential] = useState([
        { type: "email", name: "Email", value: "" },
        { type: "password", name: "Password", value: "" },
    ]);

    const handleAddField = () => {
        const name = newField.trim();
        if (!name) return toast("Please enter a field name");

        setCredential((prev) => [
            ...prev,
            { type: "text", name, value: "" }
        ]);

        setNewField("");
    };

    const handleSubmission = async (e) => {
        e.preventDefault();
        try {
            // check if there is at least one field
            if (credential.length === 0) {
                return toast.error("Please add at least one credential field");
            }

            //  check all fields are filled
            for (const cred of credential) {
                if (!cred.value) {
                    return toast.error(`Please fill in the ${cred.name} field`)
                }
            }
            const confirm = window.confirm('Credential will be verified & changed post submission. Are you sure you want to submit?')
            if (!confirm) return;

            const token = await getToken()
            const { data } = await api.post('/api/listing/add-credential', { credential, listingId: listing.id }, { headers: { Authorization: `Bearer ${token}` } })
            toast.success(data.message)
            dispatch(getAllUserListings({ getToken }))
            onClose()

        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || error.message)


        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg h-screen sm:h-[380px] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white p-4 flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg truncate">{listing?.title}</h3>
                        <p className="text-sm opacity-90">
                            Adding credentials for <span className="font-medium">{listing?.username}</span> on {listing?.platform}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="ml-4 p-1 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmission}
                    className="flex flex-col items-start gap-4 p-4 overflow-y-auto"
                >
                    {/* Credential Fields */}
                    {credential.map((cred, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-[2fr_3fr_1fr] items-center gap-2"
                        >
                            <label className="text-sm font-medium text-gray-800">
                                {cred.name}
                            </label>

                            <input
                                type={cred.type}
                                value={cred.value}
                                onChange={(e) =>
                                    setCredential((prev) =>
                                        prev.map((c, i) =>
                                            i === index
                                                ? { ...c, value: e.target.value }
                                                : c
                                        )
                                    )
                                }
                                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded outline-indigo-400"
                            />

                            <X
                                onClick={() =>
                                    setCredential((prev) =>
                                        prev.filter((_, i) => i !== index)
                                    )
                                }
                                className="w-5 h-5 text-gray-500 hover:text-gray-700 cursor-pointer"
                            />
                        </div>
                    ))}

                    {/* Add Custom Field */}
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={newField}
                            onChange={(e) => setNewField(e.target.value)}
                            placeholder="Field name..."
                            className="outline-none border-b border-gray-200 px-1 py-1 text-sm"
                        />

                        <button
                            onClick={handleAddField}
                            type="button"
                            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
                        >
                            <CirclePlus className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 mt-4 rounded-md text-sm"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CredentialSubmission;
