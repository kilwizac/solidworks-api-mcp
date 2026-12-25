---
type: property
interface: IMoveCopyBodyFeatureData
member: RotationOriginY
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IMoveCopyBodyFeatureData.RotationOriginY

Gets or sets the y coordinate for the origin about which to rotate the selected bodies.

## Signature

```csharp
System.Double RotationOriginY {get; set;}
```

## Return Value

y coordinate

## Remarks

IMoveCopyBodyFeatureData::TransformReferenceEntity must be NULL.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IMoveCopyBodyFeatureData.RotationOriginX`
- `IMoveCopyBodyFeatureData.RotationOriginZ`
