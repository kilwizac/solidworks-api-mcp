---
type: method
interface: IFace2
member: GetTrimCurveTopology
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetTrimCurveTopology

Gets the trim curve topology for this face.

## Signature

```csharp
System.Object GetTrimCurveTopology()
```

## Return Value

Array of coedges, vertices, and NULLs (see Remarks)

## Remarks

This method returns a list of coedges, vertices, and NULLs. You must call IFace2::GetTrimCurves2 or IFace2::IGetTrimCurves2 before calling this method.

This method returns a list of proper edges corresponding to the list of SP curves from IFace2::GetTrimCurves2 or IFace2::IGetTrimCurves2. Otherwise, this method prompts the user for the list of edges that the software thinks are on the face. These two lists differ in order and content.

Use IFace2::GetTrimCurveTopologyTypes or IFace2::IGetTrimCurveTopologyTypes to get an array of types corresponding to the returned objects.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetTrimCurveTopology`
- `IFace2.GetTrimCurveTopologyCount`
