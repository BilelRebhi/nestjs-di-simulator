import { Injectable } from '@nestjs/common';
import { PowerService } from 'src/power/power.service';

@Injectable()
export class CpuService {
    private watts:number;
    constructor(private powerservice:PowerService)
    {  
    }
    compute(a:number,b:number){
        console.log("drawing 10 watts of power from powerservice ");
        this.powerservice.supplyPower(10);
        return a+b;
    }
}
