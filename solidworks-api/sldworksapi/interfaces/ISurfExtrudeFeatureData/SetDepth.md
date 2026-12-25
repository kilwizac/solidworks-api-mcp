---
type: method
interface: ISurfExtrudeFeatureData
member: SetDepth
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.SetDepth

Sets the depth of this extruded surface in the forward or reverse direction.

## Signature

```csharp
void SetDepth(System.Boolean Forward, System.Double Depth)
```

## Parameters

- `Forward` (System.Boolean): True sets the depth in the forward direction, false sets it in the reverse direction
- `Depth` (System.Double): Extrusion depth

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfExtrudeFeatureData.GetDepth`
