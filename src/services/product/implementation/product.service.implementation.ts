import { Product } from './../../../entities/product';
import { ProductRepository } from './../../../repositories/product/product.repository';
import { BuyOutputDTO, CreateOutputDTO, ListOutputDTO, ProductService, SellOutputDTO } from './../product.service';


export class ProductServiceImplemantation implements ProductService {
    private constructor(readonly repository: ProductRepository){}

    public static build(repository: ProductRepository){
        return new ProductServiceImplemantation(repository);
    }

    public async create(name: string, price: number): Promise<CreateOutputDTO>{
        const aProduct = Product.create(name, price);

        await this.repository.save(aProduct);

        const output: CreateOutputDTO = {
            id: aProduct.id,
            balance: aProduct.quantity,
        };

        return output;
    }

    public async sell(id: string, amount: number): Promise<SellOutputDTO> {
        const aProdut = await this.repository.find(id);

        if(!aProdut){
            throw new Error("O produto " + id + " não foi encontrado");
        }

        aProdut.sell(amount);

        await this.repository.update(aProdut);

        const output: SellOutputDTO = {
            id: aProdut.id,
            balance: aProdut.quantity
        }

        return output;
    }

    public async buy(id: string, amount: number): Promise<BuyOutputDTO> {
        const aProdut = await this.repository.find(id);

        if(!aProdut){
            throw new Error("O produto " + id + " não foi encontrado");
        }

        aProdut.buy(amount);

        await this.repository.update(aProdut);

        const output: BuyOutputDTO = {
            id: aProdut.id,
            balance: aProdut.quantity
        }

        return output;
    }

    public async list(): Promise<ListOutputDTO> {
        const aProducts = await this.repository.list();

        const products = aProducts.map((p) => {
            return {
                id: p.id,
                name: p.name,
                price: p.price,
                balance: p.quantity,
            };
        });

        const output: ListOutputDTO = {
            products,
        };

        return output;
    }

}