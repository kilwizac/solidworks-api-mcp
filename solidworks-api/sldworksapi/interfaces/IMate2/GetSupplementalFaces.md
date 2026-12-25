---
type: method
interface: IMate2
member: GetSupplementalFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, geometry]
---

# IMate2.GetSupplementalFaces

Gets the faces in this mate.

## Signature

```csharp
System.Object GetSupplementalFaces(System.Int32 WhichOne)
```

## Parameters

- `WhichOne` (System.Int32): Number of components in this mate

## Return Value

Array of faces in this mate

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMate2.IGetSupplementalFaces`
- `IMate2.HasLoadBearingFaces`
- `IMate2.IsLoadBearingFacesBonded`
