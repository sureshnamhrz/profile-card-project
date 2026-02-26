import smim from   'profile-card-project/src/assets/abc.jfif';
import classes from './Carditem.module.css';
export default function CardItem(){
    return(
        <div className={classes.card}>
        <div className={classes.header}>
            <img className={classes.avatar} scr={smim} alt="profile avatar" />
            <div className={classes.userinfo}>
                <h2 className={classes.name}>Sureshna Maharjan</h2>
                <p className={classes.role}>Frontend developer</p>
            </div>
        </div>

        <div className={classes.details}>
            <div className={classes.detailItem} >
                <span className={classes.lable}>Email:</span>
                <span>Sureshnmhrz13@gmail.com</span>
            </div>
 
            <div className={classes.detailItem} >
                <span className={classes.lable}>Location:</span>
                <span>Kathmandu,Nepal</span>
            </div>
            
             
            <div className={classes.detailItem} >
                <span className={classes.lable}>Experience:</span>
                <span>3 years</span>
            </div>
            
        </div>
        <button className={classes.button}>View More</button>
        
        </div>
      
    );
}