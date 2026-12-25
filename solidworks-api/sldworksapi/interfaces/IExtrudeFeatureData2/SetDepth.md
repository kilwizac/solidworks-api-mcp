---
type: method
interface: IExtrudeFeatureData2
member: SetDepth
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.SetDepth

Sets the depth of the feature in the forward or reverse direction.

## Signature

```csharp
void SetDepth(System.Boolean Forward, System.Double Depth)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `Depth` (System.Double): Depth of the extrusion

## Remarks

Use this method to specify the surface offset distance when end condition is swEndCondOffsetFromSurface.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Selections (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Selections_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2.GetDepth`
