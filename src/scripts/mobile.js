export default class Mobile{

    constructor(x,y,deltaX=0,deltaY=0,imageSource){
        this.x=x;
        this.y=y;
        this.deltaX=deltaX;
        this.deltaY=deltaY;
        this.image = this.#createImage(imageSource);
    }

    #createImage(imageSource) {
	  const newImg = new Image();
  	    newImg.src = imageSource;
  	    return newImg;
    }

    draw(context){
        context.drawImage(this.image,this.x,this.y);
    }

    move(canvas){
        this.x=this.x+this.deltaX;
        this.y=this.deltaY+this.y;
    }
}

