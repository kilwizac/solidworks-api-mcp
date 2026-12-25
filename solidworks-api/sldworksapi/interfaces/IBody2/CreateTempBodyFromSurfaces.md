---
type: method
interface: IBody2
member: CreateTempBodyFromSurfaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreateTempBodyFromSurfaces

Creates a temporary body from a list of existing trimmed surfaces.

## Signature

```csharp
System.Object CreateTempBodyFromSurfaces()
```

## Return Value

Body

## Remarks

This method is the final call to a set of related functions (same as IBody2::CreateBodyFromSurfaces) that are designed to construct a temporary body from trimmed surfaces.

The first call in this process should be to IPartDoc::CreateNewBody, so as to arrange for a placeholder for all the trimmed surfaces.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.ICreateTempBodyFromSurfaces`
