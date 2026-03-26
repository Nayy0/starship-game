import Basket from "./basket";
import Egg from "./egg";
import Rocket from "./rocket";
export default class Game {

   static INCR=100;
   static DECR=500;

   constructor(canvas) {
      this.canvas = canvas;
      this.context=this.canvas.getContext("2d");
      this.player=new Basket(this.canvas.width/2-Basket.WIDTH/2,this.canvas.height/2-Basket.HEIGHT/2);
      this.eggs=[];
      this.rockets=[];
      this.score=0;
      this.animation=null;
      this.timer=null;
      this.life=3;

   }

   /** donne accès au canvas correspondant à la zone de jeu */
   

   keyDownActionHandler(event){
      //if (this.player!=null){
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
               break;
            case "ArrowDown":
            case "Down":
               this.player.keyManager.downPressed();
               break;
            default : return;
         }
         event.preventDefault();
      //}
   }

   keyUpActionHandler(event) {
      //if (this.player!=null){
         switch (event.key) {
            case "ArrowLeft":
            case "Left":
               this.player.keyManager.leftReleased();
               break;
            case "ArrowRight":
            case "Right":
               this.player.keyManager.rightReleased();
               break;
            case "ArrowUp":
            case "Up":
               this.player.keyManager.upReleased();
               break;
            case "ArrowDown":
            case "Down":
               this.player.keyManager.downReleased();
               break;
            default : return;
            }
            event.preventDefault();
         //}
   }


   animate(){
      console.log("roro2");
      this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
      this.player.handleMoveKeys();
      this.player.draw(this.context);
      
      this.player.move(this.canvas);
      this.rockets.forEach( elt=>elt.move(this.canvas));
      this.rockets=this.rockets.filter(elt=>!elt.isOut);
      this.eggs.forEach(elt=>elt.move(this.canvas));
      
      this.eggs=this.eggs.filter(elt=>!elt.isOut);
      this.eggs.forEach(elt=>{
         if (elt.collisionWith(this.player)){
            this.increaseScore();
         }
         });
      this.eggs=this.eggs.filter(elt=>!elt.collisionWith(this.player));
      this.eggs=this.eggs.filter(elt=>!elt.collisionWithArray(this.rockets));
      this.rockets.forEach(elt=>{
         if(elt.collisionWith(this.player)){
            this.decreaseScore();
            elt.isDestroyed=true;

         }
      });
      this.rockets=this.rockets.filter(elt=>!elt.isDestroyed);
      this.eggs.forEach(elt=>elt.draw(this.context));
      this.rockets.forEach(elt=>elt.draw(this.context));
      if (this.life!=0){
         this.animation=window.requestAnimationFrame(this.animate.bind(this));
      }else{
         this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
      }
   }



   startAndStop(){
    if(this.animation!=null && this.life!=0){
      window.cancelAnimationFrame(this.animation);
      this.animation=null;
      clearInterval(this.timer);
    }else if (this.animation==null && this.life!=0){
      this.timer=setInterval(() => {
         if(Math.random()<0.75){   
            this.eggs.push(new Egg(Math.abs(Math.floor(Math.random()*(this.canvas.width+1)-Egg.WIDTH)),-Egg.HEIGHT));
         }
         if(Math.random()<0.5){
            this.rockets.push(new Rocket(-Rocket.WIDTH,Math.floor(Math.random()*(this.canvas.height-Rocket.HEIGHT))));
         }
      },1000);
      this.animate();

    }else if (this.life==0){
      this.reset();
      this.timer=setInterval(() => {
         if(Math.random()<0.75){   
            this.eggs.push(new Egg(Math.floor(Math.random()*(this.canvas.width-Egg.WIDTH)),-Egg.HEIGHT));
         }
         if(Math.random()<0.5){
            this.rockets.push(new Rocket(-Rocket.WIDTH,Math.floor(Math.random()*(this.canvas.height-Rocket.HEIGHT))));
         }
      },1000);
      this.animate();
    }
  }

   increaseScore(){
      this.score=this.score+Game.INCR;
      document.getElementById("score").innerText=this.score;
   }

   decreaseScore(){
      this.score=this.score-Game.DECR;
      document.getElementById("score").innerText=this.score;
      if(this.life>1){
         let rocket=document.getElementById('life-'+this.life.toString());
         rocket.remove();
         this.life--;
      }
      else{
         let rocket=document.getElementById("life-1");
         rocket.remove();
         this.life--;
         window.cancelAnimationFrame(this.animation);
         this.animation=null;
         clearInterval(this.timer);
         this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
         

         window.alert("No lifes remaining, your score is "+this.score);
      }
   }

   reset(){
      this.player=new Basket(this.canvas.width/2-Basket.WIDTH/2,this.canvas.height/2-Basket.HEIGHT/2);
      this.eggs=[];
      this.rockets=[];
      this.score=0;
      this.animation=null;
      this.timer=null;
      this.life=3;
      document.getElementById("score").innerText=this.score;
      let lifes=document.getElementById("lifes");
      for(let i=1;i<=3;i++){
         let life_image=document.createElement("img");
         life_image.setAttribute("src","images/rocket128-vertical.png");
         life_image.setAttribute("id","life-"+i);
         lifes.appendChild(life_image);
      }
      
   }
}



