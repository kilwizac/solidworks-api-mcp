---
type: method
interface: IModelDoc2
member: InsertRadiateSurface
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertRadiateSurface

Creates a radiate surface based on the selections.

## Signature

```csharp
void InsertRadiateSurface(System.Double Distance, System.Boolean FlipDir, System.Boolean TangentPropagate)
```

## Parameters

- `Distance` (System.Double): Distance to extend the surface
- `FlipDir` (System.Boolean): True to flip the direction; by default the direction is out from the center of the face
- `TangentPropagate` (System.Boolean): True to propagate the surface along tangent faces, false limits the surface to the selected face

## Remarks

Before calling this method, call IModelDocExtension::SelectByID2 to select

- Reference direction using Mark = 1.
- Radiate entities using Mark = 2.

See the SOLIDWORKS Help for information about what entities are valid for selection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Radiate Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Radiate_Surface_Data_Example_VB.htm)
- [Create Radiate Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Radiate_Surface_Example_VBNET.htm)
- [Create Radiate Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Radiate_Surface_Example_CSharp.htm)

## See Also

- `ISurfaceRadiateFeatureData`
