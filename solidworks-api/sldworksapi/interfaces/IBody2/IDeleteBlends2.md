---
type: method
interface: IBody2
member: IDeleteBlends2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IDeleteBlends2

Obsolete. Superseded by IBody2::DeleteBlends3.

## Signature

```csharp
System.Boolean IDeleteBlends2(System.Int32 NumOfFaces, ref Face2 FaceList, System.Boolean DoLocalCheck)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to delete
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces of size NumOfFaces to delete
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `DoLocalCheck` (System.Boolean): True to perform a local check, false if not

## Return Value

True if a set of fillet faces are removed, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.DeleteBlends2`
- `IBody2.DeleteFaces5`
