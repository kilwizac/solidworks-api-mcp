---
type: method
interface: IFeatureManager
member: InsertMidSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.InsertMidSurface

Inserts a midsurface feature.

## Signature

```csharp
System.Object InsertMidSurface(Body2 PBodyIn, ModelDoc2 PPartDocIn, System.Double Placement, System.Boolean KnitFlag)
```

## Parameters

- `PBodyIn` (Body2): Body in the context of an assembly; otherwise, null or Nothing (see Remarks)
- `PPartDocIn` (ModelDoc2): Model document in the context of an assembly; otherwise, null or Nothing (see Remarks)
- `Placement` (System.Double): Value from -1 to 1 that indicates the desired location of the midsurface relative to the face pair; a value of 0.0 places the midsurface equally between the face pair
- `KnitFlag` (System.Boolean): True to sew all the reference surfaces (neutral sheets) into a single sheet (surface) body, false for the midsurface feature to contain individual reference surface geometry

## Return Value

Newly created midsurface feature

## Remarks

The pPartDocIn parameter is the component's model document where you want to add the midsurface feature, and the pBody parameter is the body of that component.

A midsurface feature is calculated from the solid body in your part document. This method first finds all parallel pairs of faces from the part solid. For each pair of parallel faces found, it creates a neutral reference surface between the two faces. The placement position of the reference surface is controlled by the placement parameter. This process repeats itself until all parallel body faces are processed. At the end of this process, all the reference surfaces are sewn into a single reference surface if knitFlag is set to true.

The hierarchy of a midsurface feature is a midsurface feature contains one or more reference surfaces. If sewn successfully using the KnitFlag = True option, then the midsurface feature contains only one reference surface. Each reference surface is considered a sheet body. The sheet body has the normal topology that you would expect to find on a body object (for example, faces, edges, and so on). See IMidSurface3 for methods that provide access to this topology.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert MidSurface in Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_CSharp.htm)
- [Insert MidSurface in Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VBNET.htm)
- [Insert MidSurface in Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VB.htm)
- [Get Areas of Midsurface Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_CSharp.htm)
- [Get Areas of Midsurface Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_FAces_Example_VBNET.htm)
- [Get Areas of Midsurface Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Areas_of_MidSurface_Faces_Example_VB.htm)
