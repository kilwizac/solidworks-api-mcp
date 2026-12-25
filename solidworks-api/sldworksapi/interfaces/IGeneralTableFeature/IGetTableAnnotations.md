---
type: method
interface: IGeneralTableFeature
member: IGetTableAnnotations
returns: TableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions, drawings, features]
---

# IGeneralTableFeature.IGetTableAnnotations

Gets the table annotations for this general table feature.

## Signature

```csharp
TableAnnotation IGetTableAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of table annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of IGeneralTableAnnotation objects

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IGeneralTableFeature::GetTableAnnotationCount before calling this method to get the size of the array.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IGeneralTableFeature.GetTableAnnotations`
