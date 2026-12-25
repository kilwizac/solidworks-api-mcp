---
type: method
interface: IBody2
member: ICreatePlanarSurfaceDLL
returns: Surface
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.ICreatePlanarSurfaceDLL

Creates a planar surface.

## Signature

```csharp
Surface ICreatePlanarSurfaceDLL(ref System.Double RootPoint, ref System.Double Normal)
```

## Parameters

- `RootPoint` (System.Double): Pointer to an array of 3 doubles (x,y,z)
- `Normal` (System.Double): Pointer to an array of 3 doubles (x,y,z)

## Return Value

Pointer to the new planar surface

## Remarks

Any existing object created by this method is destroyed if you call this method again.

## Availability

SOLIDWORKS 2001Plus FCS, Revision number 10.0
