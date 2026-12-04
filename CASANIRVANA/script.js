TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
   "opacity": 0.4,
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "click": "this.mainPlayList.set('selectedIndex', 0)",
     "label": "01. 360 ACCESO",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 1)",
     "label": "02. 360 HALL",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 2)",
     "label": "3. 360 SALA",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 3)",
     "label": "4. 360 COMEDOR",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 4)",
     "label": "5. 360 COCINA",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 5)",
     "label": "6. 360 TERRAZA",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 6)",
     "label": "7. 360 BBQ",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 7)",
     "label": "9. 360 CORREDOR",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 8)",
     "label": "10. 360 ALCOBA 1",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 9)",
     "label": "11. 360 PPAL",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 10)",
     "label": "12. 360 (baño ppal) - NIRVANA",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 11)",
     "label": "13. 360 (baño alcoba 1) - NIRVANA",
     "class": "MenuItem"
    },
    {
     "click": "this.mainPlayList.set('selectedIndex', 12)",
     "label": "14. 360 (Padel) - NIRVANA",
     "class": "MenuItem"
    }
   ],
   "rollOverBackgroundColor": "#000000",
   "class": "Menu"
  },
  "id": "panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2E2C8FA0_25F7_7D9C_41BB_C4A653BAB9E2",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B, this.camera_4BA61399_40E9_E64E_41A4_F583B6E27ABC); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -2.86,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_t.jpg",
  "label": "01. 360 ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "mouseControlMode": "drag_rotation",
  "id": "MainViewerPanoramaPlayer",
  "gyroscopeVerticalDraggingEnabled": false,
  "gyroscopeEnabled": true,
  "preloadEnabled": false,
  "touchControlMode": "drag_acceleration",
  "viewerArea": "this.MainViewer",
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "width": "17.15%",
   "paddingRight": 0,
   "height": "76.75%",
   "maxWidth": 70,
   "mode": "push",
   "paddingBottom": 0,
   "shadow": false,
   "paddingLeft": 0,
   "verticalAlign": "middle",
   "maxHeight": 70,
   "transparencyActive": false,
   "minHeight": 1,
   "propagateClick": false,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "data": {
    "name": "IconButton8475"
   },
   "cursor": "hand",
   "horizontalAlign": "center",
   "class": "IconButton",
   "borderSize": 0,
   "minWidth": 1,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  },
  "class": "PanoramaPlayer",
  "displayPlaybackBar": true
 },
 {
  "id": "panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 1.64,
   "class": "PanoramaCameraPosition",
   "pitch": 4.24
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2819B5FD_25F7_4D64_4182_56FDA2CC26E4",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7, this.camera_4BD23379_40E9_E6CE_41AD_67DF1E08FBC8); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8,
        "yaw": 179.74,
        "image": {
         "levels": [
          {
           "height": 193,
           "width": 143,
           "url": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 2.71
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_281995FD_25F7_4D64_41B2_7251C9A4F200",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3, this.camera_4BD6E36A_40E9_E6C2_41C9_860F90F8E64F); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 90.71,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_0_HS_12_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 2.45
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_281985FD_25F7_4D64_41C2_C6F3DC59614A",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1, this.camera_4C7BB33B_40E9_E642_41CF_BD0E1A719451); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -98.33,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_0_HS_13_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 2.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_t.jpg",
  "label": "02. 360 HALL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -7.81,
   "class": "PanoramaCameraPosition",
   "pitch": 2.7
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2874AB5F_25F5_46A5_419C_CE9A202D71A3",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359, this.camera_4CB202ED_40E9_E7C6_41B3_83DA219DB048); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 132.8,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2874BB5F_25F5_46A5_41BA_B3A068908D67",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B, this.camera_4CADB2BE_40E9_E642_419D_AFC66C57491C); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 40.1,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_28734B5F_25F5_46A5_41B6_53647570F5DD",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D, this.camera_4CBF62DD_40E9_E7C6_41C5_14FFD8B8E857); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 157.91,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.28
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_t.jpg",
  "label": "3. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_284047DB_25F5_CDAC_41AC_F4AA5B65B415",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D, this.camera_4B11D212_40E9_E642_41C5_E18F925B0D75); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 87.81,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.14
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_284077DB_25F5_CDAC_41A1_718693F72C16",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B, this.camera_4CFBD250_40E9_E6DF_41C6_F6295516E800); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 45.13,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.45
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_284F97DB_25F5_CDAC_418C_4635B286FBF2",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3, this.camera_4CE63231_40E9_E65E_41C8_29DACD1FFC1D); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -144.8,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.28
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_t.jpg",
  "label": "4. 360 COMEDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_29E0C070_25FA_C37C_41C0_AD59E115547D",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_29E0E070_25FA_C37C_41AA_4608E4AF4A40",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359, this.camera_4B05E1E3_40E9_E5C2_41D0_003A3C8F9197); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -92.29,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.65
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_29E0F070_25FA_C37C_416F_6AA1EEEE1B64",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B, this.camera_4B31D1C4_40E9_E5C6_41C0_47BEFE68137C); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 2.67,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_29E10070_25FA_C37C_417F_0AE85864BCF6",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3, this.camera_4B3901B4_40E9_E246_41C1_C5D41E6F3366); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -115.83,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_0_HS_7_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.65
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_29E11070_25FA_C37C_41B6_1966B9CF9AB0",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93, this.camera_4B2021A5_40E9_E246_41CF_4D00EFBB20C0); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 95.86,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_t.jpg",
  "label": "5. 360 COCINA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 173.48,
   "class": "PanoramaCameraPosition",
   "pitch": -6.42
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2BBBE008_25FB_42AB_41C2_830A1910702B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2BBB9009_25FB_42AD_41BF_AF4C52BB7E6C",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359, this.camera_4B7FC425_40E9_E246_4171_AB345CE40D52); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 167.47,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.45
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2BBBB009_25FB_42AD_41B7_52969E3E34D3",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D, this.camera_4B925406_40E9_E242_41D0_29B9BC31948F); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.59,
        "yaw": 89.84,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2BBC4009_25FB_42AD_41B9_6E1AFBD096AD",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93, this.camera_4B9C43F6_40E9_E5C2_4198_8973C69EA4CD); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.59,
        "yaw": 20.25,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.74
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2BBC5009_25FB_42AD_41A9_E23C90598881",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F, this.camera_4B698416_40E9_E242_41CD_C778E6E0940B); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -135.51,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.42
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_29A5081D_2615_42A5_41BC_327FA86CE4BE",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 12)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -43.81,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.19
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_t.jpg",
  "label": "6. 360 TERRAZA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2A79CF1F_25FB_DEA4_41B5_460C426D8F92",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D, this.camera_4BA0E3A8_40E9_E65E_41CC_6080835457EC); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 0.9,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2A79DF1F_25FB_DEA4_41BA_5DA4FB7C8FC6",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B, this.camera_4BB0C3D7_40E9_E5C2_41D0_344E7CAFCBA5); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 32.55,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2951E302_2617_469C_41BA_0237721D72F7",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B44E692_2615_CFBC_4189_427502AAD25A, this.camera_4BB943C7_40E9_E5C1_41CB_622C298B7482); this.mainPlayList.set('selectedIndex', 12)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 112.71,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_t.jpg",
  "label": "7. 360 BBQ",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 110.34,
   "class": "PanoramaCameraPosition",
   "pitch": -0.02
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2B70FDC2_25FB_5D9F_41C1_52D2F495B129",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F, this.camera_4CC4728F_40E9_E642_41BF_938E91B78444); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -0.85,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2B708DC2_25FB_5D9F_41B2_CAE30B641C8F",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B, this.camera_4CF0E270_40E9_E6DE_41B8_088396D959F7); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 35.08,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.69
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2B709DC2_25FB_5D9F_419F_12C88AA6AF66",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF, this.camera_4CD8729F_40E9_E642_41C2_BE271B6D0F39); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -10.25,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.91
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_t.jpg",
  "label": "9. 360 CORREDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_90A2CD8E_9EC9_D9AD_41E1_EC1DA1AD5968",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1, this.camera_4B4BD444_40E9_E2C7_41B3_E682A82D30F3); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 176.26,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_91D4808C_9EC8_27AC_41C9_CEF097FF4C9C",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB, this.camera_4B75C435_40E9_E246_41A1_9465B3C4FDBB); this.mainPlayList.set('selectedIndex', 11)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 9.96,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.57
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_t.jpg",
  "label": "10. 360 ALCOBA 1",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 22.31,
   "class": "PanoramaCameraPosition",
   "pitch": -0.92
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2B3FDD5D_25FA_C2A4_41A1_FA60D5BDEDA3",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B, this.camera_4C68532B_40E9_E642_41D0_0AF3F05232E4); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -11.4,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.89
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2B3E2D5E_25FA_C2A4_41B0_280C0E631271",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1, this.camera_4C97A31C_40E9_E646_41CC_2D623D5D98F0); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 36.84,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "id": "overlay_2B3E3D5E_25FA_C2A4_41BB_1618D78AC3F8",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692, this.camera_4C8412FC_40E9_E7C6_41CB_E47A5CC672DA); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 45.88,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.69
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_t.jpg",
  "label": "11. 360 PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_2BDD6FAC_25FD_DDE4_41B1_7FE6CC32C475",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F, this.camera_4B8673E7_40E9_E5C2_41C6_C4B6D8548884); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.58,
        "yaw": -59.38,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 4.33
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_t.jpg",
  "label": "12. 360 (ba\u00f1o ppal) - NIRVANA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_282376E4_25FD_4F9B_41B7_1EABB0E4D9D3",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF, this.camera_4B1BD202_40E9_E642_41CA_061573EA06DE); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 56.18,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 2.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_t.jpg",
  "label": "13. 360 (ba\u00f1o alcoba 1) - NIRVANA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 152.68,
   "class": "PanoramaCameraPosition",
   "pitch": 1.42
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
  "id": "panorama_2B44E692_2615_CFBC_4189_427502AAD25A",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2B44E692_2615_CFBC_4189_427502AAD25A_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "id": "overlay_283EFDEB_2617_3D6C_41A3_31392B7F2767",
      "enabledInCardboard": true,
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93, this.camera_4BADB389_40E9_E64E_41BF_4A405EA65918); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 79.29,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_2B44E692_2615_CFBC_4189_427502AAD25A_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_2B44E692_2615_CFBC_4189_427502AAD25A_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_2B44E692_2615_CFBC_4189_427502AAD25A.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "class": "Panorama",
  "pitch": 0,
  "thumbnailUrl": "media/panorama_2B44E692_2615_CFBC_4189_427502AAD25A_t.jpg",
  "label": "14. 360 (Padel) - NIRVANA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_2B44E692_2615_CFBC_4189_427502AAD25A_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -51.89,
   "class": "PanoramaCameraPosition",
   "pitch": 3.65
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "mainPlayList",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7",
    "camera": "this.panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B",
    "camera": "this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3",
    "camera": "this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359",
    "camera": "this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D",
    "camera": "this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B",
    "camera": "this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93",
    "camera": "this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1",
    "camera": "this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF",
    "camera": "this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F",
    "camera": "this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692",
    "camera": "this.panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB",
    "camera": "this.panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2B44E692_2615_CFBC_4189_427502AAD25A",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_2B44E692_2615_CFBC_4189_427502AAD25A_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "media": "this.panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7",
    "camera": "this.panorama_2E2C9FA0_25F7_7D9C_41B9_C605081E17C7_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B",
    "camera": "this.panorama_2819F5FC_25F7_4D64_41AB_D07BADF28A9B_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3",
    "camera": "this.panorama_28749B5F_25F5_46A5_419F_D28F8A31F1F3_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359",
    "camera": "this.panorama_284057DB_25F5_CDAC_41AA_BA5C9FDAF359_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D",
    "camera": "this.panorama_29E0C070_25FA_C37C_41C0_AD59E115547D_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B",
    "camera": "this.panorama_2BBBE008_25FB_42AB_41C2_830A1910702B_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93",
    "camera": "this.panorama_2A79AF1E_25FB_DEA4_41B5_D66B7AA9BD93_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1",
    "camera": "this.panorama_2B70CDC1_25FB_5D9D_41AA_C95ACADCFFE1_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF",
    "camera": "this.panorama_90A2DD8E_9EC9_D9AD_41E2_2053F12967DF_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F",
    "camera": "this.panorama_2B3FFD5D_25FA_C2A4_41B6_AF9B2A46653F_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "media": "this.panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692",
    "camera": "this.panorama_2BDD4FAC_25FD_DDE4_41A7_09F05F3BD692_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)",
    "media": "this.panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB",
    "camera": "this.panorama_282346E4_25FD_4F9B_4193_8E01B7C7F2FB_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 0)",
    "media": "this.panorama_2B44E692_2615_CFBC_4189_427502AAD25A",
    "camera": "this.panorama_2B44E692_2615_CFBC_4189_427502AAD25A_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   }
  ]
 },
 "this.Menu_4B2AD185_40E9_E246_41CA_A7A879A765F8",
 {
  "id": "camera_4B2021A5_40E9_E246_41CF_4D00EFBB20C0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -179.1,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B3901B4_40E9_E246_41C1_C5D41E6F3366",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -22.09,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B31D1C4_40E9_E5C6_41C0_47BEFE68137C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -90.16,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B05E1E3_40E9_E5C2_41D0_003A3C8F9197",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -92.19,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B1BD202_40E9_E642_41CA_061573EA06DE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -170.04,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B11D212_40E9_E642_41C5_E18F925B0D75",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 87.71,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CE63231_40E9_E65E_41C8_29DACD1FFC1D",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -47.2,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CFBD250_40E9_E6DF_41C6_F6295516E800",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -12.53,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CF0E270_40E9_E6DE_41B8_088396D959F7",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 81.67,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CC4728F_40E9_E642_41BF_938E91B78444",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -143.16,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CD8729F_40E9_E642_41C2_BE271B6D0F39",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -3.74,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CADB2BE_40E9_E642_419D_AFC66C57491C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -89.29,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CBF62DD_40E9_E7C6_41C5_14FFD8B8E857",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 64.17,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4CB202ED_40E9_E7C6_41B3_83DA219DB048",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 35.2,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4C8412FC_40E9_E7C6_41CB_E47A5CC672DA",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 120.62,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4C97A31C_40E9_E646_41CC_2D623D5D98F0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 179.15,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4C68532B_40E9_E642_41D0_0AF3F05232E4",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 44.49,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4C7BB33B_40E9_E642_41CF_BD0E1A719451",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -144.92,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BD6E36A_40E9_E6C2_41C9_860F90F8E64F",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -139.9,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BD23379_40E9_E6CE_41AD_67DF1E08FBC8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 177.14,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BADB389_40E9_E64E_41BF_4A405EA65918",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -67.29,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BA61399_40E9_E64E_41A4_F583B6E27ABC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.26,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BA0E3A8_40E9_E65E_41CC_6080835457EC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -84.14,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BB943C7_40E9_E5C1_41CB_622C298B7482",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -100.71,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4BB0C3D7_40E9_E5C2_41D0_344E7CAFCBA5",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -159.75,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B8673E7_40E9_E5C2_41C6_C4B6D8548884",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -134.12,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B9C43F6_40E9_E5C2_4198_8973C69EA4CD",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -147.45,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B925406_40E9_E242_41D0_29B9BC31948F",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -177.33,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B698416_40E9_E242_41CD_C778E6E0940B",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 168.6,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B7FC425_40E9_E246_4171_AB345CE40D52",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -134.87,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B75C435_40E9_E246_41A1_9465B3C4FDBB",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -123.82,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_4B4BD444_40E9_E2C7_41B3_E682A82D30F3",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 169.75,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 160,
  "id": "photo_7A1D2634_714C_3CEE_41D0_EA423895C904",
  "duration": 5000,
  "height": 80,
  "image": {
   "levels": [
    {
     "url": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "duration": 5000,
  "height": 800,
  "image": {
   "levels": [
    {
     "url": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "duration": 5000,
  "height": 800,
  "image": {
   "levels": [
    {
     "url": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "duration": 5000,
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "duration": 5000,
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "duration": 5000,
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 },
 {
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "duration": 5000,
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "class": "Photo"
 }
], "children": [
 {
  "playbackBarHeadShadowHorizontalLength": 0,
  "progressBackgroundOpacity": 1,
  "toolTipBackgroundColor": "#000000",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "paddingRight": 0,
  "playbackBarBorderRadius": 0,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "toolTipTextShadowBlurRadius": 3,
  "progressBarOpacity": 1,
  "toolTipTextShadowVerticalLength": 0,
  "progressBottom": 0,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeight": 10,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "shadow": false,
  "toolTipShadowBlurRadius": 3,
  "progressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeadWidth": 6,
  "progressBorderRadius": 0,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipOpacity": 0.7,
  "minHeight": 50,
  "toolTipShadowColor": "#333333",
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "toolTipTextShadowColor": "#000000",
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "toolTipPaddingTop": 9,
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipBorderColor": "#767676",
  "progressLeft": 0,
  "playbackBarProgressOpacity": 1,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "toolTipTextShadowHorizontalLength": 0,
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "minWidth": 100,
  "progressBarBorderSize": 0,
  "playbackBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "transitionDuration": 500,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarLeft": 0,
  "paddingTop": 0,
  "toolTipBorderRadius": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipShadowSpread": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "width": "100%",
  "height": "100%",
  "toolTipBorderSize": 0,
  "paddingBottom": 0,
  "paddingLeft": 0,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "playbackBarHeadHeight": 15,
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "progressBackgroundColorDirection": "vertical",
  "toolTipDisplayTime": 600,
  "toolTipFontColor": "#FFFFFF",
  "playbackBarProgressBorderSize": 0,
  "progressBarBorderColor": "#000000",
  "progressBarBorderRadius": 0,
  "top": 0,
  "propagateClick": false,
  "playbackBarHeadBorderColor": "#000000",
  "progressBarBackgroundColorRatios": [
   0
  ],
  "toolTipShadowOpacity": 0,
  "toolTipPaddingRight": 14,
  "playbackBarBottom": 5,
  "progressOpacity": 1,
  "progressRight": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "playbackBarHeadBorderRadius": 0,
  "id": "MainViewer",
  "class": "ViewerArea",
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarHeadShadowColor": "#000000",
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "progressBorderColor": "#000000",
  "playbackBarHeadBorderSize": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical"
 },
 {
  "children": [
   {
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.48%",
      "paddingRight": 0,
      "height": "76.75%",
      "maxWidth": 70,
      "toolTipTextShadowBlurRadius": 3,
      "mode": "toggle",
      "toolTip": "Full Screen",
      "toolTipTextShadowVerticalLength": 0,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "toolTipDisplayTime": 600,
      "maxHeight": 70,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "minHeight": 1,
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingTop": 9,
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipFontFamily": "Arial",
      "class": "IconButton",
      "toolTipTextShadowHorizontalLength": 0,
      "borderSize": 0,
      "minWidth": 1,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     },
     {
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.15%",
      "paddingRight": 0,
      "height": "76.75%",
      "maxWidth": 70,
      "toolTipTextShadowBlurRadius": 3,
      "mode": "toggle",
      "toolTip": "Audio On/Off",
      "toolTipTextShadowVerticalLength": 0,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "toolTipDisplayTime": 600,
      "maxHeight": 70,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "minHeight": 1,
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingTop": 9,
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipFontFamily": "Arial",
      "class": "IconButton",
      "toolTipTextShadowHorizontalLength": 0,
      "borderSize": 0,
      "minWidth": 1,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     }
    ],
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "width": "75.269%",
    "paddingRight": 0,
    "height": "100%",
    "overflow": "visible",
    "paddingBottom": 0,
    "shadow": false,
    "paddingLeft": 0,
    "scrollBarWidth": 10,
    "verticalAlign": "middle",
    "minHeight": 1,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "scrollBarMargin": 2,
    "data": {
     "name": "-Hide buttons"
    },
    "horizontalAlign": "right",
    "class": "Container",
    "borderSize": 0,
    "minWidth": 1,
    "creationPolicy": "delayed",
    "scrollBarColor": "#000000",
    "borderRadius": 0,
    "layout": "horizontal",
    "backgroundOpacity": 0,
    "contentOpaque": false,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "22.545%",
  "paddingRight": 0,
  "overflow": "visible",
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "middle",
  "top": "89%",
  "minHeight": 50,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "class": "Container",
  "borderSize": 0,
  "minWidth": 265,
  "creationPolicy": "delayed",
  "scrollBarColor": "#000000",
  "borderRadius": 5,
  "layout": "horizontal",
  "right": 25,
  "contentOpaque": false,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "width": "21%",
  "paddingRight": 0,
  "height": "25%",
  "overflow": "visible",
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "top",
  "top": "3.5%",
  "minHeight": 120,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Stickers Container"
  },
  "horizontalAlign": "left",
  "class": "Container",
  "borderSize": 0,
  "minWidth": 300,
  "creationPolicy": "delayed",
  "scrollBarColor": "#000000",
  "left": "2.14%",
  "layout": "vertical",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "contentOpaque": false,
  "paddingTop": 0
 },
 {
  "selectedItemThumbnailShadow": true,
  "backgroundOpacity": 0.25,
  "selectedItemThumbnailShadowOpacity": 0.73,
  "backgroundColor": [
   "#000000"
  ],
  "itemHorizontalAlign": "center",
  "itemBackgroundColorDirection": "vertical",
  "maxWidth": 150,
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "paddingRight": 15,
  "itemBackgroundColor": [],
  "itemLabelHorizontalAlign": "center",
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColorRatios": [
   0
  ],
  "selectedItemBackgroundColorRatios": [],
  "shadow": false,
  "itemBorderRadius": 0,
  "itemPaddingTop": 3,
  "selectedItemLabelFontWeight": "bold",
  "itemLabelFontFamily": "Arial",
  "itemLabelPosition": "bottom",
  "minHeight": 1,
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "scrollBarOpacity": 1,
  "scrollBarColor": "#52B7EF",
  "selectedItemThumbnailShadowVerticalLength": 0,
  "itemThumbnailShadow": false,
  "itemThumbnailWidth": 80,
  "selectedItemBorderRadius": 0,
  "itemBackgroundOpacity": 0,
  "borderSize": 0,
  "minWidth": 1,
  "selectedItemBackgroundColor": [],
  "rollOverItemLabelFontWeight": "bold",
  "itemLabelGap": 9,
  "itemLabelFontColor": "#FFFFFF",
  "backgroundColorDirection": "vertical",
  "paddingTop": 20,
  "gap": 10,
  "itemThumbnailBorderRadius": 50,
  "itemPaddingLeft": 3,
  "selectedItemLabelFontStyle": "italic",
  "itemVerticalAlign": "middle",
  "itemOpacity": 1,
  "itemThumbnailOpacity": 1,
  "selectedItemBorderSize": 0,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "paddingBottom": 20,
  "paddingLeft": 15,
  "scrollBarWidth": 7,
  "height": "82.127%",
  "itemPaddingRight": 3,
  "verticalAlign": "top",
  "rollOverItemLabelTextDecoration": "underline",
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "itemLabelFontWeight": "normal",
  "itemLabelTextDecoration": "none",
  "visible": false,
  "itemLabelFontStyle": "normal",
  "propagateClick": false,
  "itemPaddingBottom": 3,
  "horizontalAlign": "left",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "data": {
   "name": "-ThumbnailList"
  },
  "itemMode": "normal",
  "layout": "vertical",
  "class": "ThumbnailList",
  "borderRadius": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontSize": 12,
  "itemThumbnailHeight": 80,
  "itemBackgroundColorRatios": [],
  "itemLabelFontSize": 12,
  "scrollBarVisible": "rollOver",
  "right": "2%"
 },
 {
  "children": [
   {
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "width": "100%",
    "paddingRight": 0,
    "height": "55.435%",
    "overflow": "visible",
    "paddingBottom": 0,
    "shadow": false,
    "paddingLeft": 0,
    "scrollBarWidth": 10,
    "verticalAlign": "middle",
    "minHeight": 1,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "scrollBarMargin": 2,
    "data": {
     "name": "Container Content"
    },
    "horizontalAlign": "left",
    "class": "Container",
    "borderSize": 0,
    "minWidth": 1,
    "creationPolicy": "delayed",
    "scrollBarColor": "#000000",
    "borderRadius": 0,
    "layout": "horizontal",
    "backgroundOpacity": 0,
    "contentOpaque": false,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "37.394%",
  "paddingRight": 0,
  "height": 92,
  "overflow": "visible",
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "bottom",
  "minHeight": 1,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "scrollBarMargin": 2,
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "class": "Container",
  "borderSize": 0,
  "minWidth": 1,
  "creationPolicy": "delayed",
  "scrollBarColor": "#000000",
  "left": "2%",
  "layout": "vertical",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "contentOpaque": false,
  "paddingTop": 0
 },
 {
  "width": "5%",
  "paddingRight": 0,
  "height": "5%",
  "maxWidth": 485,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "shadow": false,
  "paddingLeft": 0,
  "verticalAlign": "middle",
  "maxHeight": 265,
  "top": "0.98%",
  "minHeight": 1,
  "propagateClick": false,
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "horizontalAlign": "center",
  "class": "Image",
  "borderSize": 0,
  "minWidth": 1,
  "borderRadius": 0,
  "right": "0.6%",
  "backgroundOpacity": 0,
  "paddingTop": 0
 }
], 
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "gap": 10,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "paddingRight": 0,
 "height": "100%",
 "overflow": "visible",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "paddingBottom": 0,
 "shadow": false,
 "paddingLeft": 0,
 "scrollBarWidth": 10,
 "verticalAlign": "top",
 "minHeight": 20,
 "propagateClick": false,
 "scrollBarOpacity": 0.5,
 "id": "rootPlayer",
 "scrollBarMargin": 2,
 "data": {
  "name": "Player463"
 },
 "vrPolyfillScale": 0.85,
 "horizontalAlign": "left",
 "class": "Player",
 "mobileMipmappingEnabled": false,
 "borderSize": 0,
 "minWidth": 20,
 "creationPolicy": "delayed",
 "scrollBarColor": "#000000",
 "borderRadius": 0,
 "layout": "absolute",
 "contentOpaque": false,
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scripts": {
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "registerKey": function(key, value){  window[key] = value; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getKey": function(key){  return window[key]; },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "existsKey": function(key){  return key in window; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "unregisterKey": function(key){  delete window[key]; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; }
 },
 "paddingTop": 0
})