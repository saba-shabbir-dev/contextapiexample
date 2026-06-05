import React from 'react'

export default function Card() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="/">
                <img className="p-8 rounded-t-lg" src="data:image/jpeg;base64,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" alt="product_image1" />
            </a>
            <div className="px-5 pb-5">
                <a href="/">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport 126666
                    </h5>
                </a>
                <div className="flex items-center mt-2.5 mb-5">
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-gray-200 dark:text-gray-600"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ml-3">
                        4.0
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">$499</span>
                    <a
                        href="/"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                        Add to cart
                    </a>
                </div>
            </div>
        </div>
    );
}
