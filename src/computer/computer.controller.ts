import { Controller, Get } from '@nestjs/common';
import { DiskService } from 'src/disk/disk.service';
import { CpuService } from 'src/cpu/cpu.service';

@Controller('computer')
export class ComputerController {
    constructor(private diskservice:DiskService,private cpuservice:CpuService) {}
    @Get()
    run(){
        return { 
            cpu: this.cpuservice.compute(5,78),
            disk: this.diskservice.getData()
        };
    }

}
