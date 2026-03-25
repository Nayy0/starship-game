import Mobile from "./mobile";
import rocketImgSrc from "./assets/images/rocket.png";

export default class Rocket extends Mobile{

    static WIDTH=107;
    static HEIGHT=38;

    constructor(x,y){
        super(x,y,6,0,rocketImgSrc,Rocket.WIDTH,Rocket.HEIGHT);
        this.isOut=false;
        this.isDestroyed=false;
    }

    move(canvas){
        this.x=this.x+this.deltaX;
        this.y=this.deltaY+this.y;
        if (this.x>=canvas.width){
            this.isOut=true;
        }
    }
}