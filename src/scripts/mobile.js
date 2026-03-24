export default class Mobile{

    constructor(x,y,deltaX=0,deltaY=0,imageSource,width,height){
        this.x=x;
        this.y=y;
        this.deltaX=deltaX;
        this.deltaY=deltaY;
        this.image = this.#createImage(imageSource);
        this.width=width;
        this.height=height;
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

    collisionWith(obstacle){
        return (this.x < obstacle.x + obstacle.width) && (this.x + this.width > obstacle.x) && (this.y < obstacle.y + obstacle.height) && (this.y + this.height > obstacle.y);
    }

    collisionWithArray(array){
        let bools=array.map(elt=>this.collisionWith(elt));
        for(let i in bools){
            if(bools[i]==true){
                return true;
            }
        }
        return false;
    }
}

