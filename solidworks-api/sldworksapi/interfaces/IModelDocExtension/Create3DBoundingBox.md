---
type: method
interface: IModelDocExtension
member: Create3DBoundingBox
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [core, ui]
---

# IModelDocExtension.Create3DBoundingBox

Creates a 3D bounding box for a cut list item in a weldment part.

## Signature

```csharp
void Create3DBoundingBox()
```

## Remarks

After selecting the bounding box, ISelectionMgr::GetSelectedObjectType3 returns swSelectType_e.swSelSKETCHES, while ISelectionMgr::GetSelectedObject6 returns an IFeature instead of an ISketch.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create 3D Bounding Box for Cut List Item (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Bounding_Box_Example_VB.htm)
- [Create 3D Bounding Box for Cut List Item (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Bounding_Box_Example_VBNET.htm)
- [Create 3D Bounding Box for Cut List Item (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_3D_Bounding_Box_Example_CSharp.htm)
