import { Api } from "../api";
import express, { Express, Request, Response } from "express";
import listEndpoints from "express-list-endpoints";

export class ApiExpresss implements Api {

    private constructor(private readonly app: Express) {}

    public static build(): ApiExpresss {
        const app = express();
        app.use(express.json());
        return new ApiExpresss(app);
    }

    public addGetRoute(path: string, handler: (req: Request, res: Response) => Promise<void>): void {
        this.app.get(path, (req, res) => handler(req, res).catch(this.handleError(res)));
    }

    public addPostRoute(path: string, handler: (req: Request, res: Response) => Promise<void>): void {
        this.app.post(path, (req, res) => handler(req, res).catch(this.handleError(res)));
    }

    public start(port: number): void {
        this.app.listen(port, () => {
            console.log(`Server running on port ${port}`);
            this.printRoutes();
        });
    }

    private printRoutes(): void {
        const endpoints = listEndpoints(this.app);
        if (endpoints.length === 0) {
            console.log("Nenhuma rota registrada ainda.");
            return;
        }

        const formatted = endpoints.map(e => ({
            path: e.path,
            methods: e.methods.join(", ")
        }));

        console.table(formatted);
    }

    private handleError(res: Response) {
        return (err: unknown) => {
            console.error("Erro na rota:", err);
            res.status(500).json({ error: "Internal server error" });
        };
    }
}
