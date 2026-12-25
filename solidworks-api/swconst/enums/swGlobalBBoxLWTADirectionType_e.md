---
type: enum
name: swGlobalBBoxLWTADirectionType_e
docset: swconst
member_count: 10
categories: [constants]
---

# swGlobalBBoxLWTADirectionType_e

Length, width, and thickness directions for a rectangular bounding box and axis directions for a cylindrical bounding box.

## Values

| Member | Value | Description |
|---|---|---|
| `swBBox_AxisDir_X` | 7 | Axis direction is the X direction of the coordinate system |
| `swBBox_AxisDir_Y` | 8 | Axis direction is the Y direction of the coordinate system |
| `swBBox_AxisDir_Z` | 9 | Axis direction is the Z direction of the coordinate system |
| `swBBox_LWTADir_Unspecified` | 0 | Length, width, thickness, and axis directions are not fixed. Length is the longest and thickness is the shortest direction |
| `swBBox_LWTDir_XYZ` | 1 | LWT directions map to XYZ coordinates |
| `swBBox_LWTDir_XZY` | 6 | LWT directions map to XZY coordinates |
| `swBBox_LWTDir_YXZ` | 2 | LWT directions map to YXZ coordinates |
| `swBBox_LWTDir_YZX` | 3 | LWT directions map to YZX coordinates |
| `swBBox_LWTDir_ZXY` | 5 | LWT directions map to ZXY coordinates |
| `swBBox_LWTDir_ZYX` | 4 | LWT directions map to ZYX coordinates |
