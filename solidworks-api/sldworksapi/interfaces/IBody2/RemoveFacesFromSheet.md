---
type: method
interface: IBody2
member: RemoveFacesFromSheet
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.RemoveFacesFromSheet

Removes the specified faces from a sheet (surface) body.

## Signature

```csharp
void RemoveFacesFromSheet(System.Int32 NumOfFaces, System.Object FacesToRemove)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces generated when these two bodies intersect
- `FacesToRemove` (System.Object): Array of faces to remove

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IRemoveFacesFromSheet`
