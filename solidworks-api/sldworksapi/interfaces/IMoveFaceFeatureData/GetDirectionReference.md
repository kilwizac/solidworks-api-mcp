---
type: method
interface: IMoveFaceFeatureData
member: GetDirectionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.GetDirectionReference

Gets the direction reference for this Move Face feature.

## Signature

```csharp
System.Object GetDirectionReference(out System.Int32 DirRefType)
```

## Parameters

- `DirRefType` (System.Int32): Direction reference type as defined in swSelectType_e

## Return Value

Direction reference:
- If a translated, then a plane, planar face, linear edge, or reference axis
- If rotated, then a linear edge or reference axis

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Change Direction Reference of Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Direction_Reference_of_Move_Face_Feature_Example_VB.htm)

## See Also

- `IMoveFaceFeatureData.SetDirectionReference`
- `IMoveFaceFeatureData.ReverseDirection`
