import { useAuth } from '@clerk/clerk-react';
import { X } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import api from '../configs/axios';
import { getAllUserListings } from '../app/features/listingSlice';

const WithdrawalModal = ({ onClose }) => {

    const { getToken } = useAuth()
    const dispatch = useDispatch()

    const [amount, setAmount] = useState("");
    const [account, setAccount] = useState([
        { type: "text", name: "Account Holder Name", value: "" },
        { type: "text", name: "Bank Name", value: "" },
        { type: "number", name: "Account Number", value: "" },
        { type: "text", name: "Account Type", value: "" },
        { type: "text", name: "SWIFT", value: "" },
        { type: "text", name: "Branch", value: "" },
    ]);

    const handleSubmission = async (e) => {
        e.preventDefault();
        try {
            //  check if there is at least one field
            if (account.length === 0) {
                return toast.error('Please add at least one account field');
            }

            //  check all fields are filled
            for (const field of account) {
                if (!field.value) {
                    return toast.error(`Please fill in the ${field.name} field`);
                }
            }

            const confirm = window.confirm('Are you sure you want to apply for withdrawal?')
            if (!confirm) return;

            const token = await getToken()
            const { data } = await api.post('/api/listing/withdraw', { account, amount: parseInt(amount) }, { headers: { Authorization: `Bearer ${token}` } })

            toast.success(data.message)
            dispatch(getAllUserListings({ getToken }))
            onClose()
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || error.message)

        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">

            {/* Modal Box */}
            <div className="bg-white w-full max-w-lg rounded-lg shadow-lg overflow-hidden">

                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white p-4 flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Withdraw Funds</h3>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmission}
                    className="p-4 flex flex-col gap-4 max-h-[70vh] overflow-y-auto"
                >

                    {/* Amount */}
                    <div className="grid grid-cols-[2fr_3fr] items-center gap-2">
                        <label className="text-sm font-medium text-gray-800">
                            Amount
                        </label>
                        <input
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            type="number"
                            className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded outline-indigo-400"
                            required
                        />
                    </div>

                    {/* Account Fields */}
                    {account.map((field, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-[2fr_3fr] items-center gap-2"
                        >
                            <label className="text-sm font-medium text-gray-800">
                                {field.name}
                            </label>

                            <input
                                type={field.type}
                                value={field.value}
                                onChange={(e) =>
                                    setAccount((prev) =>
                                        prev.map((c, i) =>
                                            i === index ? { ...c, value: e.target.value } : c
                                        )
                                    )
                                }
                                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded outline-indigo-400"
                            />
                        </div>
                    ))}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md mt-3"
                    >
                        Apply for Withdrawal
                    </button>

                </form>
            </div>
        </div>
    );
};

export default WithdrawalModal;
