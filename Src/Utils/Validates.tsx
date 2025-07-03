export const Validates = {
    isEmpty: (value: string): boolean => {
        return value.trim() === '';
    },
    isEmail: (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    isNotText: (value: string): boolean => {
        const textRegex = /^[a-zA-Z]+$/;
        return !textRegex.test(value);
    },
    isValidPhoneNumber: (phone: string): boolean => {
        const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format
        return phoneRegex.test(phone);
    },
    isValidUrl: (url: string): boolean => {
        const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;
        return urlRegex.test(url);
    },
    isValidDate: (date: string): boolean => {
        const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/; // MM/DD/YYYY format
        return dateRegex.test(date);
    }  
}