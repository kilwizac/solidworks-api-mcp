---
type: method
interface: IBody2
member: DeleteBlends2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.DeleteBlends2

Obsolete. Superseded by IBody2::DeleteBlends3.

## Signature

```csharp
System.Boolean DeleteBlends2(System.Int32 NumOfFaces, System.Object FaceList, System.Boolean DoLocalCheck)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to delete
- `FaceList` (System.Object): List of faces to delete
- `DoLocalCheck` (System.Boolean): True to perform a local check, false to not

## Return Value

True if the set of fillet faces are removed, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IDeleteBlends2`
