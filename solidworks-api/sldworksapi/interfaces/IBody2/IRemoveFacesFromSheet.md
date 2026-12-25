---
type: method
interface: IBody2
member: IRemoveFacesFromSheet
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IRemoveFacesFromSheet

Removes the specified faces from a sheet (surface) body.

## Signature

```csharp
void IRemoveFacesFromSheet(System.Int32 NumOfFaces, ref Face2 FacesToRemove)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces generated when these two bodies intersect
- `FacesToRemove` (Face2): Pointer to an array of faces to remove

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.RemoveFacesFromSheet`
