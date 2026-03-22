import Mobile from "./mobile";
import blueEggImgSrc from "./assets/images/blue-egg.png";
import yellowEggImgSrc from "./assets/images/yellow-egg.png";
import greenEggImgSrc from "./assets/images/green-egg.png";


export default class Egg extends Mobile{

    static tab_img=[blueEggImgSrc,yellowEggImgSrc,greenEggImgSrc];

    constructor(x,y){
        super(x,y,0,4,tab_img[Math.floor(Math.random()*3)]);
    }

    draw(context){
        context.drawImage(this.image,this.x,this.y);
    }


}