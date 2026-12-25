---
type: method
interface: IFace2
member: IGetTrimCurveTopologyTypes
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTrimCurveTopologyTypes

Gets the trim curve topology type array for this face.

## Signature

```csharp
System.Int32 IGetTrimCurveTopologyTypes()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of longs indicating the topology types as defined in swSelectType_e

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Use IFace2::GetTrimCurveTopology or IFace2::IGetTrimCurveTopology to get the trim curve topology for this face.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetTrimCurves2`
- `IFace2.GetTrimCurveTopologyCount`
- `IFace2.IGetTrimCurveSize2`
- `IFace2.GetTrimCurveTopology`
