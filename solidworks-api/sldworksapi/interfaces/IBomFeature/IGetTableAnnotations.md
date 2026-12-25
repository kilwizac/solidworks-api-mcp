---
type: method
interface: IBomFeature
member: IGetTableAnnotations
returns: BomTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, drawings, features]
---

# IBomFeature.IGetTableAnnotations

Gets the BOM table annotations for this BOM table feature.

## Signature

```csharp
BomTableAnnotation IGetTableAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of BOM table annotations for this BOM feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of IBOMTableAnnotation objects
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBomFeature::GetTableAnnotationCount to determine the size of the array.

## Availability

SOLIDWORKS 204 FCS, Revision Number 12

## See Also

- `IBomFeature.GetTableAnnotations`
