TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "label": "01. 360 ACCESO",
  "id": "panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_186C7EF9_1459_5C30_419D_640C3D99F2C6",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7, this.camera_753B1B16_7E39_D72C_41DC_A7A3B29E411A); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 18.25,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_0_HS_2_0.png"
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
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": {
   "rollOverOpacity": 0.8,
   "class": "Menu",
   "rollOverFontColor": "#FFFFFF",
   "fontColor": "#FFFFFF",
   "opacity": 0.4,
   "label": "Media",
   "backgroundColor": "#404040",
   "fontFamily": "Arial",
   "selectedBackgroundColor": "#202020",
   "rollOverBackgroundColor": "#000000",
   "selectedFontColor": "#FFFFFF",
   "id": "Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2",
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
     "label": "9. 360 OFICINA",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "class": "MenuItem",
     "label": "10. 360 MULTIPLE",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "class": "MenuItem",
     "label": "11. 360 GIMNASIO",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    },
    {
     "class": "MenuItem",
     "label": "12. 360 ALCOBA 2",
     "click": "this.mainPlayList.set('selectedIndex', 11)"
    }
   ]
  }
 },
 {
  "buttonCardboardView": {
   "maxWidth": 70,
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingTop": 0,
   "shadow": false,
   "mode": "push",
   "width": "17.15%",
   "paddingLeft": 0,
   "height": "76.75%",
   "paddingRight": 0,
   "maxHeight": 70,
   "paddingBottom": 0,
   "transparencyActive": false,
   "cursor": "hand",
   "propagateClick": false,
   "verticalAlign": "middle",
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "minHeight": 1,
   "data": {
    "name": "IconButton8475"
   },
   "class": "IconButton",
   "borderSize": 0,
   "horizontalAlign": "center",
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "minWidth": 1
  },
  "class": "PanoramaPlayer",
  "preloadEnabled": false,
  "id": "MainViewerPanoramaPlayer",
  "displayPlaybackBar": true,
  "gyroscopeEnabled": true,
  "touchControlMode": "drag_acceleration",
  "viewerArea": "this.MainViewer",
  "gyroscopeVerticalDraggingEnabled": false,
  "mouseControlMode": "drag_rotation"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_camera",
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
  "label": "02. 360 HALL",
  "id": "panorama_1593713B_18BF_7885_418D_19A1D789D2E7",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1593613B_18BF_7885_41AF_70F862FD8AA7",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC, this.camera_75146B5E_7E39_D7DF_41BB_B17EA18DAF6C); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.01,
        "yaw": -22.25,
        "image": {
         "levels": [
          {
           "height": 193,
           "class": "ImageResourceLevel",
           "width": 143,
           "url": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.32
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1593513B_18BF_7885_4197_76CB6862A701",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9, this.camera_757F8B82_7E39_D727_41CB_6D84A67CD85D); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -161.38,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_0_HS_8_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.02
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1593B13B_18BF_7885_41B3_5AD1149007EE",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824, this.camera_7569BB70_7E39_D7E3_418D_1034615BF688); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 142.35,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_0_HS_10_0.png"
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
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_1593713B_18BF_7885_418D_19A1D789D2E7_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_1593713B_18BF_7885_418D_19A1D789D2E7_camera",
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
  "label": "3. 360 COCINA",
  "id": "panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189D44A6_145E_ECD0_4190_DA22F323B633",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824, this.camera_75B2EC1F_7E39_D15C_41DD_0C5A2C2FABA3); this.mainPlayList.set('selectedIndex', 3)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -81.24,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189D34A6_145E_ECD0_41A4_A7102A84065B",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793, this.camera_75BF3C0C_7E39_D123_41CC_8FB257E73F6E); this.mainPlayList.set('selectedIndex', 5)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -129.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_0_HS_4_0.png"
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
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_camera",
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
  "label": "4. 360 COMEDOR",
  "id": "panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E48DF0_145F_5C30_41B2_24FE66DF53BC",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2, this.camera_7542ABB7_7E39_D76D_41A9_625008FC015B); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 115.07,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.53
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E4FDF0_145F_5C31_419D_13613748D220",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793, this.camera_754D5BA5_7E39_D76D_41DC_9C558C5DC452); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -161.88,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E4EDF1_145F_5C30_41A4_C30B0E87A104",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7, this.camera_75585BD3_7E39_D725_41D7_63FEFDC393DD); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -47.82,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_0_HS_4_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E4DDF1_145F_5C30_41AD_4294138F057C",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9, this.camera_7575EB93_7E39_D725_41CA_21CBCBF033CB); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -108.37,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_0_HS_5_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E4CDF1_145F_5C30_4180_A66CD3CD6D7B",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 6)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -84.25,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_0_HS_6_0.png"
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
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_camera",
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
  "label": "5. 360 SALA",
  "id": "panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189B52B1_145F_2430_41A7_CA4112ED5D8D",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793, this.camera_752B9AF3_7E39_D6E5_41CB_D2E9A275E581); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 150.89,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.45
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189B42B1_145F_2430_4198_4CC030C75297",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B, this.camera_752FBAE1_7E39_D6E5_41C8_C3FE0B665611); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -37.27,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189B72B1_145F_2430_4173_156E16ACDBE9",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824, this.camera_7218EAA1_7E39_D165_41BB_999588BA14BF); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 83.31,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_189B62B1_145F_2430_419B_AF5668497A6A",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7, this.camera_75248B05_7E39_D72D_41DB_11007804C8CC); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 25.03,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_0_HS_4_0.png"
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
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_camera",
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
  "label": "6. 360 TERRAZA",
  "id": "panorama_18E5E192_145E_E4F0_41A0_673C6D04A793",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E5D192_145E_E4F0_41B1_53D6ECABA853",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9, this.camera_751DBB4C_7E39_D723_41C3_EBC33204CBD8); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -14.91,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E5C192_145E_E4F0_41AC_41D8E1AB08E9",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824, this.camera_75311B1D_7E39_D75C_41D0_767CABA04AD7); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 28.3,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_18E5B192_145E_E4F0_41B3_0895C17318F2",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2, this.camera_7507BB2E_7E39_D77C_4187_57AB5B4C12CC); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 46.89,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_0_HS_2_0.png"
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
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_camera",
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
  "label": "7. 360 CONECTOR",
  "id": "panorama_14760A52_1843_2887_41B1_05FD0CB4273B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_14761A52_1843_2887_4152_8B6AC24D6FBC",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9, this.camera_7205BA8C_7E39_D123_41DC_AF3C31DC5B76); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 91.59,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.7
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_14763A52_1843_2884_415F_D0B872BB56F7",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14488075_19F8_8E0C_41AB_71462CC80F04, this.camera_72331A6D_7E39_D1FD_41DB_63CB17A0D754); this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -91.78,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.19
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1475CA53_1843_2885_41B1_EC5B9772583D",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_15AE375D_189C_D60A_418A_D525D3040AFF, this.camera_75D99A2D_7E39_D17C_41C0_99EDFB1DD0D9); this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": -144.68,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.74
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1475EA53_1843_2885_4199_098E89D36FF3",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE, this.camera_7220EA58_7E39_D123_41D2_4B35A07EAB82); this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 103.16,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.7
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1475FA53_1843_2885_41A0_688B881FA6C8",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_1511644A_188F_CA0E_41B8_96D019B23AE6, this.camera_722D5A40_7E39_D124_41D1_5F43005ADCBA); this.mainPlayList.set('selectedIndex', 11)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -63.9,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_0_HS_4_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.93
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_14760A52_1843_2887_41B1_05FD0CB4273B_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_14760A52_1843_2887_41B1_05FD0CB4273B_camera",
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
  "label": "8. 360 HAB PPAL",
  "id": "panorama_14488075_19F8_8E0C_41AB_71462CC80F04",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_14488075_19F8_8E0C_41AB_71462CC80F04_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_14489075_19F8_8E0C_41B2_8BCF4A6DAC3A",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B, this.camera_7599BC43_7E39_D124_41C6_3B9C8D0A1445); this.mainPlayList.set('selectedIndex', 6)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 23.77,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_14488075_19F8_8E0C_41AB_71462CC80F04_0_HS_1_0.png"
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
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_14488075_19F8_8E0C_41AB_71462CC80F04_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_14488075_19F8_8E0C_41AB_71462CC80F04.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_14488075_19F8_8E0C_41AB_71462CC80F04_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_14488075_19F8_8E0C_41AB_71462CC80F04_camera",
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
  "label": "9. 360 OFICINA",
  "id": "panorama_15AE375D_189C_D60A_418A_D525D3040AFF",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_15AE375D_189C_D60A_418A_D525D3040AFF_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_15AE075E_189C_D609_41AB_67796921F88B",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B, this.camera_75862C31_7E39_D164_41DC_E1A5D88D4E0C); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 165.46,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_15AE375D_189C_D60A_418A_D525D3040AFF_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.44
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_15AE375D_189C_D60A_418A_D525D3040AFF_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_15AE375D_189C_D60A_418A_D525D3040AFF.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15AE375D_189C_D60A_418A_D525D3040AFF_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_15AE375D_189C_D60A_418A_D525D3040AFF_camera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 22.31,
   "pitch": -0.92
  },
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "label": "10. 360 MULTIPLE",
  "id": "panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_14E99988_1884_BA09_416C_FDFE844B8B4C",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B, this.camera_75ABFBF3_7E39_D6E5_41D0_C5EE4EF5A161); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -153.59,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.45
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_camera",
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
  "label": "11. 360 GIMNASIO",
  "id": "panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_17FBB6BE_19E8_F27C_41A1_5173B9CF6EEE",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.52,
        "yaw": -151.08,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -8.23
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_camera",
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
  "label": "12. 360 ALCOBA 2",
  "id": "panorama_1511644A_188F_CA0E_41B8_96D019B23AE6",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1511144A_188F_CA0E_418C_E08567061589",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B, this.camera_75ED7C55_7E39_D12C_41DB_DECCAD9C0087); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": 145.11,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     },
     {
      "enabledInCardboard": true,
      "class": "HotspotPanoramaOverlay",
      "maps": [],
      "id": "overlay_1695E9DB_188C_DA0F_4173_F9B1086F8460",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "rollOverDisplay": false,
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -21.7,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.45
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "pitch": 0,
  "thumbnailUrl": "media/panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_t.jpg",
  "class": "Panorama",
  "partial": false,
  "hfovMin": 100,
  "hfovMax": 100,
  "vfov": 180,
  "cardboardMenu": "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2"
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_camera",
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
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "camera": "this.panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "camera": "this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "camera": "this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "camera": "this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "camera": "this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "camera": "this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "camera": "this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_14488075_19F8_8E0C_41AB_71462CC80F04",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "camera": "this.panorama_14488075_19F8_8E0C_41AB_71462CC80F04_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_15AE375D_189C_D60A_418A_D525D3040AFF",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "camera": "this.panorama_15AE375D_189C_D60A_418A_D525D3040AFF_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "camera": "this.panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "camera": "this.panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_1511644A_188F_CA0E_41B8_96D019B23AE6",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 0)",
    "camera": "this.panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_camera",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "camera": "this.panorama_186C4EF9_1459_5C30_4188_0BBE7AEFA5BC_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "camera": "this.panorama_1593713B_18BF_7885_418D_19A1D789D2E7_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "camera": "this.panorama_189D54A6_145E_ECD0_41B2_AF1152EF3DC2_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "camera": "this.panorama_18E49DF0_145F_5C30_41B3_64DBF82AE824_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "camera": "this.panorama_189B32B1_145F_2430_419E_8ADB9A5AFBA9_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "camera": "this.panorama_18E5E192_145E_E4F0_41A0_673C6D04A793_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "camera": "this.panorama_14760A52_1843_2887_41B1_05FD0CB4273B_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_14488075_19F8_8E0C_41AB_71462CC80F04",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "camera": "this.panorama_14488075_19F8_8E0C_41AB_71462CC80F04_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_15AE375D_189C_D60A_418A_D525D3040AFF",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "camera": "this.panorama_15AE375D_189C_D60A_418A_D525D3040AFF_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "camera": "this.panorama_15A5A1D1_18BD_1B85_4192_B573E8A8E3CE_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "camera": "this.panorama_12CE27B8_199B_9205_4150_8EB5C3D0CC04_camera"
   },
   {
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_1511644A_188F_CA0E_41B8_96D019B23AE6",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 0)",
    "camera": "this.panorama_1511644A_188F_CA0E_41B8_96D019B23AE6_camera"
   }
  ]
 },
 "this.Menu_75F5F9FA_7E39_D2E4_41CD_F640DE8B1DD2",
 {
  "class": "PanoramaCamera",
  "id": "camera_75D99A2D_7E39_D17C_41C0_99EDFB1DD0D9",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -14.54,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_722D5A40_7E39_D124_41D1_5F43005ADCBA",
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
  "id": "camera_7220EA58_7E39_D123_41D2_4B35A07EAB82",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 26.41,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_72331A6D_7E39_D1FD_41DB_63CB17A0D754",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -156.23,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7205BA8C_7E39_D123_41DC_AF3C31DC5B76",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 142.73,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7218EAA1_7E39_D165_41BB_999588BA14BF",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 71.63,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_752FBAE1_7E39_D6E5_41C8_C3FE0B665611",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -88.41,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_752B9AF3_7E39_D6E5_41CB_D2E9A275E581",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 165.09,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75248B05_7E39_D72D_41DB_11007804C8CC",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 18.62,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_753B1B16_7E39_D72C_41DC_A7A3B29E411A",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 157.75,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75311B1D_7E39_D75C_41D0_767CABA04AD7",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 18.12,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7507BB2E_7E39_D77C_4187_57AB5B4C12CC",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 50.03,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_751DBB4C_7E39_D723_41C3_EBC33204CBD8",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -29.11,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75146B5E_7E39_D7DF_41BB_B17EA18DAF6C",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -161.75,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7569BB70_7E39_D7E3_418D_1034615BF688",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 132.18,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_757F8B82_7E39_D727_41CB_6D84A67CD85D",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -154.97,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7575EB93_7E39_D725_41CA_21CBCBF033CB",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -96.69,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_754D5BA5_7E39_D76D_41DC_9C558C5DC452",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -151.7,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7542ABB7_7E39_D76D_41A9_625008FC015B",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 98.76,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75585BD3_7E39_D725_41D7_63FEFDC393DD",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -37.65,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75ABFBF3_7E39_D6E5_41D0_C5EE4EF5A161",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -76.84,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75BF3C0C_7E39_D123_41CC_8FB257E73F6E",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -133.11,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75B2EC1F_7E39_D15C_41DD_0C5A2C2FABA3",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -64.93,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75862C31_7E39_D164_41DC_E1A5D88D4E0C",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 35.32,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_7599BC43_7E39_D124_41C6_3B9C8D0A1445",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 88.22,
   "pitch": 0
  },
  "automaticZoomSpeed": 10
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_75ED7C55_7E39_D12C_41DB_DECCAD9C0087",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 116.1,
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
  "height": 80,
  "duration": 5000,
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
  "height": 800,
  "duration": 5000,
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
  "height": 800,
  "duration": 5000,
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
  "height": 2000,
  "duration": 5000,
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
  "height": 2000,
  "duration": 5000,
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
  "height": 2000,
  "duration": 5000,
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
  "height": 2000,
  "duration": 5000,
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
  "playbackBarHeadShadowVerticalLength": 0,
  "toolTipBackgroundColor": "#000000",
  "toolTipTextShadowBlurRadius": 3,
  "playbackBarBorderRadius": 0,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "paddingLeft": 0,
  "toolTipTextShadowVerticalLength": 0,
  "progressBackgroundOpacity": 1,
  "paddingRight": 0,
  "progressBarOpacity": 1,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "progressBottom": 0,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressBorderColor": "#000000",
  "progressHeight": 10,
  "toolTipShadowBlurRadius": 3,
  "playbackBarHeadShadowHorizontalLength": 0,
  "progressBorderRadius": 0,
  "progressBorderSize": 0,
  "playbackBarHeight": 10,
  "toolTipPaddingTop": 9,
  "playbackBarHeadWidth": 6,
  "toolTipTextShadowHorizontalLength": 0,
  "toolTipTextShadowColor": "#000000",
  "toolTipShadowColor": "#333333",
  "progressLeft": 0,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipOpacity": 0.7,
  "toolTipBorderColor": "#767676",
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressOpacity": 1,
  "playbackBarBorderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "transitionDuration": 500,
  "playbackBarLeft": 0,
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "progressBarBorderSize": 0,
  "playbackBarProgressBorderRadius": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "toolTipBorderRadius": 1,
  "paddingTop": 0,
  "minWidth": 100,
  "playbackBarBorderColor": "#FFFFFF",
  "shadow": false,
  "playbackBarHeadShadowBlurRadius": 3,
  "width": "100%",
  "height": "100%",
  "toolTipBorderSize": 0,
  "progressBackgroundColorDirection": "vertical",
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "toolTipDisplayTime": 600,
  "paddingBottom": 0,
  "toolTipFontColor": "#FFFFFF",
  "toolTipShadowOpacity": 0,
  "playbackBarHeadHeight": 15,
  "playbackBarProgressBorderSize": 0,
  "top": 0,
  "minHeight": 50,
  "progressBarBorderRadius": 0,
  "propagateClick": false,
  "progressBarBorderColor": "#000000",
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "playbackBarBottom": 5,
  "id": "MainViewer",
  "playbackBarHeadBorderRadius": 0,
  "progressOpacity": 1,
  "toolTipPaddingRight": 14,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "progressBarBackgroundColorDirection": "vertical",
  "progressBorderColor": "#000000",
  "class": "ViewerArea",
  "borderSize": 0,
  "progressRight": 0,
  "borderRadius": 0,
  "playbackBarHeadShadowColor": "#000000",
  "left": 0,
  "toolTipPaddingBottom": 9,
  "playbackBarHeadBorderColor": "#000000",
  "toolTipTextShadowOpacity": 1,
  "playbackBarHeadOpacity": 1,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "playbackBarHeadShadow": true,
  "playbackBarHeadBorderSize": 0
 },
 {
  "creationPolicy": "delayed",
  "paddingTop": 0,
  "shadow": false,
  "scrollBarWidth": 10,
  "width": "22.545%",
  "paddingLeft": 0,
  "paddingRight": 0,
  "gap": 1,
  "layout": "horizontal",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "top": "89%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "middle",
  "scrollBarOpacity": 0.5,
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "bottom": "3%",
  "minHeight": 50,
  "data": {
   "name": "--Settings Button Set"
  },
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 5,
  "scrollBarVisible": "rollOver",
  "horizontalAlign": "right",
  "backgroundOpacity": 0,
  "right": 25,
  "children": [
   {
    "creationPolicy": "delayed",
    "paddingTop": 0,
    "shadow": false,
    "scrollBarWidth": 10,
    "width": "75.269%",
    "paddingLeft": 0,
    "height": "100%",
    "paddingRight": 0,
    "gap": 10,
    "layout": "horizontal",
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "minHeight": 1,
    "data": {
     "name": "-Hide buttons"
    },
    "class": "Container",
    "borderSize": 0,
    "horizontalAlign": "right",
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "backgroundOpacity": 0,
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "maxWidth": 70,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "paddingTop": 0,
      "shadow": false,
      "toolTipBackgroundColor": "#000000",
      "toolTipTextShadowBlurRadius": 3,
      "mode": "toggle",
      "width": "17.48%",
      "paddingLeft": 0,
      "toolTipTextShadowVerticalLength": 0,
      "height": "76.75%",
      "paddingRight": 0,
      "toolTipBorderSize": 0,
      "maxHeight": 70,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontColor": "#FFFFFF",
      "toolTipDisplayTime": 600,
      "toolTip": "Full Screen",
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#333333",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "cursor": "hand",
      "propagateClick": false,
      "verticalAlign": "middle",
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "minHeight": 1,
      "data": {
       "name": "Icon fullscreen"
      },
      "class": "IconButton",
      "borderSize": 0,
      "horizontalAlign": "center",
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "toolTipBorderRadius": 1,
      "minWidth": 1
     },
     {
      "maxWidth": 70,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "paddingTop": 0,
      "shadow": false,
      "toolTipBackgroundColor": "#000000",
      "toolTipTextShadowBlurRadius": 3,
      "mode": "toggle",
      "width": "17.15%",
      "paddingLeft": 0,
      "toolTipTextShadowVerticalLength": 0,
      "height": "76.75%",
      "paddingRight": 0,
      "toolTipBorderSize": 0,
      "maxHeight": 70,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "toolTipShadowBlurRadius": 3,
      "paddingBottom": 0,
      "toolTipFontColor": "#FFFFFF",
      "toolTipDisplayTime": 600,
      "toolTip": "Audio On/Off",
      "toolTipPaddingTop": 9,
      "toolTipShadowColor": "#333333",
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipTextShadowColor": "#000000",
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "cursor": "hand",
      "propagateClick": false,
      "verticalAlign": "middle",
      "toolTipFontFamily": "Arial",
      "toolTipBorderColor": "#767676",
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipOpacity": 0.7,
      "toolTipPaddingRight": 14,
      "minHeight": 1,
      "data": {
       "name": "Icon audio"
      },
      "class": "IconButton",
      "borderSize": 0,
      "horizontalAlign": "center",
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "toolTipBorderRadius": 1,
      "minWidth": 1
     }
    ],
    "minWidth": 1
   }
  ],
  "minWidth": 265
 },
 {
  "creationPolicy": "delayed",
  "paddingTop": 0,
  "shadow": false,
  "scrollBarWidth": 10,
  "width": "21%",
  "paddingLeft": 0,
  "height": "25%",
  "paddingRight": 0,
  "gap": 10,
  "layout": "vertical",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "top": "3.5%",
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "top",
  "scrollBarOpacity": 0.5,
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "minHeight": 120,
  "data": {
   "name": "--Stickers Container"
  },
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "horizontalAlign": "left",
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "left": "2.14%",
  "backgroundOpacity": 0,
  "minWidth": 300
 },
 {
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColor": [
   "#000000"
  ],
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "itemLabelPosition": "bottom",
  "itemLabelGap": 9,
  "paddingRight": 15,
  "paddingLeft": 15,
  "itemLabelHorizontalAlign": "center",
  "itemLabelFontColor": "#FFFFFF",
  "itemBorderRadius": 0,
  "selectedItemThumbnailShadowVerticalLength": 0,
  "backgroundColorRatios": [
   0
  ],
  "selectedItemLabelFontWeight": "bold",
  "layout": "vertical",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "itemOpacity": 1,
  "scrollBarColor": "#52B7EF",
  "itemThumbnailShadow": false,
  "rollOverItemLabelFontWeight": "bold",
  "scrollBarOpacity": 1,
  "itemThumbnailWidth": 80,
  "itemBackgroundOpacity": 0,
  "scrollBarMargin": 4,
  "itemThumbnailScaleMode": "fit_outside",
  "itemLabelFontStyle": "normal",
  "itemThumbnailBorderRadius": 50,
  "rollOverItemLabelTextDecoration": "underline",
  "itemVerticalAlign": "middle",
  "selectedItemBackgroundColor": [],
  "itemLabelFontWeight": "normal",
  "maxWidth": 150,
  "selectedItemLabelFontStyle": "italic",
  "backgroundColorDirection": "vertical",
  "minWidth": 1,
  "itemPaddingLeft": 3,
  "paddingTop": 20,
  "shadow": false,
  "itemThumbnailOpacity": 1,
  "scrollBarWidth": 7,
  "selectedItemBackgroundOpacity": 0,
  "gap": 10,
  "height": "82.127%",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "itemLabelTextDecoration": "none",
  "selectedItemBorderSize": 0,
  "itemPaddingBottom": 3,
  "selectedItemLabelTextDecoration": "underline",
  "itemPaddingRight": 3,
  "selectedItemLabelFontSize": 12,
  "itemBackgroundColorDirection": "vertical",
  "paddingBottom": 20,
  "itemBackgroundColorRatios": [],
  "verticalAlign": "top",
  "top": "3.5%",
  "minHeight": 1,
  "propagateClick": false,
  "itemMode": "normal",
  "selectedItemBackgroundColorRatios": [],
  "selectedItemLabelFontColor": "#FFFFFF",
  "visible": false,
  "itemThumbnailHeight": 80,
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "horizontalAlign": "left",
  "data": {
   "name": "-ThumbnailList"
  },
  "itemPaddingTop": 3,
  "borderSize": 0,
  "itemBackgroundColor": [],
  "borderRadius": 3,
  "class": "ThumbnailList",
  "selectedItemThumbnailShadowOpacity": 0.73,
  "itemHorizontalAlign": "center",
  "scrollBarVisible": "rollOver",
  "itemLabelFontFamily": "Arial",
  "selectedItemThumbnailShadow": true,
  "right": "2%",
  "selectedItemBorderRadius": 0,
  "backgroundOpacity": 0.25,
  "itemLabelFontSize": 12
 },
 {
  "creationPolicy": "delayed",
  "paddingTop": 0,
  "shadow": false,
  "scrollBarWidth": 10,
  "width": "37.394%",
  "paddingLeft": 0,
  "height": 92,
  "paddingRight": 0,
  "gap": 1,
  "layout": "vertical",
  "paddingBottom": 0,
  "scrollBarColor": "#000000",
  "contentOpaque": false,
  "scrollBarOpacity": 0.5,
  "overflow": "visible",
  "propagateClick": false,
  "verticalAlign": "bottom",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "bottom": "3%",
  "minHeight": 1,
  "data": {
   "name": "-Discover Container"
  },
  "class": "Container",
  "borderSize": 0,
  "scrollBarMargin": 2,
  "borderRadius": 0,
  "scrollBarVisible": "rollOver",
  "left": "2%",
  "horizontalAlign": "left",
  "backgroundOpacity": 0,
  "children": [
   {
    "creationPolicy": "delayed",
    "paddingTop": 0,
    "shadow": false,
    "scrollBarWidth": 10,
    "width": "100%",
    "paddingLeft": 0,
    "height": "55.435%",
    "paddingRight": 0,
    "gap": 10,
    "layout": "horizontal",
    "paddingBottom": 0,
    "scrollBarColor": "#000000",
    "contentOpaque": false,
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "overflow": "visible",
    "propagateClick": false,
    "verticalAlign": "middle",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "minHeight": 1,
    "data": {
     "name": "Container Content"
    },
    "class": "Container",
    "borderSize": 0,
    "horizontalAlign": "left",
    "borderRadius": 0,
    "scrollBarVisible": "rollOver",
    "backgroundOpacity": 0,
    "minWidth": 1
   }
  ],
  "minWidth": 1
 },
 {
  "maxWidth": 485,
  "paddingTop": 0,
  "shadow": false,
  "width": "5%",
  "paddingLeft": 0,
  "height": "5%",
  "paddingRight": 0,
  "maxHeight": 265,
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "top": "0.98%",
  "propagateClick": false,
  "verticalAlign": "middle",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "minHeight": 1,
  "data": {
   "name": "Image21736"
  },
  "class": "Image",
  "borderSize": 0,
  "horizontalAlign": "center",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "right": "0.6%",
  "minWidth": 1
 }
], 
 "creationPolicy": "delayed",
 "paddingTop": 0,
 "shadow": false,
 "scrollBarWidth": 10,
 "width": "100%",
 "paddingLeft": 0,
 "height": "100%",
 "paddingRight": 0,
 "gap": 10,
 "layout": "absolute",
 "scrollBarColor": "#000000",
 "contentOpaque": false,
 "scrollBarOpacity": 0.5,
 "minHeight": 20,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "paddingBottom": 0,
 "id": "rootPlayer",
 "vrPolyfillScale": 0.85,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "data": {
  "name": "Player463"
 },
 "class": "Player",
 "borderSize": 0,
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "scripts": {
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "existsKey": function(key){  return key in window; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "unregisterKey": function(key){  delete window[key]; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "registerKey": function(key, value){  window[key] = value; },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getKey": function(key){  return window[key]; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } }
 },
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "scrollBarVisible": "rollOver",
 "backgroundPreloadEnabled": true,
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "mouseWheelEnabled": true,
 "minWidth": 20
})