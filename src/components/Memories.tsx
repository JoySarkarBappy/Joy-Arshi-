import * as motion from 'motion/react-client';

const memories = [
  {
    id: 1,
    tag: "With you Jan",
    title: "Sweet Memories",
    desc: "Everything decided to witness our laughter.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR_wsN25HtPwuwf9Cj2fDIASztkvvSUwuDT0HoIUORUmxwxkPetd_xwssHx0Z6O7ieFDWV8Qx3f7BMtoGvGd4R_SBkkaTTDGbzUs-jtJ4UPBRntCqY8azx08suOG23uaKIY_8fyr7dGkJPl-Z4ZAwz0x6AHS5z4D3jBwnKHYjWuuRR0liyyHDvRuCCVUl2OwmyE9ZJ_lNUtchog1UB14F3Iuc91y6Rk-mndZLR4hT0D-RdBOC5U_G5SB13D10Ok0cmaR0",
    aspect: "aspect-video"
  },
  {
    id: 2,
    tag: "",
    title: "Intertwined",
    desc: "Finding home in the warmth of your hand.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeMtAXRpYUUzPw6LZHR5tNTvL8C0JmMe1d04UiJDqWIt8JMCdjpMTaTcuTpvJW3S7sinW_7XPit3KrX6DrLkWdkQNvA_ZUMo-grBY1AzhpI4Cqauw838rJ4bTl2mQ4V6g9f3iwx4-rKd_1Bl7arp8yNY-mRbEsOTUSz61j5BrdFJLw4vKBqmFeeNl88vU1FPvJnnABYSct1MSJ8PEd9RU-IG7A46hoUGo3rH7v4S67fIRRU5i5deAdkHxe3aLqSBD8oW0",
    aspect: "aspect-[721/1280]"
  },
  {
    id: 3,
    tag: "",
    title: "The way you came into my life",
    desc: "",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7TLL4dxt-XAgS2IS0M69AYfTFqURScSf-kLMjxKTa6WWnY_JNwgtmMFDRTjGGxG7CwzrMQbo5abptIhULmxl3nXGGV-82QSpOW78ksRfTwPfJQ5Y3cGjqWpPDBalDwqUxe5AkbW-MqPH5n3Vt4RSL67dgRg4VwX6gZMJt2vi_ILr3I8umf1JI12U2dggZEY09RfBDHozHLPrAbqkuciFTqBoMbI1gbN4D9nDAi1itZoCWPINVdJ_LIZt5mYrlsnTjU14",
    aspect: "aspect-square"
  },
  {
    id: 4,
    tag: "",
    title: "My Happy Place",
    desc: "Where I feel most at home.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEr2V5-PngxzhsdbDs3lxTRc60ZkgV26pM7AJfdXvPXXJR4n2tTX4bCKiW-el-wQJTEZ4ouXMH4PMcWRggHGBGLQwvy3ai4solbt3EOfbB7ZIJqcqug1kzR5h8fRBsdvuzAk5wb_6b6qmtK-eFFg9o4JBgX_lVDh_c4ijjk29hvchnZcVUrTinhdS6olDpeJxRUgmI3y74ixbAGpVcDywHaIbsUbv1k1Ny_DoeVmEQ2X5Wk3sGNHxBSwz2bFbgp3k1d38",
    aspect: "aspect-square"
  },
  {
    id: 5,
    tag: "",
    title: "Golden Horizons",
    desc: "Watching the day end and our forever begin.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK2ygNSQswAT0WIKtOXK0FwTc3tV2lbActHirfW9oiBT8uQTC5b9ZV7pBqfmO7N8BeUOmFydDC3CvnMnQTIKgvYrMQPg2i_roSsN62OcCYAUH3H0tdFMp3yTuXRTvrni4YBxJF-aCkAE7REQ1DIP866WC_mfXVhNL3K0R-IfMII3i3FUIWy_4KvrVzi8Np_DHjlUvD7ZjlmZY8BwrLx9IFpeL2syQtEaQcHAao6kF6v2mbkmY8LEEqwWzVnH2V50oezhw",
    aspect: "aspect-video"
  },
  {
    id: 6,
    tag: "",
    title: "WE hehe",
    desc: "Sun-kissed and smiling.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfjog44YTAwznUPTFPQTasccN9Ou7DQvy96dkJZKZjXbjkjOI9tYGITT8CdKxy6V4Iww8KH6AQj2xmXVOgme-IT4WcTUPC6jlgtOZ7hoq1kyos3eriJj8LxwgsuUmZQFo2DzI-VU3RiwZuPROtvMg0IulXtPmM4CZdBCnL7UNiplyVTDBVsN2AwvSA6j4prMD7qd1wEtkjAz4hhBw2U_u9vC6UsG65rSWFNVjIpyZrpsQY-XYKeXcv9QgFLE1wwic92wk",
    aspect: "aspect-square"
  },
  {
    id: 7,
    tag: "A Quiet Moment",
    title: "Under Grey Skies",
    desc: "Some skylines stay with you, wires and all.",
    img: "/images/minaret-pro-edit.jpg",
    aspect: "aspect-[3/4]"
  }
];

export default function Memories() {
  return (
    <section className="py-section px-gutter bg-surface" id="gallery">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
        >
          <div className="max-w-lg">
            <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-on-surface mb-2">Our Beautiful Moments</h2>
            <p className="text-on-surface-variant">Capturing the whispers of our shared journey, one heartbeat at a time.</p>
          </div>
          <div className="hidden md:block h-px flex-grow mx-8 bg-outline-variant/30 mb-4"></div>
        </motion.div>
        
        <div className="masonry-grid">
          {memories.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="masonry-item bg-surface-container-lowest ambient-shadow p-4 rounded-xl group transition-all hover:-translate-y-1"
            >
              <div className={`${item.aspect} mb-4 overflow-hidden rounded-lg`}>
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src={item.img} 
                />
              </div>
              <div className="px-2">
                {item.tag && <span className="text-xs font-bold text-secondary mb-1 block uppercase tracking-widest">{item.tag}</span>}
                <h3 className="font-playfair text-xl md:text-2xl font-semibold text-on-surface mb-1">{item.title}</h3>
                {item.desc && <p className="text-on-surface-variant italic">{item.desc}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
