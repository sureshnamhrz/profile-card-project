import CardItem from "./CardItem";
import classes from "./CardList.module.css";
import useavatarImg from "../../assets/images/pp.png";
import useavatar from "../../assets/images/abc.jfif";

export default function CardList() {
  return (
    <div className={classes.listContainer}>
      <CardItem
        name="Sureshna Maharjan"
        avatarImg={useavatarImg}
        location="Kalimati"
        role="Fronend Developer"
        experience="3 years"
        Email="Sureshna@gmail.com"
      />
      <CardItem
        name="Jigyasha"
        avatarImg={useavatar}
        location="Nhyokha"
        role="Fronend Developer"
        experience="2 years"
        Email="jigyasha@gmail.com"
      />
      <CardItem
        name="Anuska"
        avatarImg={useavatarImg}
        location="Ason"
        role="  Developer"
        experience="3 years"
        Email="Anuska@gmail.com"
      />
      <CardItem
        name="Ritu"
        avatarImg={useavatarImg}
        location="Kalimati"
        role="Fronend Developer"
        experience="3 years"
        Email="Sureshna@gmail.com"
      />
    </div>
  );
}
