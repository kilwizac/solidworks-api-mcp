---
type: method
interface: IFace2
member: GetTrimCurveTopologyTypes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetTrimCurveTopologyTypes

Gets the types of elements in the trim curve topology for this face.

## Signature

```csharp
System.Object GetTrimCurveTopologyTypes()
```

## Return Value

Array of longs or integers (see Long vs. Integer) indicating topology types as defined in swSelectType_e

## Remarks

Use IFace2::GetTrimCurveTopology or IFace2::IGetTrimCurveTopology to get the trim curve topology for this face.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetTrimCurves2`
- `IFace2.GetTrimCurveTopologyCount`
- `IFace2.IGetTrimCurveSize2`
- `IFace2.IGetTrimCurveTopologyTypes`
