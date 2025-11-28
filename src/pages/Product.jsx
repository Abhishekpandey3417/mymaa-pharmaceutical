import { useParams } from "react-router-dom"
import { useEffect } from "react"
import Navbar from "../components/Navbar/Navbar"
import Footer from "../components/Footer/Footer"
import CureIq from "../components/CureIq/CureIq"
import MyCarno from "../components/MyCarno/MyCarno"
import Myomega from "../components/Myomega/Myomega"
import MymaavSyp from "../components/MymaavSyp/MymaavSyp"
import Myoglobin from "../components/Myoglobin/Myoglobin"
import Myzyme from "../components/Myzyme/Myzyme"
import MymaavCap from "../components/MymaavCap/MymaavCap"
import Entrocure24 from "../components/Entrocure24/Entrocure24"
import MynerveCd3 from "../components/MynerveCd3/MynerveCd3"
import GynaecologistProduct from "../components/Gynecologist/Gynaecologist"
import PediatricProduct from "../components/Pediatric/Pediatric"
import NeurologyProduct from "../components/Neurology/Neurology"
// import MymaavGold from "../components/MymaavGold/MymaavGold"
import HepaGr8 from "../components/HepaGr8/HepaGr8"
import MyoglobinF from "../components/MyoglobinF/MyoglobinF"
import Platigood from "../components/Platigood/Platigood"
import Wombcure from "../components/Wombcure/Wombcure"
import MyCarnoPlusTab from "../components/MyCarnoPlusTab/MyCarnoPlusTab"
import KidicobSyrup from "../components/KidicobSyrup/KidicobSyrup"
import MymaaVGoldF from "../components/MymaaVGoldF/MymaaVGoldF"
import GoodHep from "../components/GoodHep/GoodHep"
import Mynadom from "../components/Mynadom/Mynadom"
import MymaaVGoldM from "../components/MymaaVGoldM/MymaaVGoldM"
import CalcobD3 from "../components/CalcobD3/CalcobD3"
import EntrocureJunior from "../components/EntrocureJunior/EntrocureJunior"
import MymaaSure from "../components/MymaaSure/MymaaSure"
import MyoglobinFDrop from "../components/MyoglobinFDrop/MyoglobinFDrop"
import Cuflose from "../components/Cuflose/Cuflose"
import MymaaVForte from "../components/MymaaVForte/MymaaVForte"
import MarrowD from "../components/MarrowD/MarrowD"


function Product() {
    const param = useParams()
    const name = param.name

    useEffect(() => {
        window.scrollTo(0, 0)
    })

    return (
        <>
            <Navbar />
            <main>
                {name === "cureIq" && <CureIq />}
                {name === "mycarnoPlus" && <MyCarno />}
                {name === "myOmega" && <Myomega />}
                {name === "mymaaVsyp" && <MymaavSyp />}
                {name === "myoglobin" && <Myoglobin />}
                {name === "myzyme" && <Myzyme />}
                {name === "mymaaVcaps" && <MymaavCap />}
                {name === "entrocure24" && <Entrocure24 />}
                {name === "mynerveCd3" && <MynerveCd3 />}
                {/* {name === "mymaavGold" && <MymaavGold />} */}
                {name === "gynaecologist" && <GynaecologistProduct/>}
                {name === "pediatric" && <PediatricProduct/>}
                {name === "neurology" && <NeurologyProduct/>}
                {name === "hepaGr8" && <HepaGr8 />}
                {name === "myoglobinF" && <MyoglobinF />}
                {name === "platigood" && <Platigood />}
                {name === "wombcure" && <Wombcure />}
                {name === "mycarnoPlusTablets" && <MyCarnoPlusTab />}
                {name === "kidicob-syrup" && <KidicobSyrup />}
                {name === "mymaa-v-gold-f" && <MymaaVGoldF />}
                {name === "goodhep" && <GoodHep />}
                {name === "mynadom" && <Mynadom />}
                {name === "mymaa-v-gold-m" && <MymaaVGoldM />}
                {name === "calcob-d3" && <CalcobD3 />}
                {name === "entrocure-junior" && <EntrocureJunior />}
                {name === "mymaa-sure" && <MymaaSure />}
                {name === "myoglobin-f-drop" && <MyoglobinFDrop />}
                {name === "cuflose" && <Cuflose />}
                {name === "mymaa-v-forte" && <MymaaVForte />}
                {name === "marrow-d" && <MarrowD />}
            </main>
            <Footer />
        </>
    )
}

export default Product
