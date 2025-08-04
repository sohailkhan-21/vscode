class aeroplane{
    constructor (starting,destination,time_arrival,time_depart,passenger_name){
        this.starting=starting;
        this.destination=destination;
        this.time_arrival=time_arrival;
        this.time_depart=time_depart;
        this.passenger_name=passenger_name;
    }
    output_print ()
    {console.log(`Your flight start from ${this.starting}  and destination is ${this.destination}  \n You will be takeoff by ${this.time_arrival}  and and dropped by ${this.time_depart} \n  Thankyou mr and mrs ${this.passenger_name} for choosing Qatar airlines have safe journey \n`)
    }
}
const input_mssg = new aeroplane("Hyderabad","Tamil nadu","12:00 pm","1:30 pm","John ");

const input_mssg1 = new aeroplane("Chennai","Delhi","03:00 pm","5:30 pm","Martin");
input_mssg.output_print();

input_mssg1.output_print();