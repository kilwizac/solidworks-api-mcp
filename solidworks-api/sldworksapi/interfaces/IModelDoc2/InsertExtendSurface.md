---
type: method
interface: IModelDoc2
member: InsertExtendSurface
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertExtendSurface

Extends a surface along the selected faces or edges.

## Signature

```csharp
void InsertExtendSurface(System.Boolean ExtendLinear, System.Int32 EndCondition, System.Double Distance)
```

## Parameters

- `ExtendLinear` (System.Boolean): True to extend surface linearly, false to extend along the same surface
- `EndCondition` (System.Int32):

  - 0 - Extend surface by given distance
  - 1 - Extend surface up to a selected point
  - 2 - Extend surface up to a selected surface
- `Distance` (System.Double): Distance to extend surface along

## Remarks

The selection list can contain faces or edges from the surface. These selected entities will be extended away from the surface according to the input arguments.

The selected point or surface to which to extend should be in the selection list. If EndCondition is to a selected surface, then currently only faces from solids are supported through the API.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurfaceExtendFeatureData`
