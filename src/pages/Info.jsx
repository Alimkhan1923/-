import React, { useEffect, useState } from "react";
import styles from "./info.module.css"
import { useTranslation } from 'react-i18next';

import { CiHeart } from "react-icons/ci";
import { FaBalanceScaleRight } from "react-icons/fa";
import { IoFlagSharp } from "react-icons/io5";


const Info = () => {
    const { t, i18n } = useTranslation();
    const [language, setLanguage] = useState();

    const cards = [
        {
            name: "Mercedes-Benz / V220",
            title: "Mercedes-Benz",
            img: "/Benz.png"
        },
    ]
    return (
        <div>
            {cards.map((card, index) => {
                return (
                    <div className={styles.container} key={index}>
                        <h3>{card.name}</h3>
                        <h4>{card.title}</h4>
                        <div className={styles.btns}>
                            <button><CiHeart /> {t("addtofavorites")}</button>
                            <button><FaBalanceScaleRight /> {t("Compare")}</button>
                            <button><IoFlagSharp /> {t("report")}</button>
                        </div>
                        <div className={styles.content}>
                            <div className={styles.contLeft}>
                                <img src={card.img} alt="" />
                                <div className={styles.togglesImg}>
                                    <button>1</button>
                                    <button>2</button>
                                    <button>3</button>
                                    <button>4</button>
                                    <button>5</button>
                                    <button>6</button>
                                    <button>7</button>
                                    <button>8</button>
                                    <button>9</button>
                                </div>
                                <div className={styles.updates}>
                                    <h3>{t("update")}: 06.09..2024</h3>
                                    <h3>{t("views")}: 1412</h3>
                                    <h3>{t("numberOb")}: 8736946</h3>
                                </div>
                            </div>

                            <div className={styles.contRight}>
                                <h3>12 000 000 ₽</h3>
                                <tr></tr>
                                <div className={styles.btns1}>
                                    <button>
                                        <h5>{t("showNum")}</h5>
                                        <p>8 958 XXX-XX-XX</p>
                                    </button>
                                    <button>
                                        <h5>{t("messageSaler")}</h5>
                                        <p>{t("minut")}</p>
                                    </button>
                                    <button>
                                        <h5>{t("barter")}</h5>
                                        <p>{t("kv")}</p>
                                    </button>
                                </div>
                                <div className={styles.serega}>
                                    <span></span>
                                    <div styleName={styles.name}>
                                        <h4>Серега</h4>
                                        <p>{t("private")}</p>
                                    </div>
                                </div>
                                <div className={styles.more}>
                                    <button>{t("3ob")}</button>
                                    <button>{t("sub")}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Info