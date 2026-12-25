---
type: method
interface: IFace2
member: IGetTrimCurveSize2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTrimCurveSize2

Gets the size of the array required for IFace2::GetTrimCurves2

## Signature

```csharp
System.Int32 IGetTrimCurveSize2(System.Int32 WantCubic, System.Int32 WantNRational)
```

## Parameters

- `WantCubic` (System.Int32): True if the trim curves are to be cubic, false if not
- `WantNRational` (System.Int32): True if the trim curves are to be non-rational, false if not

## Return Value

Size of the array required for IFace2::GetTrimCurves2

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetTrimCurveTopology`
- `IFace2.GetTrimCurveTopologyCount`
- `IFace2.GetTrimCurveTopologyTypes`
- `IFace2.IGetTrimCurveTopology`
- `IFace2.IGetTrimCurveTopologyTypes`
