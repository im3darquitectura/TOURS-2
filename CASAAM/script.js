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
   "id": "Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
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
     "label": "4. 360 MULTIPLE",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "label": "5. 360 HAB PPAL",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "label": "6. 360 ALCOBA 2 AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "label": "8. 360 CONECTOR AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "label": "10. 360 CORREDOR AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "label": "12.  360 TERRAZA AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "label": "15. 360 BAÑO SOCIAL ALCOBA 2  AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "label": "7. 360 BAÑO ALCOBA 2  AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    },
    {
     "label": "19. 360  MESANINNE",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 11)"
    },
    {
     "label": "18. 360 acceso MESANINNE",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 12)"
    },
    {
     "label": "11. 360 BAÑO PPAL AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 13)"
    },
    {
     "label": "5. 360 PPAL AM - opcion 2",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 14)"
    },
    {
     "label": "5. 360 PPAL AM - opcion 3",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 15)"
    },
    {
     "label": "5-2. 360 PPAL AM",
     "class": "MenuItem",
     "click": "this.mainPlayList.set('selectedIndex', 16)"
    }
   ],
   "rollOverBackgroundColor": "#000000",
   "opacity": 0.4,
   "class": "Menu"
  },
  "id": "panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_78A8A7CB_7355_589B_41C0_BE3737B267D2",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3, this.camera_6A0FA63E_7D76_04FE_41CA_3F332EA47067); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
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
           "url": "media/panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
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
       "url": "media/panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0.jpeg",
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
  "thumbnailUrl": "media/panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_t.jpg",
  "label": "01. 360 ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "gyroscopeVerticalDraggingEnabled": false,
  "touchControlMode": "drag_acceleration",
  "mouseControlMode": "drag_rotation",
  "id": "MainViewerPanoramaPlayer",
  "displayPlaybackBar": true,
  "gyroscopeEnabled": true,
  "viewerArea": "this.MainViewer",
  "preloadEnabled": false,
  "buttonCardboardView": {
   "maxHeight": 70,
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "width": "17.15%",
   "paddingRight": 0,
   "mode": "push",
   "minHeight": 1,
   "class": "IconButton",
   "transparencyActive": false,
   "paddingBottom": 0,
   "shadow": false,
   "paddingLeft": 0,
   "verticalAlign": "middle",
   "height": "76.75%",
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "data": {
    "name": "IconButton8475"
   },
   "maxWidth": 70,
   "minWidth": 1,
   "borderSize": 0,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  },
  "class": "PanoramaPlayer"
 },
 {
  "id": "panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.69,
   "class": "PanoramaCameraPosition",
   "pitch": -0.48
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6D4D6CD4_7D12_0582_41CF_2F9E04D19B27",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0, this.camera_6A6165E9_7D76_0782_41D3_8A8B53D7E5EB); this.mainPlayList.set('selectedIndex', 0)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.01,
        "yaw": -155.9,
        "image": {
         "levels": [
          {
           "height": 120,
           "width": 89,
           "url": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -2.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6D4D0CD4_7D12_0582_41D8_1CFB96A48B7E",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655, this.camera_6A5775CB_7D76_0786_41B0_BFAEE8020009); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -1.1,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_0_HS_8_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_6D4D3CD4_7D12_0582_41D8_F9DC5732154E",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71, this.camera_6A73C605_7D76_0482_41C1_F81BA6CC7684); this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -39.53,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_0_HS_11_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.94
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_t.jpg",
  "label": "02. 360 HALL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.23,
   "class": "PanoramaCameraPosition",
   "pitch": -7.55
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_73BCA851_7D16_0C85_41C5_F599E584B655",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_73BC4851_7D16_0C85_41CE_B5C0A0AA1906",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3, this.camera_6A241661_7D76_0482_41D7_EDED060CE0F5); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 179.78,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_0_HS_4_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_73BC7851_7D16_0C85_41AF_2623A1519EFD",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_7899822E_7357_5B9D_41CD_C16CDE614F70, this.camera_6AD38695_7D76_0582_41B8_DD3096EB8E14); this.mainPlayList.set('selectedIndex', 3)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 30.56,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_0_HS_5_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_73BC1851_7D16_0C85_41CD_62398E344803",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA, this.camera_6A379672_7D76_0486_41D6_C015EB657BEC); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -25.97,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_0_HS_6_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_73BC2851_7D16_0C85_41CB_6961F5E3A1AF",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71, this.camera_6A19D64F_7D76_049E_41D9_CF79C18C37B1); this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -88.77,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_0_HS_8_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_73A3C851_7D16_0C85_41C2_B7EAC8ECC42E",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_7C012B87_737F_A88A_41D7_723291830699, this.camera_6AC1A684_7D76_0582_41CD_76A62FDB7DF7); this.mainPlayList.set('selectedIndex', 9)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.43,
        "yaw": 50.31,
        "image": {
         "levels": [
          {
           "height": 92,
           "width": 82,
           "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_0_HS_10_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.34
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_73BCA851_7D16_0C85_41C5_F599E584B655_t.jpg",
  "label": "3. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_73BCA851_7D16_0C85_41C5_F599E584B655_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_7899822E_7357_5B9D_41CD_C16CDE614F70",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_7899922E_7357_5B9D_41C3_22F46DC3C813",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655, this.camera_6BDEA4C4_7D76_0583_41DD_42A14CACB3AD); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -159.14,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.68
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_t.jpg",
  "label": "4. 360 MULTIPLE",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_789E9CA0_7356_A885_41AE_99501A455D70",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_789EECA0_7356_A885_41D1_63798F836EF6",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0, this.camera_6B833519_7D76_0482_41D6_67C3C41F193E); this.mainPlayList.set('selectedIndex', 12)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -128.22,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_0_HS_1_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_726748E4_7D12_0D82_4195_384C85D1D4B2",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6B9F5556_7D76_048E_41DE_1F2FD6902F1A, this.panorama_789E9CA0_7356_A885_41AE_99501A455D70); this.startPanoramaWithCamera(this.panorama_77C7647A_7D12_0486_417A_6714BF63024F, this.camera_6B9F5556_7D76_048E_41DE_1F2FD6902F1A); this.mainPlayList.set('selectedIndex', 14)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.54,
        "yaw": -101.51,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 33.62
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_72B0EF91_7D32_0382_41D6_1037A7A30E82",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6B8D053A_7D76_0486_419E_90A4088DEE17, this.panorama_789E9CA0_7356_A885_41AE_99501A455D70); this.startPanoramaWithCamera(this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9, this.camera_6B8D053A_7D76_0486_419E_90A4088DEE17); this.mainPlayList.set('selectedIndex', 15)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.85,
        "yaw": 98.46,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 30.35
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_789E9CA0_7356_A885_41AE_99501A455D70_t.jpg",
  "label": "5. 360 HAB PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_789E9CA0_7356_A885_41AE_99501A455D70_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_7CDF89EE_73F6_A89A_41D9_1976DB17C2E3",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524, this.camera_6A8BC6DA_7D76_0586_4175_3D5D483D76F0); this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -70.43,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.05
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_8F66AB5E_9F65_F430_41B4_BF88383F8607",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_94A818DA_9F5D_F430_41E0_76B332250DB8, this.camera_6AF9F6C9_7D76_0582_416B_73C2F773D5DB); this.mainPlayList.set('selectedIndex', 10)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -33.32,
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.39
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
       "url": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA.jpeg",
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
  "thumbnailUrl": "media/panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_t.jpg",
  "label": "6. 360 ALCOBA 2 AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_78A6FEBB_7355_A8FB_41BE_C993ECD10095",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524, this.camera_6B3F6470_7D76_0482_41D5_91CD6717A802); this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.59,
        "yaw": -39.28,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_0_HS_1_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_78A73EBB_7355_A8FB_417A_0BCCA64679B2",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655, this.camera_6B31A454_7D76_0483_419B_BEB5FE2C1D68); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.59,
        "yaw": 171.74,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_0_HS_3_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_637F63AD_7372_B89E_41D9_234758837F9E",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71, this.camera_6BC4D48C_7D76_0582_41C3_3343CABB656A); this.mainPlayList.set('selectedIndex', 8)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.93,
        "yaw": -167.24,
        "image": {
         "levels": [
          {
           "height": 84,
           "width": 99,
           "url": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.72
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_t.jpg",
  "label": "8. 360 CONECTOR AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_788ECDC9_7355_A887_41DA_DD1519D94524",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_788EADCA_7355_A885_41B5_A4B47E66A25E",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0, this.camera_6AB1F70F_7D76_049E_41D0_5997FFED0BC3); this.mainPlayList.set('selectedIndex', 12)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 1.41,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.06
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_788E9DCA_7355_A885_41B8_61A141F4D3E8",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA, this.camera_6543F720_7D76_0482_4197_3F9BBF17A6DB); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -178.96,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.19
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_788E8DCA_7355_A885_41A3_1BFAB5CCE024",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA, this.camera_696C778A_7D76_0386_41D5_B60895331047); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 11.46,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_0_HS_2_0.png",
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
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_788ECDC9_7355_A887_41DA_DD1519D94524_t.jpg",
  "label": "10. 360 CORREDOR AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_788ECDC9_7355_A887_41DA_DD1519D94524_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_72C7901D_7D12_7C82_41D3_1112A5303B71",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_72C7402E_7D12_7C9E_41D5_5AD19272B02C",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA, this.camera_6BBB5593_7D76_0786_41CF_0DC13F830CFF); this.mainPlayList.set('selectedIndex', 6)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": 109.19,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_0_HS_0_0.png",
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
      "enabledInCardboard": true,
      "id": "overlay_72C7502E_7D12_7C9E_41D4_76BD10E9D2E1",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655, this.camera_6A4535AF_7D76_079E_41DA_135C526F4180); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.68,
        "yaw": 177.31,
        "image": {
         "levels": [
          {
           "height": 84,
           "width": 96,
           "url": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.47
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_72C7602E_7D12_7C9E_41C3_3C27BB01D131",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3, this.camera_6BA8E572_7D76_0487_41DD_EAF9709C4FB9); this.mainPlayList.set('selectedIndex', 1)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.68,
        "yaw": -126.42,
        "image": {
         "levels": [
          {
           "height": 84,
           "width": 96,
           "url": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.04
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_t.jpg",
  "label": "12.  360 TERRAZA AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_7C012B87_737F_A88A_41D7_723291830699",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_7C012B87_737F_A88A_41D7_723291830699_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_7C0C6A70_737E_AB86_41DA_84CD5D741FAE",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655, this.camera_6BD184A8_7D76_0582_41D8_34E51772B97D); this.mainPlayList.set('selectedIndex', 2)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.43,
        "yaw": -114.24,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_7C012B87_737F_A88A_41D7_723291830699_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.85
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_7C012B87_737F_A88A_41D7_723291830699_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_7C012B87_737F_A88A_41D7_723291830699_t.jpg",
  "label": "15. 360 BA\u00d1O SOCIAL ALCOBA 2  AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_7C012B87_737F_A88A_41D7_723291830699_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 89.18,
   "class": "PanoramaCameraPosition",
   "pitch": 1.73
  },
  "class": "PanoramaCamera"
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_94A818DA_9F5D_F430_41E0_76B332250DB8",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_926C9F6E_9F5D_AC10_41D2_244EE3CBD9F1",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA, this.camera_6BF744FD_7D76_0582_41A2_4BF0EECD4A70); this.mainPlayList.set('selectedIndex', 5)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.41,
        "yaw": 159.85,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -4.11
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_t.jpg",
  "label": "7. 360 BA\u00d1O ALCOBA 2  AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_912EC641_9F5C_9C10_41D9_E9AA8CB280B6",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0, this.camera_6A7D8621_7D76_0482_41DE_3E22D305D48B); this.mainPlayList.set('selectedIndex', 12)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.58,
        "yaw": -118.26,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -34.76
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_t.jpg",
  "label": "19. 360  MESANINNE",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_915DABE2_9F5C_9410_41D1_08266DC67DA3",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524, this.camera_6B1E941C_7D76_0482_41D3_0292610E69BC); this.mainPlayList.set('selectedIndex', 7)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.44,
        "yaw": 91.51,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -0.84
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_91FBF5DA_9F5B_BC30_41B3_B7C3B1921252",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1, this.camera_6B108400_7D76_0482_41B5_4E540AFEB2C8); this.mainPlayList.set('selectedIndex', 11)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 6.11,
        "yaw": -10.73,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 54.18
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_919AC51E_9F64_9C30_41E3_1B0B44F224F9",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_789E9CA0_7356_A885_41AE_99501A455D70, this.camera_6B240438_7D76_0482_41DA_A4D8C54E260E); this.mainPlayList.set('selectedIndex', 4)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.44,
        "yaw": -67.51,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 0.16
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_90F7CC42_9F65_AC10_419C_6967FB36E8BA",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0, this.camera_6B0A13E4_7D76_0382_41C0_CA0EC3D256D1); this.mainPlayList.set('selectedIndex', 13)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.44,
        "yaw": 77.19,
        "image": {
         "levels": [
          {
           "height": 115,
           "width": 116,
           "url": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -1.34
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_t.jpg",
  "label": "18. 360 acceso MESANINNE",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_90F137B3_9F67_9C70_41B9_2AD13036302D",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0, this.camera_6BEBB4E0_7D76_0582_41D3_9EBE4446ACCE); this.mainPlayList.set('selectedIndex', 12)"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 10.42,
        "yaw": -175.03,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 116,
           "url": "media/panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -3.86
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_t.jpg",
  "label": "11. 360 BA\u00d1O PPAL AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_77C7647A_7D12_0486_417A_6714BF63024F",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_7067DE26_7D16_048E_41D6_006A0A19D378",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6977779B_7D76_0386_41D1_094039148C71, this.panorama_77C7647A_7D12_0486_417A_6714BF63024F); this.startPanoramaWithCamera(this.panorama_789E9CA0_7356_A885_41AE_99501A455D70, this.camera_6977779B_7D76_0386_41D1_094039148C71); this.mainPlayList.set('selectedIndex', 4)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.54,
        "yaw": -101.51,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 33.62
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_72475E40_7D32_0483_41D9_F8B194C69ABF",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_697A17AD_7D76_0382_41D9_B48E5DC7505B, this.panorama_77C7647A_7D12_0486_417A_6714BF63024F); this.startPanoramaWithCamera(this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF, this.camera_697A17AD_7D76_0382_41D9_B48E5DC7505B); this.mainPlayList.set('selectedIndex', 16)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.85,
        "yaw": 98.46,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 30.35
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_694EC082_7D76_1D86_41D5_274548E266D8",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 12)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -128.22,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_0_HS_3_0.png",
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
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_77C7647A_7D12_0486_417A_6714BF63024F_t.jpg",
  "label": "5. 360 PPAL AM - opcion 2",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_77C7647A_7D12_0486_417A_6714BF63024F_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6C4977CE_7D0E_039F_41DC_037972BC2C2D",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6ADD86A6_7D76_058E_41DE_F9035378F86E, this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9); this.startPanoramaWithCamera(this.panorama_789E9CA0_7356_A885_41AE_99501A455D70, this.camera_6ADD86A6_7D76_058E_41DE_F9035378F86E); this.mainPlayList.set('selectedIndex', 4)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.54,
        "yaw": -101.51,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 33.62
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6DF806DC_7D0E_0582_41A6_AC5C784BB466",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6AEF86B7_7D76_058E_41DB_19A78548B189, this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9); this.startPanoramaWithCamera(this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF, this.camera_6AEF86B7_7D76_058E_41DB_19A78548B189); this.mainPlayList.set('selectedIndex', 16)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.85,
        "yaw": 98.46,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 30.35
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_694C182E_7D76_0C9E_41AD_197C072407E7",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 12)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -128.22,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_0_HS_2_0.png",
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
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_t.jpg",
  "label": "5. 360 PPAL AM - opcion 3",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_camera",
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
  "cardboardMenu": "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
  "id": "panorama_6F391FCD_7D16_0382_41D1_19499A521ACF",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6C12B528_7D12_0482_41CB_3EB422D91A37",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6AA7D6FD_7D76_0582_41C9_2DFC664ED60A, this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF); this.startPanoramaWithCamera(this.panorama_77C7647A_7D12_0486_417A_6714BF63024F, this.camera_6AA7D6FD_7D76_0582_41C9_2DFC664ED60A); this.mainPlayList.set('selectedIndex', 14)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.54,
        "yaw": -101.51,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 33.62
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_6DC60208_7D12_1C82_41CC_C96678EBA608",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.setCameraSameSpotAsMedia(this.camera_6A95D6EC_7D76_0582_41D0_D2F72E85C7EC, this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF); this.startPanoramaWithCamera(this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9, this.camera_6A95D6EC_7D76_0582_41D0_D2F72E85C7EC); this.mainPlayList.set('selectedIndex', 15)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 8.85,
        "yaw": 98.46,
        "image": {
         "levels": [
          {
           "height": 114,
           "width": 114,
           "url": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": 30.35
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "id": "overlay_694F62AF_7D76_3D9E_41D2_E0757ECB9844",
      "areas": [
       {
        "mapColor": "image",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 12)"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "useHandCursor": true,
      "maps": [],
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "items": [
       {
        "hfov": 7.6,
        "yaw": -128.22,
        "image": {
         "levels": [
          {
           "height": 83,
           "width": 84,
           "url": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_0_HS_2_0.png",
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
       "height": 2000,
       "width": 4000,
       "url": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_hq.jpeg",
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
  "thumbnailUrl": "media/panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_t.jpg",
  "label": "5-2. 360 PPAL AM",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "id": "panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_camera",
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
  "id": "mainPlayList",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0",
    "camera": "this.panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3",
    "camera": "this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655",
    "camera": "this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_7899822E_7357_5B9D_41CD_C16CDE614F70",
    "camera": "this.panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_789E9CA0_7356_A885_41AE_99501A455D70",
    "camera": "this.panorama_789E9CA0_7356_A885_41AE_99501A455D70_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA",
    "camera": "this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA",
    "camera": "this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524",
    "camera": "this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71",
    "camera": "this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_7C012B87_737F_A88A_41D7_723291830699",
    "camera": "this.panorama_7C012B87_737F_A88A_41D7_723291830699_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_94A818DA_9F5D_F430_41E0_76B332250DB8",
    "camera": "this.panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1",
    "camera": "this.panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
    "media": "this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0",
    "camera": "this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
    "media": "this.panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0",
    "camera": "this.panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
    "media": "this.panorama_77C7647A_7D12_0486_417A_6714BF63024F",
    "camera": "this.panorama_77C7647A_7D12_0486_417A_6714BF63024F_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
    "media": "this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9",
    "camera": "this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF",
    "camera": "this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 0)",
    "class": "PanoramaPlayListItem",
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
    "media": "this.panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0",
    "camera": "this.panorama_78AF77CB_7355_589B_41A3_0A2B79D56EF0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3",
    "camera": "this.panorama_6D4D4CD4_7D12_0582_41DE_C442268604B3_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655",
    "camera": "this.panorama_73BCA851_7D16_0C85_41C5_F599E584B655_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_7899822E_7357_5B9D_41CD_C16CDE614F70",
    "camera": "this.panorama_7899822E_7357_5B9D_41CD_C16CDE614F70_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_789E9CA0_7356_A885_41AE_99501A455D70",
    "camera": "this.panorama_789E9CA0_7356_A885_41AE_99501A455D70_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA",
    "camera": "this.panorama_7CDFB9EE_73F6_A89A_41B2_722CB4B097DA_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA",
    "camera": "this.panorama_78A69EBA_7355_A885_41AE_0EA7E51261BA_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524",
    "camera": "this.panorama_788ECDC9_7355_A887_41DA_DD1519D94524_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71",
    "camera": "this.panorama_72C7901D_7D12_7C82_41D3_1112A5303B71_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_7C012B87_737F_A88A_41D7_723291830699",
    "camera": "this.panorama_7C012B87_737F_A88A_41D7_723291830699_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "media": "this.panorama_94A818DA_9F5D_F430_41E0_76B332250DB8",
    "camera": "this.panorama_94A818DA_9F5D_F430_41E0_76B332250DB8_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)",
    "media": "this.panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1",
    "camera": "this.panorama_952AB6B2_9F5D_9C70_419F_22423A1507B1_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 13)",
    "media": "this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0",
    "camera": "this.panorama_9526FB28_9F5D_B410_41E3_1D9DF20018D0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 13, 14)",
    "media": "this.panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0",
    "camera": "this.panorama_95201B9B_9F5D_9430_41AE_96B95B6C71D0_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 14, 15)",
    "media": "this.panorama_77C7647A_7D12_0486_417A_6714BF63024F",
    "camera": "this.panorama_77C7647A_7D12_0486_417A_6714BF63024F_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 15, 16)",
    "media": "this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9",
    "camera": "this.panorama_6CB95560_7D32_0482_41CD_AD23944EBFE9_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 16, 0)",
    "media": "this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF",
    "camera": "this.panorama_6F391FCD_7D16_0382_41D1_19499A521ACF_camera",
    "player": "this.MainViewerPanoramaPlayer",
    "class": "PanoramaPlayListItem"
   }
  ]
 },
 "this.Menu_6B77A3B0_7D76_0382_41A6_ABDDAEC14768",
 {
  "id": "camera_6B0A13E4_7D76_0382_41C0_CA0EC3D256D1",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 4.97,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B108400_7D76_0482_41B5_4E540AFEB2C8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 61.74,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B1E941C_7D76_0482_41D3_0292610E69BC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -178.59,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B240438_7D76_0482_41DA_A4D8C54E260E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 51.78,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B31A454_7D76_0483_419B_BEB5FE2C1D68",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 154.03,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B3F6470_7D76_0482_41D5_91CD6717A802",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 1.04,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BC4D48C_7D76_0582_41C3_3343CABB656A",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -70.81,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BD184A8_7D76_0582_41D8_34E51772B97D",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -129.69,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BDEA4C4_7D76_0583_41DD_42A14CACB3AD",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -149.44,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BEBB4E0_7D76_0582_41D3_9EBE4446ACCE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -102.81,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BF744FD_7D76_0582_41A2_4BF0EECD4A70",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 146.68,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B833519_7D76_0482_41D6_67C3C41F193E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 112.49,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6B8D053A_7D76_0486_419E_90A4088DEE17",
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
  "id": "camera_6B9F5556_7D76_048E_41DE_1F2FD6902F1A",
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
  "id": "camera_6BA8E572_7D76_0487_41DD_EAF9709C4FB9",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 140.47,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6BBB5593_7D76_0786_41CF_0DC13F830CFF",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 12.76,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A4535AF_7D76_079E_41DA_135C526F4180",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 91.23,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A5775CB_7D76_0786_41B0_BFAEE8020009",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.22,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A6165E9_7D76_0782_41D3_8A8B53D7E5EB",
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
  "id": "camera_6A73C605_7D76_0482_41C1_F81BA6CC7684",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 53.58,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A7D8621_7D76_0482_41DE_3E22D305D48B",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 169.27,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A0FA63E_7D76_04FE_41CA_3F332EA47067",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 24.1,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A19D64F_7D76_049E_41D9_CF79C18C37B1",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -2.69,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A241661_7D76_0482_41D7_EDED060CE0F5",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 178.9,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A379672_7D76_0486_41D6_C015EB657BEC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -8.26,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6AC1A684_7D76_0582_41CD_76A62FDB7DF7",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 65.76,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6AD38695_7D76_0582_41B8_DD3096EB8E14",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 20.86,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6ADD86A6_7D76_058E_41DE_F9035378F86E",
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
  "id": "camera_6AEF86B7_7D76_058E_41DB_19A78548B189",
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
  "id": "camera_6AF9F6C9_7D76_0582_416B_73C2F773D5DB",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -20.15,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A8BC6DA_7D76_0586_4175_3D5D483D76F0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -168.54,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6A95D6EC_7D76_0582_41D0_D2F72E85C7EC",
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
  "id": "camera_6AA7D6FD_7D76_0582_41C9_2DFC664ED60A",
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
  "id": "camera_6AB1F70F_7D76_049E_41D0_5997FFED0BC3",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": -88.49,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6543F720_7D76_0482_4197_3F9BBF17A6DB",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 140.72,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_696C778A_7D76_0386_41D5_B60895331047",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "hfov": 100,
   "yaw": 109.57,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "class": "PanoramaCamera"
 },
 {
  "id": "camera_6977779B_7D76_0386_41D1_094039148C71",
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
  "id": "camera_697A17AD_7D76_0382_41D9_B48E5DC7505B",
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
  "playbackBarHeadShadowVerticalLength": 0,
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
  "minWidth": 100,
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "transitionDuration": 500,
  "progressBarBorderSize": 0,
  "playbackBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarLeft": 0,
  "paddingTop": 0,
  "toolTipBorderRadius": 1,
  "toolTipShadowSpread": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "width": "100%",
  "class": "ViewerArea",
  "height": "100%",
  "minHeight": 50,
  "toolTipBorderSize": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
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
  "playbackBarHeadBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "top": 0,
  "propagateClick": false,
  "playbackBarHeadBorderColor": "#000000",
  "transitionMode": "blending",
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
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowColor": "#000000",
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "progressBorderColor": "#000000",
  "id": "MainViewer",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "toolTipFontFamily": "Arial",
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
      "maxHeight": 70,
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.48%",
      "paddingRight": 0,
      "mode": "toggle",
      "minHeight": 1,
      "class": "IconButton",
      "toolTipTextShadowBlurRadius": 3,
      "toolTip": "Full Screen",
      "toolTipTextShadowVerticalLength": 0,
      "transparencyActive": true,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "height": "76.75%",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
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
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "maxWidth": 70,
      "toolTipFontFamily": "Arial",
      "minWidth": 1,
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     },
     {
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "maxHeight": 70,
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.15%",
      "paddingRight": 0,
      "mode": "toggle",
      "minHeight": 1,
      "class": "IconButton",
      "toolTipTextShadowBlurRadius": 3,
      "toolTip": "Audio On/Off",
      "toolTipTextShadowVerticalLength": 0,
      "transparencyActive": true,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "height": "76.75%",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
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
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "maxWidth": 70,
      "toolTipFontFamily": "Arial",
      "minWidth": 1,
      "borderSize": 0,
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
    "minHeight": 1,
    "scrollBarColor": "#000000",
    "class": "Container",
    "scrollBarMargin": 2,
    "overflow": "visible",
    "paddingBottom": 0,
    "shadow": false,
    "paddingLeft": 0,
    "verticalAlign": "middle",
    "height": "100%",
    "scrollBarOpacity": 0.5,
    "propagateClick": false,
    "horizontalAlign": "right",
    "data": {
     "name": "-Hide buttons"
    },
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "creationPolicy": "delayed",
    "minWidth": 1,
    "contentOpaque": false,
    "borderSize": 0,
    "layout": "horizontal",
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarWidth": 10,
  "scrollBarVisible": "rollOver",
  "paddingRight": 0,
  "width": "22.545%",
  "minHeight": 50,
  "class": "Container",
  "scrollBarColor": "#000000",
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "verticalAlign": "middle",
  "top": "89%",
  "scrollBarOpacity": 0.5,
  "propagateClick": false,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "creationPolicy": "delayed",
  "minWidth": 265,
  "contentOpaque": false,
  "borderSize": 0,
  "layout": "horizontal",
  "overflow": "visible",
  "borderRadius": 5,
  "backgroundOpacity": 0,
  "right": 25,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "width": "21%",
  "paddingRight": 0,
  "minHeight": 120,
  "scrollBarColor": "#000000",
  "class": "Container",
  "scrollBarMargin": 2,
  "overflow": "visible",
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "verticalAlign": "top",
  "height": "25%",
  "top": "3.5%",
  "scrollBarOpacity": 0.5,
  "propagateClick": false,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "data": {
   "name": "--Stickers Container"
  },
  "creationPolicy": "delayed",
  "minWidth": 300,
  "contentOpaque": false,
  "borderSize": 0,
  "layout": "vertical",
  "left": "2.14%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "itemLabelHorizontalAlign": "center",
  "itemBorderRadius": 0,
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "backgroundColor": [
   "#000000"
  ],
  "itemLabelPosition": "bottom",
  "rollOverItemLabelFontWeight": "bold",
  "itemThumbnailScaleMode": "fit_outside",
  "selectedItemThumbnailShadowVerticalLength": 0,
  "paddingRight": 15,
  "itemLabelFontStyle": "normal",
  "scrollBarColor": "#52B7EF",
  "scrollBarMargin": 4,
  "backgroundColorRatios": [
   0
  ],
  "itemThumbnailShadow": false,
  "scrollBarOpacity": 1,
  "itemBackgroundColor": [],
  "selectedItemBackgroundColor": [],
  "shadow": false,
  "rollOverItemLabelFontColor": "#FFFFFF",
  "itemThumbnailWidth": 80,
  "itemLabelTextDecoration": "none",
  "itemBackgroundOpacity": 0,
  "rollOverItemLabelTextDecoration": "underline",
  "layout": "vertical",
  "itemLabelFontWeight": "normal",
  "selectedItemLabelFontWeight": "bold",
  "maxWidth": 150,
  "itemVerticalAlign": "middle",
  "minWidth": 1,
  "itemThumbnailBorderRadius": 50,
  "borderSize": 0,
  "itemBackgroundColorDirection": "vertical",
  "itemPaddingLeft": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontStyle": "italic",
  "itemThumbnailOpacity": 1,
  "backgroundColorDirection": "vertical",
  "selectedItemBorderSize": 0,
  "scrollBarWidth": 7,
  "paddingTop": 20,
  "gap": 10,
  "itemPaddingRight": 3,
  "selectedItemBackgroundOpacity": 0,
  "selectedItemLabelFontSize": 12,
  "itemPaddingBottom": 3,
  "selectedItemLabelTextDecoration": "underline",
  "height": "82.127%",
  "class": "ThumbnailList",
  "itemBackgroundColorRatios": [],
  "selectedItemBackgroundColorRatios": [],
  "minHeight": 1,
  "itemPaddingTop": 3,
  "paddingBottom": 20,
  "paddingLeft": 15,
  "verticalAlign": "top",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "selectedItemBorderRadius": 0,
  "itemThumbnailHeight": 80,
  "itemLabelGap": 9,
  "itemLabelFontFamily": "Arial",
  "itemMode": "normal",
  "itemLabelFontSize": 12,
  "visible": false,
  "top": "3.5%",
  "propagateClick": false,
  "horizontalAlign": "left",
  "scrollBarVisible": "rollOver",
  "itemHorizontalAlign": "center",
  "selectedItemThumbnailShadow": true,
  "data": {
   "name": "-ThumbnailList"
  },
  "itemLabelFontColor": "#FFFFFF",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "itemOpacity": 1,
  "borderRadius": 3,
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
    "width": "100%",
    "paddingRight": 0,
    "minHeight": 1,
    "scrollBarColor": "#000000",
    "class": "Container",
    "scrollBarMargin": 2,
    "overflow": "visible",
    "paddingBottom": 0,
    "shadow": false,
    "paddingLeft": 0,
    "verticalAlign": "middle",
    "height": "55.435%",
    "scrollBarOpacity": 0.5,
    "propagateClick": false,
    "horizontalAlign": "left",
    "data": {
     "name": "Container Content"
    },
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "creationPolicy": "delayed",
    "minWidth": 1,
    "contentOpaque": false,
    "borderSize": 0,
    "layout": "horizontal",
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "37.394%",
  "paddingRight": 0,
  "height": 92,
  "minHeight": 1,
  "scrollBarColor": "#000000",
  "class": "Container",
  "scrollBarMargin": 2,
  "overflow": "visible",
  "paddingBottom": 0,
  "shadow": false,
  "paddingLeft": 0,
  "verticalAlign": "bottom",
  "scrollBarOpacity": 0.5,
  "propagateClick": false,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "creationPolicy": "delayed",
  "minWidth": 1,
  "contentOpaque": false,
  "borderSize": 0,
  "layout": "vertical",
  "left": "2%",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "maxHeight": 265,
  "width": "5%",
  "paddingRight": 0,
  "minHeight": 1,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "class": "Image",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "shadow": false,
  "paddingLeft": 0,
  "verticalAlign": "middle",
  "height": "5%",
  "top": "0.98%",
  "propagateClick": false,
  "horizontalAlign": "center",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "maxWidth": 485,
  "minWidth": 1,
  "borderSize": 0,
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "right": "0.6%",
  "paddingTop": 0
 }
], 
 "scripts": {
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "registerKey": function(key, value){  window[key] = value; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "unregisterKey": function(key){  delete window[key]; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getKey": function(key){  return window[key]; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "existsKey": function(key){  return key in window; },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } }
 },
 "gap": 10,
 "scrollBarVisible": "rollOver",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "width": "100%",
 "paddingRight": 0,
 "class": "Player",
 "mobileMipmappingEnabled": false,
 "minHeight": 20,
 "scrollBarColor": "#000000",
 "scrollBarMargin": 2,
 "vrPolyfillScale": 0.85,
 "paddingBottom": 0,
 "shadow": false,
 "paddingLeft": 0,
 "verticalAlign": "top",
 "height": "100%",
 "scrollBarOpacity": 0.5,
 "propagateClick": false,
 "horizontalAlign": "left",
 "data": {
  "name": "Player463"
 },
 "id": "rootPlayer",
 "creationPolicy": "delayed",
 "minWidth": 20,
 "contentOpaque": false,
 "borderSize": 0,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "layout": "absolute",
 "overflow": "visible",
 "borderRadius": 0,
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scrollBarWidth": 10,
 "paddingTop": 0
})