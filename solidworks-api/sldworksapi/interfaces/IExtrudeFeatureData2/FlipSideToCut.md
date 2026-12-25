---
type: property
interface: IExtrudeFeatureData2
member: FlipSideToCut
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.FlipSideToCut

Gets or sets whether to flip the side to cut.

## Signature

```csharp
System.Boolean FlipSideToCut {get; set;}
```

## Return Value

True flips the side to cut, false does not

## Remarks

This property is relevant only for cut features.

If the sketch is open, then the first edge in the array returned by ISketch::GetContourEdges and ISketch::IGetControuEdges is cut.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
