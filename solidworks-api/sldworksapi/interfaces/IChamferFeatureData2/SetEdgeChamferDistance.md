---
type: method
interface: IChamferFeatureData2
member: SetEdgeChamferDistance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.SetEdgeChamferDistance

Sets the edge chamfer distance on either side of the edge.

## Signature

```csharp
void SetEdgeChamferDistance(System.Int32 Side, System.Double Distance)
```

## Parameters

- `Side` (System.Int32): Feature direction (see Remarks)
- `Distance` (System.Double): Edge chamfer distance

## Remarks

Set the Side parameter to 0 or 1. For angle-distance chamfers, set side to 0.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.GetEdgeChamferDistance`
