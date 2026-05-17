import React, { useEffect, useState } from "react";
import styles from "./header.module.css";

import { FaMessage } from "react-icons/fa6";
import { RiHotelLine } from "react-icons/ri";
import { TiSpanner } from "react-icons/ti";

import { FaHeart, FaChevronDown, FaCarAlt, FaChevronRight } from "react-icons/fa";
import { CiSquarePlus } from "react-icons/ci";
import { TbListSearch } from "react-icons/tb";
import { useTranslation } from "react-i18next";
import { FiSearch } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState();
  const navigate = useNavigate();

  const [modal, setModal] = useState(false);
  useEffect(() => {
    modal
      ? document.querySelector("main").classList.add("noScroll")
      : document.querySelector("main").classList.remove("noScroll");
  }, [modal]);

  const [catalog, setCatalog] = useState("cars");

  const texts = [
    {
      id: 1,
      avto: t("avto"),
    },
    {
      id: 2,
      nedv: t("nedv"),
    },
    {
      id: 3,
      help: t("help"),
    },
    {
      id: 4,
      tech: t("tech"),
    },
    {
      id: 5,
      reg: t("reg"),
    },
    {
      id: 6,
      ob: t("ob"),
    },
    {
      id: 7,
      all: t("all"),
    },
    {
      id: 8,
      search: t("search"),
    },
    {
      id: 9,
      salon: t("salon"),
    },
    {
      id: 10,
      ar: t("ar"),
    },
    {
      id: 11,
      acs: t("acs"),
    },
  ];
  const categories = {
    cars: {
      category: t("ts"),
      link: "/",
      items: [
        {
          type: "cars",
          typeC: []
        },
        {
          type: "motorcycles",
          typeC: [
            "atv",
            "karting",
            "quadBikes",
            "scooters",
            "motorcyclesItem",
            "snowmobiles"
          ]
        },
        {
          type: "trucks",
          typeC: [
            "trucksItem",
            "agriculture",
            "truckTractors",
            "trailers",
            "excavators",
            "more11"
          ]
        },
        {
          type: "rentSpecialEquipment",
          typeC: []
        },
        {
          type: "waterTransport",
          typeC: [
            "boats",
            "jetSkis",
            "yachts",
            "motorBoats"
          ]
        },
        {
          type: "sparePartsAndAccessories",
          typeC: [
            "spareParts",
            "tiresAndWheels",
            "audioVideo"
          ]
        }
      ]
    },
    realEstate: {
      category: t("header.realEstate"),
      link: "/",
      items: [
         {
          type: "cars",
          typeC: []
        },
        {
          type: "motorcycles",
          typeC: [
            "atv",
            "karting",
            "quadBikes",
            "scooters",
            "motorcyclesItem",
            "snowmobiles"
          ]
        },
        {
          type: "trucks",
          typeC: [
            "trucksItem",
            "agriculture",
            "truckTractors",
            "trailers",
            "excavators",
            "more11"
          ]
        },
        {
          type: "rentSpecialEquipment",
          typeC: []
        },
        {
          type: "waterTransport",
          typeC: [
            "boats",
            "jetSkis",
            "yachts",
            "motorBoats"
          ]
        },
        {
          type: "sparePartsAndAccessories",
          typeC: [
            "spareParts",
            "tiresAndWheels",
            "audioVideo"
          ]
        }
      ]
    },
    acs: {
      category: t("acs"),
      link: "/",
      items: [
         {
          type: "cars",
          typeC: []
        },
        {
          type: "motorcycles",
          typeC: [
            "atv",
            "karting",
            "quadBikes",
            "scooters",
            "motorcyclesItem",
            "snowmobiles"
          ]
        },
        {
          type: "trucks",
          typeC: [
            "trucksItem",
            "agriculture",
            "truckTractors",
            "trailers",
            "excavators",
            "more11"
          ]
        },
        {
          type: "rentSpecialEquipment",
          typeC: []
        },
        {
          type: "waterTransport",
          typeC: [
            "boats",
            "jetSkis",
            "yachts",
            "motorBoats"
          ]
        },
        {
          type: "sparePartsAndAccessories",
          typeC: [
            "spareParts",
            "tiresAndWheels",
            "audioVideo"
          ]
        }
      ]
    }
  }
  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);
  return (
    <header className={styles.header} key={texts.id}>
      <nav className={styles.nav}>
        <div className={styles.btns}>
          <button onClick={() => navigate("/")}>{t("avto")}</button>
          <button>{t("nedv")}</button>
        </div>
        <div className={styles.links}>
          <button>{t("help")}</button>
          <p>
            {t("tech")}: <a href="#">(012) 505-77-55</a>
          </p>
          <button className={styles.message}>
            <FaMessage />
          </button>
          <button className={styles.fav}>
            <FaHeart />
          </button>
          <select
            onChange={(e) => setLanguage(e.target.value)}
            className={styles.lang}
          >
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <a href="">{t("reg")}</a>
          <button className={styles.podat}>
            <CiSquarePlus />
            {t("ob")}
          </button>
        </div>
      </nav>
      <div className={styles.headerDown}>
        <h3>LOGO</h3>
        <div className={styles.links1}>
          <button onClick={() => setModal(!modal)}>
            <TbListSearch />
            {t("all")}
          </button>
          <button onClick={() => navigate("/gay")}>{t("search")}</button>
          <button>{t("salon")}</button>
          <button>{t("ar")}</button>
          <button>{t("acs")}</button>
        </div>
        <div className={styles.input}>
          <input type="text" placeholder="Поиск" />
          <button>
            <FiSearch />
          </button>
        </div>
      </div>
      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.category}>
              <button className={catalog === "cars" ? styles.active : ""} onClick={() => setCatalog("cars")}><FaCarAlt />{t("ts")}<FaChevronRight /></button>
              <button className={catalog === "realEstate" ? styles.active : ""} onClick={() => setCatalog("realEstate")}><RiHotelLine />{t("nedv")}<FaChevronRight /></button>
              <button className={catalog === "acs" ? styles.active : ""} onClick={() => setCatalog("acs")}><TiSpanner />{t("acs")}<FaChevronRight /></button>
            </div>
            <div className={styles.linksList}>

              <h3>{t(`${categories[catalog].category}`)}</h3>
              <p></p>
              <div className={styles.podCategoties}>
                {categories[catalog].items.map(item => {
                  return (
                    <div className={styles.categoriesType} key={item.type}>
                      <h3>{t(`header.${item.type}`)}<FaChevronRight /></h3>
                      {item.typeC.map(type => {
                        return (
                          <button className={styles.btn}>{t(`header.${type}`)}</button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
export default Header;
