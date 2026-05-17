import React from 'react';
import styles from "./main.module.css"
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from "react-router-dom";

function Main() {
    const navigate = useNavigate();

    const { t, i18n } = useTranslation();

    const cars = [
        { // car 1
            id: 1,
            images: "/bmw.png",
            header: t("car")
        },
        { // car 2
            id: 2,
            images: "/fura.png",
            header: t("fura")
        },
        { // car 3
            id: 3,
            images: "/moto.png",
            header: t("moto")
        },
        {
            id: 4,
            images: "/vodo.png",
            header: t("vodo")
        },
        {
            id: 5,
            images: "/trak.png",
            header: t("trak")
        },
        {
            id: 6,
            images: "/kol.png",
            header: t("acs")
        },
        {
            id: 7,
            images: "/nedv.png",
            header: t("nedv")
        },


    ]
    const heroTitles = [
        {
            id: 1,
            h3: t("h3")
        }
    ]

    const cards = [
        {
            id: 1,
            mark: "Mercedes-Benz",
            content: t("baku"),
            img: "/Benz.png",
        },

        {
            id: 2,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 3,
            content: t("baku"),
            mark: "Mercedes-Benz",
            img: "/sonata.png "
        },
        {
            id: 4,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 5,
            mark: "Mercedes-Benz",
            content: t("baku"),
            img: "/Benz.png"
        },

        {
            id: 6,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 7,
            content: t("baku"),
            mark: "Mercedes-Benz",
            img: "/sonata.png "
        },
        {
            id: 8,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 9,
            mark: "Mercedes-Benz",
            content: t("baku"),
            img: "/Benz.png"
        },

        {
            id: 10,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 11,
            content: t("baku"),
            mark: "Mercedes-Benz",
            img: "/sonata.png "
        },
        {
            id: 12,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 13,
            mark: "Mercedes-Benz",
            content: t("baku"),
            img: "/Benz.png"
        },

        {
            id: 14,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
        {
            id: 15,
            content: t("baku"),
            mark: "Mercedes-Benz",
            img: "/sonata.png "
        },
        {
            id: 16,
            content: t("baku"),
            mark: "Mercedes-Benz V-Class",
            img: "/vClass.png"
        },
    ]
    return (
        <div className={styles.container}>
            <div className={styles.cars}>
                {cars.map((car) => (
                    <div key={car.id} className={styles.car}>
                        <h3>{car.header}</h3>
                        <img src={car.images} alt="" />
                    </div>
                ))}
            </div>
            <div className={styles.hero}>
                {heroTitles.map((heroTitle) => (
                    <h3 key={heroTitle.id}>{heroTitle.h3}</h3>
                ))}
                <div className={styles.heroContainer}>
                    {cards.map(card => (
                        <div className={styles.cards} key={card.id}>
                            <div key={card.id} className={styles.card} onClick={() => navigate("/info")}>
                                <img src={card.img} alt="" />
                                <div className={styles.content}>
                                    <h2>{card.mark}</h2>
                                    <h3 className={styles.price}>12 000 000 ₽</h3>
                                    <h4>2024 г, 3.5л, 10 000км</h4>
                                    <p>{card.content}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
}
export default Main