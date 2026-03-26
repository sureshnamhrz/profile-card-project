import Card from "./Card.jsx";
import classes from "./CardItem.module.css";
export default function CardItem({
  name,
  avatarImg,
  Email,
  location,
  experience,
  role,
}) {
  return (
    <Card>
      <div className={classes.header}>
        <img className={classes.avatar} src={avatarImg} alt="profile avatar" />
        <div className={classes.userinfo}>
          <h2 className={classes.name}>{name}</h2>
          <p className={classes.role}>{role}</p>
        </div>
      </div>

      <div className={classes.details}>
        <div className={classes.detailItem}>
          <span className={classes.lable}>Email:</span>
          <span>{Email}</span>
        </div>

        <div className={classes.detailItem}>
          <span className={classes.lable}>Location:</span>
          <span>{location}</span>
        </div>

        <div className={classes.detailItem}>
          <span className={classes.lable}>Experience:</span>
          <span>{experience}</span>
        </div>
      </div>
      <button className={classes.button}>View More</button>
    </Card>
  );
}
