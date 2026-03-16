import Mobile from "./mobile"
import basketImgSrc from './assets/images/basket.png';

import KeyManager from "./keyManager";

export default class Basket extends Mobile{
    constructor(x,y,delatX=0,deltaY=0){
        super(x,y,delatX=0,deltaY=0,basketImgSrc);
        this.keyManager=new KeyManager();
    }
    
    draw(context){
        context.drawImage(this.image,this.x,this.y);
    }

    moveLeft() {              
   this.deltaX =  - 10;   // le déplacement se fera vers la gauche, par pas de 10px
    }
    moveRight() {
    this.deltaX =  + 10;   // le déplacement se fera vers la droite, par pas de 10px
    }

    moveUp(){
        this.deltaY=-10;
    }

    moveDown(){
        this.deltaY=+10;
    }
    stopMoving() {
        this.deltaX = 0;
    }
    move(box) {              // déplace sans sortir des limites de *box*
    this.x = Math.max(0, Math.min(box.width - this.width, this.x + this.deltaX));
    }
    handleMoveKeys() {
    this.stopMoving();    // on réinitialise les déplacements
    if (this.keyManager.left)  // touche flèche gauche pressée ?
        this.moveLeft();
    if (this.keyManager.right) // touche flèche droite pressée ?
        this.moveRight();
    if(this.keyManager.up)
        this.moveUp();
    if(this.keyManager.down)
        this.moveDown();
    }
}

