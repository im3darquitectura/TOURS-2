TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "class": "Menu",
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
   "opacity": 0.4,
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "class": "MenuItem",
     "label": "01. 360 ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "class": "MenuItem",
     "label": "02. 360 HALL",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "3. 360 COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "4. 360 COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "5. 360 SALA",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "class": "MenuItem",
     "label": "6. 360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "class": "MenuItem",
     "label": "7. 360 CONECTOR",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "class": "MenuItem",
     "label": "8. 360 HAB PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "class": "MenuItem",
     "label": "9. 360 HALL HAB",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "class": "MenuItem",
     "label": "12. 360 HABITACION 1",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "class": "MenuItem",
     "label": "13. 360 HABITACION 2",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    },
    {
     "class": "MenuItem",
     "label": "14. 360 BAÑO PPAL CASA TOGA",
     "click": "this.mainPlayList.set('selectedIndex', 11)"
    },
    {
     "class": "MenuItem",
     "label": "15. 360 BAÑO CASA TOGA -",
     "click": "this.mainPlayList.set('selectedIndex', 12)"
    },
    {
     "class": "MenuItem",
     "label": "16. 360 BAÑO 2 CASA TOGA",
     "click": "this.mainPlayList.set('selectedIndex', 13)"
    },
    {
     "class": "MenuItem",
     "label": "17. 360 multiple - CASA TOGA",
     "click": "this.mainPlayList.set('selectedIndex', 14)"
    }
   ],
   "rollOverBackgroundColor": "#000000"
  },
  "id": "panorama_B288BE20_B9D3_8A38_41DA_38504E389F57",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B288AE20_B9D3_8A38_41DD_B681528803CD",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1, this.camera_A849E38C_BA4E_9A0F_41D4_15794911EAD5); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 17.74,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B288BE20_B9D3_8A38_41DA_38504E389F57.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_t.jpg",
  "class": "Panorama",
  "label": "01. 360 ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "gyroscopeVerticalDraggingEnabled": false,
  "class": "PanoramaPlayer",
  "mouseControlMode": "drag_rotation",
  "id": "MainViewerPanoramaPlayer",
  "displayPlaybackBar": true,
  "gyroscopeEnabled": true,
  "touchControlMode": "drag_acceleration",
  "preloadEnabled": false,
  "viewerArea": "this.MainViewer",
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "minWidth": 1,
   "width": "17.15%",
   "paddingRight": 0,
   "height": "76.75%",
   "mode": "push",
   "class": "IconButton",
   "maxWidth": 70,
   "paddingBottom": 0,
   "shadow": false,
   "verticalAlign": "middle",
   "transparencyActive": false,
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "data": {
    "name": "IconButton8475"
   },
   "maxHeight": 70,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "paddingLeft": 0,
   "minHeight": 1,
   "borderRadius": 0,
   "borderSize": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.69,
   "pitch": -0.48
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B6BECFCC_B9D2_8A08_41E2_D3A1E5A9C62C",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B288BE20_B9D3_8A38_41DA_38504E389F57, this.camera_A92C712A_BA4E_960B_41E1_3CD443F65C40); this.mainPlayList.set('selectedIndex', 0)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.01,
        "yaw": 173.96,
        "image": {
         "levels": [
          {
           "height": 193,
           "class": "ImageResourceLevel",
           "width": 143,
           "url": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.82
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B6BEDFCC_B9D2_8A09_41C8_03CB002E0085",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94, this.camera_AB5CB172_BA4E_961B_41A5_32C5E829C358); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 19.5,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_0_HS_8_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B6BEEFCD_B9D2_8A08_41E5_95B0C27448DF",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825, this.camera_AB592185_BA4E_96F9_41DB_A90355EC903F); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -26.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_0_HS_10_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_t.jpg",
  "class": "Panorama",
  "label": "02. 360 HALL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -7.81,
   "pitch": 2.7
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B426D759_B9D5_9A08_41CB_6A2CB910E605",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825, this.camera_ABFC32C5_BA4E_9A79_41D3_4C54041EC007); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 90.6,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B426C759_B9D5_9A08_41E4_BCB03B886BC4",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E, this.camera_ABC7F2B1_BA4E_9A19_41DB_2048645B606F); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 42.87,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_0_HS_4_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_t.jpg",
  "class": "Panorama",
  "label": "3. 360 COCINA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 173.48,
   "pitch": -6.42
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B4C46EE0_B9DF_8A37_41C6_8F01E248BAD8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38, this.camera_AB533197_BA4E_9619_41A2_189FD7D2FA9A); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -69.08,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.98
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B4C41EE0_B9DF_8A37_41E7_0AB91D69EE98",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E, this.camera_AB4DE1A9_BA4E_9609_41DA_0C9244EC3C0A); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 9.7,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B4C40EE1_B9DF_8A39_41E3_6C780281574B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1, this.camera_AB44C1BB_BA4E_9609_41A3_CA3051AD9D27); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 118.73,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_0_HS_4_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B4C5DEE1_B9DF_8A39_41CF_D90A7D6E93CE",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94, this.camera_AB7A61CC_BA4E_960F_41E6_4E46FF759B05); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 64.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_0_HS_5_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B4C5CEE1_B9DF_8A39_41E3_1708CB66566D",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 93.86,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_0_HS_6_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_t.jpg",
  "class": "Panorama",
  "label": "4. 360 COMEDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B514A9F2_B9DD_B61B_41BA_DB621691F1E4",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E, this.camera_A80B431F_BA4E_9A09_41CF_088FD0D89666); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -33,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B514B9F2_B9DD_B61B_41E2_E266BB840209",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93, this.camera_A814B30D_BA4E_9A09_41E2_079BF40459E2); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 134.31,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B51499F2_B9DD_B61B_41E6_9306F0FAA640",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825, this.camera_A8341344_BA4E_9A7F_41D8_4B924C8B6100); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -96.06,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B51479F2_B9DD_B61B_41E3_91F9995D6795",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1, this.camera_A8019331_BA4E_9A19_419C_88AD11A47508); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 179.78,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_0_HS_4_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_t.jpg",
  "class": "Panorama",
  "label": "5. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B425B1D1_B9D2_9618_41E4_6D915FFFCA09",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94, this.camera_A900A106_BA4E_97FB_41D0_A175E3EBF2A0); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 124.26,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B425A1D2_B9D2_9618_41DD_343A0B5ED625",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825, this.camera_A9394118_BA4E_9617_41D8_0C195923D6ED); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": -179.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B42641D2_B9D2_9618_41E0_F674E2356BFF",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38, this.camera_A90650F5_BA4E_9619_41A6_1717E87384FC); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -115.91,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_t.jpg",
  "class": "Panorama",
  "label": "6. 360 TERRAZA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B59DC172_B9D5_F61B_41D6_E2F7304C1753",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94, this.camera_ABDB828C_BA4E_9A0F_41C7_D7C9A998CBC1); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": -89.05,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.69
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B59DD172_B9D5_F61B_41DA_F735A0F1D550",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB, this.camera_ABA2627A_BA4E_9A0B_41E3_E081E6DED420); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.58,
        "yaw": 90.35,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -4.21
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B59DE172_B9D5_F61B_41E0_203516F63052",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A, this.camera_ABD1829E_BA4E_9A0B_41D6_A1A36D9EE410); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 153.4,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.71
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_t.jpg",
  "class": "Panorama",
  "label": "7. 360 CONECTOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 110.34,
   "pitch": -0.02
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_A9582893_BA56_9618_418E_B089BFFE63AB",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_A9580893_BA56_9618_41BC_8D3FCB24E683",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93, this.camera_AB68F1F1_BA4E_9619_41D4_6CB99C0566E6); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 155.66,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.57
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_A9587893_BA56_9618_41A1_D3D408B5AF8E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E, this.camera_AB72B1DF_BA4E_9609_41C4_801AA75D1B5C); this.mainPlayList.set('selectedIndex', 11)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 145.62,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_A9582893_BA56_9618_418E_B089BFFE63AB_t.jpg",
  "class": "Panorama",
  "label": "8. 360 HAB PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_A9582893_BA56_9618_418E_B089BFFE63AB_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_AB09B2B6_BA57_BA18_41D3_66E55AC3EAD8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404, this.camera_AB8A2228_BA4E_9A37_41D6_49C5D98EDFAF); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 12.22,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_AB0982B6_BA57_BA18_41A5_D247B9DA7F34",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3, this.camera_ABB61256_BA4E_9A1B_41E4_D81252E78C1A); this.mainPlayList.set('selectedIndex', 10)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 163.2,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_AB0992B6_BA57_BA18_41CD_7150D947628E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93, this.camera_ABAC5268_BA4E_9A37_41CD_54E677BD006D); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -26.72,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_AB09E2B6_BA57_BA18_41C2_EAAA2FF82196",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C, this.camera_AB807243_BA4E_9A79_41E2_19E1C0DB0FA2); this.mainPlayList.set('selectedIndex', 14)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -171.43,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_t.jpg",
  "class": "Panorama",
  "label": "9. 360 HALL HAB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B5C4A4A9_B9D6_7E08_41E1_84976F235D62",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A, this.camera_A821B367_BA4E_9A39_41E3_C6F11E8C543B); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 145.11,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B77C7A42_B9D6_8A78_41E2_EB45D324EAD8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91, this.camera_A82B4355_BA4E_9A19_41D2_9B990018FB0E); this.mainPlayList.set('selectedIndex', 12)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 34.07,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_t.jpg",
  "class": "Panorama",
  "label": "12. 360 HABITACION 1",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B744A054_B9D5_F618_4199_426ACC2400D3",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B744B054_B9D5_F618_41C8_72C195D1317F",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A, this.camera_ABF232D7_BA4E_9A19_41DD_EE9F9F437E81); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -145.05,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B71DD3A6_B9D6_9A38_41D8_B77A0340B453",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D, this.camera_ABE8F2E9_BA4E_9A09_41D1_9EFB24A83E55); this.mainPlayList.set('selectedIndex', 13)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -32,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B744A054_B9D5_F618_4199_426ACC2400D3_t.jpg",
  "class": "Panorama",
  "label": "13. 360 HABITACION 2",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B744A054_B9D5_F618_4199_426ACC2400D3_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B6FEF9AC_B9D5_9608_41E2_258B15237779",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB, this.camera_AB943217_BA4E_9A19_41C9_FB960F60754B); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -66.92,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_t.jpg",
  "class": "Panorama",
  "label": "14. 360 BA\u00d1O PPAL CASA TOGA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -1.34,
   "pitch": -12.71
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B6A7002D_B9D2_F608_41D7_D061135FD3A3",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404, this.camera_A854F37A_BA4E_9A0B_41B7_B235BCF97550); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.58,
        "yaw": -53.85,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.96
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_t.jpg",
  "class": "Panorama",
  "label": "15. 360 BA\u00d1O CASA TOGA -",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 83.69,
   "pitch": 0.74
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_B680B4CB_B9D2_9E08_41DC_5C4FB2F6D704",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3, this.camera_A81ED2FB_BA4E_9A09_41E0_FD964A46C924); this.mainPlayList.set('selectedIndex', 10)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 54.42,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.7
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_t.jpg",
  "class": "Panorama",
  "label": "16. 360 BA\u00d1O 2 CASA TOGA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
  "id": "panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "data": {
       "label": "Image"
      },
      "id": "overlay_AA463EF9_BA4E_8A08_41E0_0EA5BD1DC783",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A, this.camera_AB9EE202_BA4E_95FB_41E0_10810D4678A6); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       }
      ],
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -146.3,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_t.jpg",
  "class": "Panorama",
  "label": "17. 360 multiple - CASA TOGA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B288BE20_B9D3_8A38_41DA_38504E389F57",
    "camera": "this.panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1",
    "camera": "this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38",
    "camera": "this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825",
    "camera": "this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94",
    "camera": "this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E",
    "camera": "this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93",
    "camera": "this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB",
    "camera": "this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A",
    "camera": "this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404",
    "camera": "this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3",
    "camera": "this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E",
    "camera": "this.panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91",
    "camera": "this.panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D",
    "camera": "this.panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C",
    "camera": "this.panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B288BE20_B9D3_8A38_41DA_38504E389F57",
    "camera": "this.panorama_B288BE20_B9D3_8A38_41DA_38504E389F57_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1",
    "camera": "this.panorama_B6BE2FCC_B9D2_8A08_41C2_6965816AB5B1_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38",
    "camera": "this.panorama_B426E758_B9D5_9A08_41C2_8F45F398DC38_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825",
    "camera": "this.panorama_B4C44EE0_B9DF_8A37_41E5_885044F7E825_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94",
    "camera": "this.panorama_B514D9F2_B9DD_B61B_41BB_A6395E4A9D94_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E",
    "camera": "this.panorama_B42581D1_B9D2_9618_41DD_58FA1FFF280E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93",
    "camera": "this.panorama_B59A2171_B9D5_F619_41DA_5AF4FB939E93_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB",
    "camera": "this.panorama_A9582893_BA56_9618_418E_B089BFFE63AB_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A",
    "camera": "this.panorama_AB09A2B5_BA57_BA18_417D_CFEB12B4350A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404",
    "camera": "this.panorama_B5C494A8_B9D6_7E08_41E1_73D22AB51404_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3",
    "camera": "this.panorama_B744A054_B9D5_F618_4199_426ACC2400D3_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E",
    "camera": "this.panorama_B4FD5A88_B9D2_8AF7_41CD_32D327F1277E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91",
    "camera": "this.panorama_B511F609_B9CE_FA09_41E3_B0896FB24A91_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D",
    "camera": "this.panorama_B40816CF_B9D2_BA08_41AF_6736B2BFC09D_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C",
    "camera": "this.panorama_AA068330_BA4D_BA18_4199_CB7CD33CB43C_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 14, 0)"
   }
  ]
 },
 "this.Menu_A91330D7_BA4E_9619_41E6_3BC22F203C5C",
 {
  "class": "PanoramaCamera",
  "id": "camera_A90650F5_BA4E_9619_41A6_1717E87384FC",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -137.13,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A900A106_BA4E_97FB_41D0_A175E3EBF2A0",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 147,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A9394118_BA4E_9617_41D8_0C195923D6ED",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -170.3,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A92C712A_BA4E_960B_41E1_3CD443F65C40",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -162.26,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB5CB172_BA4E_961B_41A5_32C5E829C358",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.22,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB592185_BA4E_96F9_41DB_A90355EC903F",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -61.27,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB533197_BA4E_9619_41A2_189FD7D2FA9A",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -89.4,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB4DE1A9_BA4E_9609_41DA_0C9244EC3C0A",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.03,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB44C1BB_BA4E_9609_41A3_CA3051AD9D27",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 153.03,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB7A61CC_BA4E_960F_41E6_4E46FF759B05",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 83.94,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB72B1DF_BA4E_9609_41C4_801AA75D1B5C",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 113.08,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB68F1F1_BA4E_9619_41D4_6CB99C0566E6",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -89.65,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB9EE202_BA4E_95FB_41E0_10810D4678A6",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 8.57,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB943217_BA4E_9A19_41C9_FB960F60754B",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -34.38,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB8A2228_BA4E_9A37_41D6_49C5D98EDFAF",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -34.89,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_AB807243_BA4E_9A79_41E2_19E1C0DB0FA2",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 33.7,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABB61256_BA4E_9A1B_41E4_D81252E78C1A",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 34.95,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABAC5268_BA4E_9A37_41CD_54E677BD006D",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -26.6,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABA2627A_BA4E_9A0B_41E3_E081E6DED420",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -24.34,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABDB828C_BA4E_9A0F_41C7_D7C9A998CBC1",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -45.69,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABD1829E_BA4E_9A0B_41D6_A1A36D9EE410",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 153.28,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABC7F2B1_BA4E_9A19_41DB_2048645B606F",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 64.09,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABFC32C5_BA4E_9A79_41D3_4C54041EC007",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 110.92,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABF232D7_BA4E_9A19_41DD_EE9F9F437E81",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -16.8,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_ABE8F2E9_BA4E_9A09_41D1_9EFB24A83E55",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -125.58,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A81ED2FB_BA4E_9A09_41E0_FD964A46C924",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 148,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A814B30D_BA4E_9A09_41E2_079BF40459E2",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.95,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A80B431F_BA4E_9A09_41CF_088FD0D89666",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -55.74,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A8019331_BA4E_9A19_419C_88AD11A47508",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -160.5,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A8341344_BA4E_9A7F_41D8_4B924C8B6100",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -115.03,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A82B4355_BA4E_9A19_41D2_9B990018FB0E",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 126.15,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A821B367_BA4E_9A39_41E3_C6F11E8C543B",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -167.78,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A854F37A_BA4E_9A0B_41B7_B235BCF97550",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -145.93,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_A849E38C_BA4E_9A0F_41D4_15794911EAD5",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -6.04,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "class": "Photo",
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
  }
 },
 {
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "class": "Photo",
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
  }
 }
], "children": [
 {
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
  "playbackBarHeadShadowVerticalLength": 0,
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "minHeight": 50,
  "playbackBarBorderSize": 0,
  "progressBarBorderSize": 0,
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
  "minWidth": 100,
  "playbackBarBorderColor": "#FFFFFF",
  "width": "100%",
  "height": "100%",
  "class": "ViewerArea",
  "playbackBarHeadShadowHorizontalLength": 0,
  "paddingBottom": 0,
  "playbackBarHeadHeight": 15,
  "toolTipBorderSize": 0,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "progressBackgroundColorDirection": "vertical",
  "toolTipDisplayTime": 600,
  "toolTipFontColor": "#FFFFFF",
  "playbackBarProgressBorderSize": 0,
  "playbackBarHeadBorderRadius": 0,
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
  "progressBarBorderColor": "#000000",
  "paddingLeft": 0,
  "id": "MainViewer",
  "playbackBarHeadShadow": true,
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
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "minWidth": 1,
      "toolTipBackgroundColor": "#000000",
      "width": "17.48%",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "class": "IconButton",
      "toolTipTextShadowVerticalLength": 0,
      "maxWidth": 70,
      "paddingBottom": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipBorderSize": 0,
      "verticalAlign": "middle",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "toolTip": "Full Screen",
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "transparencyActive": true,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "maxHeight": 70,
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "paddingLeft": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "minHeight": 1,
      "borderRadius": 0,
      "borderSize": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     },
     {
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "minWidth": 1,
      "toolTipBackgroundColor": "#000000",
      "width": "17.15%",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "toolTipTextShadowBlurRadius": 3,
      "class": "IconButton",
      "toolTipTextShadowVerticalLength": 0,
      "maxWidth": 70,
      "paddingBottom": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipBorderSize": 0,
      "verticalAlign": "middle",
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "toolTip": "Audio On/Off",
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "transparencyActive": true,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "maxHeight": 70,
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "paddingLeft": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "minHeight": 1,
      "borderRadius": 0,
      "borderSize": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     }
    ],
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "minWidth": 1,
    "width": "75.269%",
    "paddingRight": 0,
    "height": "100%",
    "scrollBarColor": "#000000",
    "class": "Container",
    "overflow": "visible",
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "paddingBottom": 0,
    "shadow": false,
    "verticalAlign": "middle",
    "propagateClick": false,
    "layout": "horizontal",
    "horizontalAlign": "right",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "data": {
     "name": "-Hide buttons"
    },
    "creationPolicy": "delayed",
    "paddingLeft": 0,
    "borderSize": 0,
    "minHeight": 1,
    "contentOpaque": false,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarWidth": 10,
  "minWidth": 265,
  "scrollBarVisible": "rollOver",
  "paddingRight": 0,
  "width": "22.545%",
  "class": "Container",
  "overflow": "visible",
  "scrollBarColor": "#000000",
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "shadow": false,
  "verticalAlign": "middle",
  "top": "89%",
  "scrollBarOpacity": 0.5,
  "propagateClick": false,
  "layout": "horizontal",
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "borderSize": 0,
  "minHeight": 50,
  "contentOpaque": false,
  "borderRadius": 5,
  "backgroundOpacity": 0,
  "right": 25,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "minWidth": 300,
  "width": "21%",
  "paddingRight": 0,
  "height": "25%",
  "scrollBarColor": "#000000",
  "class": "Container",
  "overflow": "visible",
  "scrollBarOpacity": 0.5,
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "shadow": false,
  "verticalAlign": "top",
  "top": "3.5%",
  "propagateClick": false,
  "layout": "vertical",
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "data": {
   "name": "--Stickers Container"
  },
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "borderSize": 0,
  "minHeight": 120,
  "contentOpaque": false,
  "left": "2.14%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "itemLabelHorizontalAlign": "center",
  "itemBorderRadius": 0,
  "backgroundColor": [
   "#000000"
  ],
  "itemLabelPosition": "bottom",
  "rollOverItemLabelFontWeight": "bold",
  "itemThumbnailScaleMode": "fit_outside",
  "paddingRight": 15,
  "itemLabelFontStyle": "normal",
  "scrollBarColor": "#52B7EF",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "backgroundColorRatios": [
   0
  ],
  "maxWidth": 150,
  "scrollBarOpacity": 1,
  "itemBackgroundColor": [],
  "itemThumbnailShadow": false,
  "shadow": false,
  "itemThumbnailWidth": 80,
  "itemLabelTextDecoration": "none",
  "itemBackgroundOpacity": 0,
  "rollOverItemLabelTextDecoration": "underline",
  "itemLabelFontWeight": "normal",
  "selectedItemThumbnailShadowVerticalLength": 0,
  "selectedItemLabelFontWeight": "bold",
  "selectedItemBackgroundColor": [],
  "layout": "vertical",
  "itemThumbnailBorderRadius": 50,
  "itemVerticalAlign": "middle",
  "borderSize": 0,
  "minHeight": 1,
  "itemPaddingLeft": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "itemBackgroundColorDirection": "vertical",
  "itemThumbnailOpacity": 1,
  "selectedItemLabelFontStyle": "italic",
  "backgroundColorDirection": "vertical",
  "scrollBarWidth": 7,
  "paddingTop": 20,
  "gap": 10,
  "itemPaddingRight": 3,
  "selectedItemBackgroundOpacity": 0,
  "minWidth": 1,
  "selectedItemBorderSize": 0,
  "itemPaddingBottom": 3,
  "selectedItemLabelTextDecoration": "underline",
  "height": "82.127%",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "selectedItemLabelFontSize": 12,
  "class": "ThumbnailList",
  "itemBackgroundColorRatios": [],
  "selectedItemBackgroundColorRatios": [],
  "itemPaddingTop": 3,
  "paddingBottom": 20,
  "verticalAlign": "top",
  "itemMode": "normal",
  "selectedItemBorderRadius": 0,
  "itemThumbnailHeight": 80,
  "itemLabelGap": 9,
  "itemLabelFontFamily": "Arial",
  "itemLabelFontSize": 12,
  "visible": false,
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "top": "3.5%",
  "propagateClick": false,
  "horizontalAlign": "left",
  "itemHorizontalAlign": "center",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "selectedItemThumbnailShadow": true,
  "data": {
   "name": "-ThumbnailList"
  },
  "paddingLeft": 15,
  "itemLabelFontColor": "#FFFFFF",
  "itemOpacity": 1,
  "borderRadius": 3,
  "scrollBarVisible": "rollOver",
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundOpacity": 0.25,
  "selectedItemThumbnailShadowOpacity": 0.73,
  "right": "2%"
 },
 {
  "children": [
   {
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "minWidth": 1,
    "width": "100%",
    "paddingRight": 0,
    "height": "55.435%",
    "scrollBarColor": "#000000",
    "class": "Container",
    "overflow": "visible",
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "paddingBottom": 0,
    "shadow": false,
    "verticalAlign": "middle",
    "propagateClick": false,
    "layout": "horizontal",
    "horizontalAlign": "left",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "data": {
     "name": "Container Content"
    },
    "creationPolicy": "delayed",
    "paddingLeft": 0,
    "borderSize": 0,
    "minHeight": 1,
    "contentOpaque": false,
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "minWidth": 1,
  "width": "37.394%",
  "paddingRight": 0,
  "height": 92,
  "scrollBarColor": "#000000",
  "class": "Container",
  "overflow": "visible",
  "scrollBarOpacity": 0.5,
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "shadow": false,
  "verticalAlign": "bottom",
  "propagateClick": false,
  "layout": "vertical",
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "creationPolicy": "delayed",
  "paddingLeft": 0,
  "borderSize": 0,
  "minHeight": 1,
  "contentOpaque": false,
  "left": "2%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "minWidth": 1,
  "width": "5%",
  "paddingRight": 0,
  "height": "5%",
  "class": "Image",
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "maxWidth": 485,
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "shadow": false,
  "verticalAlign": "middle",
  "top": "0.98%",
  "propagateClick": false,
  "horizontalAlign": "center",
  "data": {
   "name": "Image21736"
  },
  "maxHeight": 265,
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "paddingLeft": 0,
  "minHeight": 1,
  "borderRadius": 0,
  "borderSize": 0,
  "backgroundOpacity": 0,
  "right": "0.6%",
  "paddingTop": 0
 }
], 
 "scripts": {
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "registerKey": function(key, value){  window[key] = value; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getKey": function(key){  return window[key]; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "existsKey": function(key){  return key in window; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "unregisterKey": function(key){  delete window[key]; }
 },
 "gap": 10,
 "scrollBarVisible": "rollOver",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "minWidth": 20,
 "width": "100%",
 "paddingRight": 0,
 "height": "100%",
 "class": "Player",
 "mobileMipmappingEnabled": false,
 "overflow": "visible",
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarMargin": 2,
 "vrPolyfillScale": 0.85,
 "paddingBottom": 0,
 "shadow": false,
 "verticalAlign": "top",
 "propagateClick": false,
 "layout": "absolute",
 "horizontalAlign": "left",
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "paddingLeft": 0,
 "borderSize": 0,
 "minHeight": 20,
 "creationPolicy": "delayed",
 "contentOpaque": false,
 "borderRadius": 0,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scrollBarWidth": 10,
 "paddingTop": 0
})