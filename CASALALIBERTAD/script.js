TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_CBDFF8DF_C4D3_5C43_41AE_C9E2CEF85404",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E, this.camera_D2C9F88D_C57F_5CC7_41C4_7E57A724D9EE); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 0.91,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_t.jpg"
   }
  ],
  "cardboardMenu": {
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
   "opacity": 0.4,
   "class": "Menu",
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "label": "01. 360 ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 0)",
     "class": "MenuItem"
    },
    {
     "label": "02. 360 HALL",
     "click": "this.mainPlayList.set('selectedIndex', 1)",
     "class": "MenuItem"
    },
    {
     "label": "03. 360 COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 2)",
     "class": "MenuItem"
    },
    {
     "label": "04.  360 SALON COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 3)",
     "class": "MenuItem"
    },
    {
     "label": "05. 360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 4)",
     "class": "MenuItem"
    },
    {
     "label": "06.  360 CONECTOR",
     "click": "this.mainPlayList.set('selectedIndex', 5)",
     "class": "MenuItem"
    },
    {
     "label": "7. 360 (ALCOBA PPAL) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 6)",
     "class": "MenuItem"
    },
    {
     "label": "8. 360 (ALCOBA 02) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 7)",
     "class": "MenuItem"
    },
    {
     "label": "9. 360 (BAÑO PPAL) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 8)",
     "class": "MenuItem"
    },
    {
     "label": "10. 360 (ALCOBA 03) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 9)",
     "class": "MenuItem"
    },
    {
     "label": "11. 360 (corredor) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 10)",
     "class": "MenuItem"
    },
    {
     "label": "12. 360 (BAÑO alcobas) -  LA LIBERTAD - 2",
     "click": "this.mainPlayList.set('selectedIndex', 11)",
     "class": "MenuItem"
    },
    {
     "label": "12. 360 (BAÑO alcobas) -  LA LIBERTAD",
     "click": "this.mainPlayList.set('selectedIndex', 12)",
     "class": "MenuItem"
    }
   ],
   "rollOverBackgroundColor": "#000000"
  },
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "01. 360 ACCESO",
  "thumbnailUrl": "media/panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_t.jpg"
 },
 {
  "viewerArea": "this.MainViewer",
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingLeft": 0,
   "minWidth": 1,
   "paddingRight": 0,
   "height": "76.75%",
   "mode": "push",
   "width": "17.15%",
   "paddingBottom": 0,
   "maxWidth": 70,
   "verticalAlign": "middle",
   "class": "IconButton",
   "transparencyActive": false,
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "shadow": false,
   "data": {
    "name": "IconButton8475"
   },
   "maxHeight": 70,
   "borderSize": 0,
   "minHeight": 1,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  },
  "id": "MainViewerPanoramaPlayer",
  "gyroscopeEnabled": true,
  "class": "PanoramaPlayer",
  "mouseControlMode": "drag_rotation",
  "touchControlMode": "drag_acceleration",
  "preloadEnabled": false,
  "displayPlaybackBar": true,
  "gyroscopeVerticalDraggingEnabled": false
 },
 {
  "id": "panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.69,
   "class": "PanoramaCameraPosition",
   "pitch": -0.48
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_CA360C76_C4D3_B445_41C4_FE63E3C569A8",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E, this.camera_DD85DA52_C57F_5C5D_41DA_345B9DAE4DAB); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -172.18,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.32
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_CB6E0078_C4D1_6C4D_41B0_3C8DDB7078CF",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02, this.camera_DDB7EA42_C57F_5FBD_41E8_32BF1FF40140); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 118.73,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_CA775959_C4D1_7C4F_41B4_27E8C41060BE",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75, this.camera_DD933A81_C57F_5CBF_41DA_0DB66A2DDF42); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 50.15,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "02. 360 HALL",
  "thumbnailUrl": "media/panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_t.jpg"
 },
 {
  "id": "panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D44A10AE_C4EF_6CC5_41E1_5660414B7E53",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E, this.camera_DDABAA04_C57F_5FC5_41D6_19755DF8C89D); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 106.17,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D5F97A28_C4EF_FFCD_41E6_74A6443B6C29",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75, this.camera_DDB9FA23_C57F_5FC3_41B0_7B9A4EE9171A); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 171.24,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D5ED4AA1_C4EE_DCFF_41B4_CC4D1383A93E",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -132.24,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "03. 360 COCINA",
  "thumbnailUrl": "media/panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_t.jpg"
 },
 {
  "id": "panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_CB541E96_C4F1_F4C5_41D1_4085D7CE5910",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594, this.camera_DD4079C5_C57F_5C47_41D2_63C653699625); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -5.12,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D6D81D98_C4F1_54CD_41E4_69B4525C4055",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E, this.camera_DD5E79E4_C57F_5C45_41E2_122CCE3970D1); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -124.7,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D0C50278_C4F2_AC4D_41D5_40D77FBA27E8",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217, this.camera_DD7449A6_C57F_5CC5_419B_CA2482F33D8E); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_0_HS_7_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 113.46,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D4982547_C4F1_D443_41D6_156E092BD21A",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02, this.camera_DD65A987_C57F_5CC3_41BE_7309E3FCC77D); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 175.01,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.19
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "04.  360 SALON COMEDOR",
  "thumbnailUrl": "media/panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_t.jpg"
 },
 {
  "id": "panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D78BE087_C4EF_6CC3_41E6_5455ECB9B31D",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75, this.camera_DDDAAAEE_C57F_5C45_41D9_3E4C5DA1B436); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 120,
           "width": 121,
           "url": "media/panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 6.78,
        "yaw": 175.35,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.79
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "05. 360 TERRAZA",
  "thumbnailUrl": "media/panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_t.jpg"
 },
 {
  "id": "panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -7.81,
   "class": "PanoramaCameraPosition",
   "pitch": 2.7
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_C990C96D_C4D1_5C47_41E8_126A13A34895",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75, this.camera_D2FF687D_C57F_5C47_41C1_D35BE1B3ED4D); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 166,
           "width": 140,
           "url": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.85,
        "yaw": -91.41,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D79FC57F_C4D1_B443_41D1_87A231B9B767",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E, this.camera_D2E5486D_C57F_5C47_41E7_610A3104365A); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 104.16,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.94
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "06.  360 CONECTOR",
  "thumbnailUrl": "media/panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_t.jpg"
 },
 {
  "id": "panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -76.38,
   "class": "PanoramaCameraPosition",
   "pitch": 1.88
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D1089B56_C4D7_7C45_41D2_ADA8D2048603",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E, this.camera_D2C498AC_C57F_5CC5_41A9_F489BE9561A5); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -138.26,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.32
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D7C54148_C4D7_EC4D_41E6_52399DF36DED",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E, this.camera_D2D2F8CB_C57F_5C53_41C1_04913648E132); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -147.31,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.07
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "7. 360 (ALCOBA PPAL) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_t.jpg"
 },
 {
  "id": "panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D6C255EF_C4D1_D443_41E3_977F416485FB",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E, this.camera_DDFF7AAF_C57F_5CC2_41E2_D6412DDCC935); this.mainPlayList.set('selectedIndex', 11)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 124.51,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D07C376F_C4D1_5443_41A9_8B1CC7CAA44E",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E, this.camera_DDCD0ACF_C57F_5C43_41D1_4EE7D4E16FD6); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -139.02,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "8. 360 (ALCOBA 02) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_t.jpg"
 },
 {
  "id": "panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D651C292_C4D3_6CDD_41E4_F05C0FCB603B",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D, this.camera_DD2038EA_C57F_5C4D_41DF_08DCE418BE79); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.56,
        "yaw": -150.32,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 6.09
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "9. 360 (BA\u00d1O PPAL) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_t.jpg"
 },
 {
  "id": "panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D770B71E_C4D3_55C5_41CA_FFDC0174F5A7",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8, this.camera_DC250B33_C57F_5DC3_41E6_C32FEDA63247); this.mainPlayList.set('selectedIndex', 12)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -123.44,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D187972F_C4D1_55C3_41DE_961F7591DCAF",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E, this.camera_DDD7CB0D_C57F_5DC7_41D3_C4B13CB3AC28); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -146.3,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.82
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "10. 360 (ALCOBA 03) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_t.jpg"
 },
 {
  "id": "panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D7640C76_C4D1_F445_41CD_4CA33B42B1D6",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832, this.camera_DD3E090A_C57F_5DCD_41E4_02A42DF8F834); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 14.73,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D00F3AEF_C52F_5C42_41E1_77268B44ECDD",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1, this.camera_DD685967_C57F_5C43_41B7_E18114B478AF); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 179.78,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 2.32
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D11E6720_C52F_55FD_41AB_29865CC46D12",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D, this.camera_DD1A4948_C57F_5C4D_41C4_C07C15339510); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 3.42,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.57
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D14D8F50_C531_545D_41E4_00D42C8DD880",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217, this.camera_DD0C0929_C57F_5DCF_41C5_14929EFA3E56); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -6.37,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 1.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "11. 360 (corredor) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_t.jpg"
 },
 {
  "id": "panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D014FBF7_C532_BC43_41E8_9B0729D5EDE1",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832, this.camera_DDE10A90_C57F_5CDD_41C8_EB726C7A2621); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": -144.8,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "12. 360 (BA\u00d1O alcobas) -  LA LIBERTAD - 2",
  "thumbnailUrl": "media/panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_t.jpg"
 },
 {
  "id": "panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_D0C8ADE6_C536_F445_41D9_CCB21A237629",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1, this.camera_DC33EB42_C57F_5C42_41D3_968F3E790B1B); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "hfov": 7.6,
        "yaw": 145.36,
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.44
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "12. 360 (BA\u00d1O alcobas) -  LA LIBERTAD",
  "thumbnailUrl": "media/panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_t.jpg"
 },
 {
  "id": "panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -2.63,
   "class": "PanoramaCameraPosition",
   "pitch": -5.88
  }
 },
 {
  "id": "mainPlayList",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 0)",
    "media": "this.panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_camera",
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
    "media": "this.panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8BA7622_C4D1_D7FD_41E4_5D6EE250963E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C873E2CD_C4D2_AC47_41D5_B73CDE35E57E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CF73CDC1_C4DF_74BF_41B4_D51309B7BD02_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CA8DAFFE_C4D3_7445_41E3_4ABD86332A75_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8454E05_C4D3_77C7_41E1_97550A5F7594_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C990D96D_C4D1_5C47_41BC_F4E8C666E217_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_CFB86340_C4D1_ADBD_41D9_10DA4974118D_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C86C17F2_C4D1_545D_41B1_2CFCA7B20832_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C87AB36A_C4D1_6C4D_41D2_48E7F315B34E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C816BA6D_C4D6_BC47_41CE_F742D57F3FF1_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "media": "this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C9CFE244_C4D6_EC45_41CE_EF18884F2F8E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)",
    "media": "this.panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8AA995D_C4D6_DC47_41CB_11D386B3512E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 0)",
    "media": "this.panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_C8A1BFEB_C4D6_B442_41B2_93F5142256A8_camera"
   }
  ]
 },
 "this.Menu_D293A84E_C57F_5C45_41E5_393922E39D25",
 {
  "id": "camera_D2E5486D_C57F_5C47_41E7_610A3104365A",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 173.63,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_D2FF687D_C57F_5C47_41C1_D35BE1B3ED4D",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -66.54,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_D2C9F88D_C57F_5CC7_41C4_7E57A724D9EE",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 7.82,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_D2C498AC_C57F_5CC5_41A9_F489BE9561A5",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -176.58,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_D2D2F8CB_C57F_5C53_41C1_04913648E132",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 29.68,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD2038EA_C57F_5C4D_41DF_08DCE418BE79",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 32.69,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD3E090A_C57F_5DCD_41E4_02A42DF8F834",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 40.98,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD0C0929_C57F_5DCF_41C5_14929EFA3E56",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -75.84,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD1A4948_C57F_5C4D_41C4_C07C15339510",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 41.74,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD685967_C57F_5C43_41B7_E18114B478AF",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 33.7,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD65A987_C57F_5CC3_41BE_7309E3FCC77D",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -8.76,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD7449A6_C57F_5CC5_419B_CA2482F33D8E",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 88.59,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD4079C5_C57F_5C47_41D2_63C653699625",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -4.65,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD5E79E4_C57F_5C45_41E2_122CCE3970D1",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -129.85,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDABAA04_C57F_5FC5_41D6_19755DF8C89D",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -61.27,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDB9FA23_C57F_5FC3_41B0_7B9A4EE9171A",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -4.99,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDB7EA42_C57F_5FBD_41E8_32BF1FF40140",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -73.83,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD85DA52_C57F_5C5D_41DA_345B9DAE4DAB",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -179.09,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DD933A81_C57F_5CBF_41DA_0DB66A2DDF42",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 55.3,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDE10A90_C57F_5CDD_41C8_EB726C7A2621",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -55.49,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDFF7AAF_C57F_5CC2_41E2_D6412DDCC935",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 35.2,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDCD0ACF_C57F_5C43_41D1_4EE7D4E16FD6",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -165.27,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDDAAAEE_C57F_5C45_41D9_3E4C5DA1B436",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 174.88,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DDD7CB0D_C57F_5DC7_41D3_C4B13CB3AC28",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.22,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DC250B33_C57F_5DC3_41E6_C32FEDA63247",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -34.64,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "camera_DC33EB42_C57F_5C42_41D3_968F3E790B1B",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 56.56,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 160,
  "id": "photo_7A1D2634_714C_3CEE_41D0_EA423895C904",
  "duration": 5000,
  "height": 80,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "duration": 5000,
  "height": 800,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "duration": 5000,
  "height": 800,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "duration": 5000,
  "height": 2000,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "duration": 5000,
  "height": 2000,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "duration": 5000,
  "height": 2000,
  "class": "Photo"
 },
 {
  "image": {
   "levels": [
    {
     "url": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "duration": 5000,
  "height": 2000,
  "class": "Photo"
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
  "progressBackgroundOpacity": 1,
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
  "shadow": false,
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
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarRight": 0,
  "toolTipShadowSpread": 0,
  "minHeight": 50,
  "progressBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "transitionDuration": 500,
  "paddingTop": 0,
  "toolTipBorderRadius": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarBorderSize": 0,
  "minWidth": 100,
  "height": "100%",
  "width": "100%",
  "toolTipBorderSize": 0,
  "paddingBottom": 0,
  "playbackBarHeadHeight": 15,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "progressBackgroundColorDirection": "vertical",
  "class": "ViewerArea",
  "toolTipDisplayTime": 600,
  "toolTipFontColor": "#FFFFFF",
  "playbackBarProgressBorderSize": 0,
  "progressBarBorderColor": "#000000",
  "progressBarBorderRadius": 0,
  "playbackBarHeadBorderRadius": 0,
  "propagateClick": false,
  "playbackBarHeadBorderColor": "#000000",
  "progressBarBackgroundColorRatios": [
   0
  ],
  "top": 0,
  "toolTipPaddingRight": 14,
  "playbackBarBottom": 5,
  "progressOpacity": 1,
  "progressRight": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "toolTipShadowOpacity": 0,
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowColor": "#000000",
  "playbackBarHeadShadowVerticalLength": 0,
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "transitionMode": "blending",
  "id": "MainViewer",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "progressBorderColor": "#000000",
  "toolTipFontFamily": "Arial",
  "playbackBarHeadBorderSize": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical"
 },
 {
  "children": [
   {
    "gap": 10,
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "paddingLeft": 0,
      "toolTipBackgroundColor": "#000000",
      "minWidth": 1,
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "width": "17.48%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Full Screen",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "maxWidth": 70,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "shadow": false,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "maxHeight": 70,
      "toolTipPaddingRight": 14,
      "borderSize": 0,
      "minHeight": 1,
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
      "paddingLeft": 0,
      "toolTipBackgroundColor": "#000000",
      "minWidth": 1,
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "width": "17.15%",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Audio On/Off",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "maxWidth": 70,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "shadow": false,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "maxHeight": 70,
      "toolTipPaddingRight": 14,
      "borderSize": 0,
      "minHeight": 1,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     }
    ],
    "paddingLeft": 0,
    "scrollBarVisible": "rollOver",
    "minWidth": 1,
    "paddingRight": 0,
    "height": "100%",
    "overflow": "visible",
    "width": "75.269%",
    "scrollBarWidth": 10,
    "layout": "horizontal",
    "paddingBottom": 0,
    "verticalAlign": "middle",
    "class": "Container",
    "creationPolicy": "delayed",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "right",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "shadow": false,
    "data": {
     "name": "-Hide buttons"
    },
    "scrollBarColor": "#000000",
    "borderSize": 0,
    "contentOpaque": false,
    "minHeight": 1,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "minWidth": 265,
  "paddingRight": 0,
  "overflow": "visible",
  "width": "22.545%",
  "layout": "horizontal",
  "paddingBottom": 0,
  "class": "Container",
  "scrollBarWidth": 10,
  "verticalAlign": "middle",
  "top": "89%",
  "creationPolicy": "delayed",
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "scrollBarMargin": 2,
  "shadow": false,
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "scrollBarColor": "#000000",
  "borderSize": 0,
  "contentOpaque": false,
  "minHeight": 50,
  "borderRadius": 5,
  "right": 25,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "minWidth": 300,
  "paddingRight": 0,
  "height": "25%",
  "overflow": "visible",
  "width": "21%",
  "layout": "vertical",
  "paddingBottom": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "top",
  "class": "Container",
  "top": "3.5%",
  "creationPolicy": "delayed",
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "scrollBarMargin": 2,
  "shadow": false,
  "data": {
   "name": "--Stickers Container"
  },
  "scrollBarColor": "#000000",
  "borderSize": 0,
  "contentOpaque": false,
  "minHeight": 120,
  "left": "2.14%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "selectedItemThumbnailShadow": true,
  "backgroundOpacity": 0.25,
  "backgroundColor": [
   "#000000"
  ],
  "itemHorizontalAlign": "center",
  "paddingLeft": 15,
  "paddingRight": 15,
  "itemBackgroundColorDirection": "vertical",
  "itemBackgroundColor": [],
  "itemLabelHorizontalAlign": "center",
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColorRatios": [
   0
  ],
  "maxWidth": 150,
  "selectedItemLabelFontWeight": "bold",
  "itemBorderRadius": 0,
  "selectedItemBackgroundColorRatios": [],
  "itemPaddingTop": 3,
  "itemLabelFontFamily": "Arial",
  "itemLabelPosition": "bottom",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "scrollBarOpacity": 1,
  "itemThumbnailShadow": false,
  "scrollBarColor": "#52B7EF",
  "shadow": false,
  "selectedItemBackgroundColor": [],
  "itemBackgroundOpacity": 0,
  "selectedItemBorderRadius": 0,
  "itemThumbnailWidth": 80,
  "borderSize": 0,
  "minHeight": 1,
  "rollOverItemLabelFontWeight": "bold",
  "itemLabelGap": 9,
  "itemLabelFontColor": "#FFFFFF",
  "paddingTop": 20,
  "backgroundColorDirection": "vertical",
  "gap": 10,
  "itemThumbnailBorderRadius": 50,
  "itemPaddingLeft": 3,
  "selectedItemLabelFontStyle": "italic",
  "itemVerticalAlign": "middle",
  "itemOpacity": 1,
  "minWidth": 1,
  "itemThumbnailOpacity": 1,
  "selectedItemBorderSize": 0,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "layout": "vertical",
  "paddingBottom": 20,
  "scrollBarWidth": 7,
  "height": "82.127%",
  "class": "ThumbnailList",
  "itemPaddingRight": 3,
  "verticalAlign": "top",
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "itemLabelFontWeight": "normal",
  "rollOverItemLabelTextDecoration": "underline",
  "selectedItemThumbnailShadowVerticalLength": 0,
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
  "selectedItemThumbnailShadowOpacity": 0.73,
  "right": "2%",
  "scrollBarVisible": "rollOver"
 },
 {
  "children": [
   {
    "gap": 10,
    "paddingLeft": 0,
    "scrollBarVisible": "rollOver",
    "minWidth": 1,
    "paddingRight": 0,
    "height": "55.435%",
    "overflow": "visible",
    "width": "100%",
    "scrollBarWidth": 10,
    "layout": "horizontal",
    "paddingBottom": 0,
    "verticalAlign": "middle",
    "class": "Container",
    "creationPolicy": "delayed",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "left",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "shadow": false,
    "data": {
     "name": "Container Content"
    },
    "scrollBarColor": "#000000",
    "borderSize": 0,
    "contentOpaque": false,
    "minHeight": 1,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "paddingLeft": 0,
  "scrollBarVisible": "rollOver",
  "minWidth": 1,
  "paddingRight": 0,
  "height": 92,
  "overflow": "visible",
  "width": "37.394%",
  "layout": "vertical",
  "paddingBottom": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "bottom",
  "class": "Container",
  "creationPolicy": "delayed",
  "scrollBarMargin": 2,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "shadow": false,
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "scrollBarColor": "#000000",
  "borderSize": 0,
  "contentOpaque": false,
  "minHeight": 1,
  "left": "2%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "paddingLeft": 0,
  "minWidth": 1,
  "paddingRight": 0,
  "height": "5%",
  "width": "5%",
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "maxWidth": 485,
  "class": "Image",
  "scaleMode": "fit_inside",
  "verticalAlign": "middle",
  "top": "0.98%",
  "propagateClick": false,
  "horizontalAlign": "center",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "shadow": false,
  "data": {
   "name": "Image21736"
  },
  "maxHeight": 265,
  "borderSize": 0,
  "minHeight": 1,
  "borderRadius": 0,
  "right": "0.6%",
  "backgroundOpacity": 0,
  "paddingTop": 0
 }
], 
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "gap": 10,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "paddingLeft": 0,
 "scrollBarVisible": "rollOver",
 "minWidth": 20,
 "paddingRight": 0,
 "height": "100%",
 "overflow": "visible",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "width": "100%",
 "layout": "absolute",
 "paddingBottom": 0,
 "scrollBarWidth": 10,
 "verticalAlign": "top",
 "class": "Player",
 "creationPolicy": "delayed",
 "scrollBarMargin": 2,
 "propagateClick": false,
 "vrPolyfillScale": 0.85,
 "scrollBarOpacity": 0.5,
 "horizontalAlign": "left",
 "shadow": false,
 "data": {
  "name": "Player463"
 },
 "id": "rootPlayer",
 "scrollBarColor": "#000000",
 "borderSize": 0,
 "contentOpaque": false,
 "minHeight": 20,
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scripts": {
  "getKey": function(key){  return window[key]; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "registerKey": function(key, value){  window[key] = value; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "unregisterKey": function(key){  delete window[key]; },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "existsKey": function(key){  return key in window; },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } }
 },
 "paddingTop": 0
})