---
type: method
interface: IBody2
member: CreateNewSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreateNewSurface

Creates a handle for a new surface to serve as geometry for a face to be added to the body.

## Signature

```csharp
System.Object CreateNewSurface()
```

## Return Value

New surface

## Remarks

This method is the first in a set of related functions that construct a body from trimmed surfaces. Internally, this function also creates a list that SOLIDWORKS uses as a place-holder for trimming curves used to trim the surface to the desired shape.

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.ICreateNewSurface`
