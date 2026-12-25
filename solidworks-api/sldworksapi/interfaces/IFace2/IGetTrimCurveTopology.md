---
type: method
interface: IFace2
member: IGetTrimCurveTopology
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetTrimCurveTopology

Gets the trim curve topology for this face.

## Signature

```csharp
System.Object IGetTrimCurveTopology()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of coedges, vertices, and NULLs (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method returns a list of coedges, vertices, and NULLs. You must call IFace2::GetTrimCurves2 or IFace2::IGetTrimCurves2 before calling this method.

This method returns a list of proper edges corresponding to the list of SP curves from IFace2::GetTrimCurves2 or IFace2::IGetTrimCurves2. Otherwise, this method prompts the user for the list of edges that the software thinks are on the face. These two lists differ in order and content.

Use IFace2::GetTrimCurveTopologyTypes or IFace2::IGetTrimCurveTopologyTypes to get an array of types corresponding to the returned objects.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetTrimCurveSize2`
- `IFace2.GetTrimCurveTopologyCount`
