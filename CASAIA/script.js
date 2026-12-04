TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "rollOverBackgroundColor": "#000000",
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "rollOverOpacity": 0.8,
   "fontColor": "#FFFFFF",
   "backgroundColor": "#404040",
   "id": "Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
   "opacity": 0.4,
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "label": "01. 360 ACCESO",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "label": "02. 360 HALL",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "label": "3. 360 SALA",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "label": "4. 360 COMEDOR",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "label": "5. 360 COCINA",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "label": "6. 360 TERRAZA",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "label": "7. 360 BBQ",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "label": "9. 360 CORREDOR",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "label": "10. 360 ALCOBA 1",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "label": "11. 360 HAB PPAL",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "label": "12. 360 (BAÑO PPAL) -  IA",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    }
   ],
   "class": "Menu"
  },
  "id": "panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C, this.camera_22F8EB47_2C6A_A595_41AB_792FFEE81DD5); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_4C0F5DEB_40E1_6368_41B7_8C2F06AD1C13",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 6.19,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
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
       "url": "media/panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "01. 360 ACCESO",
  "hfovMin": 100
 },
 {
  "viewerArea": "this.MainViewer",
  "buttonCardboardView": {
   "maxHeight": 70,
   "width": "17.15%",
   "paddingRight": 0,
   "minWidth": 1,
   "paddingLeft": 0,
   "mode": "push",
   "minHeight": 1,
   "maxWidth": 70,
   "shadow": false,
   "paddingBottom": 0,
   "verticalAlign": "middle",
   "height": "76.75%",
   "transparencyActive": false,
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "data": {
    "name": "IconButton8475"
   },
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "borderSize": 0,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "class": "IconButton",
   "paddingTop": 0
  },
  "id": "MainViewerPanoramaPlayer",
  "displayPlaybackBar": true,
  "gyroscopeEnabled": true,
  "mouseControlMode": "drag_rotation",
  "touchControlMode": "drag_acceleration",
  "class": "PanoramaPlayer",
  "preloadEnabled": false,
  "gyroscopeVerticalDraggingEnabled": false
 },
 {
  "id": "panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0.69,
   "pitch": -0.48
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27B77C53_2C76_638D_41AB_F2917D995F2C",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF, this.camera_2140CC4A_2C6A_A39E_41AA_47C95FE83552); this.mainPlayList.set('selectedIndex', 0)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27B75C53_2C76_638D_41B4_6EC8F41B404D",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 8.01,
        "yaw": 179.74,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 193,
           "width": 143,
           "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_278B627F_2C75_A475_41B0_728910F8C72D, this.camera_214AEC36_2C6A_A3F6_41B9_44E33A0BECD8); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27B73C54_2C76_638B_41A6_7FBACD5216C6",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -25.21,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27B70C54_2C76_638B_419F_8155A6E3D9EB",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -70.69,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_0_HS_11_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A, this.camera_21377C52_2C6A_A38F_41A8_DFDC07B8BB6A); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27B7EC54_2C76_638B_4187_7D02ACC36E57",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 29.55,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_0_HS_12_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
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
       "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "02. 360 HALL",
  "hfovMin": 100
 },
 {
  "id": "panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -7.81,
   "pitch": 2.7
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_278B627F_2C75_A475_41B0_728910F8C72D",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0, this.camera_22EACB59_2C6A_A5BD_41AD_1509F7197649); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_278B927F_2C75_A475_41BE_2167A3775726",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 122.25,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A, this.camera_22CE8B80_2C6A_A48B_41B2_C4529D187E7B); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_278B827F_2C75_A475_41B5_E4E5057A0EE9",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 179.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C, this.camera_22C08B92_2C6A_A48F_4182_193F694133E7); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_278BB27F_2C75_A475_41BC_5E75B74440C1",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -103.34,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B, this.camera_22DCBB6C_2C6A_A59B_41B6_5332B6E48981); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_278BD27F_2C75_A475_41BE_53A95745E469",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -38.28,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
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
       "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_278B627F_2C75_A475_41B0_728910F8C72D_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "3. 360 SALA",
  "hfovMin": 100
 },
 {
  "id": "panorama_278B627F_2C75_A475_41B0_728910F8C72D_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054, this.camera_22140B23_2C6A_A58D_41C1_0A80B78B2617); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27CEBAF8_2C75_A47A_41C1_66F93E3D82AC",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 88.94,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.03
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0, this.camera_222ECAFE_2C6A_A476_4193_82D89B8C51B7); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27CF4AF8_2C75_A47A_4182_85D36F00BCB1",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -8.13,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_278B627F_2C75_A475_41B0_728910F8C72D, this.camera_223CBADC_2C6A_A4BA_41B3_010545451050); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27CF5AF8_2C75_A47A_41A6_45F730818123",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -89.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6, this.camera_22223B05_2C6A_A58A_41B0_98CC7AE4F666); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_27CF6AF8_2C75_A47A_41C0_0B1E8CDE53A2",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 45.63,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C, this.camera_2206FB35_2C6A_A5F5_41B2_0CB94CE86E85); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27CF7AF8_2C75_A47A_41B7_89B2AFC7D754",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -143.79,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_0_HS_7_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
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
       "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "4. 360 COMEDOR",
  "hfovMin": 100
 },
 {
  "id": "panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A, this.camera_215D2C15_2C6A_A3B5_41C2_038D5E9286A7); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_27CCBA07_2C6A_6796_41BE_A4811FE5A91C",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -76.21,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6, this.camera_21539C26_2C6A_A397_41C2_120041954BE2); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27CCAA07_2C6A_6796_41A6_BBDCD70C4C80",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 1.41,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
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
       "url": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "5. 360 COCINA",
  "hfovMin": 100
 },
 {
  "id": "panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 173.48,
   "pitch": -6.42
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_278B627F_2C75_A475_41B0_728910F8C72D, this.camera_219DA9EE_2C6A_A494_41B8_F1F8F4C1437C); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27C93149_2C6A_E59D_41BB_9C333790946A",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 112.2,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A, this.camera_21891A28_2C6A_A79B_41BA_E9F4E95A1BC6); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27C91149_2C6A_E59D_41C4_B6623D575353",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 77.03,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6, this.camera_21939A0B_2C6A_A79D_41BC_081CA9875683); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27C90149_2C6A_E59D_41B3_03FC271B4C63",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -4.11,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.32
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
       "url": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "6. 360 TERRAZA",
  "hfovMin": 100
 },
 {
  "id": "panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0, this.camera_227E0A49_2C6A_A79A_41BB_C434143639C8); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27D31CA2_2C6A_5C8E_417C_548856F29CD2",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -16.67,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054, this.camera_22718A66_2C6A_A796_41A3_6F7D8A8356C2); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_27D30CA2_2C6A_5C8E_41AE_C6F33D02BAA6",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -86.51,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A, this.camera_22649A87_2C6A_A496_41A9_126C3B29955E); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_27D33CA2_2C6A_5C8E_41B3_1A96AEBF4224",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -57.12,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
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
       "url": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "7. 360 BBQ",
  "hfovMin": 100
 },
 {
  "id": "panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 110.34,
   "pitch": -0.02
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_27C81270_2C6B_E78A_41A9_44D43230453B",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4C29FB08_40E1_A097_41C2_530012797669, this.camera_216A5BF0_2C6A_A48B_418C_B4DB88A7DF66); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27C86270_2C6B_E78A_41A4_6D92937CC78B",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -89.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4E216919_40E2_A0A9_41C8_7556068F19A7, this.camera_2163DC02_2C6A_A38F_41B3_92557EC1DE90); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_27C87270_2C6B_E78A_41C6_33D01991A482",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -104.35,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.51
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_278B627F_2C75_A475_41B0_728910F8C72D, this.camera_21702BDF_2C6A_A4B5_41C3_6AEA8816A85C); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_27C85270_2C6B_E78A_41AE_861B7B2F5FC6",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -68.93,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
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
       "url": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_27C81270_2C6B_E78A_41A9_44D43230453B_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "9. 360 CORREDOR",
  "hfovMin": 100
 },
 {
  "id": "panorama_27C81270_2C6B_E78A_41A9_44D43230453B_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 22.31,
   "pitch": -0.92
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_4E216919_40E2_A0A9_41C8_7556068F19A7",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B, this.camera_21A4C9D2_2C6A_A48F_41A9_DD465E7769CB); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_4E211919_40E2_A0A9_41C5_9796FD7D0E95",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -79.73,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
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
       "url": "media/panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_4E216919_40E2_A0A9_41C8_7556068F19A7.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "10. 360 ALCOBA 1",
  "hfovMin": 100
 },
 {
  "id": "panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_4C29FB08_40E1_A097_41C2_530012797669",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B, this.camera_2257FAA3_2C6A_A48E_4168_9DDAB556FBB0); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_4C29EB08_40E1_A097_41B8_0656133D4CFB",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -56.87,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_29035D60_2478_85FD_4196_B825BB5E1A2D, this.camera_224A2AC0_2C6A_A48A_4196_C939066EBEAA); this.mainPlayList.set('selectedIndex', 10)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_2930BC6D_2468_8BC4_41C1_EBAAC2565388",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -29.99,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.82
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
       "url": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_4C29FB08_40E1_A097_41C2_530012797669_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "11. 360 HAB PPAL",
  "hfovMin": 100
 },
 {
  "id": "panorama_4C29FB08_40E1_A097_41C2_530012797669_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
  "id": "panorama_29035D60_2478_85FD_4196_B825BB5E1A2D",
  "class": "Panorama",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4C29FB08_40E1_A097_41C2_530012797669, this.camera_21756BCD_2C6A_A495_41BF_53C696EB947C); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "id": "overlay_29F5E9B4_2468_8D45_41BB_71E635E5A5F5",
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -104.6,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.82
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
       "url": "media/panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_29035D60_2478_85FD_4196_B825BB5E1A2D.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_t.jpg",
  "partial": false,
  "vfov": 180,
  "label": "12. 360 (BA\u00d1O PPAL) -  IA",
  "hfovMin": 100
 },
 {
  "id": "panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF",
    "camera": "this.panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C",
    "camera": "this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_278B627F_2C75_A475_41B0_728910F8C72D",
    "camera": "this.panorama_278B627F_2C75_A475_41B0_728910F8C72D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A",
    "camera": "this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054",
    "camera": "this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0",
    "camera": "this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6",
    "camera": "this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B",
    "camera": "this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_4E216919_40E2_A0A9_41C8_7556068F19A7",
    "camera": "this.panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_4C29FB08_40E1_A097_41C2_530012797669",
    "camera": "this.panorama_4C29FB08_40E1_A097_41C2_530012797669_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_29035D60_2478_85FD_4196_B825BB5E1A2D",
    "camera": "this.panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "media": "this.panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF",
    "camera": "this.panorama_4C0F6DEB_40E1_6368_41B4_77098A1BFDDF_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C",
    "camera": "this.panorama_27B77C53_2C76_638D_41AB_F2917D995F2C_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_278B627F_2C75_A475_41B0_728910F8C72D",
    "camera": "this.panorama_278B627F_2C75_A475_41B0_728910F8C72D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A",
    "camera": "this.panorama_27CEAAF8_2C75_A47A_4167_39EFA2957E6A_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054",
    "camera": "this.panorama_27CCCA07_2C6A_6796_41B1_9822DEDDB054_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0",
    "camera": "this.panorama_27C9D148_2C6A_E59B_41BD_5DF5E3D735E0_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6",
    "camera": "this.panorama_27D36CA2_2C6A_5C8E_41B0_20A7CE2294B6_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B",
    "camera": "this.panorama_27C81270_2C6B_E78A_41A9_44D43230453B_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_4E216919_40E2_A0A9_41C8_7556068F19A7",
    "camera": "this.panorama_4E216919_40E2_A0A9_41C8_7556068F19A7_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_4C29FB08_40E1_A097_41C2_530012797669",
    "camera": "this.panorama_4C29FB08_40E1_A097_41C2_530012797669_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 0)",
    "media": "this.panorama_29035D60_2478_85FD_4196_B825BB5E1A2D",
    "camera": "this.panorama_29035D60_2478_85FD_4196_B825BB5E1A2D_camera",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 "this.Menu_21AE89AC_2C6A_A49B_41BA_5A77DC8AE222",
 {
  "id": "camera_21A4C9D2_2C6A_A48F_41A9_DD465E7769CB",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 75.65,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_219DA9EE_2C6A_A494_41B8_F1F8F4C1437C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -57.75,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21939A0B_2C6A_A79D_41BC_081CA9875683",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 163.33,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21891A28_2C6A_A79B_41BA_E9F4E95A1BC6",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 171.87,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_227E0A49_2C6A_A79A_41BB_C434143639C8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 175.89,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22718A66_2C6A_A796_41A3_6F7D8A8356C2",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -178.59,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22649A87_2C6A_A496_41A9_126C3B29955E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -134.37,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_2257FAA3_2C6A_A48E_4168_9DDAB556FBB0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 90.22,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_224A2AC0_2C6A_A48A_4196_C939066EBEAA",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 75.4,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_223CBADC_2C6A_A4BA_41B3_010545451050",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -0.22,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_222ECAFE_2C6A_A476_4193_82D89B8C51B7",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -102.97,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22223B05_2C6A_A58A_41B0_98CC7AE4F666",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 122.88,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22140B23_2C6A_A58D_41C1_0A80B78B2617",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 103.79,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_2206FB35_2C6A_A5F5_41B2_0CB94CE86E85",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -150.45,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22F8EB47_2C6A_A595_41AB_792FFEE81DD5",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -0.26,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22EACB59_2C6A_A5BD_41AD_1509F7197649",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -67.8,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22DCBB6C_2C6A_A59B_41B6_5332B6E48981",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 111.07,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22CE8B80_2C6A_A48B_41B2_C4529D187E7B",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 90.22,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_22C08B92_2C6A_A48F_4182_193F694133E7",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 154.79,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21756BCD_2C6A_A495_41BF_53C696EB947C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 150.01,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21702BDF_2C6A_A4B5_41C3_6AEA8816A85C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 141.72,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_216A5BF0_2C6A_A48B_418C_B4DB88A7DF66",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 123.13,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_2163DC02_2C6A_A38F_41B3_92557EC1DE90",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 100.27,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_215D2C15_2C6A_A3B5_41C2_038D5E9286A7",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -91.06,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21539C26_2C6A_A397_41C2_120041954BE2",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 93.49,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_214AEC36_2C6A_A3F6_41B9_44E33A0BECD8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 76.66,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_2140CC4A_2C6A_A39E_41AA_47C95FE83552",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": -173.81,
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_21377C52_2C6A_A38F_41A8_DFDC07B8BB6A",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "class": "PanoramaCameraPosition",
   "yaw": 36.21,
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
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "duration": 5000,
  "height": 800,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "duration": 5000,
  "height": 800,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "duration": 5000,
  "height": 2000,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "duration": 5000,
  "height": 2000,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "duration": 5000,
  "height": 2000,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 },
 {
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "duration": 5000,
  "height": 2000,
  "class": "Photo",
  "image": {
   "levels": [
    {
     "url": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  }
 }
], "children": [
 {
  "paddingLeft": 0,
  "toolTipBackgroundColor": "#000000",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "paddingRight": 0,
  "minWidth": 100,
  "progressBackgroundOpacity": 1,
  "playbackBarBorderRadius": 0,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "toolTipTextShadowBlurRadius": 3,
  "progressBarOpacity": 1,
  "shadow": false,
  "progressBottom": 0,
  "toolTipTextShadowVerticalLength": 0,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeight": 10,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "progressBorderRadius": 0,
  "toolTipShadowBlurRadius": 3,
  "progressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeadWidth": 6,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipOpacity": 0.7,
  "toolTipTextShadowColor": "#000000",
  "toolTipShadowColor": "#333333",
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarBackgroundColorDirection": "vertical",
  "progressLeft": 0,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "toolTipPaddingTop": 9,
  "toolTipBorderColor": "#767676",
  "toolTipTextShadowHorizontalLength": 0,
  "playbackBarProgressOpacity": 1,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarLeft": 0,
  "playbackBarRight": 0,
  "progressBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "transitionDuration": 500,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarBorderSize": 0,
  "paddingTop": 0,
  "toolTipBorderRadius": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipShadowSpread": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "width": "100%",
  "height": "100%",
  "minHeight": 50,
  "paddingBottom": 0,
  "playbackBarHeadHeight": 15,
  "toolTipBorderSize": 0,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipFontColor": "#FFFFFF",
  "progressBackgroundColorDirection": "vertical",
  "toolTipDisplayTime": 600,
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "playbackBarHeadBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "playbackBarProgressBorderSize": 0,
  "top": 0,
  "propagateClick": false,
  "playbackBarHeadBorderColor": "#000000",
  "playbackBarHeadShadowVerticalLength": 0,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "toolTipShadowOpacity": 0,
  "toolTipPaddingRight": 14,
  "playbackBarBottom": 5,
  "progressOpacity": 1,
  "progressRight": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "progressBarBorderColor": "#000000",
  "id": "MainViewer",
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowColor": "#000000",
  "playbackBarHeadShadowHorizontalLength": 0,
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "progressBorderColor": "#000000",
  "class": "ViewerArea",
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
      "maxHeight": 70,
      "toolTipBackgroundColor": "#000000",
      "width": "17.48%",
      "paddingRight": 0,
      "minWidth": 1,
      "paddingLeft": 0,
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "minHeight": 1,
      "maxWidth": 70,
      "shadow": false,
      "toolTipTextShadowVerticalLength": 0,
      "paddingBottom": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#FFFFFF",
      "toolTipBorderSize": 0,
      "verticalAlign": "middle",
      "toolTip": "Full Screen",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontSize": 13,
      "transparencyActive": true,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "toolTipFontFamily": "Arial",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "height": "76.75%",
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "class": "IconButton",
      "paddingTop": 0
     },
     {
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "toolTipBorderRadius": 1,
      "maxHeight": 70,
      "toolTipBackgroundColor": "#000000",
      "width": "17.15%",
      "paddingRight": 0,
      "minWidth": 1,
      "paddingLeft": 0,
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "minHeight": 1,
      "maxWidth": 70,
      "shadow": false,
      "toolTipTextShadowVerticalLength": 0,
      "paddingBottom": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontColor": "#FFFFFF",
      "toolTipBorderSize": 0,
      "verticalAlign": "middle",
      "toolTip": "Audio On/Off",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontSize": 13,
      "transparencyActive": true,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "toolTipFontFamily": "Arial",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "height": "76.75%",
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "class": "IconButton",
      "paddingTop": 0
     }
    ],
    "gap": 10,
    "creationPolicy": "delayed",
    "paddingLeft": 0,
    "scrollBarVisible": "rollOver",
    "width": "75.269%",
    "paddingRight": 0,
    "minWidth": 1,
    "height": "100%",
    "overflow": "visible",
    "minHeight": 1,
    "shadow": false,
    "paddingBottom": 0,
    "layout": "horizontal",
    "verticalAlign": "middle",
    "scrollBarColor": "#000000",
    "scrollBarWidth": 10,
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "right",
    "data": {
     "name": "-Hide buttons"
    },
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "borderSize": 0,
    "contentOpaque": false,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "class": "Container",
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "width": "22.545%",
  "paddingRight": 0,
  "minWidth": 265,
  "overflow": "visible",
  "minHeight": 50,
  "shadow": false,
  "paddingBottom": 0,
  "layout": "horizontal",
  "verticalAlign": "middle",
  "top": "89%",
  "scrollBarWidth": 10,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "scrollBarColor": "#000000",
  "borderSize": 0,
  "contentOpaque": false,
  "scrollBarMargin": 2,
  "borderRadius": 5,
  "right": 25,
  "class": "Container",
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "width": "21%",
  "paddingRight": 0,
  "minWidth": 300,
  "height": "25%",
  "overflow": "visible",
  "minHeight": 120,
  "shadow": false,
  "paddingBottom": 0,
  "layout": "vertical",
  "verticalAlign": "top",
  "scrollBarColor": "#000000",
  "top": "3.5%",
  "scrollBarWidth": 10,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "data": {
   "name": "--Stickers Container"
  },
  "borderSize": 0,
  "contentOpaque": false,
  "scrollBarMargin": 2,
  "left": "2.14%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "class": "Container",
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
  "paddingLeft": 15,
  "paddingRight": 15,
  "minWidth": 1,
  "itemBackgroundColorDirection": "vertical",
  "itemBackgroundColor": [],
  "maxWidth": 150,
  "shadow": false,
  "selectedItemThumbnailShadowBlurRadius": 10,
  "itemLabelPosition": "bottom",
  "itemLabelHorizontalAlign": "center",
  "backgroundColorRatios": [
   0
  ],
  "selectedItemBackgroundColorRatios": [],
  "selectedItemLabelFontWeight": "bold",
  "layout": "vertical",
  "itemPaddingTop": 3,
  "itemLabelFontFamily": "Arial",
  "itemBorderRadius": 0,
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "scrollBarOpacity": 1,
  "itemThumbnailShadow": false,
  "scrollBarColor": "#52B7EF",
  "selectedItemBackgroundColor": [],
  "itemBackgroundOpacity": 0,
  "selectedItemBorderRadius": 0,
  "itemThumbnailWidth": 80,
  "borderSize": 0,
  "rollOverItemLabelFontWeight": "bold",
  "itemLabelGap": 9,
  "selectedItemThumbnailShadowVerticalLength": 0,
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
  "minHeight": 1,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "paddingBottom": 20,
  "height": "82.127%",
  "scrollBarWidth": 7,
  "verticalAlign": "top",
  "rollOverItemLabelTextDecoration": "underline",
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "itemLabelFontWeight": "normal",
  "itemPaddingRight": 3,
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
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "borderRadius": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontSize": 12,
  "itemThumbnailHeight": 80,
  "itemBackgroundColorRatios": [],
  "itemLabelFontSize": 12,
  "scrollBarVisible": "rollOver",
  "class": "ThumbnailList",
  "right": "2%"
 },
 {
  "children": [
   {
    "gap": 10,
    "creationPolicy": "delayed",
    "paddingLeft": 0,
    "scrollBarVisible": "rollOver",
    "width": "100%",
    "paddingRight": 0,
    "minWidth": 1,
    "height": "55.435%",
    "overflow": "visible",
    "minHeight": 1,
    "shadow": false,
    "paddingBottom": 0,
    "layout": "horizontal",
    "verticalAlign": "middle",
    "scrollBarColor": "#000000",
    "scrollBarWidth": 10,
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "left",
    "data": {
     "name": "Container Content"
    },
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "borderSize": 0,
    "contentOpaque": false,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "class": "Container",
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "width": "37.394%",
  "paddingRight": 0,
  "minWidth": 1,
  "height": 92,
  "overflow": "visible",
  "minHeight": 1,
  "shadow": false,
  "paddingBottom": 0,
  "layout": "vertical",
  "verticalAlign": "bottom",
  "scrollBarColor": "#000000",
  "scrollBarWidth": 10,
  "scrollBarMargin": 2,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "borderSize": 0,
  "contentOpaque": false,
  "left": "2%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "class": "Container",
  "paddingTop": 0
 },
 {
  "maxHeight": 265,
  "width": "5%",
  "paddingRight": 0,
  "minWidth": 1,
  "paddingLeft": 0,
  "minHeight": 1,
  "maxWidth": 485,
  "shadow": false,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "verticalAlign": "middle",
  "height": "5%",
  "top": "0.98%",
  "propagateClick": false,
  "horizontalAlign": "center",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "borderSize": 0,
  "borderRadius": 0,
  "right": "0.6%",
  "class": "Image",
  "backgroundOpacity": 0,
  "paddingTop": 0
 }
], 
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "gap": 10,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "backgroundPreloadEnabled": true,
 "paddingLeft": 0,
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "creationPolicy": "delayed",
 "paddingRight": 0,
 "minWidth": 20,
 "height": "100%",
 "overflow": "visible",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "minHeight": 20,
 "shadow": false,
 "paddingBottom": 0,
 "layout": "absolute",
 "verticalAlign": "top",
 "scrollBarWidth": 10,
 "scrollBarMargin": 2,
 "propagateClick": false,
 "vrPolyfillScale": 0.85,
 "scrollBarOpacity": 0.5,
 "horizontalAlign": "left",
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "scrollBarColor": "#000000",
 "borderSize": 0,
 "contentOpaque": false,
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "class": "Player",
 "mouseWheelEnabled": true,
 "scripts": {
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "registerKey": function(key, value){  window[key] = value; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "getKey": function(key){  return window[key]; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "existsKey": function(key){  return key in window; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "unregisterKey": function(key){  delete window[key]; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); }
 },
 "paddingTop": 0
})