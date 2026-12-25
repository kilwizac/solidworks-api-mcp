---
type: method
interface: IBendTable
member: IGetTableAnnotations
returns: BendTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions, drawings]
---

# IBendTable.IGetTableAnnotations

Gets the annotations for this bend table.

## Signature

```csharp
BendTableAnnotation IGetTableAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of bend table annotations

## Return Value

- In-process, unmanaged C++: Pointer to an array of IBendTableAnnotations
- VBA, VB.NET, C#, and C++/CLI: Not supported

- See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IBendTable::GetTableAnnotationCount to populate Count.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IBendTable.GetTableAnnotations`
