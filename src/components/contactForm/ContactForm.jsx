
import { useState } from "react";

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        contactMe: "email",
        isAccess: true
    });

    const [error, setError] = useState({
        name: "",
        email: "",
        message: "",
        contactMe: "",
        isAccess: "",
        phone: ""
    });

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

        setError(prev => ({
            ...prev,
            [name]: ""
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const newErrors = {
            name: "",
            email: "",
            message: "",
            contactMe: "",
            isAccess: "",
            phone: ""
        };

        if (!formData.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        }

        setError(newErrors);

        if (newErrors.name || newErrors.email) {
            return;
        }

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            contactMe: "email",
            isAccess: true
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8 mt-10 mb-10"
        >
            <h2 className="text-2xl sm:text-3xl font-bakbak text-[#4C2304] mt-5 mb-6">
                Contact Us
            </h2>

            <div className="flex flex-col lg:flex-row items-start justify-center gap-6 lg:gap-8 w-full max-w-5xl">

                <div className="flex flex-col gap-4 w-full lg:w-1/2">

                    <div className="w-full">
                        <input
                            className="rounded-3xl h-11 px-4 w-full bg-[#D3C6B1] text-[#4C2304] outline-none"
                            name="name"
                            type="text"
                            placeholder="Type your name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {error.name && (
                            <p className="text-red-600 text-sm mt-1">
                                {error.name}
                            </p>
                        )}
                    </div>

                    <div className="w-full">
                        <input
                            className="rounded-3xl h-11 px-4 w-full bg-[#D3C6B1] text-[#4C2304] outline-none"
                            type="email"
                            name="email"
                            placeholder="Type your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {error.email && (
                            <p className="text-red-600 text-sm mt-1">
                                {error.email}
                            </p>
                        )}
                    </div>

                    <input
                        className="rounded-3xl h-11 px-4 w-full bg-[#D3C6B1] text-[#4C2304] outline-none"
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        placeholder="+374-xx-xx-xx-xx"
                        onChange={handleChange}
                    />

                    <select
                        className="rounded-3xl h-11 px-4 w-full bg-[#D3C6B1] text-[#4C2304] outline-none"
                        name="contactMe"
                        value={formData.contactMe}
                        onChange={handleChange}
                    >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                    </select>

                    <label className="flex items-center gap-2 text-[#4C2304] text-sm sm:text-base">
                        <input
                            type="checkbox"
                            name="isAccess"
                            onChange={handleChange}
                            checked={formData.isAccess}
                        />
                        Access ...
                    </label>

                    <button
                        type="submit"
                        className="bg-[#4C2304] text-[#D3C6B1] border border-[#4C2304] rounded-xl h-11 w-full hover:bg-[#D3C6B1] hover:text-[#4C2304] transition-colors"
                    >
                        Submit
                    </button>
                </div>

                
                <div className="w-full lg:w-1/2">
                    <textarea
                        name="message"
                        className="border border-[#55351d] rounded-2xl p-4 w-full h-40 sm:h-48 lg:h-64 resize-y text-[#4C2304] outline-none"
                        placeholder="Type your message..."
                        value={formData.message}
                        onChange={handleChange}
                    />
                </div>

            </div>
        </form>
    );
}

export default ContactForm;
