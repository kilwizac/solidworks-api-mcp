---
type: property
interface: IMoveCopyBodyFeatureData
member: TransformY
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.TransformY

Gets or sets the y coordinate for either moving or rotating the selected bodies.

## Signature

```csharp
System.Double TransformY {get; set;}
```

## Return Value

Meters for moving or radians for rotating

## Remarks

Use IMoveCopyBodyFeatureData::TransformType to get or set the transform type before setting this property.

IMoveCopyBodyFeatureData::TransformReferenceEntity must be:
- NULL if moving the selected bodies
  - or -
- a vertex if rotating the selected bodies

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Move and Copy Body By Setting Transforms (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_and_Copy_Body_by_Setting_Transforms_Example_VB.htm)

## See Also

- `IMoveCopyBodyFeatureData.TransformX`
- `IMoveCopyBodyFeatureData.TransformZ`
