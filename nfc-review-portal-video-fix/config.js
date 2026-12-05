window.PORTAL_CONFIG = {
  // Optional Free Supabase Backend (for global cross-phone used-review tracking)
  supabaseUrl: "",
  supabaseAnonKey: "",

  // Shared thank-you video (inactive until verified trigger is available)
  thankYouVideo: "assets/videos/thank-you.mp4",

  businesses: {
    "yadav-ice-centre": {
      name: "Yadav Ice Centre",
      category: "ice_supplier",
      logo: "assets/logos/yadav-ice-centre.png",
      googleReviewUrl:
        "https://search.google.com/local/writereview?placeid=ChIJL3wsfZa35zsRLRn2DmfokpE&source=g.page.m._&laa=merchant-review-solicitation",
      whatsappNumber: "918369216262",
      menuUrl: "",
      menuItems: [],
      instagramUrl: ""
    },
    "mens-villa": {
      name: "Mens Villa",
      category: "clothing_store",
      logo: "assets/logos/mens-villa.png",
      googleReviewUrl:
        "https://www.google.com/maps/place/Mens+Villa/@19.2015375,72.8658561,17z/data=!4m8!3m7!1s0x3be7b73d03f2a251:0x6d859d787f47999d!8m2!3d19.2015375!4d72.8658561!9m1!1b1!16s%2Fg%2F11c6lb4ypb?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
      whatsappNumber: "919004316363",
      menuUrl: "",
      menuItems: [],
      instagramUrl: ""
    },
    "shivaay-pure-veg": {
      name: "The Shivaay Pure Veg Restaurant",
      category: "veg_restaurant",
      logo: "assets/logos/shivaay-pure-veg.png",
      googleReviewUrl:
        "https://www.google.com/search?client=ms-android-oppo&hs=WC5q&sca_esv=2988de7988bf50d5&sxsrf=AKL5yDjG2JFps4nqPN4EJ6yWcYyiAlj4Xg:1795847942881&q=shivay+pure+veg+restaurant+reviews&uds=AE2AFgaA38M1rVfdVMWPGbi-563tjz0qbL0PuaTi-MRSk7TvoI0NA5hjHYEGarXdiypO4pVBF9naMTmMz-5sr6pgJFkgsmg8d0nhQo1tS4DCCpJi47bi2dSuz2-eH5EQzu9K0KcTvyKYNw9fAaWlEforOlmSoiggeUprIYkYGcCuGxLlSl8DUQMWgWvpVjQYwStwFKAT9g9YRLskCX7WqywHEjIw59A-jNaxsY0LDcQZ6Gj1fKM5RDp_dtejDpH3bMvxzKzEnKRiaLVSP4LqObMYpVdu9usdRbk4Z2AMBtigtD6fb6N60pEYIbeSMipSfoITFEwTVU69zqJa_bqXgwvG0zW6iyuh2cWbprGXfW8ETG-vO687wsDWgzOBxNRKztmpEl953nrS2oJoDEJIzxDPRakUFfnTAH4KPAX3bYAd3zgY2JpPu4KUxeMHxJTmw9VtlR9QEnVVj5ROTlx0cT0S7gpjKq8I7g&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95c7o9K5psA7m8mPaHMBtUVVndZxgASx-R3CDLOJgH4ed2FBL3jhj_2d9_OvUC2aRARbtZxqLZgEu0ozacaWLl_Xtbw4HBu1GlE5GDUzIyQYqw7LCOIA%3D%3D&sa=X&sqi=2&ved=2ahUKEwjhpdL1hqqYAxVT4zgGHRHuEi4Qk8gLegQIHBAB&ictx=1&biw=360&bih=629&dpr=2#ebo=2&lrd=0x3be7fb0913d0cde3:0x7756f7c22e477750,3",
      whatsappNumber: "919076191888",
      menuUrl: "assets/menus/shivaay-pure-veg-menu.pdf",
      menuItems: [],
      instagramUrl: ""
    },
    "av-fitness-centre": {
      name: "Av fitness centre",
      category: "gym",
      logo: "assets/logos/av-fitness-centre.png",
      googleReviewUrl:
        "https://www.google.com/search?client=ms-android-oppo&hs=BsPW&sca_esv=d361a2a15afe9c61&sxsrf=AKL5yDhwBHKrourC5ZWerVAMqSt0HItKLA:1795849104615&q=av+fitness+centre+mumbai+reviews&uds=AE2AFgYGU2LGbdg3gRtBRlEsbvzdavsNUDvXDdXxPX4bvAD0klg0fdzExZI6R175bFhMBjjFxUFBNbz3CTn8BIP92fLgRKdoYZNvp_P3C_R1ZopXyubFHH0ypjLpEHFzvNDr6eg74AUH13J5o_X9rhF89KnvrFkVPc4sPrb6afMbxN5hGPEvIl2XpgYrGFL4jHhXGzP2XnATebY00BnhnqzNCl7IVqB4ygg8JhFirXGv0LnUv62ozJyXZV3mHRXJSXnV4OnMZYj-D8Ulhi4ecTkFDKpRCcTZ7PpJ4XktMgRE9qJOMyYx68FvBBvJgmF099Z8wylBJqxFOXuw9x1xPQc-2nwpwuRY2QT_VsV6xYJjilvN1UuWThOz09Goi9-ap4mGsbXlXpjdganf-V14WwcqsWy7FF7f2sWf7kGrkUizXhsJToDeJ0_v17953QjbfriYmMRgtBwvywJXUQywo7ahqYEg-UjHag&si=AE1YtOqiKPb2pdLXAi8quZ9vbH4aVq_aX8-3H9iFBLpRNK95cyScdGqatkSz6sYSeyFiN4iZhxY8DfgSyMlhOCx9N00FmRdPNeJjP2TD6KbGqs2LPEc4-sh6PjJVD126H99OVmQfaFMBPmEnLOAKekY00VGQWbxCtQ%3D%3D&sa=X&ved=2ahUKEwj8i82fi6qYAxX0jGMGHbDTFH4Qk8gLegQIGhAB&ictx=1&biw=360&bih=629&dpr=2#lrd=0x3be7b70035ad0e7f:0xdfcc38f9067dbee3,3,,,,",
      whatsappNumber: "918692034433",
      menuUrl: "",
      menuItems: [],
      instagramUrl: ""
    },
    "heavens-cake-shop": {
      name: "Heaven's Cake Shop",
      category: "bakery",
      logo: "assets/logos/heavens-cake-shop.png",
      googleReviewUrl:
        "https://www.google.com/search?q=heaven+cake+shop&oq=heaven+cake+shop&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQABiABDIHCAIQABiABDIHCAMQABiABDIQCAQQLhivARjHARi6AhiABDIHCAUQABiABDIQCAYQLhivARjHARi6AhiABDIHCAcQABiABDIICAgQABgWGB4yCAgJEAAYFhgeMggIChAAGBYYHjIICAsQABgWGB4yCAgMEAAYFhgeMggIDRAAGBYYHjIICA4QABgWGB7SAQkxMTQ4N2owajeoAhSwAgE&client=ms-android-transsion&sourceid=chrome-mobile&source=chrome.ob&ie=UTF-8#sv=CAESzQEKuQEStgEKd0FERGJXZWJEcXlTQXV4YTd2cnhVaGdfZFlDd2M4b3lidmRwdzhvRGd0M3JidDQtc0FJZTZ6N0pWcGpScWQ2ZFoyRWp1clBsdVEzWDhQd19aQ0xITXFkMll1UUdwcklDNnlyRFhoZmJxVzQzRUNGMmtPVkMyQWNZEhc1eUlVYTZ1UEJQcVBuZXNQOXJMdXdBcxoiQUhOMEU3R1VGZHdDYVVpa25fcmw5RjF3NlZsYmpwVUV3URIEODA1MRoBMyoAMAA4AUAAGAAgpp2WiQtKAhAB",
      whatsappNumber: "918976013701",
      menuUrl: "",
      menuItems: [],
      instagramUrl: "https://www.instagram.com/heavenscakesanddesserts/"
    }
  }
};