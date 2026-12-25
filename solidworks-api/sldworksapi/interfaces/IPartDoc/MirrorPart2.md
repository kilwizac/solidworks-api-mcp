---
type: method
interface: IPartDoc
member: MirrorPart2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, parts, ui]
---

# IPartDoc.MirrorPart2

Creates a new part document that mirrors this part about a selected reference plane or planar face.

## Signature

```csharp
Feature MirrorPart2(System.Boolean BreakLink, System.Int32 Options, out ModelDoc2 ResultPart)
```

## Parameters

- `BreakLink` (System.Boolean): True to break the link to the original part, false to not
- `Options` (System.Int32): Insertion options as defined in swMirrorPartOptions_e
- `ResultPart` (ModelDoc2): IModelDoc2

## Return Value

IFeature

## Remarks

Before calling this method, you must select a reference plane or planar face about which to mirror this part.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Mirror Part Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Part_Information_Example_VB.htm)
- [Get Mirror Part Information (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Part_Information_Example_VBNET.htm)
- [Get Mirror Part Information (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mirror_Part_Information_Example_CSharp.htm)
- [Mirror Sheet-metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_CSharp.htm)
- [Mirror Sheet-metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VBNET.htm)
- [Mirror Sheet-metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VB.htm)

## See Also

- `IMirrorPartFeatureData`
- `IPartDoc.InsertMirrorAll`
- `IPartDoc.MirrorFeature`
- `IFeatureManager.InsertMirrorFeature2`
