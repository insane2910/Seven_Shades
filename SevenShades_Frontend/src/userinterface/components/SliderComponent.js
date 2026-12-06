
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { serverURL } from "../../services/FetchDjangoApiService";

export default function SliderComponent(props) {
  var settings = {
    dots: true,
    infinite: true,
    
    autoplay:true,
    autoplaySpeed:3000,
    slidesToShow: 1,
    slidesToScroll: 1
  };
  var data=props.data 
  const showSlider=()=>{
   return data.filter(item=>item).map((item)=>{
    return <div key={item}><img src={`${serverURL}/static/${item}`} style={{width:'100%',aspectRatio:'1920/504',objectFit:'cover'}}/></div>
   })

  }
  return (
    <div style={{width:'100%'}}>
    <Slider {...settings}>
       {showSlider()}
    </Slider>
    </div>
  );
}