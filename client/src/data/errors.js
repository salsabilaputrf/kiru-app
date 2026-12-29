/** Error seragam. Bentuk `response` meniru Axios agar hook lama tetap bekerja. */
export class DataError extends Error {
    constructor(status, message) {
        super(message);
        this.name = 'DataError';
        this.status = status;
        this.response = { status, data: { success: false, message } };
    }
}

export const fail = (status, message) => {
    throw new DataError(status, message);
};