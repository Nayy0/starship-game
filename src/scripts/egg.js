import Mobile from "./mobile";
import blueEggImgSrc from "./assets/images/blue-egg.png";
import yellowEggImgSrc from "./assets/images/yellow-egg.png";
import greenEggImgSrc from "./assets/images/green-egg.png";


export default class Egg extends Mobile{

    static tab_img=[blueEggImgSrc,yellowEggImgSrc,greenEggImgSrc];
    static HEIGHT=83;
    static WIDTH=64;

    constructor(x){
        super(x,-Egg.HEIGHT,0,4,tab_img[Math.floor(Math.random()*tab_img.size())]);
        this.isOut=false;
    }

    draw(context){
        context.drawImage(this.image,this.x,this.y);
    }

    move(canvas){
        this.x=this.x+this.deltaX;
        this.y=this.deltaY+this.y;
        if (this.y>=canvas.height){
            this.isOut=true;
        }
    }

    isOut(){
        return this.isOut;
    }

}