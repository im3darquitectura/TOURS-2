TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29, this.camera_76323916_7AC5_D263_41B0_E7A52C8BF845); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_7708A4CF_7AC4_B3E1_41D9_3451D3A1B13D",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 16.99,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_0_HS_2_0.png",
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
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_76043905_7AC5_D261_41BA_3D246DAF5AFB); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_770894CF_7AC4_B3E1_41CC_49197C49FC48",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 50.65,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_t.jpg"
   }
  ],
  "cardboardMenu": {
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
   "opacity": 0.4,
   "class": "Menu",
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "label": "01. 360 PARQUEADERO",
     "click": "this.mainPlayList.set('selectedIndex', 0)",
     "class": "MenuItem"
    },
    {
     "label": "02. 360 BASKET",
     "click": "this.mainPlayList.set('selectedIndex', 1)",
     "class": "MenuItem"
    },
    {
     "label": "3. 360 ARBOL",
     "click": "this.mainPlayList.set('selectedIndex', 2)",
     "class": "MenuItem"
    },
    {
     "label": "4. 360 SALA",
     "click": "this.mainPlayList.set('selectedIndex', 3)",
     "class": "MenuItem"
    },
    {
     "label": "5. 360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 4)",
     "class": "MenuItem"
    },
    {
     "label": "6. 360 COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 5)",
     "class": "MenuItem"
    },
    {
     "label": "7. 360 BIBLIOTECA",
     "click": "this.mainPlayList.set('selectedIndex', 6)",
     "class": "MenuItem"
    },
    {
     "label": "8. 360 ALCOBA 2",
     "click": "this.mainPlayList.set('selectedIndex', 7)",
     "class": "MenuItem"
    },
    {
     "label": "9. 360 PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 8)",
     "class": "MenuItem"
    },
    {
     "label": "10. 360 CAVA  - CASA  MH",
     "click": "this.mainPlayList.set('selectedIndex', 9)",
     "class": "MenuItem"
    },
    {
     "label": "11. 360 SALON TV   - CASA  MH",
     "click": "this.mainPlayList.set('selectedIndex', 10)",
     "class": "MenuItem"
    },
    {
     "label": "12. 360 baño social  - CASA  MH",
     "click": "this.mainPlayList.set('selectedIndex', 11)",
     "class": "MenuItem"
    },
    {
     "label": "13. 360 baño ppal- CASA  MH",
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
  "label": "01. 360 PARQUEADERO",
  "thumbnailUrl": "media/panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_t.jpg"
 },
 {
  "viewerArea": "this.MainViewer",
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "width": "17.15%",
   "paddingRight": 0,
   "maxWidth": 70,
   "mode": "push",
   "paddingBottom": 0,
   "minWidth": 1,
   "shadow": false,
   "paddingLeft": 0,
   "class": "IconButton",
   "transparencyActive": false,
   "verticalAlign": "middle",
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "data": {
    "name": "IconButton8475"
   },
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "maxHeight": 70,
   "minHeight": 1,
   "borderRadius": 0,
   "borderSize": 0,
   "height": "76.75%",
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
  "automaticZoomSpeed": 10,
  "id": "panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 56.48,
   "class": "PanoramaCameraPosition",
   "pitch": 5.14
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4, this.camera_7611D8E3_7AC5_D3A1_41DE_5AD881FF99B8); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_B710FF76_BCCF_15EC_41D2_C3DCEF830CCE",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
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
           "url": "media/panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.82
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "02. 360 BASKET",
  "thumbnailUrl": "media/panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B, this.camera_74382886_7AC5_D263_41DB_53CC8D5E7397); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA20220_B28B_42AE_41E5_47D602506779",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 175.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6, this.camera_741C8864_7AC5_D2A7_41D4_E7C6BAC19293); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA21220_B28B_42AE_41AF_4B0DBA6113A2",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 144.11,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.93
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4, this.camera_740E4875_7AC5_D2A1_41D8_EF37B2F7D88F); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA23220_B28B_42AE_41D9_46A39AB17877",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -112.9,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8, this.camera_766608C0_7AC5_D3DF_41BE_DFDF37B71D02); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA25220_B28B_42AE_41E2_138515926C0A",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 6.95,
        "yaw": 26.29,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_7_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 23.93
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359, this.camera_7462D853_7AC5_D2E1_41B6_2915152D4200); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA26220_B28B_42AE_41DF_15D6948D0699",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.59,
        "yaw": 84.32,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597, this.camera_7619C8D2_7AC5_D3E3_41D3_C8354C86A76A); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA28220_B28B_42AE_41D9_277B94831410",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.59,
        "yaw": 56.18,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_0_HS_9_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "3. 360 ARBOL",
  "thumbnailUrl": "media/panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_FC074829_F77D_3DCF_41C2_4280CA60177B",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6, this.camera_7447A830_7AC5_D2BF_418D_40AA0A84F4AB); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_FC07682A_F77D_3DCC_41EA_D5308D0A7E81",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -8.79,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.23
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E, this.camera_745BA80E_7AC5_D263_41D9_880941EE9FA9); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_FC07782A_F77D_3DCC_41D8_944D097A410F",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 63.21,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_74A957FD_7AC5_DDA1_41D1_B744FA3F0352); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_FC06882A_F77D_3DCC_41B9_78BAF094A2DC",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.59,
        "yaw": -88.77,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_FC06B82A_F77D_3DCC_41D1_0A3D289F624A",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.53,
        "yaw": -75.71,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 7.85
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_FC06C82B_F77D_3DCD_41C3_47D33DE16A5C",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.59,
        "yaw": -135.75,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_7_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE, this.camera_7455F81F_7AC5_D261_41CA_D14BDD2CCA0A); this.mainPlayList.set('selectedIndex', 11)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_FC06D82B_F77D_3DCD_41D5_F4C2083899B6",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 135.32,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_0_HS_9_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "4. 360 SALA",
  "thumbnailUrl": "media/panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B, this.camera_74F5B78F_7AC5_DE61_41CA_09FD19D809AE); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_BF4260A0_B28B_7FAE_41D5_54E0ACAC3EEC",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -162.63,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.45
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_74E7B7AB_7AC5_DDA1_41D3_F78AB71D094B); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BF4270A0_B28B_7FAE_41DC_A302ECB2931D",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -125.7,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "5. 360 TERRAZA",
  "thumbnailUrl": "media/panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 173.48,
   "class": "PanoramaCameraPosition",
   "pitch": -6.42
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B, this.camera_74CCC754_7AC5_DEE7_41AD_65D95BE5C88D); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BC820D67_B28A_C6B2_41E3_7AD9A37B8B75",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -85.26,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "6. 360 COCINA",
  "thumbnailUrl": "media/panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_7621F938_7AC5_D2AF_41A9_C68C9E79FAB9); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BEED19C0_B295_C1EE_41CE_5A33CBF0EB74",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.56,
        "yaw": 102.64,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 5.84
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9, this.camera_76284927_7AC5_D2A1_41AF_473B4BE672B3); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BEEDF9C1_B295_C1EE_41DB_42120FE7BDDE",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.58,
        "yaw": -70.94,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 4.84
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9, this.camera_77DFE949_7AC5_D2E1_41D0_12BE70B64F5D); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BEEDC9C1_B295_C1EE_41DE_CA591AE4C145",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.59,
        "yaw": -102.59,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 3.83
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "7. 360 BIBLIOTECA",
  "thumbnailUrl": "media/panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 110.34,
   "class": "PanoramaCameraPosition",
   "pitch": -0.02
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8, this.camera_760FC8F4_7AC5_D3A7_41D1_EAB43FCA0E59); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_FB0DF5E7_F785_7644_41E5_0E8D1FA37CB6",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.58,
        "yaw": 30.05,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 4.08
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "8. 360 ALCOBA 2",
  "thumbnailUrl": "media/panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.setCameraSameSpotAsMedia(this.camera_F955BAEE_F78C_D247_41E7_835FDA09E4CB, this.panorama_F9BE492B_F783_5FCC_41E5_09685D4EF555); this.startPanoramaWithCamera(this.panorama_FBBB1760_F785_327B_418C_04D938FEF270, this.camera_F955BAEE_F78C_D247_41E7_835FDA09E4CB)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_749BED4D_7AC4_52E1_41DC_AC1B40CF989C",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "items": [
       {
        "hfov": 7.51,
        "yaw": 154.88,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 134,
           "url": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -5.21
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8, this.camera_7482B7DA_7AC5_DDE3_419F_CB4D0349AE16); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "id": "overlay_749BCD4D_7AC4_52E1_4192_6E6FD9E31326",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -26.47,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_0_HS_7_0.png",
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
        "click": "this.startPanoramaWithCamera(this.panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F, this.camera_74BF57EC_7AC5_DDA7_41DC_C33AA9F33333); this.mainPlayList.set('selectedIndex', 12)",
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
      "id": "overlay_749B0D4D_7AC4_52E1_4183_A15761B71179",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -8.38,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 2.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "9. 360 PPAL",
  "thumbnailUrl": "media/panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 22.31,
   "class": "PanoramaCameraPosition",
   "pitch": -0.92
  }
 },
 {
  "hfov": 360,
  "hfovMin": 100,
  "id": "panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_749057C8_7AC5_DDEF_41CA_B1CE76DD0E6B); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCA735D2_B297_C192_41C1_9B69E758C778",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 175.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_0_HS_2_0.png",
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
    "thumbnailUrl": "media/panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "10. 360 CAVA  - CASA  MH",
  "thumbnailUrl": "media/panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55, this.camera_74715842_7AC5_D2E3_41CA_66466D56457E); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_BCB68823_B296_CEB2_41E5_18A0029FE5FA",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": 137.33,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_0_HS_0_0.png",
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
    "thumbnailUrl": "media/panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "11. 360 SALON TV   - CASA  MH",
  "thumbnailUrl": "media/panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B, this.camera_74F8F772_7AC5_DEA3_41D3_0151953664A5); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_B1957994_BCCD_1D2D_41E4_1ED19149721B",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 12.36,
        "yaw": 167.85,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 224,
           "width": 221,
           "url": "media/panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "12. 360 ba\u00f1o social  - CASA  MH",
  "thumbnailUrl": "media/panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_camera",
  "class": "PanoramaCamera",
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
  "id": "panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F",
  "frames": [
   {
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    },
    "overlays": [
     {
      "rollOverDisplay": false,
      "areas": [
       {
        "click": "this.startPanoramaWithCamera(this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9, this.camera_77D4395A_7AC5_D2E3_41C2_6FD03A2EDA42); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "image"
       }
      ],
      "id": "overlay_B21F4821_BCD5_1B64_41B2_8C0F63616204",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "maps": [],
      "enabledInCardboard": true,
      "items": [
       {
        "hfov": 7.6,
        "yaw": -151.58,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.57
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_t.jpg"
   }
  ],
  "cardboardMenu": "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
  "pitch": 0,
  "hfovMax": 100,
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "label": "13. 360 ba\u00f1o ppal- CASA  MH",
  "thumbnailUrl": "media/panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_t.jpg"
 },
 {
  "automaticZoomSpeed": 10,
  "id": "panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_camera",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "id": "mainPlayList",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "media": "this.panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "end": "this.trigger('tourEnded')",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 0)"
   }
  ]
 },
 {
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "media": "this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_7708C4CF_7AC4_B3E1_41D4_01C539BFE9E4_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B710EF76_BCCF_15EC_41CD_7BE921594A29_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCA3E21F_B28B_4291_41E0_86606D51BC55_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_FC074829_F77D_3DCF_41C2_4280CA60177B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BF42009F_B28B_7F92_41BB_499ADC41BDE6_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BC826D66_B28A_C6B2_41D5_FBF5EC0E327E_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BEED09C0_B295_C1EE_41E1_A31FE0773DD8_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_FB0DE5E7_F785_7644_41DF_859599AE58E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_749B9D4D_7AC4_52E1_41D1_5F90DE6CF4E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCA745D1_B297_C1EE_41E4_0309FC6F8359_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "media": "this.panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_BCB6E823_B296_CEB2_41C9_7BA6EAA95597_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)",
    "media": "this.panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B6BE22B5_BCCF_0F6C_41BE_0E335057BEBE_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 0)",
    "media": "this.panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B7AA1C60_BCCE_FBE4_41E0_B05C1B358D9F_camera",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 "this.Menu_7722670E_7AC5_DE63_41D2_4A76CE8020C2",
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74CCC754_7AC5_DEE7_41AD_65D95BE5C88D",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -116.79,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74F8F772_7AC5_DEA3_41D3_0151953664A5",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -44.68,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74F5B78F_7AC5_DE61_41CA_09FD19D809AE",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 171.21,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74E7B7AB_7AC5_DDA1_41D3_F78AB71D094B",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -35.89,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_749057C8_7AC5_DDEF_41CA_B1CE76DD0E6B",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -95.68,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7482B7DA_7AC5_DDE3_419F_CB4D0349AE16",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 77.41,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74BF57EC_7AC5_DDA7_41DC_C33AA9F33333",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 28.42,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74A957FD_7AC5_DDA1_41D1_B744FA3F0352",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -4.24,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_745BA80E_7AC5_D263_41D9_880941EE9FA9",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 94.74,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7455F81F_7AC5_D261_41CA_D14BDD2CCA0A",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -12.15,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7447A830_7AC5_D2BF_418D_40AA0A84F4AB",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 17.37,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74715842_7AC5_D2E3_41CA_66466D56457E",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -123.82,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7462D853_7AC5_D2E1_41B6_2915152D4200",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -4.24,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_741C8864_7AC5_D2A7_41D4_E7C6BAC19293",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 54.3,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_740E4875_7AC5_D2A1_41D8_EF37B2F7D88F",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -129.35,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_74382886_7AC5_D263_41DB_53CC8D5E7397",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 91.23,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_766608C0_7AC5_D3DF_41BE_DFDF37B71D02",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -77.36,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7619C8D2_7AC5_D3E3_41D3_C8354C86A76A",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -42.67,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7611D8E3_7AC5_D3A1_41DE_5AD881FF99B8",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -163.01,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_760FC8F4_7AC5_D3A7_41D1_EAB43FCA0E59",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 109.06,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_76043905_7AC5_D261_41BA_3D246DAF5AFB",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 67.1,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_76323916_7AC5_D263_41B0_E7A52C8BF845",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.26,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_76284927_7AC5_D2A1_41AF_473B4BE672B3",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -149.95,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_7621F938_7AC5_D2AF_41A9_C68C9E79FAB9",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": -153.71,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_77DFE949_7AC5_D2E1_41D0_12BE70B64F5D",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 153.53,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
 },
 {
  "automaticZoomSpeed": 10,
  "id": "camera_77D4395A_7AC5_D2E3_41C2_6FD03A2EDA42",
  "class": "PanoramaCamera",
  "initialPosition": {
   "hfov": 100,
   "yaw": 171.62,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  }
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
  "progressBackgroundOpacity": 1,
  "toolTipBackgroundColor": "#000000",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "toolTipTextShadowBlurRadius": 3,
  "playbackBarBorderRadius": 0,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "paddingRight": 0,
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
  "playbackBarRight": 0,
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
  "minWidth": 100,
  "toolTipFontStyle": "normal",
  "playbackBarHeadHeight": 15,
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "toolTipFontWeight": "normal",
  "class": "ViewerArea",
  "toolTipDisplayTime": 600,
  "toolTipFontColor": "#FFFFFF",
  "playbackBarProgressBorderSize": 0,
  "playbackBarHeadBorderRadius": 0,
  "progressBackgroundColorDirection": "vertical",
  "progressBarBorderRadius": 0,
  "top": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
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
  "progressBorderColor": "#000000",
  "progressBarBackgroundColorDirection": "vertical",
  "progressBarBorderColor": "#000000",
  "id": "MainViewer",
  "minHeight": 50,
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowColor": "#000000",
  "playbackBarHeadShadowVerticalLength": 0,
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "toolTipFontFamily": "Arial",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "transitionMode": "blending",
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
      "maxWidth": 70,
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Full Screen",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minWidth": 1,
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipFontWeight": "normal",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "toolTipPaddingTop": 9,
      "maxHeight": 70,
      "borderSize": 0,
      "minHeight": 1,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "height": "76.75%",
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
      "maxWidth": 70,
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Audio On/Off",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minWidth": 1,
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipFontWeight": "normal",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "toolTipPaddingTop": 9,
      "maxHeight": 70,
      "borderSize": 0,
      "minHeight": 1,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "height": "76.75%",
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
    "minWidth": 1,
    "shadow": false,
    "paddingLeft": 0,
    "scrollBarWidth": 10,
    "class": "Container",
    "verticalAlign": "middle",
    "layout": "horizontal",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "creationPolicy": "delayed",
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "right",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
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
  "scrollBarVisible": "rollOver",
  "width": "22.545%",
  "paddingRight": 0,
  "overflow": "visible",
  "paddingBottom": 0,
  "minWidth": 265,
  "class": "Container",
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "top": "89%",
  "verticalAlign": "middle",
  "layout": "horizontal",
  "propagateClick": false,
  "creationPolicy": "delayed",
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "scrollBarColor": "#000000",
  "borderSize": 0,
  "contentOpaque": false,
  "minHeight": 50,
  "borderRadius": 5,
  "backgroundOpacity": 0,
  "right": 25,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "width": "21%",
  "height": "25%",
  "overflow": "visible",
  "paddingRight": 0,
  "paddingBottom": 0,
  "minWidth": 300,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "class": "Container",
  "top": "3.5%",
  "verticalAlign": "top",
  "layout": "vertical",
  "propagateClick": false,
  "creationPolicy": "delayed",
  "scrollBarOpacity": 0.5,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "scrollBarMargin": 2,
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
  "height": "82.127%",
  "right": "2%",
  "backgroundColor": [
   "#000000"
  ],
  "itemHorizontalAlign": "center",
  "itemBackgroundColorDirection": "vertical",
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
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "layout": "vertical",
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
  "maxWidth": 150,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "paddingBottom": 20,
  "paddingLeft": 15,
  "scrollBarWidth": 7,
  "selectedItemBorderSize": 0,
  "itemPaddingBottom": 3,
  "class": "ThumbnailList",
  "selectedItemThumbnailShadowVerticalLength": 0,
  "itemPaddingRight": 3,
  "minWidth": 1,
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "itemLabelTextDecoration": "none",
  "visible": false,
  "itemLabelFontStyle": "normal",
  "propagateClick": false,
  "verticalAlign": "top",
  "rollOverItemLabelTextDecoration": "underline",
  "horizontalAlign": "left",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "data": {
   "name": "-ThumbnailList"
  },
  "itemMode": "normal",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "itemLabelFontWeight": "normal",
  "minHeight": 1,
  "borderRadius": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontSize": 12,
  "itemThumbnailHeight": 80,
  "itemBackgroundColorRatios": [],
  "itemLabelFontSize": 12,
  "selectedItemThumbnailShadowOpacity": 0.73,
  "backgroundOpacity": 0.25,
  "scrollBarVisible": "rollOver"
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
    "minWidth": 1,
    "shadow": false,
    "paddingLeft": 0,
    "scrollBarWidth": 10,
    "class": "Container",
    "verticalAlign": "middle",
    "layout": "horizontal",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "creationPolicy": "delayed",
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "left",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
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
  "scrollBarVisible": "rollOver",
  "width": "37.394%",
  "paddingRight": 0,
  "height": 92,
  "overflow": "visible",
  "paddingBottom": 0,
  "minWidth": 1,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "class": "Container",
  "verticalAlign": "bottom",
  "layout": "vertical",
  "scrollBarMargin": 2,
  "propagateClick": false,
  "creationPolicy": "delayed",
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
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
  "width": "5%",
  "paddingRight": 0,
  "maxWidth": 485,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "minWidth": 1,
  "class": "Image",
  "shadow": false,
  "paddingLeft": 0,
  "top": "0.98%",
  "verticalAlign": "middle",
  "propagateClick": false,
  "horizontalAlign": "center",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "maxHeight": 265,
  "borderSize": 0,
  "minHeight": 1,
  "borderRadius": 0,
  "height": "5%",
  "backgroundOpacity": 0,
  "right": "0.6%",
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
 "minWidth": 20,
 "shadow": false,
 "paddingLeft": 0,
 "scrollBarWidth": 10,
 "class": "Player",
 "verticalAlign": "top",
 "layout": "absolute",
 "scrollBarMargin": 2,
 "propagateClick": false,
 "vrPolyfillScale": 0.85,
 "scrollBarOpacity": 0.5,
 "horizontalAlign": "left",
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "creationPolicy": "delayed",
 "scrollBarColor": "#000000",
 "mobileMipmappingEnabled": false,
 "borderSize": 0,
 "contentOpaque": false,
 "minHeight": 20,
 "borderRadius": 0,
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scripts": {
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getKey": function(key){  return window[key]; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "existsKey": function(key){  return key in window; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "unregisterKey": function(key){  delete window[key]; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "registerKey": function(key, value){  window[key] = value; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } }
 },
 "paddingTop": 0
})