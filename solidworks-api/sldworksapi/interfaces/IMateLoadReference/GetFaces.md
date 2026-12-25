---
type: method
interface: IMateLoadReference
member: GetFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, geometry]
---

# IMateLoadReference.GetFaces

Gets the supplemental faces of the mate associated with the specified component.

## Signature

```csharp
System.Object GetFaces(System.Int32 WhichOne)
```

## Parameters

- `WhichOne` (System.Int32):

  - 0 = Component1

  - 1 = Component2

## Return Value

Array of supplemental faces

## Remarks

The supplemental faces can belong to one of two components. Specify the component that owns the supplemental faces that you want to access.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IMateLoadReference.GetFacesCount`
- `IMateLoadReference.IGetFaces`
