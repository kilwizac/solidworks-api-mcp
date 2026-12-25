---
type: method
interface: IRevisionTableFeature
member: IGetTableAnnotations
returns: RevisionTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, drawings, features]
---

# IRevisionTableFeature.IGetTableAnnotations

Gets the revision table annotations for this revision table.

## Signature

```csharp
RevisionTableAnnotation IGetTableAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of revision table annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of the revision table annotations

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IRevisionTableFeature::GetTableAnnotationCount before calling this method to get the value of Count.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableFeature.GetTableAnnotations`
