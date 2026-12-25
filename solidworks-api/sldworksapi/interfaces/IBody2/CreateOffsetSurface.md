---
type: method
interface: IBody2
member: CreateOffsetSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.CreateOffsetSurface

Creates a new surface offset from an existing surface.

## Signature

```csharp
System.Object CreateOffsetSurface(System.Object SurfaceIn, System.Double Distance)
```

## Parameters

- `SurfaceIn` (System.Object): Surface from which to offset the new surface
- `Distance` (System.Double): Offset distance

## Return Value

Newly created offset surface

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.ICreateOffsetSurface`
