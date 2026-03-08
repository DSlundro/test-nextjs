

export class Settings {

    static get baseUrl() {
        return process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
    }

    static get apiUrl() {
        return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';
    }
}