---
type: method
interface: IModelDoc2
member: InsertPlanarRefSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertPlanarRefSurface

Inserts a planar reference surface.

## Signature

```csharp
System.Boolean InsertPlanarRefSurface()
```

## Return Value

True if the reference surface is created, false if not

## Remarks

Before calling this method, select the surface's boundary entities using IModelDocExtension::SelectByID2 with Marks of 1. See the SOLIDWORKS Help for more information about what entities are valid for selection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Planar Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Planar_Surface_Feature_Example_VB.htm)
- [Create Planar Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Planar_Surface_Feature_Example_VBNET.htm)
- [Create Planar Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Planar_Surface_Feature_Example_CSharp.htm)

## See Also

- `ISurfacePlanarFeatureData`
