import Basket from "./basket";
export default class Game {

   canvas;
   context;

   constructor(canvas) {
      this.canvas = canvas;
      this.context=this.canvas.getContext("2d");
      this.player=new Basket(50,50);
      this.eggs=[];
      this.rockets=[];
      this.score=0;
      this.animation=null;
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   

   keyDownActionHandler(event){
      switch(event.key){
         case "ArrowLeft":
         case"Left":
            this.player.keyManager.leftPressed();
            break;
         case "ArrowRight":
         case"Left":
            this.player.keyManager.rightPressed();
            break;
         case "ArrowUp":
         case "Up":
            this.player.keyManager.upPressed();
         case "ArrowDown":
         case "Down":
            this.player.keyManager.upPressed();
         default : return;
      }
      event.preventDefault();
   }
   


   animate(){
      this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
      this.player.handleMoveKeys();
      this.player.move(this.canvas);
      this.player.draw(this.context);
      //this.rockets.forEach( elt=>elt.move(this.canvas));
      //this.eggs.forEach(elt=>elt.move(this.canvas));
      //getsion des collision
      this.animation=window.requestAnimationFrame(this.animate.bind(this));
   }

   startAndStop(){
    if(this.animation!=null){
      window.cancelAnimationFrame(this.animation);
      this.animation=null;
    }else{
      this.animate();
    }
  }

   increaseScore(){
      this.score=this.score+100;
   }

   decreaseScore(){
      this.score=this.score-500;
   }
}



