---
type: method
interface: IMoveFaceFeatureData
member: SetDirectionReference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.SetDirectionReference

Sets the direction reference for the Move Face feature.

## Signature

```csharp
System.Boolean SetDirectionReference(System.Object LpDispatch)
```

## Parameters

- `LpDispatch` (System.Object):

  Direction reference:
  - If a translated, then a plane, planar face, linear edge, or reference axis
  - If rotated, then a linear edge or reference axis

## Return Value

True if the direction reference is set, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Change Direction Reference of Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Direction_Reference_of_Move_Face_Feature_Example_VB.htm)

## See Also

- `IMoveFaceFeatureData.GetDirectionReference`
- `IMoveFaceFeatureData.ReverseDirection`
